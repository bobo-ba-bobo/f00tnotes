/* f00tnotes analytics: Vercel Web Analytics (privacy-light, no cookies).
 * Requires enabling Web Analytics once in the Vercel project dashboard;
 * until then the script below 404s harmlessly and events are dropped.
 * Custom events (scroll depth, outbound clicks) need a Vercel Pro plan;
 * on Hobby they are ignored, pageviews still count. */
(function () {
  'use strict';
  if(navigator.globalPrivacyControl || navigator.doNotTrack==='1') return;
  var fallback = document.createElement('script');
  fallback.src='/assets/readership.js';

  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  var s = document.createElement('script');
  s.defer = true;
  s.src = '/_vercel/insights/script.js';
  s.onerror = function(){ document.head.appendChild(fallback); };
  document.head.appendChild(s);

  function track(name, data) {
    try { window.va('event', { name: name, data: data || {} }); } catch (e) {}
  }

  document.addEventListener('reader-action',e=>{
    if (['substack_click','instagram_click','copy_link','share_return','next_essay','calculator_used'].includes(e.detail)) track(e.detail,{path:location.pathname});
  });
  // reading depth: fire once per threshold per page
  var marks = [25, 50, 75, 100], fired = {};
  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    var pct = Math.min(100, Math.round((window.scrollY / max) * 100));
    marks.forEach(function (m) {
      if (pct >= m && !fired[m]) { fired[m] = true; track('scroll_depth', { depth: m, path: location.pathname }); }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // outbound clicks
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    try {
      var u = new URL(a.href, location.href);
      if (u.hostname && u.hostname !== location.hostname) {
        track('outbound_click', { host: u.hostname, path: location.pathname });
      }
    } catch (err) {}
  });
})();
