// Visitor analytics (Umami Cloud: cookieless, no personal data). Shared by every page.
//
// TO SWITCH ON: create a free account at umami.is, add the website, copy its Website ID
// into UMAMI_ID below, then update section 8 of privacy.html (it currently says there is
// no analytics). Until UMAMI_ID is filled in, this file does nothing.
//
// Button clicks are counted through data-umami-event="..." attributes in the HTML.
// Never send names, phone numbers or message text to analytics.
(()=>{
  const UMAMI_ID='';
  if(!UMAMI_ID)return;
  const s=document.createElement('script');
  s.defer=true;
  s.src='https://cloud.umami.is/script.js';
  s.dataset.websiteId=UMAMI_ID;
  s.dataset.domains='www.tshishikuattorneys.co.za,tshishikuattorneys.co.za'; // ignore test/preview copies
  document.head.appendChild(s);
})();
// Safe to call from any page: does nothing when analytics is off.
window.trackEvent=(name,data)=>{try{window.umami&&window.umami.track(name,data)}catch(e){}};
