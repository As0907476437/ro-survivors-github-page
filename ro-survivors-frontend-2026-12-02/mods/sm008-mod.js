/* Sm008 寵物 MOD：獨一無二的寵物，不會從任何蛋或進化取得。
 * 忠誠加成：+600% 傷害、+100% 爆擊、+1000% 爆擊傷害、+60% 移動速度。親密度直接 1000/1000（忠誠）。
 * 關閉：網址加 ?nomod=sm008，或從 mods/manifest.json 拿掉本檔名。 */
ROMODS.register({"id":"sm008","name":"Sm008 寵物","version":"1","data":{"main":[
["if(isStandaloneGame())Ft(\"maya\",9149,void 0,[ML(3),xL(.08),Gv(8)],void 0,MAYA_PET);","if(isStandaloneGame())Ft(\"maya\",9149,void 0,[ML(3),xL(.08),Gv(8)],void 0,MAYA_PET);Ft(\"sm008\",9149,void 0,[wh(6),ar(1),gL(10),SE(.6)],void 0,{secret:!0,scale:.45,lines:t=>({start:[t('¡Vamos!','Let\\'s go!','走吧，我會跟緊你！','Vamos!','行こう！')],hurt:[t('¡Cuidado!','Careful!','小心，躲到我身後！','Cuidado!','気をつけて！')],streak:[t('¡Increíble!','Amazing!','哼，還不賴嘛！','Incrível!','すごい！')],death:[t('Volvamos…','Let\\'s head back…','先回去吧，明天再戰。','Vamos voltar…','帰ろう…')]})});"],
["function Aa(a){var e;return a===\"maya\"?d(\"Maya\"):((e=Xe[a])==null?void 0:e.name)??a}","function Aa(a){var e;return a===\"sm008\"?\"Sm008\":a===\"maya\"?d(\"Maya\"):((e=Xe[a])==null?void 0:e.name)??a}"],
["return{pets:(e==null?void 0:e.pets)??{}}","const _p=(e==null?void 0:e.pets)??{};if(!_p.sm008)_p.sm008={intimacy:1000,at:Date.now()};return{pets:_p}"]
]}});
