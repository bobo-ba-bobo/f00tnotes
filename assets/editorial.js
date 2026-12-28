/* Navigation and keyboard access shared across the publication. */
(function () {
  var main = document.querySelector('main, .page, .wrap');
  if (main) {
    if (!main.id) main.id = 'main-content';
    var skip = document.createElement('a');
    skip.className = 'skip-link'; skip.href = '#' + main.id;
    skip.textContent = document.documentElement.dataset.lang === 'ko' ? '본문으로 건너뛰기' : 'Skip to content';
    document.body.prepend(skip);
    main.setAttribute('tabindex', '-1');
  }
  if(document.documentElement.lang==='ko'){
    const labels={'← Research':'← 리서치','Research':'리서치','Notes':'개념 사전','About':'소개','Startup DB':'기업 데이터','Browse by question ↗':'질문별로 읽기 ↗','Instagram':'인스타그램'}
    document.querySelectorAll('nav a,footer a,.home-head h2,.hero-eyebrow,.hd-title,.back').forEach(el=>{
      for(const node of el.childNodes){
        if(node.nodeType===3 && labels[node.textContent.trim()])node.textContent=labels[node.textContent.trim()]
      }
    })
  }
  var links = document.querySelector('.nav-links');
  if (links && !links.querySelector('a[href="/startupdb"]')) {
    var item = document.createElement('li');
    item.innerHTML = '<a href="/startupdb">Startup DB</a>';
    var instagram = links.querySelector('a[href*="instagram"]');
    if(document.documentElement.lang==='ko')item.firstChild.textContent='기업 데이터';
    const about=links.querySelector('a[href="/about"]');
    links.insertBefore(item, about ? about.closest('li') : instagram ? instagram.closest('li') : links.lastElementChild);
  }
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var path = new URL(a.href).pathname;
    if (new URL(a.href).origin === location.origin && (path === location.pathname || (path !== '/' && location.pathname.indexOf(path + '/') === 0))) {
      a.classList.add('active'); a.setAttribute('aria-current', 'page');
    }
  });
})();

// Keep the shared destination independent of tracking parameters.
(function () {
  const path = location.pathname;
  const topics=document.getElementById('topics');
  if(topics && location.hash==='#topics')topics.open=true;
  if(topics && location.pathname.startsWith('/notes/'))topics.hidden=true;
  const essay = path.startsWith('/research/');
  const note = path.startsWith('/notes/');
  const target = document.querySelector('.art-body, .home-entry, #g-content, #grid');
  if (!target) return;
  const ko = document.documentElement.lang === 'ko';
  const t = (en,kr) => ko ? kr : en;
  const url = location.origin + path;
  const emit = name => document.dispatchEvent(new CustomEvent('reader-action',{detail:name}));
  const panel = document.createElement('aside');
  panel.className = 'fn-follow';
  panel.innerHTML = '<strong>'+t('Get the next footnote','다음 각주를 받아보세요')+'</strong>'+
    '<div>'+t('Get independent research on AI, startups and software economics by email.','AI와 스타트업의 사업 모델을 분석한 글을 이메일로 받아보세요.')+'</div>'+
    '<div class="fn-actions"><a class="fn-primary" href="https://f00tnotes1.substack.com/subscribe" target="_blank" rel="noopener noreferrer">'+t('Subscribe on Substack ↗','Substack 구독 ↗')+'</a><a href="https://www.instagram.com/f00tnotes1/" target="_blank" rel="noopener">Instagram ↗</a><a href="/feed.xml">RSS ↗</a></div>';
  target.after(panel);
  document.addEventListener('click',e=>{
    if(e.target.closest('a[href="https://f00tnotes1.substack.com/subscribe"]')) emit('substack_click');
    if(e.target.closest('a[href*="instagram.com/f00tnotes1"]')) emit('instagram_click');
  });
  const next = {
    '/research/the-90-percent-margin-is-dead':['the-forgetting-problem','What would a customer lose by switching AI agents?','AI 에이전트를 바꾸면 고객은 무엇을 잃을까?'],
    '/research/the-forgetting-problem':['robots-cant-read-the-internet','Who owns what a robot learns on a factory floor?','공장에서 로봇이 배운 데이터는 누구의 것일까?'],
    '/research/robots-cant-read-the-internet':['top-30-unicorns','How do private investors put a price on a robotics company?','비상장 로봇 회사의 몸값은 어떻게 정할까?'],
    '/research/top-30-unicorns':['the-90-percent-margin-is-dead','What happens to software margins when AI usage doubles?','AI 사용량이 두 배가 되면 마진은 어떻게 될까?']
  }[path];
  if (next) {
    const link=document.createElement('a');
    link.className='fn-next'; link.href='/research/'+next[0];
    link.textContent=t('Read next · ','다음 글 · ')+t(next[1],next[2])+' →';
    link.onclick=()=>emit('next_essay');
    panel.before(link);
  }
  if(!essay && !note && path!='/startupdb/databricks') return;
  function controls(destination, title) {
    const box=document.createElement('div');
    box.className='fn-actions';
    function button(label,action){
      const b=document.createElement('button'); b.type='button';b.textContent=label;b.onclick=action;box.append(b);
    }
    const status=document.createElement('span');status.setAttribute('role','status');
    if(navigator.share) button(t('Share ↗','공유 ↗'),async()=>{
      try {await navigator.share({title:title||document.title,url:destination});emit('share_return');}
      catch(err){if(err.name!=='AbortError')status.textContent=t('Try Copy link.','링크를 복사해 주세요.');}
    });
    button(t('Copy link','링크 복사'),async()=>{
      try { await navigator.clipboard.writeText(destination);emit('copy_link');status.textContent=t('Copied','복사 완료'); }
      catch { window.prompt(t('Copy this link','링크 복사'),destination); }
    });
    box.append(status);return box;
  }
  const meta=document.querySelector('.art-metarow') || document.querySelector('.g-alternate:not([hidden])') || document.querySelector('.g-title');
  if(meta){
    if(meta.classList.contains('art-metarow')){
      const share=controls(url);
      const mountShare=()=>{if(meta.querySelector('.meta-item')&&!meta.contains(share)){meta.append(share);return true}return meta.contains(share)};
      if(!mountShare()){
        const observer=new MutationObserver(()=>{if(mountShare())observer.disconnect()});
        observer.observe(meta,{childList:true});
        setTimeout(()=>observer.disconnect(),10000);
      }
    }
    else meta.after(controls(url));
  } else panel.querySelector('.fn-actions').append(controls(url));
  if(path!=='/research/the-90-percent-margin-is-dead')return;
  const mount=()=>{
    const anchor=document.querySelector('#art-takeaways');
    if(!anchor || document.getElementById('margin-lab'))return;
    const lab=document.createElement('section');
    lab.id='margin-lab';
    lab.innerHTML='<strong>'+t('How much margin does inference cost you?','추론 비용에 따라 마진은 어떻게 달라질까?')+'</strong>'+
      '<div>'+t('Example · $100 monthly revenue, $10 in other direct costs.','가정 · 월 매출 $100, 기타 직접비 $10')+'</div>'+
      '<label for="inference-cost">'+t('Monthly inference cost','월 추론 비용')+' <b>$15</b></label>'+
      '<input type="range" id="inference-cost" min="0" max="100" value="15" step="1">'+
      '<output for="inference-cost"></output><div class="fn-bar"><i></i></div><small></small>';
    const range=lab.querySelector('input');
    function draw(){
      const cost=Number(range.value),margin=90-cost;
      lab.querySelector('b').textContent='$'+cost;
      lab.querySelector('output').textContent=margin+'% '+t('gross margin','매출총이익률');
      lab.querySelector('i').style.width=Math.abs(margin)+'%';
      lab.querySelector('i').style.background=margin<0?'#ffa681':'var(--accent)';
      lab.querySelector('small').textContent='($100 − $10 − $'+cost+') ÷ $100 = '+margin+'%';
    }
    range.oninput=draw;range.onchange=()=>emit('calculator_used');
    draw();lab.append(controls(url+'#margin-lab','AI gross margin calculator'));
    anchor.after(lab);
    if(location.hash==='#margin-lab')lab.scrollIntoView();
  };
  if(document.readyState==='complete')mount();else window.addEventListener('load',mount);
})();

// Desktop contents remain visible. On phones this is a compact disclosure.
(function(){
 const toc=document.querySelector('.art-toc');
 const nav=toc&&toc.querySelector('#toc-nav');
 if(!nav||toc.querySelector('.toc-toggle'))return;
 const ko=document.documentElement.lang==='ko';
 const b=document.createElement('button');b.type='button';b.className='toc-toggle';b.setAttribute('aria-controls','toc-nav');b.setAttribute('aria-expanded','false');
 const paint=()=>{const open=toc.classList.contains('toc-open');b.textContent=(open?'▾ ':'▸ ')+(ko?'목차':'Contents');b.setAttribute('aria-expanded',String(open))};
 b.onclick=()=>{toc.classList.toggle('toc-open');paint()};paint();toc.prepend(b);
 nav.addEventListener('click',e=>{if(e.target.closest('a')&&matchMedia('(max-width:700px)').matches){toc.classList.remove('toc-open');paint()}});
})();
