/* 寵物蛋掉率100% MOD。關閉：?nomod=egg */
ROMODS.register({"id": "egg", "name": "寵物蛋掉率100%", "version": "2", "data": {"main": [["function un(a){return a?.01:.001}", "function un(a){return 1}"], ["(h.fixedEggChance == null ? ge()<un(!!e.def.boss)*c : ge() < h.fixedEggChance)", "ge() < 1"], ["Math.round(pet.fixedEggChance * 100)", "100"]]}});
