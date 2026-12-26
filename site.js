const projects=[
 ['air-force-1','Air Force 1','Footwear campaign','A bold typographic footwear campaign using a vivid red palette and oversized lettering to highlight the classic silhouette.'],
 ['margarita','Margarita','Cocktail poster','A bright cocktail poster pairing tall green typography with a vivid yellow background and a fresh lime garnish.'],
 ['espresso-martini','Espresso Martini','Cocktail poster','A textured editorial poster with repeated display lettering and a central espresso martini image.'],
 ['dior-sauvage','Dior Sauvage','Fragrance campaign','A dark fragrance campaign exploring dramatic smoke, oversized type and atmospheric product imagery.'],
 ['airpods','AirPods','Product campaign','A minimal product poster with a soft monochrome palette and clean typography.'],
 ['street-headwear','Street Headwear','Retail campaign','A streetwear promotion using distressed typography and a textured, monochrome composition.'],
 ['kyaw-min-kyaw','Kyaw Min Kyaw Store','Retail campaign','A retail campaign placing headwear in a bright coastal setting with a clear brand signature.']
];
projects.push(...[["adidas-messi", "Adidas × Messi", "Poster design", "A graphic design project from the portfolio collection."], ["matcha-latte", "Matcha Latte", "Poster design", "A graphic design project from the portfolio collection."], ["mohinga", "Mohinga", "Poster design", "A graphic design project from the portfolio collection."], ["shan-noodles", "Shan Noodles", "Poster design", "A graphic design project from the portfolio collection."], ["superman", "Superman", "Poster design", "A graphic design project from the portfolio collection."], ["still-screaming", "Still Screaming", "Poster design", "A graphic design project from the portfolio collection."], ["new-arrival", "New Arrival", "Poster design", "A graphic design project from the portfolio collection."], ["cap-collection", "Cap Collection", "Poster design", "A graphic design project from the portfolio collection."], ["street-caps", "Street Caps", "Poster design", "A graphic design project from the portfolio collection."], ["new-arrival-2", "New Arrival · 2", "Poster design", "A graphic design project from the portfolio collection."], ["new-arrival-3", "New Arrival · 3", "Poster design", "A graphic design project from the portfolio collection."], ["new-arrival-4", "New Arrival · 4", "Poster design", "A graphic design project from the portfolio collection."], ["new-arrival-5", "New Arrival · 5", "Poster design", "A graphic design project from the portfolio collection."], ["new-arrival-6", "New Arrival · 6", "Poster design", "A graphic design project from the portfolio collection."], ["cap-collection-3", "Cap Collection · 3", "Poster design", "A graphic design project from the portfolio collection."], ["cap-collection-4", "Cap Collection · 4", "Poster design", "A graphic design project from the portfolio collection."], ["street-caps-3", "Street Headwear · 3", "Poster design", "A graphic design project from the portfolio collection."], ["street-caps-4", "Street Headwear · 4", "Poster design", "A graphic design project from the portfolio collection."]]);
const groups=[
 {slug:'fashion',title:'Fashion',cover:'air-force-1',items:['air-force-1','dior-sauvage','adidas-messi','street-headwear','new-arrival','new-arrival-2','new-arrival-3','new-arrival-4','new-arrival-5','new-arrival-6','cap-collection','cap-collection-3','cap-collection-4','street-caps','street-caps-3','street-caps-4']},
 {slug:'food-drinks',title:'Food & Drinks',cover:'espresso-martini',items:['espresso-martini','margarita','matcha-latte','mohinga','shan-noodles']},
 {slug:'tech',title:'Tech',cover:'airpods',items:['airpods']},
 {slug:'movie-poster',title:'Movie Poster',cover:'superman',items:['superman']},
 {slug:'others',title:'Others',cover:'still-screaming',items:['still-screaming','kyaw-min-kyaw']}
];
const grid=document.querySelector('#projects');
function projectById(id){return projects.find(p=>p[0]===id)}
function card(slug,title,caption,href,index){
 const a=document.createElement('a');a.className='project';a.href=href;
 const img=document.createElement('img');img.src='poster-'+slug+'.webp';img.alt='';img.loading=index<2?'eager':'lazy';
 const h=document.createElement('h3');h.textContent=title;
 const small=document.createElement('small');small.textContent=caption;
 a.append(img,h,small);return a;
}
groups.forEach((g,i)=>grid.append(card(g.cover,g.title,g.items.length+' design'+(g.items.length===1?'':'s')+' · View collection','#category/'+g.slug,i)));
function route(){
 const categoryMatch=location.hash.match(/^#category\/([^/]+)$/);
 const projectMatch=location.hash.match(/^#project\/([^/]+)$/);
 const group=categoryMatch&&groups.find(g=>g.slug===categoryMatch[1]);
 const project=projectMatch&&projectById(projectMatch[1]);
 const detail=document.querySelector('#detail'),collection=document.querySelector('#collection'),landing=document.querySelector('#landing');
 const wasSubpage=detail.hidden===false||collection.hidden===false;
 detail.hidden=!project;collection.hidden=!group;landing.hidden=!!(group||project);
 if(group){
  document.querySelector('#collection-title').textContent=group.title;
  document.querySelector('#collection-count').textContent=group.items.length+' design'+(group.items.length===1?'':'s');
  const target=document.querySelector('#collection-grid');target.replaceChildren();
  group.items.forEach((id,i)=>{const p=projectById(id);if(p)target.append(card(id,p[1],String(i+1).padStart(2,'0'),'#project/'+id,i))});
  window.scrollTo({top:0,behavior:'instant'});
 }else if(project){
  const [slug,title,category,copy]=project;
  const parent=groups.find(g=>g.items.includes(slug));
  const img=document.querySelector('#detail-img');img.src='poster-'+slug+'.webp';img.alt=title+' poster';
  document.querySelector('#detail-category').textContent=parent?parent.title:category;
  const position=parent?parent.items.indexOf(slug):0;
  document.querySelector('#detail-number').textContent=String(position+1).padStart(2,'0')+' / '+String(parent?parent.items.length:1).padStart(2,'0');
  document.querySelector('#detail-title').textContent=title;
  document.querySelector('#detail-copy').textContent=copy;
  document.querySelector('#detail-back').href=parent?'#category/'+parent.slug:'#work';
  document.querySelector('#next-project').href=parent?'#project/'+parent.items[(position+1)%parent.items.length]:'#work';
  document.querySelector('#next-project').hidden=!parent||parent.items.length<2;
  window.scrollTo({top:0,behavior:'instant'});
 }else if(wasSubpage){
  requestAnimationFrame(()=>{const target=document.getElementById(location.hash.slice(1));if(target)target.scrollIntoView();else window.scrollTo(0,0)});
 }
}
addEventListener('hashchange',route);route();
function updateClock(){
 const now=new Date();const el=document.querySelector('#clock');
 el.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/London'}).format(now)+' London';
 el.dateTime=now.toISOString();
}
updateClock();setInterval(updateClock,15000);
const canvas=document.querySelector('#dots'),ctx=canvas.getContext('2d');
const mask=document.createElement('canvas'),m=mask.getContext('2d',{willReadFrequently:true});
let dots=[],width=0,height=0,mouse={x:-9999,y:-9999},raf=0;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function resize(){
 const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;
 if(!width||!height)return;
 const dpr=Math.min(devicePixelRatio||1,2);
 canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 mask.width=Math.ceil(width);mask.height=Math.ceil(height);
 let size=height*1.02;
 m.font='400 '+size+'px Anton, Impact, Arial Narrow, sans-serif';
 const measured=m.measureText('KHANT').width;
 size*=Math.min(1,width*.91/measured);
 m.font='400 '+size+'px Anton, Impact, Arial Narrow, sans-serif';
 m.textAlign='center';m.textBaseline='middle';m.fillText('KHANT',width/2,height*.52);
 const pixels=m.getImageData(0,0,mask.width,mask.height).data;
 const step=width<600?3:4;dots=[];
 for(let y=0;y<mask.height;y+=step)for(let x=0;x<mask.width;x+=step){
  if(pixels[(y*mask.width+x)*4+3]>120)dots.push({x,y,ox:0,oy:0});
 }
 draw(0);
}
function draw(t){
 ctx.clearRect(0,0,width,height);ctx.fillStyle='#f44935';
 for(const d of dots){
  const dx=d.x-mouse.x,dy=d.y-mouse.y,dist=Math.hypot(dx,dy),force=dist<65?(1-dist/65)*15:0;
  const tx=dist?dx/dist*force:0,ty=dist?dy/dist*force:0;
  d.ox+=(tx-d.ox)*.14;d.oy+=(ty-d.oy)*.14;
  ctx.beginPath();ctx.arc(d.x+d.ox,d.y+d.oy,width<600?1.1:1.5,0,Math.PI*2);ctx.fill();
 }
 if(!reduce.matches)raf=requestAnimationFrame(draw);
}
canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top}});
canvas.addEventListener('pointerleave',()=>{mouse={x:-9999,y:-9999}});
new ResizeObserver(()=>{cancelAnimationFrame(raf);resize()}).observe(canvas);
document.fonts.ready.then(()=>{cancelAnimationFrame(raf);resize()});
reduce.addEventListener('change',()=>{cancelAnimationFrame(raf);draw(0)});

const logos=[
 ['mandalay','Cafe Mandalay'],['kyaw-min-kyaw','Kyaw Min Kyaw Store'],
 ['shan-heat','Shan Heat'],['kkz','KKZ Monogram'],['noctrune','Noctrune'],['ferro','Ferro']
];
const logoGrid=document.querySelector('#logo-grid');
logos.forEach(([slug,title])=>{
 const b=document.createElement('button');b.className='logo-tile';b.type='button';
 const img=document.createElement('img');img.src='logo-'+slug+'.png';img.alt=title+' logo';img.loading='lazy';
 const label=document.createElement('span');label.textContent=title;b.append(img,label);
 b.addEventListener('click',()=>{document.querySelector('#logo-large').src=img.src;document.querySelector('#logo-large').alt=img.alt;document.querySelector('#logo-name').textContent=title;document.querySelector('#logo-dialog').showModal()});
 logoGrid.append(b);
});
document.querySelector('#logo-close').onclick=()=>document.querySelector('#logo-dialog').close();
document.querySelector('#logo-dialog').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
document.querySelector('#work-count').textContent='05 collections';
