/* 全地圖開放 MOD。關閉：?nomod=maps
   v2：移除蟻后副本強制單人出發補丁。該補丁繞過世界王活動的
   armWorldBossRun，進場變成本機版（蟻后 2 分鐘才出、不計活動點），
   活動未開放時也能硬進。原版活動開放時本來就可單人出發。 */
ROMODS.register({"id": "maps", "name": "全地圖開放", "version": "2", "data": {"main": [["return{needMvp:i,mvpOk:r,gsOk:l,jobOk:c,unlocked:r&&l&&c,cleared:Xm(n,s.mvp.id),storyOk:u,closed:h}", "return{needMvp:i,mvpOk:!0,gsOk:!0,jobOk:!0,unlocked:!0,cleared:Xm(n,s.mvp.id),storyOk:!0,closed:!1}"]]}});
