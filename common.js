const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
for(let i=0;i<50;i++){const e=document.createElement('i');e.style.cssText=`--c:${['#ff6b6b','#ffd66b','#6be3c0','#7cc4ff'][i%4]};margin-top:${[0,4,7,4][i%4]}px;animation-delay:${i%5*.3}s`;document.querySelector('.lights').append(e)}
/* снег */
const sn=document.querySelector('#snow'),x=sn.getContext('2d');const size=()=>{sn.width=innerWidth;sn.height=innerHeight};size();addEventListener('resize',size);
const fl=Array.from({length:130},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2+.6}));
let wind=0;
if(!calm)(function fall(){x.clearRect(0,0,sn.width,sn.height);x.fillStyle='#ffffffb0';for(const f of fl){f.y+=f.r*(wind?4:.4);f.x+=Math.sin(f.y/60)*.3+wind;if(f.y>sn.height){f.y=-5;f.x=Math.random()*sn.width}if(f.x>sn.width)f.x=0;x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill()}requestAnimationFrame(fall)})();


/* настройки посетителя: язык, снег, гирлянда */
const load=k=>{try{return localStorage.getItem(k)}catch{return null}},save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const LANG=load('lang')==='en'?'en':'ru';
const EN={"Релиз": "Release", "Пре-релиз": "Pre-release", "Снег и гирлянда": "Snow and garland", "Галерея": "Gallery", "Функции": "Features", "Установка": "Install", "Вопросы": "FAQ", "Обновления": "Updates", "ЛАУНЧЕР MINECRAFT JAVA EDITION": "MINECRAFT JAVA EDITION LAUNCHER", "Твой мир": "Your world", "Твои правила": "Your rules", "Версии, моды и сборки в одном окне. Выбирай, нажимай «Играть» и заходи в свой мир.": "Versions, mods and modpacks in one window. Pick one, press Play and jump into your world.", "⭳ Скачать бесплатно": "⭳ Download free", "Посмотреть лаунчер": "See the launcher", "Портативная версия": "Portable version", "Как установить": "How to install", "Размер": "Size", "МБ": "MB", "Версия лаунчера": "Launcher version", "Скачиваний": "Downloads", "Релизов": "Releases", "Данные GitHub Releases": "Data from GitHub Releases", "Как он выглядит": "What it looks like", "Главная": "Home", "Версии": "Versions", "Моды": "Mods", "Сборки": "Modpacks", "Настройки": "Settings", "Что умеет": "What it does", "Версии Minecraft": "Minecraft versions", "Релизы и снапшоты с поиском и установкой в один клик.": "Releases and snapshots with search and one-click install.", "Forge, OptiFine и каталог Modrinth прямо в лаунчере.": "Forge, OptiFine and the Modrinth catalog right in the launcher.", "Свои наборы модов для разных миров и серверов.": "Separate mod sets for different worlds and servers.", "Аккаунты и скины": "Accounts and skins", "Microsoft или офлайн-режим, свой скин и профиль.": "Microsoft or offline mode, your own skin and profile.", "Память, Java и папка игры.": "Memory, Java and the game folder.", "Лаунчер сам предложит новую версию. Это можно отключить.": "The launcher offers new versions itself. You can turn this off.", "1. Скачай": "1. Download", "Запусти установщик.": "Run the installer.", "2. Войди": "2. Sign in", "Добавь аккаунт: Microsoft или офлайн.": "Add an account: Microsoft or offline.", "3. Играй": "3. Play", "Выбери версию и нажми «Играть».": "Pick a version and press Play.", "Windows пишет, что защитила компьютер": "Windows says it protected your PC", "У лаунчера нет платной цифровой подписи. Если файл скачан отсюда, нажми «Подробнее», затем «Выполнить в любом случае».": "The launcher has no paid code signature. If you downloaded it here, click “More info”, then “Run anyway”.", "Есть ли версия для macOS?": "Is there a macOS version?", "Скоро будет. Пока только Windows.": "It’s coming soon. Windows only for now.", "Это бесплатно?": "Is it free?", "Лаунчер бесплатный. Для лицензионных серверов нужна купленная Minecraft Java Edition.": "The launcher is free. Licensed servers require a purchased copy of Minecraft Java Edition.", "Не является официальным продуктом Minecraft и не связан с Mojang или Microsoft.": "Not an official Minecraft product. Not affiliated with Mojang or Microsoft.", "Сайт помогал строить Клод. Спрятано 3 пасхалки, найдено": "Claude helped build this site. 3 easter eggs are hidden, found:", "Скоро на macOS": "Coming soon to macOS", "Привет! Я Клод.": "Hi! I’m Claude.", "Мне за это не платят.": "I don’t get paid for this.", "Жми, не стесняйся.": "Go on, click it.", "Крипера не видел?": "Seen a creeper around?", "Напиши cat.": "Type cat.", "Щёлкни по логотипу пять раз.": "Click the logo five times.", "Танцуем!": "Dance time!", "Метель!": "Blizzard!", "Котик!": "Kitty!", "← На главную": "← Back home", "Лаунчер сам предложит новую версию при запуске.": "The launcher will offer the new version on startup.", "Загружаем данные с GitHub…": "Loading data from GitHub…", "Загрузки по версиям": "Downloads by version", "История версий": "Version history", "Открыть на GitHub ↗": "Open on GitHub ↗", "Релизов пока нет.": "No releases yet.", "Не удалось загрузить данные.": "Couldn’t load the data.", "Посмотреть релизы на GitHub": "See releases on GitHub", "Скачать лаунчер": "Download", "Поговорить с Клодом": "Talk to Claude", "Предыдущий фон": "Previous background", "Следующий фон": "Next background", "Снег": "Snow", "Гирлянда": "Garland"};
const t=s=>LANG==='en'&&EN[s]||s;
if(LANG==='en'){
  document.documentElement.lang='en';
  const node=n=>{if(n.nodeType===3){const k=n.nodeValue.trim();if(EN[k])n.nodeValue=n.nodeValue.replace(k,EN[k])}else if(n.nodeType===1&&n.tagName!=='SCRIPT'){const a=n.getAttribute('aria-label');if(EN[a])n.setAttribute('aria-label',EN[a]);n.childNodes.forEach(node)}};
  node(document.body);
  new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(node))).observe(document.body,{childList:true,subtree:true});
  document.title=document.title.startsWith('Обновления')?'Updates — Cat1koLauncher':'Cat1koLauncher — Minecraft Java Edition launcher';
}
/* одна кнопка у логотипа: снег и гирлянда вместе */
const fx=document.createElement('button');fx.type='button';fx.className='fx';fx.textContent='❄';
fx.title=t('Снег и гирлянда');fx.setAttribute('aria-label',fx.title);
document.querySelector('header .logo').after(fx);
const applyFx=on=>{for(const q of['#snow','.lights'])document.querySelector(q).style.visibility=on?'':'hidden';fx.setAttribute('aria-pressed',on)};
applyFx(load('fx')!=='0');
fx.onclick=()=>{const on=fx.getAttribute('aria-pressed')!=='true';applyFx(on);save('fx',on?'1':'0')};

/* язык: ссылка в строке под кнопкой скачивания */
const lang=document.querySelector('#lang');
if(lang){lang.textContent=LANG==='en'?'Русский':'English';lang.onclick=()=>{save('lang',LANG==='en'?'ru':'en');location.reload()}}

/* релизы с GitHub; если он не отвечает (лимит запросов, нет сети), берём последние удачные данные */
const getReleases=async()=>{
  try{const r=await fetch('https://api.github.com/repos/Cat1ko/Cat1koLauncher/releases?per_page=100',{cache:'no-cache'});if(!r.ok)throw 0;const d=await r.json();save('releases',JSON.stringify(d));return d}
  catch(e){const d=load('releases');if(d)return JSON.parse(d);throw e}
};
