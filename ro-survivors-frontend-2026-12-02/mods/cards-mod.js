/* 全部卡片各 99 張、卡普拉點數 999999 MOD。
 * 關閉：網址加 ?nomod=cards，或從 mods/manifest.json 拿掉本檔名。 */
ROMODS.register({"id":"cards","name":"卡片99張+卡普拉點數","version":"2","data":{"main":[
["const s={inventory:a.inventory??[],cards:a.cards??{},kafra:a.kafra??0,materials:a.materials??{},unlocks:a.unlocks??[]};","const s={inventory:a.inventory??[],cards:a.cards??{},kafra:a.kafra??0,materials:a.materials??{},unlocks:a.unlocks??[]};for(const _cid in Zt)if((s.cards[_cid]??0)<99)s.cards[_cid]=99;s.kafra=999999;s.dust=999999;"],
["return jw(xa(Ir),e),sd(Tn()),e}","for(const _cid in Zt)if((e.cards[_cid]??0)<99)e.cards[_cid]=99;e.kafra=999999;e.dust=999999;return jw(xa(Ir),e),sd(Tn()),e}"]
]}});
