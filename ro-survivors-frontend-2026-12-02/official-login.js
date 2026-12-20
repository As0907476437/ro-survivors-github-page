import {officialSite} from "./official-account.js";

// An opaque reference alone cannot authenticate a player. The official frame
// must also have the matching session for this origin in the same browser.
const approvalKey = "ro-survivors.official-approval.v1";
function lastApproval() {
  try { return localStorage.getItem(approvalKey); } catch { return null; }
}
function forget(approval) {
  try { if (approval && lastApproval() === approval) localStorage.removeItem(approvalKey); } catch {}
}

// The fork receives one game-only port, scoped to this tab. The two official
// documents negotiate their own private channel without passing it through us.

function isStandalone() {
  return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
}
function showStandaloneGuide() {
  document.getElementById("ro-standalone-login-guide")?.remove();
  const box = document.createElement("div");
  box.id = "ro-standalone-login-guide";
  box.style.cssText = "position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.55)";
  // Same-scope links are captured back into the standalone web app, so the
  // old plain link did nothing. Escape routes, best first: the x-safari-
  // scheme (real Safari, works on many iOS versions), an out-of-scope
  // redirect page at the repo root (opens the in-app Safari view, which
  // then loads the game outside this web app), and copy-link as fallback.
  const gameUrl = location.origin + location.pathname;
  const relayUrl = new URL("../open-mod.html", location.href).href;
  const btn = "display:block;width:100%;box-sizing:border-box;text-align:center;padding:12px;border:0;border-radius:10px;font-size:16px;text-decoration:none;margin-top:10px";
  box.innerHTML = '<div style="background:#fff;color:#222;max-width:320px;margin:16px;padding:20px;border-radius:14px;font-size:16px;line-height:1.6">'
    + '<b>主畫面版無法開啟登入視窗</b><br>請改用 Safari 開啟遊戲登入。先點藍色按鈕；沒反應就點「開啟遊戲（備用）」，再不行就複製連結貼到 Safari。<br>'
    + '<a href="x-safari-' + gameUrl + '" style="' + btn + ';background:#3b6fd4;color:#fff">用 Safari 開啟遊戲</a>'
    + '<a href="' + relayUrl + '" target="_blank" rel="noopener" style="' + btn + ';background:#e8eefb;color:#2456a6">開啟遊戲（備用）</a>'
    + '<button type="button" data-copy style="' + btn + ';background:#eee;color:#222">複製連結</button>'
    + '<div data-note style="font-size:13px;color:#666;word-break:break-all;margin-top:8px">' + gameUrl + '</div>'
    + '<button type="button" data-close style="' + btn + ';background:#fff;color:#666">關閉</button></div>';
  box.querySelector("[data-close]").onclick = () => box.remove();
  box.querySelector("[data-copy]").onclick = async event => {
    const note = box.querySelector("[data-note]");
    try {
      await navigator.clipboard.writeText(gameUrl);
    } catch {
      const area = document.createElement("textarea");
      area.value = gameUrl;
      document.body.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    event.target.textContent = "已複製，去 Safari 貼上";
    note.textContent = "已複製：" + gameUrl;
  };
  document.body.append(box);
}

function authorize(approval) {
  // iOS standalone: window.open may return a window yet the official
  // authorize page cannot reach the bridge frame, ending in the generic
  // unavailable error. Detect standalone up front and guide instead.
  if (!approval && isStandalone()) {
    showStandaloneGuide();
    return Promise.reject(Object.assign(new Error("blocked"), {code:"official_blocked"}));
  }
  const state = crypto.randomUUID();
  // Moving an iframe between dialogs reloads it and destroys its credentials.
  // Use a single modal for the lifetime of the official document.
  const dialog = document.createElement("dialog");
  dialog.id = "official-whispers";
  dialog.ariaLabel = "RO Survivors · 密語";
  const frame = document.createElement("iframe");
  frame.title = dialog.ariaLabel;
  frame.referrerPolicy = "no-referrer";
  frame.src = officialSite + "/authorize.html#bridge/" + state;
  dialog.append(frame);
  document.body.append(dialog);
  let popup;
  if (!approval) {
    let index = 0;
    while (index < window.length && window[index] !== frame.contentWindow) index++;
    try {
      popup = window.open(officialSite + "/authorize.html#login/" + state + "/" + index,
        "_blank", "popup,width=500,height=760");
    } catch {
      // Some embedded browsers throw instead of returning null.
    }
  }
  return new Promise((resolve, reject) => {
    // A background tab can resume after the popup closes but before the
    // browser dispatches the already queued grant from the official frame.
    let closing;
    const watch = popup && setInterval(() => {
      if (popup?.closed) closing ??= setTimeout(() => cancel("cancelled"), 1000);
    }, 500);
    const timeout = popup && setTimeout(() => cancel("timeout"), 5 * 60 * 1000);
    const startup = setTimeout(() => cancel("unavailable"), approval ? 10000 : 20000);
    function cleanup() {
      clearInterval(watch);
      clearTimeout(closing);
      clearTimeout(startup);
      clearTimeout(timeout);
      window.removeEventListener("message", receive);
      frame.onload = null;
    }
    function cancel(reason) {
      cleanup();
      dialog.remove();
      popup?.close();
      reject(Object.assign(new Error(reason), {code:"official_" + reason}));
    }
    function receive(event) {
      if (event.origin !== officialSite || event.source !== frame.contentWindow || event.data?.state !== state) return;
      const {type, id} = event.data;
      if (type === "missing" && approval) {
        cleanup();
        dialog.remove();
        forget(approval);
        return resolve(null);
      }
      if (type === "unavailable") return cancel("unavailable");
      if (type === "ready" && popup) clearTimeout(startup);
      if (type === "cancelled") return cancel("cancelled");
      if (type !== "authorized" || !event.ports[0] || typeof id !== "string") return;
      cleanup();
      resolve({dialog, frame, port:event.ports[0], id, approval:event.data.approval});
    }
    if (!popup && !approval) {
      if (isStandalone()) showStandaloneGuide();
      return cancel("blocked");
    }
    window.addEventListener("message", receive);
    frame.onload = () => frame.contentWindow.postMessage(
      approval ? {type:"resume", state, approval} : {type:"attach", state}, officialSite);
  });
}

export function createOfficialLogin(onExpired, onUnread) {
  let current, channel, roster, friends, town, sequence = 0;
  const pending = new Map();
  // A restored page retains its JavaScript heap, but its game port was
  // closed on pagehide. Recreate it through the normal startup checks.
  window.addEventListener("pageshow", event => {
    if (event.persisted && current) location.reload();
  });
  function disconnect() {
    if (!current) return;
    friends?.close();
    town = null;
    hide();
    current.port.close();
    current.dialog.remove();
    current = channel = undefined;
    for (const settle of pending.values()) settle({error:{code:"disconnected"}});
    pending.clear();
  }
  function fit() {
    const view = window.visualViewport;
    if (!view || !current?.dialog.open) return;
    current.dialog.style.setProperty("--view-height",view.height+"px");
    current.dialog.style.setProperty("--view-top",view.offsetTop+"px");
  }
  function hide(exit = false) {
    window.visualViewport?.removeEventListener("resize",fit);
    window.visualViewport?.removeEventListener("scroll",fit);
    current?.dialog.close();
    if (exit) roster?.close();
    roster = null;
  }
  async function social(action, params) {
    const {data,error} = await request("social",{action,...params});
    return error ? false : data;
  }
  async function openWhisper(dialog, thread) {
    if (!current || current.dialog.open) return;
    const grant = current;
    roster = dialog;
    grant.dialog.showModal();
    fit();
    window.visualViewport?.addEventListener("resize",fit);
    window.visualViewport?.addEventListener("scroll",fit);
    const opened = await social("open",{roster:dialog?.id ?? "town-whispers",thread});
    if (current === grant && !opened && roster === dialog) hide();
  }
  function closeWhisper(dialog) {
    if (!current?.dialog.open || roster !== dialog) return;
    hide();
    void social("back");
  }
  function request(operation, value) {
    if (!current) return Promise.resolve({error:{code:"disconnected"}});
    const id = ++sequence;
    return new Promise(resolve => {
      const timeout = setTimeout(() => pending.get(id)?.({error:{code:"timeout"}}), 16000);
      pending.set(id, result => {
        clearTimeout(timeout);
        pending.delete(id);
        resolve(result);
      });
      current.port.postMessage({id, operation, value});
    });
  }
  function receive({data}) {
    if (data.type === "expired") {
      forget(current.approval);
      disconnect();
      onExpired();
    } else if (data.type === "unread") {
      onUnread(data.counts);
      town?.unread?.(data.counts["town-whispers"]);
    } else if (data.type === "town" && data.id === town?.id) {
      town?.receive?.(data);
    } else if (data.type === "exit") {
      hide(data.exit);
    } else if (data.type === "interaction") {
      friends?.receive(data);
    } else if (data.type === "broadcast") {
      channel?.events.get(data.event)?.({payload:data.payload});
    } else if (data.type === "status") {
      channel?.status?.(data.status);
    } else {
      pending.get(data.id)?.(data.result);
    }
  }
  function attach(grant) {
    disconnect();
    current = grant;
    grant.dialog.oncancel = event => {
      event.preventDefault();
      closeWhisper(roster);
    };
    grant.port.onmessage = event => { if (current === grant) receive(event); };
    return {id:grant.id};
  }
  return {
    openWhisper, closeWhisper,
    async enterTown() {
      const identity = await social("enterTown");
      if (!identity) throw new Error("Official town chat unavailable");
      const {id} = identity;
      const call = (action,options) => social(action,{...options,visit:id});
      town = {
        ...identity,
        open:(key,packet) => call("townChallenge",{key,packet}),
        whisper:peer => openWhisper(null,peer),
        transport({onParty,onInspect}) {
          const receive = ({kind,value}) => {
            if (kind === "party") onParty(value);
            if (kind === "inspect") onInspect(value);
          };
          this.receive = receive;
          return {
            send:(peer,value,kind) => call("townInteraction",{id:peer.id,kind,value}),
            receive:packet => call("townDelivery",{packet}),
            disconnect() {},
            close:() => { if (this.receive === receive) this.receive = null; },
          };
        },
        close() {
          if (town !== this) return;
          town = null;
          void call("leaveTown");
        },
      };
      return town;
    },
    connectFriends(options) {
      friends?.close();
      friends = remoteFriends(social, options);
      return friends;
    },
    async login() {
      const grant = await authorize();
      try {
        if (grant.approval) localStorage.setItem(approvalKey, grant.approval);
        else localStorage.removeItem(approvalKey);
      } catch { /* This page can still play without persistent storage. */ }
      return attach(grant);
    },
    async resume() {
      if (current) return {id:current.id};
      const approval = lastApproval();
      if (!approval) return;
      const grant = await authorize(approval);
      if (!grant) return;
      if (lastApproval() !== approval) {
        grant.port.close();
        grant.dialog.remove();
        return;
      }
      return attach(grant);
    },
    pause:disconnect,
    async logout() {
      if (!current) return;
      forget(current.approval);
      await request("logout");
      disconnect();
    },
    gameQuery:request,
    rpc:(name, args) => name === "ro_town_contact"
      ? request("social",{action:"contact",visit:args.p_peer,leave:args.p_leave})
      : request("rpc", {name, args}),
    // The official frame owns a single private subscription. cloud-play
    // only listens for these events and never publishes to this channel.
    channel() {
      channel = {
        events:new Map(),
        on(_, {event}, listener) { this.events.set(event, listener); return this; },
        subscribe(listener) { this.status = listener; void request("listen"); },
      };
      return channel;
    },
    removeChannel(previous) {
      if (channel === previous) channel = undefined;
    },
  };
}

// The game publishes the current character and handles game interactions.
// The official frame owns the entire private inbox, including its identity.
function remoteFriends(social, {game, lease, onParty, show, error}) {
  let stopped = false, last, pending;
  const jobs = [...game.jobs()];
  async function sync() {
    if (stopped || !lease()) return;
    if (pending) return pending;
    const {place,read} = game.scene();
    const hero = read();
    const scene = {place,name:hero?.name,look:game.appearance(hero),profile:hero ? game.profile(hero) : null};
    const key = JSON.stringify([lease(),scene]);
    if (key === last) return;
    pending = social("scene",{scene,jobs}).then(ok => { if (ok) last = key; })
      .finally(() => { pending = null; });
    return pending;
  }
  const timer = setInterval(sync,1500);
  return {
    sync,
    act(contact,kind,value) {
      if (!stopped && lease() && (kind === "party" || kind === "inspect"))
        return social(kind,{id:contact.request_id,peer:contact.presence.id,value});
    },
    inspectApplicant(contact) {
      if (!stopped && lease()) return social("applicant",{
        id:contact.application_id,reviewer:contact.reviewer_id,peer:contact.presence.id,
      });
    },
    receive({kind,contact,value}) {
      if (stopped || !lease()) return;
      if (kind === "party") onParty(contact,value);
      if (kind === "inspect") show(() => game.inspect(value.name,value.look,value.profile));
      if (kind === "error") error(value);
    },
    cancelInspect() { if (!stopped) void social("cancelInspect"); },
    close() { stopped = true; clearInterval(timer); },
  };
}
