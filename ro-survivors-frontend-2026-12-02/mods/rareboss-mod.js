/* 活動隱藏王必出現 MOD v2：活動關卡隱藏王 100% 出現（2.17.1 上游加 festival 分支，錨點同步）。關閉：?nomod=rareboss */
ROMODS.register({"id": "rareboss", "name": "活動隱藏王必出現", "version": "2", "data": {"main": [["if(Math.random()<(incense?(festival?festival.charm.chance:xmas?XMAS_STOCKING.chance:$b.incenseChance):m.rare.chance))W.addRareBoss();", "W.addRareBoss();"]]}});
