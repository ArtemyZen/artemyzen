const people=[
["safonov","Григорий Матвеевич Сафонов","Управляющий","Линия 01","Руководит ночной сменой. По телефону объясняет лифтёру правила заселения и сообщает об изменениях.","Заботлив, но уклончив. Помнит личные истории сотрудников, а о собственных решениях говорит с оговорками."],
["sanitar","Санитар","Медицинская служба","6 визитов","Николай Петрович проводит профилактику. Предлагает лифтёру выбрать один из пяти пузырьков с лекарством, водой или ядом.","Приветлив и терпелив. Боится решать за других, поэтому доверяет выбор случаю."],
["auditor","Ночной Аудитор","Ночной аудит","4 проверки","Проверяет, помнит ли лифтёр, кого и куда заселил. По итогам проверки выдаёт дополнительные печати или забирает одну.","Холодный и властный. Говорит коротко, отдаёт распоряжения. Даже об убийстве рассказывает сухо, как в протоколе."],
["maid","Горничная","Уборка номеров","Линия 02","Убирает номер. Если лифтёр за две минуты соберёт вещи постояльца в чемодан, досрочно открывает этаж.","Деловита, говорит по-свойски. Быстро распределяет работу и торопит без приказного тона."],
["mechanic","Механик","Ремонт оборудования","Линия 03","Ремонтирует оборудование кабины. Если лифтёр соберёт один прибор, Механик за тот же визит починит остальные.","Уверен в своём мастерстве, охотно учит других. Шутит с сухой иронией."],
["clerk","Клерк","Передача документов","3 визита","Забирает из кабины журнал заселения и справочник лифтёра на проверку, затем возвращает их.","Дерзкий и неприятный. Хамит лифтёру."]
]
const paths=[
'M5 12V9C5 3 35 3 35 9v3h-8V9H13v3z M10 17h4v-3h2v3h8v-3h2v3h4l5 12v4H5v-4z M25 25a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
'M12 4h16v5H12z M14 9v5l-4 4v16h20V18l-4-4V9 M10 19h20M10 31h20 M16 25h8M20 21v8',
'M10 8H5v26h26v-4M10 4h25v25H10z M15 11h15M15 17h7M15 23h6M25 21l2 2 4-5',
'M4 13h32v20H4z M14 13V8h12v5M10 13v20M30 13v20M4 21h6M30 21h6M17 20h6v5h-6z',
'M33 4l-7 7 3 4 7-7Q39 21 26 21L12 35Q4 38 5 29l14-14Q18 2 33 4z M11 29l-1 1',
'M5 8h12l4 4h14v21H5z M5 16h30M16 22h9v5h-9z M9 8V5h21v7']
const icon=i=>'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+paths[i]+'"/></svg>'
const num=i=>String(i).padStart(2,'0'),href=i=>people[i][0]+'.html',id=people.findIndex(p=>location.pathname.endsWith('/'+p[0]+'.html'))
const esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const link=(i,extra='')=>'<a class="row" href="'+href(i)+'"><small>'+num(i+1)+'</small>'+icon(i)+'<strong>'+people[i][1]+'</strong><span>'+people[i][2]+'</span><b>→</b></a>'
const header='<header><div><a class="brand" href="index.html"><i>И</i> ISHTAR WIKI</a><small>Внутренний архив</small><button id="find">⌕　Поиск по архиву <kbd>/</kbd></button></div></header>'
const homeLink='<a href="index.html">Главная</a>'
const characterLink='<a href="characters.html">Персонажи</a>'
const crumbs='<nav>'+homeLink+'　/　'+characterLink+'　/　<a href="staff.html">Работники отеля</a></nav>'
const directory=(url,title,subtitle,path)=>'<div class="list"><a class="row" href="'+url+'"><small>01</small><svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+path+'"/></svg><strong>'+title+'</strong><span>'+subtitle+'</span><b>→</b></a></div>'
let html=''
if(id<0&&!location.pathname.endsWith('/staff.html')){
 if(location.pathname.endsWith('/characters.html')){
 html='<nav>'+homeLink+'　/　Персонажи</nav><section class="hero"><small>Раздел 01</small><h1>Персонажи</h1><p>Группы персонажей</p></section>'+directory('staff.html','Работники отеля',people.length+' личных дел',paths[5])
 }else{
 html='<section class="hero"><small>Библия игры</small><h1>Hotel Ishtar</h1><p>The Elevator</p></section><h2>Разделы</h2>'+directory('characters.html','Персонажи','Работники отеля','M20 5a6 6 0 1 0 .01 0M8 34v-5a12 10 0 0 1 24 0v5zM10 9a5 5 0 0 0 0 10M30 9a5 5 0 0 1 0 10M10 21q-8 0-8 10h6M30 21q8 0 8 10h-6')
 }
}else if(id<0){
html='<nav>'+homeLink+'　/　'+characterLink+'</nav><section class="hero"><small>Раздел 01　 /　 Персонажи</small><h1 id="staff">Работники отеля</h1><p>Гостиница «Иштар»　 ·　 Личные дела</p></section><div class="list">'+people.map((_,i)=>link(i)).join('')+'</div>'
}else{
const [slug,name,role,contact,...paras]=people[id],scenes=archive[id],count=scenes.flatMap(s=>s.lines).filter(l=>l[0]==='speech').length
document.title=name+' · Ishtar Wiki'
html=crumbs+'<div class="grid"><aside><small>Личные дела</small>'+people.map((p,i)=>'<a class="'+(id===i?'on':'')+'" href="'+href(i)+'">'+num(i+1)+'　'+p[1]+'</a>').join('')+'<hr><a href="#bio">Функция</a><a href="#traits">Характер</a><a href="#lines">'+(count?'Реплики':'Визиты')+' ↓</a></aside><article><div class="sheet" id="bio"><div class="seal">'+icon(id)+'</div><small>Личное дело　№ '+num(id+1)+'</small><h1>'+name+'</h1><div class="meta">'+role+'　 /　 '+(id===3?'Женщина':'Мужчина')+'　 /　 '+contact+'</div>'+paras.map((t,j)=>(j===1?'<h2 id="traits">Характер</h2>':'<h2>Функция</h2>')+'<p>'+t+'</p>').join('')+'</div><section id="lines"><h2>'+(count?'Реплики':'Визиты Клерка')+'</h2><p>'+(count?(id===0?'Сначала идут 20 ночных инструктажей, затем звонки по событиям, записки и финалы. ':'')+(id<3?'Реплики лифтёра выделены зелёным.':''):'Реплики пока не написаны.')+'</p><div class="tools"><select aria-label="Перейти к сцене"><option value="">К сцене…</option>'+scenes.map((s,i)=>'<option value="s'+i+'">'+s.title+'</option>').join('')+'</select><button id="toggle">Развернуть всё</button></div>'+scenes.map((s,i)=>'<details id="s'+i+'" '+(i===0||scenes.length<=3?'open':'')+'><summary>'+s.title+'<small>'+s.tag+'</small></summary><div class="dialog">'+s.lines.map(([k,t],j)=>'<p class="'+k+'" id="s'+i+'l'+j+'">'+(k==='player'?'<small>Лифтёр　</small>':'')+esc(t)+'</p>').join('')+'</div></details>').join('')+'</section><a class="back" href="staff.html">← Все работники</a></article></div>'
}
document.body.innerHTML=header+'<main>'+html+'<footer><small>Hotel Ishtar　 /　 The Elevator</small><small>Для служебного пользования</small></footer></main><dialog><form method="dialog"><input type="search" placeholder="Имя, должность или реплика" aria-label="Поиск"><button aria-label="Закрыть">×</button></form><div id="results"></div></dialog>'
const $=s=>document.querySelector(s),box=$('dialog'),input=$('input'),results=$('#results')
const norm=t=>t.toLowerCase().replaceAll('ё','е').trim()
function search(){
 const q=norm(input.value),out=[]
 people.forEach((p,i)=>{
 const add=(loc,t,section)=>{if(norm(t).includes(q))out.push('<a href="'+href(i)+'#'+loc+'"><small>'+p[1]+' · '+section+'</small>'+esc(t)+'</a>')}
 add('bio',p.slice(1,4).join(' · '),'Дело '+num(i+1))
 if(!q)return
 p.slice(4).forEach((t,j)=>add(j===0?'bio':'traits',t,'Профиль'))
 archive[i].forEach((s,n)=>s.lines.forEach(([k,t],j)=>add('s'+n+'l'+j,t,s.title+(k==='player'?' · Лифтёр':''))))
 })
 results.innerHTML=out.join('')||'<p>Совпадений нет</p>'
 results.scrollTop=0
}
$('#find').onclick=()=>{box.showModal();input.focus();input.select();search()}
input.oninput=search
results.onclick=e=>{if(e.target.closest('a')){box.close();setTimeout(reveal,10)}}
document.onkeydown=e=>{if(e.key==='/'&&!box.open){e.preventDefault();$('#find').click()}}
function reveal(){
 const target=document.getElementById(location.hash.slice(1))
 if(!target)return
 const d=target.closest('details')
 if(d)d.open=true
 target.scrollIntoView({block:d?'center':'start'})
}
if(id>=0){
 const all=[...document.querySelectorAll('details')],btn=$('#toggle')
 const sync=()=>btn.textContent=all.every(d=>d.open)?'Свернуть всё':'Развернуть всё'
 btn.onclick=()=>{const open=!all.every(d=>d.open);all.forEach(d=>d.open=open);sync()}
 all.forEach(d=>d.ontoggle=sync);sync()
 $('select').onchange=e=>{if(e.target.value){location.hash=e.target.value;reveal();e.target.value=''}}
 window.onhashchange=reveal
 document.fonts.ready.then(reveal)
}
