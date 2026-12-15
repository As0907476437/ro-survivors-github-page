/* 去除訪客標籤 MOD：名字後面不再顯示（訪客）。關閉：?nomod=noguest */
ROMODS.register({"id": "noguest", "name": "去除訪客標籤", "version": "1", "data": {"js": "setInterval(function(){document.querySelectorAll('.guest').forEach(function(e){e.classList.remove('guest');if(e.textContent)e.textContent=e.textContent.replace(/\\s*[（(]訪客[）)]\\s*/g,'');});},800);", "css": ".guest::after{content:none!important}"}});
