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
function staffMedia(i){
 const [slug,name]=people[i],file='media/'+slug
 const caption=(i===0||i===5?'Сцена':'Мини-игра')+' · '+materialScenes[i]
 return '<div class="staffMedia"><figure><a class="zoom" href="'+file+'.jpg" aria-label="Увеличить портрет · '+name+'"><img src="'+file+'.jpg" alt="'+name+' · 3D-модель"><b>⤢</b></a><figcaption>Внешний вид</figcaption></figure><figure><video controls playsinline preload="none" poster="'+file+'-still.jpg" src="'+file+'.webm" aria-label="'+name+' · '+caption+'"></video><figcaption>'+caption+'</figcaption></figure></div>'
}
function staffEntry(i){
 const [slug,name,role]=people[i]
 return '<a class="staffEntry" href="'+href(i)+'"><small>'+num(i+1)+'</small><strong>'+name+'</strong><span>'+role+'</span><b>→</b></a>'
}
const header='<header><div><a class="brand" href="index.html"><i>И</i> ISHTAR WIKI</a><small>Внутренний архив</small><button id="find">⌕　Поиск по архиву <kbd>/</kbd></button></div></header>'
const homeLink='<a href="index.html">Главная</a>'
const characterLink='<a href="characters.html">Персонажи</a>'
const crumbs='<nav>'+homeLink+'　/　'+characterLink+'　/　<a href="staff.html">Персонал отеля</a></nav>'
const directory=(url,title,subtitle,path,number='01')=>'<div class="list"><a class="row" href="'+url+'"><small>'+number+'</small><svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+path+'"/></svg><strong>'+title+'</strong><span>'+subtitle+'</span><b>→</b></a></div>'
let html=''
const isMaterials=location.pathname.endsWith('/materials.html')
const materialScenes=['Звонок управляющего','Выбор пузырька','Проверка журнала','Сбор вещей','Ремонт прибора','Передача документов']
function instrumentVideos(){
 const player=(key,name)=>'<figure><video controls playsinline preload="none" aria-label="'+name+'" poster="media/'+key+'-still.jpg" src="media/'+key+'.webm"></video><figcaption>'+name+'</figcaption>'
 const marks=['Зеркало','Микрофон','УФ-фонарь','Реагент','Радио','Терминал'].map((title,i)=>'<button type="button" data-time="'+([0,75,134,189,244,299][i]/16)+'">'+title+'</button>').join('')
 return '<section id="instruments" class="material"><div class="mediaTitle"><h2>Инструменты</h2></div><div class="instrumentVideos">'+player('damage','Гость ломает стенд с приборами')+'</figure>'+player('inspection','Лифтёр проверяет постояльцев')+'<div class="chapters">'+marks+'</div></figure></div></section>'
}
function facialMarks(){
 const examples=['Клыки','Красные глаза','Пластырь на щеке','Синие вены у глаз','Три царапины','Знак на лбу']
 return '<section class="material" id="face-marks"><div class="mediaTitle"><h2>Приметы на лице</h2></div><div class="markGrid">'+examples.map((label,i)=>screenshot('mark-'+i,label,'')).join('')+'</div></section>'
}
function guestGallery(){
 const items=window.guests.map((name,i)=>{
 const url='media/guests/'+(i+1)+'.webp'
 return '<figure><a href="'+url+'" class="zoom" aria-label="Увеличить · '+esc(name)+'"><img loading="lazy" width="512" height="960" src="'+url+'" alt="'+esc(name)+'"><b>⤢</b></a><figcaption><small>'+num(i+1)+'</small> '+esc(name)+'</figcaption></figure>'
 }).join('')
 return '<section id="guests" class="material"><div class="mediaTitle"><small>'+window.guests.length+'</small><h2>Постояльцы</h2><a href="media/guests.jpg" download>Скачать всех ↓</a></div><div class="guestGrid">'+items+'</div></section>'
}
function materialPage(){
 const tabs=people.map(([slug,name],i)=>'<a href="#'+slug+'">'+(i===0?'Сафонов':name)+'</a>').join('')
 return '<nav>'+homeLink+'　/　Материалы</nav><section class="mediaIntro"><small>Раздел 03　 /　 Персонажи</small><h1>Материалы</h1></section><div class="jump">'+tabs+'<a href="#face-marks">Приметы на лице ↓</a><a href="#instruments">Инструменты ↓</a><a href="#guests">Постояльцы ↓</a></div>'+people.map(([slug,name],i)=>{
 const file='media/'+slug
 const pic=(url,caption,cls)=>'<figure class="'+cls+'"><a href="'+url+'" class="zoom" aria-label="Увеличить · '+name+' · '+caption+'"><img src="'+url+'" alt="'+name+' · '+caption+'"><b>⤢</b></a><figcaption>'+caption+'</figcaption></figure>'
 return '<section class="material" id="'+slug+'"><div class="mediaTitle"><small>'+num(i+1)+'</small><h2>'+name+'</h2><a href="'+href(i)+'">Личное дело →</a></div><div class="gallery">'+pic(file+'.jpg','3D-модель','model')+pic(file+'-face.png','Текстура лица','face')+'<figure class="clip"><video controls playsinline preload="none" aria-label="'+materialScenes[i]+'" poster="'+file+'-still.jpg" src="'+file+'.webm"></video><figcaption>'+materialScenes[i]+'</figcaption></figure></div></section>'
 }).join('')+facialMarks()+instrumentVideos()+guestGallery()+'<a class="back" href="#">↑ К началу</a>'
}
const isAbout=location.pathname.endsWith('/about.html')
function screenshot(key,title,description){
 return '<figure><a class="zoom" href="media/'+key+'.jpg" aria-label="Увеличить · '+title+'"><img src="media/'+key+'.jpg" alt="'+title+'" width="1440" height="900" loading="lazy"><b>⤢</b></a><figcaption><strong>'+title+'</strong>'+description+'</figcaption></figure>'
}
function aboutGuide(){
 const descriptions=[
 ['Зеркало','01','Наклоняйте зеркало мышью. Вместо обычного отражения можно увидеть пустоту, помехи, рябь, мерцание или звериные черты. Например, в зеркале не видно ни вампира, ни призрака.'],
 ['Микрофон','01','Выберите один вопрос — откуда гость едет или что ему снится. В ответе ищите тему из справочника. Вокзал могут упомянуть и человек, и охотник.'],
 ['УФ-фонарь','03','Проведите лучом по одежде. Ищите красные пятна, отпечаток руки или серебряный крест. Чистая одежда тоже считается результатом.'],
 ['Реагент','06','Нанесите реагент и посмотрите на ладонь. Наведите курсор на пробу, чтобы узнать, что осталось на пальцах. Например, сера указывает на демона, а соль — на водяного.'],
 ['Радио','09','Дождитесь настройки частоты. Сверьте услышанное со справочником — гул, звон, эхо, шелест или тишина. В грозу помехи могут появиться у любого гостя.'],
 ['Терминал','11','Дождитесь ответа базы и найдите код в справочнике. У каждого вида свой код. Например, А-07 соответствует вампиру. Запрос стоит двух печатей.']
 ]
 const docs=(rows)=>'<div class="docGrid">'+rows.map(args=>screenshot(...args)).join('')+'</div>'
 return '<section class="guidePart" id="signs"><small>01　 /　 Осмотр</small><h2>Как искать приметы</h2>'+
 '<p>Сначала осмотрите лицо и пол кабины. Это бесплатно. Откройте «Приметы» в справочнике и оставьте только те виды, у которых совпадают оба признака.</p>'+
 docs([['look-face','Лицо','Ищите клыки, красные глаза, синие вены у глаз, пластырь на щеке, три царапины или знак на лбу.'],['look-floor','Пол кабины','Зажмите левую кнопку мыши и потяните вверх. Наведите курсор на след. Вода, кровь, пепел, листья, воск, соль, лепестки и осколки зеркала указывают на разные группы гостей.']])+
 '<div class="example"><strong>Пример</strong>У гостя клыки. Это может быть вампир или человек. На полу капли крови — из этих двух версий остаётся вампир. Но со второй ночи появляется мимик. Он копирует любые сочетания внешних примет, поэтому проверьте отражение. У вампира зеркало пустое, у мимика оно мерцает.</div>'+
 '<p>Проверьте отметки «сегодня». Временные условия меняют привычные признаки. Например, на четвёртую ночь УФ-фонарь может показать красные пятна и на одежде человека.</p></section>'+
 '<section class="guidePart" id="checks"><small>02　 /　 Проверки</small><h2>Инструменты лифтёра</h2>'+
 '<p><a class="zoom standLink" href="media/stand.jpg"><img src="media/stand.jpg" alt="Стенд с приборами"><b>⤢</b></a>Повернитесь к стенду слева. Выберите прибор, примените его левой кнопкой мыши или клавишей Enter. Уберите правой кнопкой или Esc. Чтобы перечитать результаты, щёлкните по гостю.</p>'+
 '<p>Печати выдаются на всю ночь. Обычная проверка стоит одну печать, запрос в терминал — две. Повторный просмотр бесплатный. Выбирайте проверку, которая даст разные результаты для оставшихся версий.</p>'+
 '<div class="toolGuide"><div class="toolFilm"><video src="media/inspection.webm" poster="media/inspection-still.jpg" controls playsinline preload="none" aria-label="Проверка гостя"></video><p>Выберите прибор, чтобы посмотреть его в действии. Ролик без звука.</p></div><div class="toolNames">'+descriptions.map(([title,night,desc],i)=>'<button data-time="'+([0,75,134,189,244,299][i]/16)+'"><strong>▷　'+title+'</strong><small>С ночи '+night+'</small><span>'+desc+'</span></button>').join('')+'</div></div>'+
 '<div class="example"><strong>Если гость разозлился</strong>С четвёртой ночи уже вторая проверка одного гостя может закончиться поломкой. Осмотр придётся прекратить. После каждого следующего гостя возвращают один прибор. Чтобы восстановить весь стенд сразу, вызовите Механика по номеру 03 и помогите с ремонтом. <a href="materials.html#instruments">Смотреть поломку →</a></div></section>'+
 '<section class="guidePart" id="books"><small>03　 /　 Документы</small><h2>Справочник лифтёра</h2><p>Книга слева помогает определить вид гостя. Листайте виды стрелками ← и →. Справочник и журнал можно открыть одновременно и передвинуть за цветную шапку.</p>'+
 docs([['manual','Инструкция','Обязанности лифтёра, порядок проверок и последствия ошибок.'],['species','Приметы','Выберите вид по значку. Сопоставьте лицо, след на полу, ответы и показания приборов.'],['floors','Этажи','Проверьте, кого принимают этой ночью и какие виды нельзя селить вместе.'],['notes','Записи лифтёра','Карточка открывается по щелчку на госте. Здесь остаются его просьба, ответы и результаты проверок.']])+
 '</section><section class="guidePart" id="register"><small>04　 /　 Размещение</small><h2>Журнал заселения</h2><p>Журнал справа от лифтёра, у кнопок этажей. Перед заселением проверьте свободные места, допуск на этаж и соседей. Если гость — охотник, в заселении нужно отказать.</p>'+
 docs([['rooms','Номера','Занятые комнаты, свободные места и ваша версия вида каждого жильца. Отметку можно изменить до конца ночи.'],['neighbors','Соседство','Проверьте ограничения этажа. Даже при наличии места соседство может оказаться смертельным.'],['history','История','Решения за смену, включая отказы. Утром можно сравнить свою версию с настоящим видом гостя.'],['case62','Дело № 62','Документы о предыдущем лифтёре Николае Белых. Для проверки его ведомости нужны копии от двух разных служб.']])+
 '</section><a class="back" href="#top">↑ К оглавлению</a>'
}
function aboutPage(){
 return '<nav>'+homeLink+'　/　Об игре</nav>'+
 '<section class="hero"><small>Раздел 01　 /　 Hotel Ishtar</small><h1>Об игре</h1><p>The Elevator</p></section>'+
 '<div class="jump" id="top"><a href="#intro">Кратко об игре</a><a href="#signs">Поиск примет</a><a href="#checks">Инструменты</a><a href="#books">Справочник</a><a href="#register">Журнал</a></div><article class="sheet overview" id="intro"><h2>О чём игра</h2>'+
 '<p>Вы — ночной лифтёр гостиницы «Иштар». За двадцать смен вам предстоит разобраться, кого можно поселить в отеле, кому отказать и что случилось с предыдущим лифтёром. По документам он до сих пор работает. Причём в двух кабинах одновременно.</p>'+
 '<h2>Сеттинг</h2><p>Старая гостиница, где люди соседствуют с вампирами, оборотнями и призраками. Почти всю игру вы проводите в тесной кабине. Новости отеля узнаёте из звонков управляющего, служебных записок и разговоров с гостями.</p>'+
 '<h2>Как играть</h2><ul>'+
 '<li>Осмотрите гостя, задайте вопросы и проверьте свои догадки приборами. Число проверок ограничено. Если перестараться, гость может разнести стенд.</li>'+
 '<li>Сверьтесь с журналом и выберите этаж. Правила заселения меняются каждую ночь. Ошибка может стоить постояльцу жизни, а вам — пальца.</li>'+
 '<li>Между заселениями чините приборы, собирайте вещи в чемодан и восстанавливайте по памяти расселение гостей для ночного аудита.</li></ul>'+
 '<h2>Атмосфера</h2><p>Бытовая мистика с чёрным юмором, житейской философией и рефлексией на тему жизни и смерти.</p></article>'+aboutGuide()
}
if(location.pathname.endsWith('/about.html')){html=aboutPage()}else if(isMaterials){html=materialPage()}else if(id<0&&!location.pathname.endsWith('/staff.html')){
 if(location.pathname.endsWith('/characters.html')){
 html='<nav>'+homeLink+'　/　Персонажи</nav><section class="hero"><small>Раздел 02</small><h1>Персонажи</h1><p>Группы персонажей</p></section>'+directory('staff.html','Персонал отеля',people.length+' личных дел',paths[5])
 }else{
 html='<section class="hero"><small>Библия игры</small><h1>Hotel Ishtar</h1><p>The Elevator</p></section><h2>Разделы</h2>'+directory('about.html','Об игре','Сюжет, механики и атмосфера','M5 7q8-3 15 2 7-5 15-2v26q-8-3-15 1-7-4-15-1z M20 9v25 M9 13h7M9 18h7M24 13h7M24 18h7','01')+directory('characters.html','Персонажи','Персонал отеля','M20 5a6 6 0 1 0 .01 0M8 34v-5a12 10 0 0 1 24 0v5zM10 9a5 5 0 0 0 0 10M30 9a5 5 0 0 1 0 10M10 21q-8 0-8 10h6M30 21q8 0 8 10h-6','02')+directory('materials.html','Материалы','Модели, текстуры и видео','M4 7h32v26H4z M4 26l10-10 8 8 5-5 9 9 M26 11a3 3 0 1 0 .01 0','03')
 }
}else if(id<0){
html='<nav>'+homeLink+'　/　'+characterLink+'</nav><section class="hero"><small>Раздел 02　 /　 Персонажи</small><h1 id="staff">Персонал отеля</h1><p>Гостиница «Иштар»　 ·　 Личные дела</p></section><div class="staffIndex">'+people.map((_,i)=>staffEntry(i)).join('')+'</div>'
}else{
const [slug,name,role,contact,...paras]=people[id],scenes=archive[id],count=scenes.flatMap(s=>s.lines).filter(l=>l[0]==='speech').length
document.title=name+' · Ishtar Wiki'
html=crumbs+'<div class="grid"><aside><small>Личные дела</small>'+people.map((p,i)=>'<a class="'+(id===i?'on':'')+'" href="'+href(i)+'">'+num(i+1)+'　'+p[1]+'</a>').join('')+'<hr><a href="#bio">Функция</a><a href="#traits">Характер</a><a href="#appearance">Внешний вид и видео</a><a href="#lines">'+(count?'Реплики':'Визиты')+' ↓</a></aside><article><div class="sheet" id="bio"><div class="seal">'+icon(id)+'</div><small>Личное дело　№ '+num(id+1)+'</small><h1>'+name+'</h1><div class="meta">'+role+'　 /　 '+(id===3?'Женщина':'Мужчина')+'　 /　 '+contact+'</div>'+paras.map((t,j)=>(j===1?'<h2 id="traits">Характер</h2>':'<h2>Функция</h2>')+'<p>'+t+'</p>').join('')+'</div><section id="appearance">'+staffMedia(id)+'<a class="back" href="materials.html#'+slug+'">Текстура лица и материалы →</a></section><section id="lines"><h2>'+(count?'Реплики':'Визиты Клерка')+'</h2><p>'+(count?(id===0?'Сначала идут 20 ночных инструктажей, затем звонки по событиям, записки и финалы. ':'')+(id<3?'Реплики лифтёра выделены зелёным.':''):'Реплики пока не написаны.')+'</p><div class="tools"><select aria-label="Перейти к сцене"><option value="">К сцене…</option>'+scenes.map((s,i)=>'<option value="s'+i+'">'+s.title+'</option>').join('')+'</select><button id="toggle">Развернуть всё</button></div>'+scenes.map((s,i)=>'<details id="s'+i+'" '+(i===0||scenes.length<=3?'open':'')+'><summary>'+s.title+'<small>'+s.tag+'</small></summary><div class="dialog">'+s.lines.map(([k,t],j)=>'<p class="'+k+'" id="s'+i+'l'+j+'">'+(k==='player'?'<small>Лифтёр　</small>':'')+esc(t)+'</p>').join('')+'</div></details>').join('')+'</section><a class="back" href="staff.html">← Персонал отеля</a></article></div>'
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

if(document.querySelector('.zoom')){
 const viewer=document.createElement('dialog')
 viewer.className='viewer'
 viewer.innerHTML='<form method="dialog"><small></small><a download>Скачать ↓</a><button aria-label="Закрыть">×</button></form><img>'
 document.body.append(viewer)
 document.querySelectorAll('.zoom').forEach(a=>a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault()
 const img=a.querySelector('img')
 viewer.querySelector('img').src=img.src
 viewer.querySelector('img').alt=img.alt
 viewer.querySelector('small').textContent=img.alt
 viewer.querySelector('a').href=img.src
 viewer.showModal()
 })
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}

 const demo=document.querySelector('video[src$="inspection.webm"]')
 const chapterButtons=[...document.querySelectorAll('.chapters button,.toolNames button')]
 chapterButtons.forEach(btn=>btn.onclick=()=>{
   if(isAbout&&innerWidth<=800)demo.scrollIntoView({block:'center'});demo.currentTime=Number(btn.dataset.time)
   demo.play().catch(()=>{})
 })
 if(demo)demo.ontimeupdate=()=>{
   const active=chapterButtons.filter(btn=>Number(btn.dataset.time)<=demo.currentTime).pop()
   chapterButtons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn===active)))
 }
 const clips=[...document.querySelectorAll('video')]
 clips.forEach(v=>v.onplay=()=>clips.forEach(x=>{if(x!==v)x.pause()}))
 if(id<0)document.fonts.ready.then(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())
}
