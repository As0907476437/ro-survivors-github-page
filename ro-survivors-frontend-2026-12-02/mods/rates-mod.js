/* 機率全滿 MOD：聖物品質掉落 100%、精煉成功率 100%、活動扭蛋數量 9999、神祇開局可選、隨時可更改（不用等 20 等）。
 * 關閉：網址加 ?nomod=rates，或從 mods/manifest.json 拿掉本檔名。 */
ROMODS.register({"id":"rates","name":"機率全滿","version":"1","data":{"main":[
["I5=[100,100,100,100,90,80,60,40,30,20]","I5=[100,100,100,100,100,100,100,100,100,100]"],
["rollGearQuality(minimum){","rollGearQuality(minimum){return 5;"],
["rollT3GearQuality(minimum){","rollT3GearQuality(minimum){return 5;"],
["return {balls:Fc.map(id=>materials[id]??0),frags:vi.map(id=>materials[id]??0),incense:materials[ku]??0};","return {balls:[9999,9999,9999],frags:vi.map(id=>materials[id]??0),incense:materials[ku]??0};"],
["const ballId=Fc[ball];","const ballId=Fc[ball];materials[ballId]=9999;"],
["get skillDeityOpen(){return!this.endless&&this.level>=Hu.level&&!this.runItems.skillDeity()}","get skillDeityOpen(){return!this.endless&&this.level>=1}"]
,
["askSkillDeity(){return!this.needsSkillDeity()||(","askSkillDeity(){return this.runItems.skillDeity()?!1:!this.needsSkillDeity()||("],
["return s?`<div class=\"run-slot ${Ue[s.quality].cls}\" data-item=\"${e}\"><img src=\"${Li(e,s.item,a)}\"><span class=\"lvl\">+${s.vals.length-1}</span></div>`","return s?`<div class=\"run-slot ${Ue[s.quality].cls}\" ${e===\"skill\"?'data-pick-deity title=\"更改神祇\"':`data-item=\"${e}\"`}><img src=\"${Li(e,s.item,a)}\"><span class=\"lvl\">+${s.vals.length-1}</span></div>`"],
["skillDeitySkills(){const e=this.weapons.filter(t=>t.id!==this.basicAttack&&fu(t.id)&&!this.coldClone(t.id)).map(t=>t.id);return this.basicAttack&&Tj(this.basicAttack)&&e.push(this.basicAttack),e}","skillDeitySkills(){const e=VE(this.classDef.id,this.loadout.learned).map(t=>t.id).filter(t=>fu(t));return this.basicAttack&&Tj(this.basicAttack)&&!e.includes(this.basicAttack)&&e.push(this.basicAttack),e}"]
]}});
