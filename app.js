const pages=[
['','Главная','Возьму на себя управление digital в вашей компании','Руковожу командой, развиваю сайты и проверяю, как расходы на рекламу превращаются в продажи.','Держу всё в поле зрения'],
['team','Управление командой','Собираю команду, которая растит продажи','Договариваюсь с руководителями отделов о цели и распределяю ответственность за результат.','Сначала послушаем команду','Кому поручить запуск калькулятора?',['Продукт|Сценарий расчёта|Опишу параметры окна и шаги до записи на замер.','Разработка|Точность цены|Сверю расчёт с прайсом на типовых и нестандартных заказах.','Продажи|Проверка заявок|Пройду с менеджером путь от расчёта до звонка.'],'Я отвечаю за срок запуска. После релиза вместе с командой разбираю первые отказы.'],
['dev','Управление разработкой','Решаю, что попадёт в ближайший релиз','Веду задачи от первого обсуждения до выпуска. Сам проверяю критичные сценарии.','Что успеем к пятнице?','До релиза 16 часов. Что берём в работу?',['8 ч|Сбой формы|Воспроизведём ошибку отправки и исправим её.','6 ч|Проверка в CRM|Проверим, что каждая заявка дошла до менеджера.','2 ч|Резерв на откат|Вернём предыдущую версию, если контрольная заявка не пройдёт.'],'Сначала восстановим приём заявок. Новый баннер подождёт, пока форма не заработает.'],
['sites','Развитие сайтов','Помогаю клиенту дойти до заявки','Проектирую путь покупателя от выбора окна до записи на замер. Проверяю его на телефоне.','Проверим с телефона','Где посетители бросают расчёт?',['1 000|Начали расчёт|Отслеживаю первое действие в калькуляторе.','340|Указали размеры|На этом шаге уходят 66% посетителей.','280|Получили цену|До результата доходят 28% начавших расчёт.'],'Проверю, понятны ли поля. Для тех, кто без рулетки, протестирую расчёт по типу квартиры.'],
['seo','Поисковое продвижение','Помогаю найти сайт через поиск','Собираю запросы, проектирую каталог и вместе с разработчиками проверяю индексацию.','Посмотрим поближе','Какая страница нужна для каждого запроса?',['Купить окна|Каталог|Покажу модели, материалы и сроки доставки.','Цена окна|Калькулятор|Предложу рассчитать цену по размерам.','Как замерить|Инструкция|Дам схему замера и возможность вызвать специалиста.'],'Разделяю запросы по намерению покупателя. Для близких формулировок оставляю одну страницу.'],
['ads','Контекстная реклама','Направляю бюджет на нужную аудиторию','Настраиваю рекламу и разбираю обращения с теми, кто отвечает на звонки.','Кому это действительно нужно?','Что делать с запросами о ремонте окон?',['80|Обращений|Проверю поисковые фразы по каждой заявке.','26|Ищут ремонт|32,5% обращений не подходят компании.','54|Ищут новые окна|По этим заявкам оценю цену привлечения.'],'Компания только устанавливает окна. Исключу запросы о ремонте и проверю, как изменилась стоимость целевой заявки.'],
['analytics','Аналитика и экономика','Считаю стоимость привлечения клиента','Связываю рекламные расходы с оплатами в CRM. Проверяю выводы на отдельных сделках.','А что там с продажами?','Где дешевле привлечь покупателя?',['100 000 ₽|На каждый канал|У обоих каналов одинаковый бюджет.','5 000 ₽|Поиск · 20 продаж|400 заявок по 250 ₽. В продажу перешли 5%.','2 273 ₽|Сеть · 44 продажи|240 заявок по 417 ₽. В продажу перешли 18,3%.'],'Перед увеличением бюджета сравню маржу и отмены заказов. Затем проверю стоимость продажи на новом объёме.'],
['crm','CRM и автоматизация','Слежу за судьбой каждой заявки','Связываю сайт, Битрикс24 и контакт-центр. Настраиваю правила передачи обращений.','Никто не потерялся?','Клиент ждёт звонка. Кто за это отвечает?',['10:00|Заявка в CRM|Сохраняем источник и параметры заказа.','10:01|Назначен оператор|Выбираем свободного сотрудника в смене.','10:06|Нет ответа|Переназначаем задачу и уведомляем руководителя.'],'Если оператор не принял задачу за пять минут, передаю её резервному сотруднику. Руководитель видит все просрочки.'],
['code','Программирование','Разбираюсь в коде, когда это важно','Пишу небольшие утилиты на PHP и Python. Помогаю команде воспроизвести ошибки.','Кофе есть. Теперь по порядку.','Как не создать две сделки при повторе?',['POST|Заявка № 184|Сохраняем ключ операции вместе со сделкой.','Повтор|Тот же номер|При сбое сети клиент повторяет отправку.','1 сделка|Вместо двух|Возвращаем номер уже созданной сделки.'],'Задаю уникальный ключ для заявки в базе данных. Проверяю два одновременных запроса.']]
const index=pages.findIndex(p=>'/'+p[0]===location.pathname),p=pages[index],main=document.querySelector('main')
const links=pages.slice(1).map(([path,name],i)=>`<a href="/${path}"><small>0${i+1}</small>${name}<span>↗</span></a>`).join('')
function sync(){theme.textContent=document.documentElement.dataset.theme==='dark'?'☀ Светлая':'☾ Тёмная'}
sync()
theme.onclick=()=>{localStorage.theme=document.documentElement.dataset.theme=localStorage.theme==='dark'?'light':'dark';sync()}
toggle.onclick=()=>{menu.hidden=!menu.hidden;toggle.textContent=menu.hidden?'☰':'×';toggle.setAttribute('aria-expanded',!menu.hidden)}
const api=()=>fetch('/api').then(r=>r.json())
const count=n=>n.toLocaleString('ru')
function stats(s){
const days=Object.entries(s.daily).sort().slice(-7)
return `<section class="wrap"><label>За всё время · локальные данные</label><h1>От визита до резюме</h1><div class="grid metrics">${['Посетители','Скачивания','Скачали PDF','Конверсия'].map((v,i)=>`<article>${v}<strong>${[s.people,s.total,s.unique,(100*s.unique/(s.people||1)).toLocaleString('ru',{maximumFractionDigits:2})+'%'][i]}</strong></article>`).join('')}</div><p>Конверсия — доля посетителей, скачавших PDF хотя бы раз. Посетителей различаем по cookie браузера. Повторные выдачи файла учитываем отдельно.</p><article><h3>Последние дни со скачиваниями</h3>${days.map(([day,n])=>`<p>${day} · ${n}</p><div class="graph" style="width:${100*n/Math.max(...days.map(x=>x[1]))}%"></div>`).join('')||'Здесь появится график после первого скачивания.'}</article><p><a href="/">← На главную</a></p></section>`
}
async function render(){
let s=await api()
const cta=`<div class="cta"><a href="/download" class="btn dl">Скачать резюме PDF ↓</a><div>${s.real?'В PDF — мои настоящие имя и фамилия, опыт работы и прямые контакты.':'Демо-резюме под псевдонимом. Настоящие контакты пока не добавлены.'}<small>Скачиваний · <b class="count">${s.total}</b></small></div></div>`
menu.innerHTML=links+'<a href="/stats">Статистика сайта ↗</a>'+cta
document.title=(p?p[1]:'Статистика')+' · Василий Пупкин'
if(!p){main.innerHTML=stats(s);return}
let next=pages[(index+1)%pages.length]
main.innerHTML=`<div class="hero"><section class="wrap intro"><label>${index?'0'+index+' / '+p[1]:'Ищу работу   /   Head of Digital'}</label><h1>${p[2]}</h1><figure><img src="/design04/lynx${index}.jpg" alt="Рысь в круглых очках" width="408" height="408"><figcaption>${p[4]}</figcaption></figure><p>${p[3]}</p>${index?'<a href="#lab">Разбор решения ↓</a>':cta}</section></div>`+
(!index?`<section class="wrap" id="skills"><h2>За что я отвечаю</h2><div class="grid">${links}</div><a class="banner" href="/stats">Как этот сайт приводит к скачиванию резюме? <span>Статистика ↗</span></a></section>`:
`<section class="wrap" id="lab"><label>Лаборатория / Оконная компания / Демо</label><h2>${p[5]}</h2><div class="grid stages">${p[6].map((v,i)=>{let [a,b]=v.split('|');return `<button data-i="${i}" aria-pressed="${!i}"><strong>${a}</strong>${b} ↗</button>`}).join('')}</div><p id="info" aria-live="polite">${p[6][0].split('|')[2]}</p><h3>Моё решение</h3><p>${p[7]}</p><div class="end">${cta}<a href="/${next[0]}">Далее · ${next[1]} →</a></div></section>`)
document.querySelectorAll('[data-i]').forEach(el=>el.onclick=()=>{document.querySelectorAll('[data-i]').forEach(x=>x.setAttribute('aria-pressed',x===el));info.textContent=p[6][el.dataset.i].split('|')[2]})
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
const dialog=document.querySelector('dialog')
closeBtn.onclick=()=>dialog.close()
document.onclick=async e=>{
const a=e.target.closest('.dl');if(!a)return;e.preventDefault()
if(a.hasAttribute('aria-busy'))return
a.setAttribute('aria-busy','true')
try{
let res=await fetch('/download')
if(!res.ok)throw Error()
let link=document.createElement('a');link.href=URL.createObjectURL(await res.blob());link.download='resume.pdf';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
let s=await api()
document.querySelectorAll('.count').forEach(v=>v.textContent=s.total)
if(!p)main.innerHTML=stats(s)
thanks.innerHTML=`<label>Загрузка PDF началась</label><h2>Спасибо за интерес к моей работе!</h2><p>${s.real?'Мои контакты — в резюме.':'Вы скачали демонстрационный образец.'}</p><article>Скачивания<strong>${s.total-1} → ${s.total}</strong></article><p>Скачивание резюме — цель этого сайта. Посмотрите, как часто посетители доходят до этого шага.</p><a class="btn" href="/stats">Посмотреть статистику →</a>`
}catch{thanks.textContent='Не удалось подтвердить скачивание. Проверьте загрузки браузера.'}
a.removeAttribute('aria-busy');dialog.showModal()
}
render()
async function refreshCounts(){
 if(document.hidden||document.querySelector('dialog[open]'))return
 const s=await api()
 document.querySelectorAll('.count').forEach(v=>v.textContent=s.total)
 if(!p)main.innerHTML=stats(s)
}
document.addEventListener('visibilitychange',refreshCounts)
window.addEventListener('pageshow',e=>{if(e.persisted)refreshCounts()})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!menu.hidden)toggle.click()
})
