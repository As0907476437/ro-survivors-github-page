/* 全部卡片各 99 張、卡普拉點數 999999 MOD。v4：技能洗鍊扣款前補齊存檔點數。
 * Pt() 只改回傳顯示值、不寫回存檔，洗鍊讀原始存檔 stash.kafra 會不足；
 * 在 standalone-smith-reroll.js 扣款檢查前把自己存檔補到 999999 再扣 100000。
 * 關閉：網址加 ?nomod=cards，或從 mods/manifest.json 拿掉本檔名。 */
ROMODS.register({"id":"cards","name":"卡片99張+卡普拉點數","version":"4","data":{"main":[
["const s={...a,inventory:a.inventory??[],cards:a.cards??{},kafra:a.kafra??0,materials:a.materials??{},unlocks:a.unlocks??[]};","const s={...a,inventory:a.inventory??[],cards:a.cards??{},kafra:a.kafra??0,materials:a.materials??{},unlocks:a.unlocks??[]};for(const _cid in Zt)if((s.cards[_cid]??0)<99)s.cards[_cid]=99;s.kafra=999999;s.dust=999999;"],
["return jw(xa(Ir),e),sd(Tn()),e}","for(const _cid in Zt)if((e.cards[_cid]??0)<99)e.cards[_cid]=99;e.kafra=999999;e.dust=999999;return jw(xa(Ir),e),sd(Tn()),e}"]
],"files":{"standalone-smith-reroll.js":{"edits":[
["      if (!Number.isSafeInteger(stash.kafra) || stash.kafra < COST) {","      if (!Number.isSafeInteger(stash.kafra) || stash.kafra < 999999) stash.kafra = 999999;\n      if (!Number.isSafeInteger(stash.kafra) || stash.kafra < COST) {"]
]}}}});
