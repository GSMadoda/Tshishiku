// Visitor analytics (Umami Cloud: cookieless, no personal data). Shared by every page.
//
// ON since 2026-12-10. Website ID from the Umami Cloud account. Clearing UMAMI_ID switches
// analytics off; if you do, also update sections 4 and 8 of privacy.html.
// Umami is cookieless, which is why the site needs no cookie banner. Adding anything that sets
// cookies or identifies visitors (e.g. Google Analytics, Meta Pixel) needs a consent banner first.
//
// Button clicks are counted through data-umami-event="..." attributes in the HTML.
// Never send names, phone numbers or message text to analytics.
(()=>{
  const UMAMI_ID='07cb1ee6-d113-47b6-a7e2-03cea2162577';
  // skip local test copies so they don't count as visitors
  const local=location.protocol==='file:'||/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if(!UMAMI_ID||local)return;
  const s=document.createElement('script');
  s.defer=true;
  s.src='https://cloud.umami.is/script.js';
  s.dataset.websiteId=UMAMI_ID;
  document.head.appendChild(s);
})();
// Safe to call from any page: does nothing when analytics is off.
window.trackEvent=(name,data)=>{try{window.umami&&window.umami.track(name,data)}catch(e){}};
