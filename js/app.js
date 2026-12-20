// 互動指南主程式
(()=>{
'use strict';
const byId=id=>document.getElementById(id), all=(q,root=document)=>Array.from(root.querySelectorAll(q));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const pressed=(el,state)=>el.setAttribute('aria-pressed',String(state));
const make=(tag,cls,txt)=>{let e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e};
const jump=(el)=>{requestAnimationFrame(()=>el.scrollIntoView({block:'start'}))};

// 橡皮圈配色與字級
const wrap=document.querySelector('.tester');
for(const b of all('.sw')) b.addEventListener('click',()=>{
  wrap.style.setProperty('--rubber',b.dataset.hue);
  all('.sw').forEach(sw=>pressed(sw,sw===b));
  if(!reduced.matches) all('.rings use').forEach((r,i)=>r.animate?.([{translate:'0 0'},{translate:'0 -4px',offset:.4},{translate:'0 0'}],{duration:370,easing:'ease-out',delay:i*34}));
});
byId('size-up').onclick=e=>pressed(e.currentTarget,document.body.classList.toggle('large-type'));

// 前後照與拖曳對照
const cases=byId('case-gallery');
let chosen='1',angle='front';
function showPair(){
 for(const block of all('.case-panel',cases)) block.hidden=block.dataset.case!==chosen;
 for(const p of all('.comparison',cases)){
   p.hidden=p.dataset.angle!==angle;
   const range=p.querySelector('input');range.value=50;range.dispatchEvent(new Event('input'));
   const active=!p.hidden&&!p.parentElement.hidden;
   for(const img of all('img',p)){
     img.tabIndex=active&&!cases.classList.contains('is-dragging')?0:-1;
     if(active)img.loading='eager';
   }
 }
 for(const b of all('.photo-choices button',cases))pressed(b,b.dataset.case===chosen||b.dataset.angle===angle);
 byId('comparison-status').textContent='案例 '+chosen+' ／ 7　'+cases.querySelector('button[data-angle="'+angle+'"]').textContent;
}
for(const input of all('.curtain input',cases))input.oninput=()=>{
 const v=Number(input.value);input.closest('.comparison').style.setProperty('--cmp',v+'%');
 input.setAttribute('aria-valuetext','矯正前 '+v+'%，矯正後 '+(100-v)+'%');
 input.parentElement.querySelector('.prev-tag').style.opacity=v<18?0:1;
 input.parentElement.querySelector('.next-tag').style.opacity=v>82?0:1;
};
cases.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b)return;
 if(b.dataset.case)chosen=b.dataset.case;
 if(b.dataset.angle)angle=b.dataset.angle;
 if(b.dataset.display){
   cases.classList.toggle('is-dragging',b.dataset.display==='drag');
   for(const item of all('[data-display]',cases))pressed(item,item===b);
 }
 showPair();
});
cases.classList.add('gallery-active');
byId('comparison-status').hidden=false;
all('.fallback-title',cases).forEach(h=>h.hidden=true);

// 放大檢視圖片
const viewer=byId('image-viewer'),stage=byId('image-stage'),big=stage.querySelector('img'),zoom=byId('zoom-viewer');
function sized(on){
 stage.classList.toggle('large',on);zoom.textContent=on?'縮小':'放大';pressed(zoom,on);
 stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2;stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2;
}
if(typeof viewer.showModal==='function'){
 for(const photo of all('main figure img')){
  const title=photo.alt||'衛教圖片';
  photo.setAttribute('aria-label','放大查看'+title);photo.setAttribute('role','button');photo.setAttribute('aria-haspopup','dialog');photo.dataset.zoomable='';photo.tabIndex=0;
  const show=()=>{byId('image-title').textContent=title;big.src=photo.currentSrc||photo.src;big.alt=title;viewer.showModal();sized(false)};
  photo.onclick=show;photo.onkeydown=event=>{if(['Enter',' '].includes(event.key)){event.preventDefault();show()}};
 }
 big.onclick=zoom.onclick=()=>sized(!stage.classList.contains('large'));
 byId('close-viewer').onclick=()=>viewer.close();
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()};viewer.onclose=()=>big.removeAttribute('src');
 all('.interactive-hint').forEach(n=>n.hidden=false);
}
showPair();

// 看診問題清單
const checks=all('#chk .ck input');
function memo(){
 const chosen=checks.filter(b=>b.checked),n=chosen.length;
 byId('memo-title').textContent=n?'看診時，我想和醫師討論這 '+n+' 件事':'尚未勾選';
 byId('clear-check').hidden=byId('memo-list').hidden=!n;
 byId('memo-list').replaceChildren(...chosen.map(b=>make('li','',b.parentElement.textContent.trim())));
}
checks.forEach(b=>b.onchange=memo);byId('clear-check').onclick=()=>{checks.forEach(b=>b.checked=false);memo()};memo();

// 牙套生活小測驗
const questions=[
 {q:'剛戴上固定式牙套，想吃玉米，怎麼吃比較合適？',opts:['直接用門牙啃玉米棒','把煮軟的玉米粒切下來吃','換成爆米花'],right:1,why:'整根啃容易讓托槽鬆脫。把玉米煮軟、切下來再慢慢嚼，也要小心沒爆開的硬玉米粒。',id:'p5-1',read:'矯正時怎麼吃'},
 {q:'午餐前取下活動式維持器，放在哪裡比較好？',opts:['收進專用盒','用衛生紙包好放在餐盤上','先放進口袋'],right:0,why:'用衛生紙包著容易被當成垃圾丟掉，放進口袋也可能壓壞。外出時記得帶專用盒。',id:'p9-2',read:'維持器怎麼收'},
 {q:'孩子剛滿七歲，第一次做矯正評估，就要馬上戴牙套嗎？',opts:['等到乳牙全部換完才需要檢查','每個孩子都要馬上開始矯正','先看換牙與咬合，再決定追蹤或治療'],right:2,why:'第一次評估主要是了解牙齒萌發和咬合發育。有些孩子只需定期追蹤，發現問題也可以在七歲前先檢查。',id:'s2',read:'孩子何時要評估'}
];
const quiz=byId('quiz'),panel=byId('quiz-content');
let cur=0,score=0;
function renderQ(){
 const item=questions[cur];panel.replaceChildren();
 all('#steps i').forEach((step,i)=>step.classList.toggle('reached',i<=cur));
 if(!item){
  panel.append(make('h3','','完成三題！答對 '+score+' 題'),make('p','','記得把較硬的食物切小，維持器收進盒裡，孩子的換牙與咬合可以先請醫師看看。'));
  const reset=make('button','primary','再玩一次');panel.append(reset);reset.onclick=()=>{cur=0;score=0;renderQ()};return;
 }
 const title=make('h3','',(cur+1)+' / 3　'+item.q);
 const area=make('div');area.id='result';
 panel.append(title);
 for(const [i,opt] of item.opts.entries()){
   const b=make('button','answer');b.type='button';b.append(make('i','','ABC'[i]),make('span','',opt));
   b.onclick=()=>{
    const ok=i===item.right;if(ok)score++;
    all('button.answer',panel).forEach((btn,j)=>{btn.disabled=true;if(j===item.right){btn.classList.add('correct');btn.firstChild.textContent='✓'}});
    if(!ok)b.classList.add('miss');
    const feedback=make('p','',(ok?'答對了！':'這題選 '+ 'ABC'[item.right]+'。')+item.why);
    const next=make('button','primary',cur<2?'下一題 →':'看結果');
    next.onclick=()=>{cur++;renderQ();jump(quiz)};
    const read=make('a','',item.read+' →');read.href='#'+item.id;
    area.append(feedback,next,read);
    requestAnimationFrame(()=>area.scrollIntoView({block:'nearest'}));
   };panel.append(b);
 }
 panel.append(area);
}
renderQ();

// 主題搜尋與分類
const boxed=all('main>details'),query=byId('query'),result=byId('matches'),chips=all('.filters button');
const synonyms={鋼線:'矯正線',鐵線:'矯正線',維持器:'維持器',牙釘:'骨釘',黏膜:'黏膜',掉了:'掉',掉落:'掉',隱適美:'隱形',維持器盒:'維持器',鋼牙:'金屬',斷掉:'斷',刷牙:'刷牙'};
const normalize=s=>s.toLowerCase().replace(/[\s，、。？＋]/g,'');
const pages=boxed.flatMap(el=>{
 const h=el.querySelector('h2').textContent;
 const data=[{id:el.id,top:el.id,heading:h,text:normalize(el.querySelector('summary').textContent+' '+Array.from(el.querySelector('.body').children).filter(x=>!x.matches('details,.memo')).map(i=>i.textContent).join(' '))}];
 for(const sub of all('details.sub',el)){
    const view=sub.cloneNode(true);all('script,style,svg',view).forEach(v=>v.remove());
    data.push({id:sub.id,top:el.id,heading:sub.querySelector('summary').firstChild.textContent,text:normalize(view.textContent)});
 }
 return data;
});
let category='all';
function filter(){
 const text=normalize(query.value),alias=synonyms[text];
 const allowed=id=>category==='all'||category.split(' ').includes(id);
 const hits=text?pages.filter(p=>allowed(p.top)&&(p.text.includes(text)||(alias&&p.text.includes(alias)))):[];
 result.replaceChildren();
 byId('clear-search').hidden=!text;
 chips.forEach(b=>pressed(b,b.dataset.filter===category));
 for(const el of boxed)el.hidden=!allowed(el.id)||(!!text&&!hits.some(h=>h.top===el.id));
 if(text){
   if(!hits.length){const clear=make('button','mini','查看全部主題');clear.onclick=()=>{reset();query.focus()};result.append(make('p','','找不到符合的段落。試試「骨釘」、「拔牙」或「清潔」。'),clear)}
   else {
    result.append(make('p','','找到 '+hits.length+' 個段落，點選可直接閱讀。'));
    for(const h of hits){const link=make('a');link.href='#'+h.id;link.append(make('b','',h.top==='chk'?'✓':'0'+h.top.slice(1)),document.createTextNode(h.heading));result.append(link)}
   }
 }
}
function reset(){category='all';query.value='';filter()}
query.oninput=filter; byId('clear-search').onclick=()=>{query.value='';filter();query.focus()};
chips.forEach(b=>b.onclick=()=>{category=b.dataset.filter;query.value='';filter()});

// 頁內導覽與展開章節
function navigate(hash){
 if(['#about','#cases','#guide','#faq','#contact','#treatment'].includes(hash)){
   if(hash==='#guide'){quiz.hidden=true;reset()}
   jump(byId(hash.slice(1)));return;
 }
 const key=hash.slice(1)||'top',target=byId(key);
 if(!target||!(/^(s[1-9]|p[1-9]-[0-9]+|brush|chk|quiz|top|find|topics)$/.test(key)))return;
 if(key==='top'||key==='find'||key==='quiz'){quiz.hidden=key!=='quiz';if(key==='top')reset();if(key==='find')query.focus({preventScroll:true});jump(target);return}
 if(key==='topics'){jump(target);return}
 reset();
 const parent=target.closest('main>details');
 if(!parent)return;
 parent.open=true;target.open=true;
 if(key==='s3')byId('p3-2').open=true;
 if(key==='s6')byId('brush').open=true;
 jump(target);
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey)return;
 const h=a.getAttribute('href');
 e.preventDefault();
 if(location.hash!==h){try{location.hash=h}catch(err){}}
 navigate(h);
});
window.addEventListener('hashchange',()=>navigate(location.hash));
for(const id of ['s3','s6']){
 const section=byId(id);
 section.addEventListener('toggle',()=>{if(section.open&&!section.querySelector('details.sub[open]'))byId(id==='s3'?'p3-2':'brush').open=true});
}
filter();if(location.hash)navigate(location.hash);
})();
