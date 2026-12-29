const $=s=>document.querySelector(s),root=document.documentElement;
const icons={globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 12h20 M12 2q-9 10 0 20 9-10 0-20',down:'M5 9l7 7 7-7',arrow:'M4 12h16m-6-6 6 6-6 6',download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',menu:'M3 6h18M3 12h18M3 18h18',play:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M10 8l6 4-6 4z',win:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',key:'M21 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 12l-9 9m3-3 2 2m1-5 2 2',dashboard:'M3 3h7v9H3zM14 3h7v5h-7zM3 16h7v5H3zM14 12h7v9h-7z',pulse:'M1 12h5l4-9 4 18 4-9h5',cpu:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3m4 4h3m-3 6h3M2 9h3m-3 6h3m4 4v3m6-3v3',game:'M8 6h8q4 0 5 6l1 5q0 6-7-1H9q-7 7-7 1l1-5q1-6 5-6M6 11h4m-2-2v4m7-1h.1m2-2h.1',disk:'M3 5h18v14H3zM3 13h18m-4 3h1',gear:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M12 1v3m0 16v3M1 12h3m16 0h3',check:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M8 12l3 3 5-6',shield:'M12 2l9 4v6q-1 7-9 10-8-3-9-10V6zM8 12l3 3 5-6',gpu:'M2 5h20v12H2zM6 17v3h10v-3M11 11a3 3 0 1 1-6 0 3 3 0 1 1 6 0M16 9h3m-3 4h3',ram:'M2 6h20v11H2zM6 10v3m4-3v3m4-3v3m4-3v3M6 17v2m4-2v2m4-2v2m4-2v2'};
const icon=k=>'<svg viewBox="0 0 24 24" fill="'+(k==='win'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i));
let en=false,tab=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const names=['CPU','GPU','RAM','SSD'],colors=['#57e7cd','#9493ff','#65baff','#ffb978'],values=[28,42,61,12];
const messages=[['Навантаження на процесор. Розгорни картку в програмі, щоб побачити частоту та температури.','CPU usage. Expand the card in the app to see clock speed and temperatures.'],['Навантаження на відеокарту. Вибери потрібний адаптер для ігрового оверлею.','GPU usage. Choose the adapter you want to monitor in your game overlay.'],['Частка зайнятої оперативної пам’яті. Перевір процеси, щоб побачити, які програми використовують найбільше.','Memory usage. Open Processes to identify the apps using the most memory.'],['Активність диска під час читання та запису. Вільне місце перевіряй окремо.','Disk activity during reads and writes. Check remaining storage space separately.']];
function graph(i,id){let c=colors[i],d='M0 38';for(let x=0;x<=300;x+=5){let v=34-Math.sin(x*.09+i*4)*6-Math.sin(x*.26+i)*4-Math.sin(i*16+x*2.31)*3-((x+i*35)%93<13?14:0)-x*.023;d+=' L'+x+' '+v.toFixed(1)}return '<svg class="spark" viewBox="0 0 300 56" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient x2="0" y2="1" id="'+id+'"><stop stop-color="'+c+'" stop-opacity=".42"/><stop offset="1" stop-color="'+c+'" stop-opacity=".02"/></linearGradient></defs><path fill="url(#'+id+')" d="'+d+' V56 H0Z"/><path d="'+d+'" pathLength="1" fill="none" stroke="'+c+'" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>'}
$('#cards').innerHTML=names.map((n,i)=>'<div class="metric" style="--c:'+colors[i]+';animation-delay:'+(.3+i*.09)+'s"><div><i>'+icon(n.toLowerCase()==='ssd'?'disk':n.toLowerCase())+'</i>'+n+'<strong>'+values[i]+'%</strong></div>'+graph(i,'m'+i)+'</div>').join('');
for(let i=0;i<12;i++)$('#arcs').insertAdjacentHTML('beforeend','<circle cx="62" cy="62" r="53" pathLength="360" stroke="'+(i<8?'#55e0c5':'#74bffc')+'" stroke-width="10" stroke-dasharray="'+(i===11?13:27)+' 360" fill="none" transform="rotate('+(i*30)+' 62 62)" style="animation-delay:'+(.3+i*.055)+'s"/>');
for(let n=0;n<42;n++)$('#waves').insertAdjacentHTML('beforeend','<path fill="none" stroke="url(#t)" stroke-opacity="'+(.1+.22*Math.sin(n/42*Math.PI))+'" stroke-width=".85" d="M-40 '+(455+n*3)+' C450 '+(770-n*6)+' 580 '+(238+12*n)+' 927 '+(490+n*2)+' S1400 '+(345+n*7)+' 1690 '+(140+n*6)+'"/>');
function demo(){document.querySelectorAll('#tabs button').forEach((e,i)=>e.setAttribute('aria-pressed',i===tab));$('#explain').textContent=messages[tab][+en];$('#chart').innerHTML=names[tab]+'<strong style="color:'+colors[tab]+'">'+values[tab]+'%</strong>'+graph(tab,'detail')}
names.forEach((n,i)=>{let b=document.createElement('button');b.textContent=n;b.onclick=()=>{tab=i;demo()};$('#tabs').append(b)});
function display(){root.lang=en?'en':'uk';$('#lang span').textContent=en?'EN':'UA';document.title=en?'PC’Nurse — Windows monitoring and diagnostics':'PC’Nurse — моніторинг та діагностика Windows';document.querySelectorAll('[data-en]').forEach(e=>{e.dataset.uk??=e.textContent;e.textContent=en?e.dataset.en:e.dataset.uk});$('#motion').textContent=still?(en?'Enable animations':'Увімкнути анімації'):(en?'Reduce motion':'Зменшити рух');root.classList.toggle('still',still);root.classList.toggle('moving',!still);$('#window').style.transform='';demo();document.querySelectorAll('.get').forEach(a=>{if(access)a.href=access+'/?lang='+root.lang+(a.dataset.package?'&package=update':'');else a.onclick=e=>{e.preventDefault();$('#notice').showModal()}})}
const access='https://pcnurse-access.pcnurse-access.workers.dev';try{en=localStorage.lang==='en';if(localStorage.still)still=localStorage.still==='true'}catch{}display();
$('#lang').onclick=()=>{en=!en;display();renderHud();showResult();try{localStorage.lang=root.lang}catch{}};$('#motion').onclick=()=>{still=!still;display();try{localStorage.still=still}catch{}};
$('#burger').onclick=()=>$('#burger').setAttribute('aria-expanded',$('#menu').classList.toggle('open'));$('#menu').onclick=()=>{$('#menu').classList.remove('open');$('#burger').setAttribute('aria-expanded',false)};
$('#visual').onpointermove=e=>{if(still||e.pointerType!=='mouse')return;let r=e.currentTarget.getBoundingClientRect();$('#window').style.transform='rotateY('+((e.clientX-r.left)/r.width*10-8)+'deg) rotateX('+(7-(e.clientY-r.top)/r.height*10)+'deg)'};
$('#visual').onpointerleave=()=>$('#window').style.transform='';
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');io.unobserve(e.target)}}));document.querySelectorAll('.block').forEach(e=>io.observe(e));
const metrics=['FPS','GPU','CPU','RAM','VRAM','°C'], picked=[true,true,true,true,false,false];
let right=false, verdict='', attempt=0;
const pic=(name,x,y,r)=>'<'+name+' cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#c9dcff" opacity=".6"/>';
$('#stars').innerHTML=Array.from({length:80},(_,i)=>pic('circle',i*199%720,i*i*97%140,.35+(i%6)*.13)).join('');
$('#pines').innerHTML=Array.from({length:100},(_,i)=>{
 const d=i*47%315,h=(d+18)*(.08+.23*(i%7)/6);
 return '<path transform="translate('+(367+(i%2?d:-d))+' '+(247-d*.15)+') scale('+h/100+')" fill="#11142d" d="M0 -100L-14 -61H-9L-21 -31H-14L-26 0H26L14 -31H21L9 -61H14Z"/>';
}).join('');
function renderHud(){
 const data=['186','92%','46%','9.8 GB','5.3 GB','68 °C'];
 $('#hud').innerHTML=metrics.map((m,i)=>picked[i]?'<div><span>'+ (i===5?'GPU':m)+'</span>'+data[i]+'</div>':'').join('');
 $('#hud').classList.toggle('right',right);
 $('#hud').style.background='rgb(6 12 28 / '+$('#alpha').value+'%)';
 $('#opacity').textContent=$('#alpha').value+'%';
 document.querySelectorAll('#picks button').forEach((b,i)=>{b.setAttribute('aria-pressed',picked[i]);b.disabled=picked[i]&&picked.filter(Boolean).length===1});
 document.querySelectorAll('#pos button').forEach((b,i)=>b.setAttribute('aria-pressed',i===+right));
}
metrics.forEach((m,i)=>{let b=document.createElement('button');b.textContent=m;b.onclick=()=>{picked[i]=!picked[i];renderHud()};$('#picks').append(b)});
document.querySelectorAll('#pos button').forEach((b,i)=>b.onclick=()=>{right=!!i;renderHud()});
$('#alpha').oninput=renderHud;renderHud();
const hashes={'e93eacbb5e932aba043f91e0d3d7894f0efee05e09aa95fb9e7838ab29bffaac':'installer425','0e5d9b27b80b675352562f6e6753a8db6b428f4264d37bc0a31a0b8df41ada9e':'update425','23a06fd37f8b70ff0e3d33875cee66fef6bd0cfd5108587b1cb24809a50b9c02':'setup','8411cfa2a30cea237727e29373eef0dcefecb896eaf8d471692a414742921310':'archive','a9788af22471875fbc4a8bbd1131f8ef1de9736322cf343032ddcee7ded3e33f':'setup','0ece82e6e297a9c5d9acd7872b93051938baec741583d2e897fe0f7e783af12d':'update'};
function showResult(){
 const result={installer425:['✓ Інсталятор 4.2.5 збігається','✓ Installer 4.2.5 matches'],update425:['✓ Оновлення 4.2.5 збігається','✓ Update 4.2.5 matches'],archive:['✓ Інсталятор 4.2.2 збігається','✓ Installer 4.2.2 matches'],setup:['✓ Інсталятор 4.2.3 збігається','✓ Installer 4.2.3 matches'],update:['✓ Оновлення 4.2.3 збігається','✓ Update 4.2.3 matches'],bad:['Файл не збігається з жодним файлом у каталозі. Перевір версію та джерело перед запуском.','No match for any listed file. Check the version and source before running it.'],error:['Не вдалося перевірити файл. Спробуй сучасний браузер через HTTPS.','Could not verify the file. Try a modern browser over HTTPS.'],wait:['Перевіряю…','Checking…']};
 $('#match').textContent=result[verdict]?.[+en]||'';$('#match').classList.toggle('warn',['bad','error'].includes(verdict));
}
$('#choose').onclick=()=>$('#zip').click();
$('#zip').onchange=async e=>{
 let f=e.target.files[0];if(!f)return;e.target.value='';const id=++attempt;verdict='wait';showResult();
 try{
 let result='bad';
 if([1757184,1010506,1709568,2061015,995788,1725822].includes(f.size)){
 const digest=await crypto.subtle.digest('SHA-256',await f.arrayBuffer());
 const hex=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('');
 result=hashes[hex]||'bad'}
 if(id===attempt)verdict=result;
 }catch{if(id===attempt)verdict='error'}showResult();
};
function nameNavigation(){
 $('#burger').setAttribute('aria-label',en?'Menu':'Меню');
 $('.tools .small').setAttribute('aria-label',en?'Downloads':'Завантаження');
 $('#lang').setAttribute('aria-label',en?'Українська':'Switch language');
}
nameNavigation();
$('#lang').addEventListener('click',nameNavigation);