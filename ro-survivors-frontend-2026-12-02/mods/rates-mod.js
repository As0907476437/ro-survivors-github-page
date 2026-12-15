/* 機率全滿 MOD：聖物品質掉落 100%、精煉成功率 100%、活動扭蛋數量 9999、神祇開局可選（不用等 20 等）。
 * 關閉：網址加 ?nomod=rates，或從 mods/manifest.json 拿掉本檔名。 */
ROMODS.register({"id":"rates","name":"機率全滿","version":"1","data":{"main":[
["I5=[100,100,100,100,90,80,60,40,30,20]","I5=[100,100,100,100,100,100,100,100,100,100]"],
["rollGearQuality(minimum){","rollGearQuality(minimum){return 5;"],
["rollT3GearQuality(minimum){","rollT3GearQuality(minimum){return 5;"],
["return {balls:Fc.map(id=>materials[id]??0),frags:vi.map(id=>materials[id]??0),incense:materials[ku]??0};","return {balls:[9999,9999,9999],frags:vi.map(id=>materials[id]??0),incense:materials[ku]??0};"],
["const ballId=Fc[ball];","const ballId=Fc[ball];materials[ballId]=9999;"],
["get skillDeityOpen(){return!this.endless&&this.level>=Hu.level&&!this.runItems.skillDeity()}","get skillDeityOpen(){return!this.endless&&this.level>=1&&!this.runItems.skillDeity()}"]
]}});
