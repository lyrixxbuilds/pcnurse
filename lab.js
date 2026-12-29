'use strict';
const tr=(ua,eng)=>en?eng:ua;
const desk=$('#desk'),sim=$('#sim'),bodyLab=$('#simBody'),splash=$('#splash');
let pageLab=0,modeLab=0,percent=0,scanTimer,bootTimer,accent=0,light=false;
function clockLab(){$('#dock time').textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}
clockLab();setInterval(clockLab,30000);
function optionsLab(labels,selected,attr){return labels.map((s,i)=>'<button '+attr+'="'+i+'" aria-pressed="'+(selected===i)+'">'+s+'</button>').join('')}
function redrawLab(){
 const pages=[tr('Огляд','Overview'),tr('Процеси','Processes'),tr('Діагностика','Diagnostics'),tr('Оверлей','Overlay'),tr('Тема','Theme')];
 const symbols=['dashboard','cpu','shield','game','gear'];
 $('#simTabs').innerHTML=optionsLab(pages.map((x,i)=>'<i>'+icon(symbols[i])+'</i>'+x),pageLab,'data-view');
 ['mini','maxi','quit'].forEach((id,i)=>{let txt=[tr('Згорнути','Minimize'),tr('Змінити розмір','Resize'),tr('Закрити','Close')][i];$('#'+id).setAttribute('aria-label',txt);$('#'+id).title=txt});
 let readings=[[16,9,41,4],[54,95,73,16],[82,64,89,72]][modeLab];
 let processNames=['Game.exe','Browser.exe','Render.exe','Windows'],loads=[[0,11,0,5],[42,6,0,6],[0,8,67,7]][modeLab];
 let title='<div class="labTop"><h3>'+pages[pageLab]+'</h3><small>● '+tr('Симуляція','Simulation')+'</small></div>';
 let modes='<div class="labRow">'+optionsLab([tr('Робота','Work'),tr('Гра','Game'),tr('Рендеринг','Rendering')],modeLab,'data-work')+'</div>';
 let content='';
 if(pageLab===0){
 content=modes+'<div class="labGrid">'+names.map((n,i)=>'<button data-detail="'+i+'" style="--tone:'+colors[i]+'"><span>'+n+'</span><b>'+readings[i]+'%</b>'+graph(i,'sim'+i).replace('<svg ','<svg style="height:'+(18+readings[i]*.55)+'%" ')+'</button>').join('')+'</div><p id="labTip">'+tr('Вибери картку, щоб побачити пояснення.','Select a card for details.')+'</p>';
 }else if(pageLab===1){
 content=modes+loads.map((v,i)=>({v,i})).sort((a,b)=>b.v-a.v).map(({v,i})=>'<div class="proc"><span>'+processNames[i]+'</span><meter min="0" max="100" value="'+v+'"></meter> CPU '+v+'%</div>').join('')+'<p>'+tr('Зміни сценарій і порівняй, який процес найбільше завантажує процесор.','Change the scenario and compare the busiest processes.')+'</p>';
 }else if(pageLab===2){
 content='<div class="scanLab"><div class="orb"><b></b></div><div><h4 role="status"></h4><p></p><button class="primary" id="testLab"></button></div></div>';
 }else if(pageLab===3){
 content='<div class="hudBox"><div id="miniHud"></div></div><div class="labRow">'+optionsLab(['CS2','Forza',tr('Мінімум','Minimal')],-1,'data-preset')+'</div><a class="jump" href="#studio">'+tr('Налаштувати показники й прозорість','Customize metrics and opacity')+' →</a>';
 }else{
 content='<p>'+tr('Колір акценту','Accent color')+'</p><div class="labRow">'+optionsLab([tr('Індиго','Indigo'),tr('М’ята','Mint'),tr('Орхідея','Orchid')],accent,'data-color')+'</div><div class="labRow">'+optionsLab([tr('Темна','Dark'),tr('Світла','Light')],+light,'data-theme')+'</div><div class="sampleLab">'+icon('pulse')+' PC’Nurse <b>96%</b></div><p>'+tr('Тема змінюється тільки в демо.','This theme applies only to the demo.')+'</p>';
 }
 bodyLab.innerHTML=title+content;bodyLab.scrollTop=0;
 sim.style.setProperty('--accent',['#5365dc','#027768','#9746bc'][accent]);sim.classList.toggle('paper',light);
 scanView(); syncMini();
}
function scanView(){
 if(!$('#testLab'))return;
 let stages=[tr('Демо готове','Ready to simulate'),tr('Системні файли','System files'),tr('Драйвери','Drivers'),tr('Автозапуск','Startup'),tr('Демо завершено','Simulation complete')];
 $('.orb').style.setProperty('--progress',percent+'%');$('.orb b').textContent=percent+'%';
 $('.scanLab h4').textContent=stages[percent===100?4:scanTimer?1+Math.floor(percent/34):0];
 $('.scanLab p').textContent=percent===100?tr('У прикладі 3 програми запускаються разом із Windows. Переглянь їх у розділі «Автозапуск».','In this example 3 apps start with Windows. Review them in Startup.'):tr('Приклад перевірки на віртуальному ПК.','A simulated check on the virtual PC.');
 $('#testLab').textContent=scanTimer?tr('Зупинити','Stop'):percent===100?tr('Повторити','Repeat'):tr('Запустити перевірку','Run check');
}
function stopLab(){clearInterval(scanTimer);scanTimer=null}
function syncMini(){let m=$('#miniHud');if(!m)return;m.innerHTML=$('#hud').innerHTML;m.style.background=$('#hud').style.background;m.style.marginLeft=right?'auto':'0'}
function preset(i){
 let p=[[0,1,2,5],[0,1,3,4,5],[0]][i];
 picked.forEach((_,j)=>picked[j]=p.includes(j));right=i===1;$('#alpha').value=[75,60,45][i];renderHud();syncMini();
 document.querySelectorAll('[data-preset],#presets button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.preset===i))
}
document.querySelectorAll('#presets button').forEach((b,i)=>{b.dataset.preset=i;b.onclick=()=>preset(i)});
function customHud(){syncMini();document.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed','false'))}
$('#picks').addEventListener('click',customHud);$('#pos').addEventListener('click',customHud);$('#alpha').addEventListener('input',customHud);
function openLab(){
 if(!sim.hidden)return;
 const wasMin=desk.classList.contains('minimized');
 desk.classList.remove('minimized');$('#welcome').hidden=true;$('#shortcut').hidden=true;sim.hidden=false;redrawLab();
 splash.hidden=wasMin||still;
 bootTimer=setTimeout(()=>{splash.hidden=true;bodyLab.focus({preventScroll:true})},splash.hidden?0:1000);
}
function closeLab(minimize){
 clearTimeout(bootTimer);splash.hidden=true;sim.hidden=true;$('#shortcut').hidden=false;desk.classList.toggle('minimized',minimize);
 if(!minimize){stopLab();percent=pageLab=modeLab=0;sim.classList.remove('large');$('#welcome').hidden=false}
 $(minimize?'#task':'#boot').focus({preventScroll:true})
}
$('#shortcut').onclick=$('#boot').onclick=openLab;
$('#task').onclick=()=>sim.hidden?openLab():closeLab(true);
$('#mini').onclick=()=>closeLab(true);$('#quit').onclick=()=>closeLab(false);
$('#maxi').onclick=()=>sim.classList.toggle('large');
desk.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sim.hidden)closeLab(true)});
sim.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;let d=b.dataset;
 if(b.id==='testLab'){
  if(scanTimer){stopLab();percent=0}else{percent=0;scanTimer=setInterval(()=>{percent+=2;if(percent>=100)stopLab();scanView()},90)}scanView();return;
 }
 if('detail' in d){$('#labTip').textContent=messages[+d.detail][+en];return}
 if('preset' in d){preset(+d.preset);return}
 if('view' in d)pageLab=+d.view;else if('work' in d)modeLab=+d.work;else if('color' in d)accent=+d.color;else if('theme' in d)light=!!+d.theme;else return;
 let sel='[data-'+Object.keys(d)[0]+'="'+Object.values(d)[0]+'"]';
 redrawLab();sim.querySelector(sel)?.focus({preventScroll:true});
});
$('#motion').addEventListener('click',()=>{if(still)splash.hidden=true});
$('#lang').addEventListener('click',()=>{if(!sim.hidden)redrawLab()});
redrawLab();