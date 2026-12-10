// POPIA cookie notice, shared by every page.
// Include with: <script src="(path to)assets/cookie-notice.js" data-privacy="(path to)privacy.html" defer></script>
// The site sets no tracking cookies (Umami analytics is cookieless), so this is a notice, not a consent switch.
// If analytics or ad pixels are added later, they must only load after the visitor accepts,
// and this text and privacy.html must be updated.
(()=>{
  const KEY='tsh-cookie-notice-v1';
  const me=document.currentScript;
  const privacy=(me&&me.dataset.privacy)||'privacy.html';
  try{if(localStorage.getItem(KEY))return}catch(e){}
  const css=`.ck{position:fixed;left:max(16px,env(safe-area-inset-left,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:70;max-width:420px;width:calc(100% - 32px);background:#0b1633;color:#e5eaf5;border:1px solid #c9a45c;padding:18px 20px;box-shadow:0 12px 32px rgba(0,0,0,.3);font:14px/1.55 Manrope,system-ui,sans-serif}
.ck p{margin:0 0 12px;font-family:inherit}.ck a{color:#c9a45c;font-weight:600}
.ck button{font:700 14px Manrope,system-ui,sans-serif;background:#c9a45c;color:#070e20;border:0;border-radius:2px;min-height:40px;padding:0 18px;cursor:pointer}
.ck button:focus-visible{outline:2px solid #fff;outline-offset:2px}`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const box=document.createElement('div');box.className='ck';box.setAttribute('role','region');box.setAttribute('aria-label','Cookie notice');
  box.innerHTML=`<p>We do not use tracking or advertising cookies. We count visits anonymously, without cookies, and we handle your personal information in line with POPIA. <a href="${privacy}">Read our privacy policy</a>.</p><button type="button">OK</button>`;
  box.querySelector('button').addEventListener('click',()=>{try{localStorage.setItem(KEY,new Date().toISOString())}catch(e){}box.remove()});
  const add=()=>document.body.appendChild(box);
  document.body?add():document.addEventListener('DOMContentLoaded',add);
})();
