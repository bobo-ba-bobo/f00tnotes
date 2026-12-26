// Page-level signals only. No cookies, persistent IDs, URLs with queries or free-form values.
(() => {
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1' || navigator.webdriver) return;
  const path = location.pathname;
  const sent = new Set();
  const known = ['instagram','threads','x','newsletter','linkedin','search','rss'];
  function channel() {
    const tag = new URLSearchParams(location.search).get('utm_source');
    if (known.includes(tag)) return tag;
    if (!document.referrer) return 'direct';
    const host = new URL(document.referrer).hostname;
    if (host === location.hostname) return 'internal';
    if (/(^|\.)google\.[a-z.]+$|(^|\.)(bing|duckduckgo)\.com$/.test(host)) return 'search';
    if (/(^|\.)(x\.com|twitter\.com|t\.co)$/.test(host)) return 'x';
    return known.find(name=>host.endsWith('.'+name+'.com') || host===name+'.com' || host===name+'.net') || 'other';
  }
  const source=channel();
  function record(event) {
    if (sent.has(event)) return;
    sent.add(event);
    fetch('/api/read',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,
      headers:{'Content-Type':'application/json'},body:JSON.stringify({event,path,source})}).catch(()=>{});
  }
  document.addEventListener('reader-action',e=>record(e.detail));
  const view=()=>{if(!document.hidden) record('view');};
  document.addEventListener('visibilitychange',view);
  view();
  document.addEventListener('click',e=>{
    const a=e.target.closest('a');
    if(!a || a.origin!==location.origin) return;
    if(a.pathname==='/feed.xml') record('rss_click');
    if(path.startsWith('/notes/') && a.pathname.startsWith('/research/')) record('note_to_essay');
  });
  if (!path.startsWith('/research/')) return;
  let seconds=0;
  const timer=setInterval(()=>{
    if(document.hidden) return;
    const body=document.querySelector('.art-body');
    if(!body || body.innerText.length<500) return;
    seconds++;
    if(seconds===30) record('visible_30s');
    const r=body.getBoundingClientRect();
    const fraction=(innerHeight-r.top)/r.height;
    if(seconds>=30 && fraction>=0.5) record('half');
    if(seconds>=60 && fraction>=0.9){ record('near_end'); clearInterval(timer); }
  },1000);
})();
