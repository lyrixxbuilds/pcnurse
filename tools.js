'use strict';
const portal=$('#toolDialog'),mainTool=$('#toolMain');
let opened=-1,sessionLab=0,activeNet,statsLab;
const labels=()=>[
 ['cpu',tr('Сумісність','Compatibility'),tr('Що доступно на твоєму ПК','Check features for your hardware')],
 ['pulse',tr('Тест мережі','Speed test'),tr('Затримка, прийом та віддача','Latency, download and upload')],
 ['check',tr('Здоров’я ПК','PC health quiz'),tr('План дій за п’ятьма відповідями','Five questions for a tailored plan')],
 ['game',tr('Профілі ігор','Game presets'),tr('CS2, Forza і мінімальна панель','CS2, Forza and minimal HUD')],
 ['gear',tr('Студія тем','Theme studio'),tr('Світла й темна тема у Playground','Light and dark Playground themes')],
 ['dashboard',tr('Плани розвитку','Roadmap'),tr('Обери наступну функцію','Vote for the next feature')],
 ['shield',tr('Центр допомоги','Support center'),tr('Інструкції та коди помилок','Guides and error codes')],
 ['key',tr('Мій ключ','License center'),tr('Перевір доступ до завантажень','Check your download access')],
 ['cpu',tr('Повідомити про збій','Report a bug'),tr('Надішли опис автору','Send a report to the developer')],
 ['pulse','PC’Nurse AI',tr('Запитай про проблему з ПК','Ask about a PC issue')],
 ['download',tr('Історія версій','Changelog'),tr('Зміни та попередні випуски','Changes and previous releases')]
];
function toolMenu(){
 $('#toolGrid').innerHTML=labels().map(([i,t,d],n)=>'<button data-tool="'+n+'"><i>'+icon(i)+'</i><span><strong>'+t+'</strong><small>'+d+'</small></span><i>'+icon('arrow')+'</i></button>').join('');
 $('#dismiss').setAttribute('aria-label',tr('Закрити','Close'));
 $('#oldDownload').href=access+'/?package=legacy&lang='+root.lang;
}
async function fetchStats(){
 const r=await fetch(access+'/stats',{cache:'no-store',signal:AbortSignal.timeout(9000)});
 if(!r.ok)throw Error();statsLab=await r.json();
 $('#dlCount').textContent=statsLab.downloads;$('#verCount').textContent=statsLab.archive?2:1;
 $('#oldDownload').hidden=!statsLab.archive;return statsLab;
}
async function refreshStats(){
 $('#reloadStats').disabled=true;
 try{await fetchStats()}catch{$('#dlCount').textContent='—';$('#verCount').textContent='—'}finally{$('#reloadStats').disabled=false}
}
const getHelp=()=>[
 ['401 github pat token токен ключ авторизація авторизац sign in пароль invalid',tr('GitHub повертає 401','GitHub returns 401'),tr('У PC’Nurse 4.2.5 вибери «Оновлення» → «Створити токен на GitHub». Вибери лише lyrixxbuilds/Pisenurus і Contents → Read-only. Встав токен у програму. Для оновлення через сайт потрібен окремий ключ PCN-.','In 4.2.5 open Updates → Create a GitHub token. Choose only lyrixxbuilds/Pisenurus and Contents → Read-only. Enter the token in the app. Site downloads use a separate PCN- key.')],
 ['fps фпс кадр гра game cs2 оверлей overlay presentmon лічильник',tr('Немає FPS в оверлеї','No FPS in the overlay'),tr('У розділі «Оверлей» увімкни FPS, перевір стан PresentMon і вибери процес гри. Спробуй віконний режим без рамки. Якщо гра обмежує оверлей, не вимикай античіт.','Enable FPS in Overlay, check PresentMon and select the game process. Try borderless mode. Leave anti-cheat enabled if the game restricts overlays.')],
 ['drivers драйвер графіка gpu відео nvidia amd intel update',tr('Як підібрати драйвер','Find the correct driver'),tr('Відкрий «Драйвери» → «Як оновити драйвер відеокарти?». Звір модель GPU й версію Windows. Для ноутбука почни зі сторінки підтримки його виробника.','Open Drivers → How to update a GPU driver. Match the GPU and Windows version. For laptops start with the notebook manufacturer’s support page.')],
 ['ram memory chrome озу пам’ять памяті пам’яті пам лаги lag зависає зависання гальмує',tr('Бракує пам’яті','Running low on memory'),tr('Відкрий «Процеси» під час уповільнення, відсортуй за пам’яттю. Збережи роботу й закрий невикористані вкладки або програми. Порівняй доступну пам’ять за хвилину.','Open Processes during the slowdown and sort by memory. Save work and close unused tabs or apps. Compare available memory a minute later.')],
 ['fan fans вентилятори вентилятор температура гріється шум overheating hot cooling тепло тротлінг',tr('Температура й вентилятори','Temperatures and fans'),tr('Перевір оберти у «Вентиляторах». Якщо повзунок відсутній, драйвер може підтримувати лише читання. Зупини гру при перегріванні й перевір, чи відкриті вентиляційні отвори.','Check RPM in Fans. Missing sliders may indicate read-only support. Stop gaming if the device overheats and check the vents.')],
 ['zip setup update install інсталятор архів встановити оновити завантажити 403',tr('Як відкрити ZIP','How to use the ZIP'),tr('Звір файл у розділі завантажень. Запусти PCNurse-Setup.exe. Для PCNurse-Update.zip вибери «Оновлення» → «З файлу» без розпакування. Ключ сайту перевіряється у «Мій ключ».','Check the file in Downloads. Run PCNurse-Setup.exe. For PCNurse-Update.zip use Updates → From file without extracting. Check your website key in License center.')],
 ['network internet ping wifi інтернет пінг мережа швидкість wi-fi',tr('Високий пінг','High ping'),tr('Призупини великі завантаження, повтори тест поряд із роутером і через кабель. Порівняй затримку до одного сервера в однакових умовах.','Pause large downloads, repeat near the router and over Ethernet. Compare latency to the same server under similar conditions.')],
 ['startup slow boot автозапуск повільно запуск вмикається',tr('Повільний запуск Windows','Slow Windows startup'),tr('У «Автозапуску» запиши поточні параметри. Залиш захист і потрібні драйвери. Вимкни одну необов’язкову програму й порівняй наступний вхід.','Record your Startup settings. Keep protection and required drivers enabled. Turn off one optional app and compare your next sign-in.')]
];
function support(ai){
 const guide=getHelp();
 mainTool.innerHTML='<p>'+(ai?tr('Локальна модель зіставляє слова з темами довідки. Працює без надсилання тексту. Не вводь ключі чи особисті дані.','A local model matches words to help topics. Your text stays here. Keep keys and personal data out.'):tr('Пошук за темою або кодом помилки','Search by topic or error code'))+'</p><form id="question"><input maxlength="300" aria-label="'+tr('Запитання','Question')+'" placeholder="'+tr('Наприклад, чому не видно FPS?','Why is FPS missing?')+'"><button class="primary">'+tr('Знайти','Search')+'</button></form><div id="answers" aria-live="polite"></div>';
 const tokenize=s=>s.toLowerCase().match(/[\p{L}\d]+/gu)?.filter(x=>x.length>1)||[];
 const corpus=guide.map(g=>tokenize(g.join(' ')));
 const weights=new Map([...new Set(corpus.flat())].map(k=>[k,1+Math.log((guide.length+1)/(1+corpus.filter(doc=>doc.includes(k)).length))]));
 function vector(words){let v=new Map();for(let k of words){if(!weights.has(k)&&k.length>=4)k=[...weights.keys()].find(x=>x.startsWith(k.slice(0,Math.max(4,k.length-2))))||k;if(weights.has(k))v.set(k,weights.get(k)+(v.get(k)||0))}
 let norm=Math.hypot(...v.values())||1;return new Map([...v].map(([k,v])=>[k,v/norm]))}
 let vectors=corpus.map(vector);
 function search(){
 const q=$('#question input').value.trim(),vec=vector(tokenize(q));
 let matches=guide.map((g,i)=>({g,score:[...vec].reduce((sum,[k,v])=>sum+v*(vectors[i].get(k)||0),0)})).filter(m=>!q||m.score>0).sort((a,b)=>b.score-a.score);
 if(ai&&q)matches=matches.slice(0,2);
 $('#answers').innerHTML=matches.map(({g},i)=>'<details '+(q&&i===0?'open':'')+'><summary>'+g[1]+'</summary><p>'+g[2]+'</p></details>').join('')||tr('Збігів немає. Уточни назву функції або код.','No matching guide. Try a feature name or code.')
 }
 $('#question').onsubmit=e=>{e.preventDefault();search()};if(!ai)$('#question input').oninput=search;search();
}
function quiz(compat){
 const questions=compat?[
 [tr('Система','System'),['Windows 11 x64','Windows 10 x64',tr('Інша або невідома','Other or unknown')]],
 [tr('Пристрій','Device'),['ASUS ROG',tr('Інший ноутбук','Other laptop'),tr('Настільний ПК','Desktop')]],
 [tr('Графіка','Graphics'),['NVIDIA','AMD','Intel',tr('Невідомо','Unknown')]],
 ['.NET Framework 4.8+', [tr('Є','Installed'),tr('Не знаю','Unknown')]]
 ]:[tr('Повільний запуск?','Slow startup?'),tr('Зависання з багатьма вкладками?','Freezes with many tabs?'),tr('Перегрівання або шум?','Overheating or noise?'),tr('Не видно FPS?','Missing FPS?'),tr('Високий пінг?','High ping?')].map(t=>[t,[tr('Ні','No'),tr('Так','Yes')]]);
 mainTool.innerHTML='<p>'+tr('Оцінка за твоїми відповідями. Сайт не сканує пристрій.','Estimate based on your answers. No hardware scan.')+'</p><form id="questions">'+questions.map(([q,opts])=>'<label>'+q+'<select required><option value="">—</option>'+opts.map((o,i)=>'<option value="'+i+'">'+o+'</option>').join('')+'</select></label>').join('')+'<button class="primary">'+tr('Отримати рекомендації','See recommendations')+'</button></form><div id="plan" role="status"></div>';
 $('#questions').onsubmit=e=>{
 e.preventDefault();let v=[...e.target.querySelectorAll('select')].map(s=>+s.value);
 let recommendations=compat?[v[0]===2?tr('Потрібна Windows 10 або 11 x64. Сумісність не підтверджено.','Requires Windows 10/11 x64. Compatibility unconfirmed.'):tr('Версія Windows відповідає вимогам.','Windows version meets requirements.'),v[3]?tr('Перевір наявність .NET Framework 4.8.','Verify .NET Framework 4.8 is installed.'):'✓ .NET Framework',!v[0]&&!v[1]?tr('Доступна перевірка каталогу ASUS ROG для окремих моделей.','ASUS ROG driver lookup is available for selected models.'):tr('Драйвери можна перевірити за локальним INF.','Use local INF matching for drivers.'),v[2]<2?tr('Керування вентиляторами залежить від API драйвера. Перевір вкладку «Вентилятори».','Fan control depends on driver support. Check Fans in the app.'):tr('Ручне керування вентиляторами не підтверджено.','Manual fan control is unconfirmed.')]:[7,3,4,1,6].filter((_,i)=>v[i]).map(n=>getHelp()[n][2]);
 $('#plan').innerHTML=recommendations.map(t=>'<p>'+t+'</p>').join('')||tr('Скарг немає. Запиши базові показники в «Огляді» для порівняння.','No issues reported. Record a baseline in Overview for later comparison.');$('#plan').scrollIntoView({block:'nearest'})
 }
}
function speed(){
 mainTool.innerHTML='<p>'+tr('Вимірювання до Cloudflare через HTTPS. До 12 МіБ трафіку за тест. На швидких лініях короткий тест може занижувати результат.','HTTPS to Cloudflare. Up to 12 MiB per run. Short transfers can underestimate fast connections.')+'</p><div class="speed"><svg viewBox="0 0 310 164"><path d="M15 152A140 140 0 0 1 295 152"/><path id="green" pathLength="1" d="M15 152A140 140 0 0 1 295 152"/></svg><b id="rate">—</b><small>'+tr('Мбіт/с','Mbps')+'</small></div><div class="labRow"><button class="primary" id="runSpeed">'+tr('Почати','Start')+'</button><button id="halt" disabled>'+tr('Зупинити','Stop')+'</button></div><p role="status" id="netState"></p><div id="results"></div>';
 const out=$('#netState'),run=$('#runSpeed'),halt=$('#halt'),green=$('#green'),rate=$('#rate'),results=$('#results');
 halt.onclick=()=>activeNet?.abort();
 run.onclick=async()=>{
  const c=activeNet=new AbortController(),timeout=setTimeout(()=>c.abort('timeout'),45000);run.disabled=true;halt.disabled=false;results.textContent='';rate.textContent='—';green.style.strokeDashoffset=1;
  try{
   async function req(mode,size){
    let start=performance.now();
    const r=await fetch(access+'/probe?'+(mode===0?'ping=1&':'')+'v='+Math.random(),{method:mode===2?'POST':'GET',body:mode===2?new Uint8Array(size):undefined,signal:c.signal,cache:'no-store',credentials:'omit'});
    if(!r.ok)throw Error();
    const bytes=mode===2?Number(await r.text()):(await r.arrayBuffer()).byteLength;
    if(bytes!==size)throw Error();return performance.now()-start;
   }
   out.textContent=tr('Вимірюю затримку…','Measuring latency…');
   let times=[];await req(0,1);for(let i=0;i<5;i++)times.push(await req(0,1));
   results.textContent=tr('Затримка HTTPS','HTTPS latency')+' · '+Math.round(times.sort((a,b)=>a-b)[2])+' ms';
   for(const mode of [1,2]){
    let sum=0,mb=0,label=mode===1?tr('Завантаження','Download'):tr('Віддача','Upload');
    out.textContent=label+'…';
    for(let i=1;i<=6;i++){
     sum+=await req(mode,1048576);mb=8*1048576*i/1000/sum;
     rate.textContent=mb.toFixed(1);green.style.strokeDashoffset=1-Math.min(1,Math.log10(1+mb)/3);
     if(sum>3500)break
    }
    results.textContent+=' · '+label+' '+mb.toFixed(1)+' '+tr('Мбіт/с','Mbps');
   }
   out.textContent=tr('Готово','Complete');
  }catch{out.textContent=c.signal.aborted&&c.signal.reason!=='timeout'?tr('Зупинено','Stopped'):tr('Не вдалося завершити тест. Перевір мережу.','Test failed. Check your connection.')}
  finally{clearTimeout(timeout);if(c===activeNet)activeNet=null;run.disabled=false;halt.disabled=true}
 }
}
function community(type){
 const action=['vote','status','bug'][type];
 const topics=[tr('Перенесення теми з сайту в програму','Import web themes into the app'),tr('Порівняння двох звітів ПК','Compare two PC reports'),tr('Профілі оверлею від спільноти','Community HUD profiles')];
 const intro=[tr('Один голос на ключ сайту. Повторний вибір змінить голос. Це пропозиції без визначеної дати випуску.','One vote per site key. Vote again to change it. These ideas have no scheduled date.'),tr('Перевірка доступу до файлів без завантаження.','Check your access without downloading.'),tr('Опиши помилку й кроки для повторення. Текст побачить власник сайту. Без імен, посилань, ключів чи журналів. Видалення після закриття звернення або приблизно через 30 днів.','Describe the problem and reproduction steps. The site owner can read your report. Omit names, links, keys and logs. Reports are deleted when closed or after about 30 days.')][type];
 mainTool.innerHTML='<p>'+intro+'</p><form id="sendLab" autocomplete="off">'+(type===0?topics.map((t,i)=>'<label class="ballot"><input type="radio" required name="idea" value="'+i+'">'+t+'<output>—</output></label>').join(''):type===2?'<textarea required name="body" minlength="12" maxlength="600" placeholder="'+tr('Опис, 12–600 символів','Description, 12–600 characters')+'" aria-label="'+tr('Опис','Description')+'"></textarea>':'')+'<label>'+tr('Ключ сайту PCN- · без токенів GitHub','PCN- website key only · no GitHub tokens')+'<input required type="password" name="key" autocomplete="off" placeholder="PCN-…" maxlength="36" pattern="[Pp][Cc][Nn]-[a-fA-F0-9]{32}"></label><small>'+tr('Ключ перевіряє сервіс PC’Nurse на Cloudflare.','The PC’Nurse service on Cloudflare checks the key.')+'</small><button class="primary">'+[tr('Голосувати','Vote'),tr('Перевірити','Check'),tr('Надіслати звіт','Send report')][type]+'</button></form><p role="status" id="response"></p>';
 const f=$('#sendLab'),msg=$('#response'),submit=f.querySelector('button');
 async function votes(){try{let data=await fetchStats();f.querySelectorAll('output').forEach((o,i)=>o.textContent=data.votes.find(v=>v.idea===i)?.n||0)}catch{}}
 if(type===0)votes();
 f.onsubmit=async e=>{
  e.preventDefault();if(submit.disabled)return;submit.disabled=true;
  let form=new URLSearchParams(new FormData(f));form.set('op',action);f.elements.key.value='';msg.textContent='…';
  try{
   const r=await fetch(access+'/community',{method:'POST',body:form,credentials:'omit',redirect:'error',signal:AbortSignal.timeout(15000)});
   if(!r.ok){msg.textContent=r.status===403?tr('Ключ неактивний або не підходить.','Inactive or invalid key.'):r.status===429?tr('Ліміт спроб. Повтори пізніше.','Rate limit. Try later.'):tr('Перевір формат ключа або прибери посилання й приватні дані.','Check your key or remove links and personal data.');return}
   const res=await r.json();
   msg.textContent=type===0?tr('Голос збережено','Vote recorded'):type===1?tr('Активний · Видано ','Active · Issued ')+new Date(res.issued).toLocaleDateString(root.lang)+' · ↓ × '+res.hits:tr('Звернення прийнято · #','Report received · #')+res.id;
   if(type===0)votes();if(type===2)f.reset()
  }catch{msg.textContent=tr('Сервіс недоступний. Спробуй пізніше.','Service unavailable. Try later.')}finally{submit.disabled=false}
 };
}
function historyLab(){
 const rows=[['4.2.5',tr('Lite додає 3 профілі оформлення, історію за 7 днів і щотижневі звіти. Pro розширює історію до 90 днів і додає порівняння, аналіз FPS, Gaming Optimizer, AI та хмарну копію оформлення.','Lite adds three appearance presets, seven days of history and weekly reports. Pro extends history to 90 days and adds comparisons, FPS analysis, Gaming Optimizer, AI and cloud appearance backup.')],['4.2.3',tr('Додано діагностику PresentMon, тест мережі, керування BitLocker, пошук у бічному меню й перевірку доступу до lyrixxbuilds/Pisenurus.','PresentMon diagnostics, speed test, BitLocker, sidebar search and lyrixxbuilds/Pisenurus access checks.')],['4.2.2',tr('Черга драйверів без перезапуску програми, результати сеансу та одна необов’язкова точка відновлення.','Driver queue without app restarts, session results and an optional restore point.')],['4.2.1',tr('Оновлений список температур, пошук огляду та виправлення наборів програм.','Temperature table, overview search and fixes for software packs.')],['3.3.3',tr('Анімації карток, індикатора стану та ігрових профілів.','Animated cards, health indicator and gaming profiles.')]];
 mainTool.innerHTML=rows.map(([v,t],i)=>'<details '+(!i?'open':'')+'><summary>PC’Nurse '+v+'</summary><p>'+t+'</p></details>').join('')+'<a class="primary" href="#updates">'+tr('До завантажень','Go to downloads')+'</a>';
 mainTool.querySelector('a').onclick=()=>portal.close()
}
function showTool(n){
 if(n===3||n===4){
  if(n===3){location.hash='studio';$('#studio').scrollIntoView();return}
  pageLab=4;if(sim.hidden)openLab();else redrawLab();desk.scrollIntoView({block:'center'});return;
 }
 opened=n;$('#toolName').textContent=labels()[n][1];
 if(n===0||n===2)quiz(n===0);if(n===1)speed();if(n===5)community(0);if(n===6)support(false);if(n===9)startChat();
 if(n===7||n===8)community(n-6);if(n===10)historyLab();
 portal.showModal();portal.scrollTop=0;
}
portal.addEventListener('close',()=>{activeNet?.abort();mainTool.replaceChildren();opened=-1});
$('#dismiss').onclick=()=>portal.close();
$('#toolGrid').onclick=e=>{let b=e.target.closest('[data-tool]');if(b)showTool(+b.dataset.tool)};
$('#historyOpen').onclick=()=>showTool(10);
$('#lang').addEventListener('click',toolMenu);
$('#reloadStats').onclick=refreshStats;
toolMenu();refreshStats();
const shots=[16,26,8,21,15,11],zoom=$('#zoom');
let currentShot=0;
function shotName(n){return [tr('Налаштування та підписка','Settings and subscription'),tr('Персоналізація','Appearance'),tr('Оверлей','Overlay'),tr('Мережа','Network'),tr('Каталог програм','Software Hub'),tr('Перевірка системи','Scan & repair')][n]}
function imgPath(n){return root.lang+'-'+shots[n]+'.png?v=425release1'}
function switchShot(n){
 currentShot=(n+shots.length)%shots.length;
 $('#shotIndex').textContent=(currentShot+1)+' / '+shots.length;
 $('#shotTitle').textContent=shotName(currentShot);
 $('#largeShot').src=imgPath(currentShot);$('#largeShot').alt='PC’Nurse · '+shotName(currentShot)
}
function showShots(){
 $('#shots').innerHTML=shots.map((s,i)=>'<button data-shot="'+i+'"><img width="1207" height="688" loading="lazy" alt="" src="'+imgPath(i)+'"><span>'+shotName(i)+'<small aria-hidden="true">↗</small></span></button>').join('');
 $('#closeShot').setAttribute('aria-label',tr('Закрити','Close'));
 $('#prevShot').setAttribute('aria-label',tr('Попередній','Previous'));
 $('#nextShot').setAttribute('aria-label',tr('Наступний','Next'));
 if(zoom.open)switchShot(currentShot);else $('#largeShot').removeAttribute('src')
}
$('#shots').addEventListener('click',e=>{let button=e.target.closest('[data-shot]');if(button){switchShot(+button.dataset.shot);zoom.showModal()}});
$('#prevShot').onclick=()=>switchShot(currentShot-1);$('#nextShot').onclick=()=>switchShot(currentShot+1);
$('#closeShot').onclick=()=>zoom.close();
zoom.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();switchShot(currentShot+(e.key==='ArrowLeft'?-1:1))}};
let touchStart;
zoom.ontouchstart=e=>{touchStart=e.touches.length===1?e.touches[0].clientX:null};
zoom.ontouchend=e=>{if(touchStart!=null&&e.changedTouches.length===1&&Math.abs(e.changedTouches[0].clientX-touchStart)>65)switchShot(currentShot+(e.changedTouches[0].clientX<touchStart?1:-1));touchStart=null};
$('#lang').addEventListener('click',showShots);showShots();

const nurseEndpoint='https://pcnurse-ai.pcnurse-access.workers.dev/';
let nursePlan='free',nurseBadge=null;
try{nurseBadge=JSON.parse(localStorage.nurseTest||'null')}catch{}
async function nursePost(route,data,signal=AbortSignal.timeout(18000)){
 const r=await fetch(nurseEndpoint+route,{method:'POST',credentials:'omit',redirect:'error',signal,
 headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(data)});
 const v=await r.json();if(!r.ok)throw Error(v.error);return v
}
function drawPlans(){
 const box=$('#plans');
 const plans=[
 ['free','Free','0',4,[
 tr('Моніторинг CPU, GPU, пам’яті й температур','CPU, GPU, memory and temperature monitoring'),
 tr('Діагностика й відновлення Windows','Windows diagnostics and repair'),
 tr('Драйвери, очищення диска й автозапуск','Drivers, disk cleanup and startup control'),
 tr('Ігровий оверлей і каталог програм','Gaming overlay and Software Hub'),
 tr('Покрокова допомога AI й локальна довідка','Guided AI support and local help')]],
 ['lite','Lite','1.99',10,[
 tr('Усе з Free','Everything in Free'),
 tr('3 профілі оформлення з можливістю повернути попередній вигляд','3 appearance presets with undo'),
 tr('Історія за 7 днів із записом раз на хвилину','7 days of history with one sample per minute'),
 tr('Експорт до 60 останніх вимірювань у HTML','HTML export of up to 60 recent samples'),
 tr('Автоматичний щотижневий HTML-звіт','Automatic weekly HTML reports'),
 tr('Звіт AI про симптоми та наступні кроки в чаті','AI symptom report and next steps in chat')]],
 ['pro','Pro','2.99',20,[
 tr('Усе з Lite та історія за 90 днів','Everything in Lite and 90 days of history'),
 tr('Порівняння двох серій по 10 вимірювань','Compare two sets of 10 readings'),
 tr('Gaming Optimizer із порадами за навантаженням','Gaming Optimizer with load-based tips'),
 tr('Аналіз падіння FPS та ознак тротлінгу','FPS drop and possible throttling analysis'),
 tr('AI-аналіз показників у програмі та план тестування FPS у чаті','In-app AI sensor analysis and an FPS test plan in chat'),
 tr('Хмарне збереження й відновлення оформлення вручну','Manual cloud backup and restore for appearance settings')]]];
 box.innerHTML='<div class="overline">PC’Nurse 4.2.5 · Windows + AI</div><h2>'+tr('Тарифи PC’Nurse','PC’Nurse plans')+'</h2><p>'+tr('Для завантаження потрібен окремий ключ. Він не активує тариф. Оплата поки вимкнена.','Downloads require a separate key. It does not activate a plan. Payments are currently disabled.')+'</p><div class="nPlans">'+plans.map(([id,name,cost,count,features])=>'<article><strong>'+name+'</strong><h3>$'+cost+' <small>USD / '+tr('міс.','mo')+'</small></h3><b>'+tr('Запитів до AI на добу · ','Daily AI requests · ')+count+'</b><ul class="nFeatureList">'+features.map(item=>'<li>'+item+'</li>').join('')+'</ul><button data-nplan="'+id+'">'+(id==='free'||nursePlan===id?tr('Відкрити чат','Open chat'):tr('Тестувати ','Try ')+name)+' '+icon('arrow')+'</button></article>').join('')+'</div><small>'+tr('Ліміт AI залежить від IP-адреси. До 4 запитів за хвилину з однієї адреси, до 40 на добу для всього сервісу. Лічильник обнуляється о 00:00 UTC.','AI limits apply per IP. Up to 4 requests per minute per IP and 40 per day across the service. Resets at 00:00 UTC.')+'</small><p id="planMsg" role="status"></p>';
 const desktop=document.createElement('details');
 desktop.className='nPlanGuide';
 desktop.innerHTML='<summary>'+tr('Як працюють історія, звіти й аналіз FPS?','How do history, reports and FPS analysis work?')+'</summary><p>'+tr('У «Налаштування → Підписка» ввімкни історію та щотижневі звіти. Заміри записуються локально під час моніторингу. Звіт за минулий тиждень з’явиться під час першого запису після неділі, якщо є дані.','In Settings → Subscription, enable history and weekly reports. Samples are recorded locally while monitoring. If data is available, the previous week’s report is generated at the first recording after Sunday.')+'</p><p>'+tr('Для вимірювання FPS увімкни оверлей із PresentMon. Аналіз залежить від датчиків і показує можливі причини. AI отримує зведені дані лише після підтвердження. Хмарна копія охоплює тільки оформлення.','Enable the overlay with PresentMon to measure FPS. Analysis depends on available sensors and suggests possible causes. AI receives a summary only after confirmation. Cloud backup covers appearance only.')+'</p>';
 box.append(desktop);
 if(nursePlan!=='free'){
 const pair=document.createElement('button');pair.className='primary';pair.textContent=tr('Підключити ПК','Link PC');box.append(pair);
 pair.onclick=async()=>{
 pair.disabled=true;const msg=$('#planMsg');
 try{
 const result=await nursePost('pair',{badge:nurseBadge});
 msg.textContent=tr('Налаштування → Підписка. Не передавай код іншим. Діє 5 хвилин. ','Settings → Subscription. Never share this code. Expires in 5 minutes. ');
 const field=document.createElement('input');field.readOnly=true;field.value=result.code;field.onclick=()=>field.select();msg.append(field);field.select();
 setTimeout(()=>{if(msg.contains(field))msg.replaceChildren()},300000)
 }catch{msg.textContent=tr('Не вдалося створити код.','Could not create code.')}
 finally{pair.disabled=false}
 }
 }
 box.onclick=async e=>{
 const b=e.target.closest('[data-nplan]');if(!b)return;
 const plan=b.dataset.nplan;
 if(plan==='free'||plan===nursePlan){showTool(9);return}
 const msg=$('#planMsg');b.disabled=true;
 try{
 const secret=Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');
 const v=await nursePost('checkout',{plan,secret});
 if(!v.url.startsWith('https://checkout.stripe.com/'))throw Error();
 localStorage.nursePending=JSON.stringify({id:v.id,secret});
 location.assign(v.url)
 }catch{msg.textContent=tr('Тестовий платіж поки недоступний. Безкоштовний чат працює окремо.','Test checkout is unavailable. You can still use free chat.');b.disabled=false}
 };
}
async function checkNursePlan(){
 const returned=location.hash==='#verified';
 try{
 const badge=returned?JSON.parse(localStorage.nursePending||'null'):nurseBadge;
 if(!badge){
 const {enabled}=await nursePost('status',{});
 if(!enabled){
  const disabled=()=>{for(const button of document.querySelectorAll('[data-nplan=lite],[data-nplan=pro]')){button.disabled=true;button.textContent=tr('Придбання поки недоступне','Purchases unavailable')}};
  disabled();$('#lang').addEventListener('click',disabled)
 }
 return
 }
 const result=await nursePost('status',{badge});
 if(result.plan==='free'&&returned)throw Error();
 nursePlan=result.plan;nurseBadge=nursePlan==='free'?null:badge;
 localStorage.nurseTest=JSON.stringify(nurseBadge);
 drawPlans();if(returned){localStorage.removeItem('nursePending');location.replace('#plans');$('#planMsg').textContent=tr('Тестовий тариф активовано','Test plan activated')}
 }catch{nurseBadge=null;$('#planMsg').textContent=tr('Не вдалося підтвердити тариф. Онови сторінку.','Could not verify plan. Reload the page.')}
}
function startChat(){
 const samples=[tr('Чому падає FPS у CS2?','Why does FPS drop in CS2?'),tr('Wi-Fi зникає після сну','Wi-Fi drops after sleep'),tr('Помилка GitHub 401','GitHub error 401')];
 mainTool.innerHTML='<div id="nChat"><small>Cloudflare Workers AI · '+nursePlan.toUpperCase()+'</small><p>'+tr('Cloudflare отримає твоє запитання й до двох попередніх пар повідомлень. Не вводь ключі, паролі чи особисті дані. AI не бачить ПК і може помилятися.','Cloudflare receives your question and up to two previous exchanges. Omit keys, passwords and personal details. AI cannot see your PC and may be wrong.')+'</p><div id="nTalk" role="log" aria-live="polite"></div><div class="nRow" id="nHints">'+samples.map(s=>'<button>'+s+'</button>').join('')+'</div><form id="nForm"><textarea required maxlength="900" rows="2" autocomplete="off" aria-label="'+tr('Запитання','Question')+'" placeholder="'+tr('Що відбувається з комп’ютером?','What’s happening with your PC?')+'"></textarea><div class="nRow"><select aria-label="'+tr('Режим','Mode')+'"><option value="chat">'+tr('Допомога','Support')+'</option><option value="report" '+(nursePlan==='free'?'disabled':'')+'>'+tr('Звіт · Lite','Report · Lite')+'</option><option value="gaming" '+(nursePlan!=='pro'?'disabled':'')+'>'+tr('Тест FPS · Pro','FPS test · Pro')+'</option></select><button class="primary" type="submit">'+tr('Надіслати','Send')+'</button></div></form><small role="status" id="nState"></small><div class="nRow"><button id="nLocal">'+tr('Локальна довідка','Local help')+'</button><button id="nClear">'+tr('Очистити чат','Clear chat')+'</button></div></div>';
 const input=$('#nChat textarea'),talk=$('#nTalk'),state=$('#nState'),btn=$('#nForm button'),hints=$('#nHints'),mode=$('#nForm select');
 let history=[],controller;
 const reset=()=>{controller?.abort();controller=null;history=[];talk.replaceChildren();input.value='';state.textContent='';hints.hidden=false;ready()};
 function ready(){input.disabled=mode.disabled=false;btn.textContent=tr('Надіслати','Send')}
 portal.addEventListener('close',reset,{once:true});
 $('#nClear').onclick=reset;
 $('#nLocal').onclick=()=>{portal.removeEventListener('close',reset);const q=input.value||history.at(-2)||'';reset();support(true);$('#question input').value=q;$('#question').requestSubmit();const back=document.createElement('button');back.textContent=tr('До чату','Back to chat');back.onclick=startChat;mainTool.prepend(back)};
 hints.onclick=e=>{if(e.target.matches('button')){input.value=e.target.textContent;input.focus()}};
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();input.form.requestSubmit()}};
 function line(value,who){const p=document.createElement('div');p.className=who;p.textContent=value;talk.append(p);talk.scrollTop=p.offsetTop-talk.offsetTop;return p}
 $('#nForm').onsubmit=async e=>{
 e.preventDefault();if(controller){controller.abort();return}
 const question=input.value.trim();if(!question)return;
 if(/[a-f0-9]{32}|cs_test_|github_pat_|gh[pousr]_|sk[-_]|PCN-[a-z0-9]{4}|(?:\d{6}[- ]){5}|bearer\s+\S+|(?:password|пароль|token|токен|api[_ -]?key)\s*[:=]\s*\S+|[\w.+-]+@[\w.-]+\.[a-z]{2,}|[a-z]:[\\/]users[\\/][^\\/\s]+/i.test(question)){state.textContent=tr('Прибери ключі та особисті дані.','Remove keys and personal details.');return}
 const c=controller=new AbortController(),timer=setTimeout(()=>c.abort(),45000);
 const mine=line(question,'nMe');input.value='';hints.hidden=true;input.disabled=mode.disabled=true;btn.textContent=tr('Зупинити','Stop');state.textContent=tr('Готую відповідь…','Preparing an answer…');
 try{
 const {answer}=await nursePost('chat',{lang:root.lang,question,history,mode:mode.value,badge:nurseBadge},c.signal);
 if(controller!==c||!portal.open)return;
 line(answer.replace(/\*\*/g,''),'nAI');history=[...history,question,answer.slice(0,1500)].slice(-4);state.textContent=''
 }catch(err){
 if(controller!==c)return;
 mine.remove();input.value=question;
 state.textContent=({minute:tr('Повтори через хвилину.','Retry in a minute.'),personal:tr('Ліміт цієї мережі до 00:00 UTC вичерпано.','Network limit reached until 00:00 UTC.'),daily:tr('Сайт вичерпав ліміт до 00:00 UTC.','Site limit reached until 00:00 UTC.'),private:tr('Прибери особисті дані.','Remove private details.')})[err.message]||tr('Відповіді немає. Спробуй ще раз або відкрий локальну довідку.','No answer. Retry or use local help.')
 }finally{clearTimeout(timer);if(controller===c){controller=null;ready();input.focus({preventScroll:true})}}
 }
}
drawPlans();checkNursePlan();$('#lang').addEventListener('click',drawPlans);
function openNurseAI(){if(location.hash==='#ai'&&!portal.open)showTool(9)}
openNurseAI();window.addEventListener('hashchange',openNurseAI);

