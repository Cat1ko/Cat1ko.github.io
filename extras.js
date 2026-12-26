(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd=n=>Math.random()*n;
const add=(tag,cls,parent=document.body)=>{const e=document.createElement(tag);e.className=cls;parent.append(e);return e};
const found=new Set(), egg=n=>{found.add(n);document.getElementById('eggs').textContent=found.size};

/* зимний пейзаж с параллаксом */
const c=add('canvas','');c.id='land';const g=c.getContext('2d');
const box=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)};
function draw(t=0){
  if(c.width!==innerWidth){c.width=innerWidth;c.height=300}
  g.clearRect(0,0,c.width,300);
  const p=scrollY*.08;
  [[150,'#1b2a5c',.3,70],[200,'#223870',.7,45]].forEach(([base,col,k,amp])=>{
    for(let x=0;x<c.width;x+=16){const v=x+p*k*4,y=base+Math.round((Math.sin(v/130)+Math.sin(v/57)*.5)*amp/12)*12;box(x,y,16,300-y,col);box(x,y,16,7,'#8fa6dd')}
  });
  for(let i=0;i<c.width/90+2;i++){
    const x=((i*97-p*2)%(c.width+90)+c.width+90)%(c.width+90)-45,y=258;
    box(x+12,y,8,18,'#4a3020');
    for(let j=0;j<4;j++){box(x+j*4,y-12-j*14,32-j*8,14,'#14503a');box(x+j*4,y-12-j*14,32-j*8,4,'#e8f0ff')}
  }
  const hx=c.width*.82;box(hx,232,70,44,'#6b4a32');box(hx-8,218,86,16,'#e8f0ff');box(hx+8,204,54,14,'#e8f0ff');
  box(hx+12,244,16,16,Math.sin(t/400)>-.6?'#ffd23f':'#d9a520');box(hx+44,248,14,28,'#2b1a10');
  for(let k=0;k<4;k++){const a=(t/900+k)%4;box(hx+56+Math.sin(a*3)*6,200-a*24,8+a*3,8+a*3,`rgba(220,230,255,${.5-a/9})`)}
  box(0,276,c.width,24,'#e8f0ff');
  if(!calm)requestAnimationFrame(draw);
}
draw();

/* блоки, которые можно ломать */
[['',4,'22%'],['ice',6,'62%'],['gold',92,'34%'],['',90,'72%']].forEach(([kind,x,y],i)=>{
  const b=add('button','block '+kind);b.setAttribute('aria-label','Сломать блок');b.style.cssText=`left:${x}%;top:${y};animation-delay:-${i}s`;
  b.onclick=()=>{
    const r=b.getBoundingClientRect(),col={ice:'#9fd8ff',gold:'#ffd23f'}[kind]||'#43d65b';
    for(let j=0;j<14;j++){const s=add('i','bit');s.style.cssText=`left:${r.x+17}px;top:${r.y+17}px;background:${col}`;
      s.animate([{},{transform:`translate(${rnd(160)-80}px,${rnd(160)-50}px)`,opacity:0}],{duration:700,fill:'forwards'}).onfinish=()=>s.remove()}
    b.hidden=true;egg('block');say('Ой! Ты сломал блок. Он вернётся.');setTimeout(()=>b.hidden=false,6000);
  };
});
if(!calm)setInterval(()=>{const s=add('i','star');setTimeout(()=>s.remove(),1300)},7000);

/* помощник Клод */
const buddy=add('div','');buddy.id='buddy';
buddy.innerHTML=`<p aria-live="polite"></p><button aria-label="Клод, скажи что-нибудь"><svg viewBox="0 0 12 14" shape-rendering="crispEdges">
<path fill="#d8303d" d="M3 2h6v2H3zM5 1h4v1H5z"/><path fill="#fff" d="M9 0h2v2H9zM2 4h8v1H2z"/><path fill="#7fd6c2" d="M2 5h8v6H2zM0 7h2v2H0zM10 7h2v2h-2z"/>
<path fill="#0b1330" d="M4 7h1v2H4zM7 7h1v2H7zM5 9h2v1H5z"/><path fill="#ffd23f" d="M2 11h8v1H2z"/><path fill="#4b9e8e" d="M3 12h2v2H3zM7 12h2v2H7z"/></svg></button>`;
const text=buddy.querySelector('p');
const lines=['Привет! Я Клод. Помогал строить этот сайт.','Кнопка «Скачать» сама себя не нажмёт!','Говорят, по луне можно щёлкнуть…','Напиши на клавиатуре слово cat.','Пять раз щёлкни по логотипу. Только тепло оденься!','Не копай под собой. Никогда.','Крипер? Где крипер?!'];
let n=0,hide,clicks=0;
function say(msg){text.textContent=msg;buddy.classList.add('show');clearTimeout(hide);hide=setTimeout(()=>buddy.classList.remove('show','dance'),5000)}
buddy.querySelector('button').onclick=()=>{if(++clicks%5===0){buddy.classList.add('dance');egg('dance');say('Танцуем!')}else say(lines[++n%lines.length])};
setTimeout(()=>say(lines[0]),2500);
setInterval(()=>{if(!document.hidden&&!buddy.classList.contains('show'))say(lines[++n%lines.length])},20000);

/* пасхалки */
document.querySelector('.sky b').onclick=()=>{document.body.classList.toggle('day');egg('moon');say('Ты управляешь временем!')};
let logo=0;
document.querySelector('.logo').addEventListener('click',()=>{if(++logo%5)return;egg('blizzard');say('Метель!');
  for(let i=0;i<220;i++){const s=add('i','bit');s.style.cssText=`left:${rnd(130)-30}vw;top:-10px;background:#fff`;
    s.animate([{},{transform:`translate(30vw,105vh)`}],{duration:1200+rnd(1800),delay:rnd(1500),fill:'forwards'}).onfinish=()=>s.remove()}});
let typed='';
addEventListener('keydown',e=>{typed=(typed+e.key.toLowerCase()).slice(-3);if(['cat','сфе','кот'].includes(typed)){egg('cat');const k=add('div','cat');k.textContent="🐈";setTimeout(()=>k.remove(),4100);say('Котик!')}});
})();
