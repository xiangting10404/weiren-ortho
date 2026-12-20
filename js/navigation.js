// 手機選單、導覽與牙套示意圖
;(()=>{
 const menu = document.getElementById('journey-menu'),toggle = document.getElementById('menu-switch');
 function expand(on){
  toggle.setAttribute('aria-expanded',String(on));
  toggle.setAttribute('aria-label',on?'關閉導覽選單':'開啟導覽選單');
  toggle.querySelector('path').setAttribute('d',on?'M5 5l14 14M5 19L19 5':'M3 6h18M3 12h18M3 18h18');
  menu.classList.toggle('is-open',on);
 }
 toggle.onclick=()=>expand(!menu.classList.contains('is-open'));
 document.addEventListener('click',ev=>{if(!ev.target.closest('#menu-switch'))expand(false)});
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&menu.classList.contains('is-open')){expand(false);toggle.focus()}});
 document.addEventListener('focusin',ev=>{if(!ev.target.closest('#mast'))expand(false)});
 const nav = [...menu.querySelectorAll('a')];
 if(window.IntersectionObserver){
  const tracker=new IntersectionObserver(entries=>{
   for(const item of entries)if(item.isIntersecting){
      nav.forEach(link=>{if(link.hash==='#'+item.target.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')});
   }
  },{rootMargin:'-15% 0px -55% 0px',threshold:0});
  nav.forEach(a=>tracker.observe(document.querySelector(a.hash)));
  tracker.observe(document.querySelector('.journey-hero'));
 }
 const photo=document.querySelector('#p4-1 img');
 document.querySelectorAll('.method-pic').forEach(p=>{
   const img=new Image();img.loading='lazy';img.decoding='async';img.alt=p.dataset.part==='fixed'?'傳統金屬矯正器示意':'透明牙套示意';img.src=photo.src;p.append(img);
 });
})();
