/* 全部卡片各 99 張、卡普拉點數 999999 MOD。v3：2.17.1 上游 Pt() 加 ...a,，錨點同步。
 * 關閉：網址加 ?nomod=cards，或從 mods/manifest.json 拿掉本檔名。 */
ROMODS.register({"id":"cards","name":"卡片99張+卡普拉點數","version":"3","data":{"main":[
["const s={...a,inventory:a.inventory??[],cards:a.cards??{},kafra:a.kafra??0,materials:a.materials??{},unlocks:a.unlocks??[]};","const s={...a,inventory:a.inventory??[],cards:a.cards??{},kafra:a.kafra??0,materials:a.materials??{},unlocks:a.unlocks??[]};for(const _cid in Zt)if((s.cards[_cid]??0)<99)s.cards[_cid]=99;s.kafra=999999;s.dust=999999;"],
["return jw(xa(Ir),e),sd(Tn()),e}","for(const _cid in Zt)if((e.cards[_cid]??0)<99)e.cards[_cid]=99;e.kafra=999999;e.dust=999999;return jw(xa(Ir),e),sd(Tn()),e}"]
]}});
