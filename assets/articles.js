// Mobile menu and footer year for the articles pages.
(()=>{
  const btn=document.getElementById('menuBtn'),menu=document.getElementById('menu');
  if(btn&&menu){
    btn.addEventListener('click',()=>{const o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
    menu.addEventListener('click',e=>{if(e.target.tagName==='A'){menu.classList.remove('open');btn.setAttribute('aria-expanded',false)}});
  }
  const yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
})();
