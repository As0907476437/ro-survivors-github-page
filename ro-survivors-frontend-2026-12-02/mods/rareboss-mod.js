/* 活動隱藏王必出現 MOD：活動關卡隱藏王 100% 出現。關閉：?nomod=rareboss */
ROMODS.register({"id": "rareboss", "name": "活動隱藏王必出現", "version": "1", "data": {"main": [["if(Math.random()<(incense?(xmas?XMAS_STOCKING.chance:$b.incenseChance):m.rare.chance))W.addRareBoss();", "W.addRareBoss();"]]}});
