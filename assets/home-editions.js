(function () {
  'use strict';
  var ko=window.F00TLang && window.F00TLang.get()==='ko';
  function l(en,kr){return ko?kr:en;}
  function put(parent,tag,cls,value){
    var el=document.createElement(tag); if(cls)el.className=cls;
    if(value!=null)el.textContent=value; parent.appendChild(el); return el;
  }
  function valid(path){return typeof path==='string' && /^\/(?![\/\\])/.test(path);}
  var research=document.getElementById('home-research'),
      note=document.getElementById('home-notes'),
      data=document.getElementById('home-db');
  if(!research||!note||!data)return;
  var label={
    'the-90-percent-margin-is-dead':['90% 마진의 시대는 끝났다','AI는 SaaS를 없애기보다 수익 구조를 바꾼다.'],
    'top-30-unicorns':['세계에서 가장 비싼 비상장 기업 30곳','비상장 기업의 몸값은 어떻게 정해질까?'],
    'robots-cant-read-the-internet':['로봇은 인터넷을 읽을 수 없다','로봇 학습에 필요한 데이터는 어디서 올까?'],
    'the-forgetting-problem':['망각의 문제','AI 에이전트의 기억은 어떻게 만들어지는가?']
  };
  fetch('/_admin/posts/index.json',{cache:'no-store'}).then(function(r){
    if(!r.ok)throw Error('Could not load issues'); return r.json();
  }).then(function(posts){
    if(!Array.isArray(posts))return;
    var list=posts.filter(function(p){return p.status==='published' && p.title && p.id;}).sort(function(a,b){return new Date(a.createdAt)-new Date(b.createdAt);});
    if(!list.length)return;
    var p=list[list.length-1], x=list[list.length-2];
    function name(p){return ko&&(p.title_ko||(label[p.id]||[])[0])||p.title;}
    function url(p){return valid(p.url) ? p.url : '/post?id='+encodeURIComponent(p.id);}
    var wrap=document.createDocumentFragment();var a=put(wrap,'a','home-lead');a.href=url(p);
    if(valid(p.cover)){
      var image=put(a,'img','home-cover');image.src=ko && p.preview && /^\/assets\/plate-(?:the-90-percent-margin-is-dead|robots-cant-read-the-internet|the-forgetting-problem|top-30-unicorns)\.svg$/.test(p.preview) ? p.preview.replace('.svg','.ko.svg') : p.preview || p.cover;image.alt='';image.decoding='async';image.addEventListener('error',function(){image.remove();});
    }
    var date=String(p.createdAt||'').slice(0,10).replace(/-/g,'.');
    put(a,'span','home-meta','NO. '+String(list.length).padStart(3,'0')+(date?' / '+date:''));
    put(a,'strong','home-title',name(p));
    var sub=ko&&(p.subtitle_ko||(label[p.id]||[])[1])||p.hook||p.subtitle;
    if(sub)put(a,'span','home-subtitle',sub);
    if(p.readingTime)put(a,'span','home-readmeta',[ko?p.readingTime.replace(/\s*min(?:utes?)?\s*read/i,'분'):p.readingTime,p.takeaways&&p.takeaways.length+(ko?'개 핵심 요점':' key takeaways'),l('Read research ↗','리서치 읽기 ↗')].filter(Boolean).join(' · '));
    if(x){var link=put(wrap,'a','home-second',l('Also read: ','함께 읽기 · ')+name(x)+' ↗');link.href=url(x);}
    research.replaceChildren(wrap);
  }).catch(function(){ /* Static published issue remains a usable fallback. */ });
  var notes=window.F00T_GLOSSARY&&window.F00T_GLOSSARY.terms;
  if(Array.isArray(notes)){
    var rows=['gmv','context-window','rag'].map(function(slug){return notes.find(function(t){return t.slug===slug;});}).filter(Boolean);
    if(rows.length){
      var nf=document.createDocumentFragment();
      rows.forEach(function(t){
        var a=put(nf,'a','home-note');a.href='/notes/'+encodeURIComponent(t.slug);
        put(a,'strong',null,ko&&['gmv','gross-margin','secondary-sale'].includes(t.slug)?t.term_ko:t.term);
        put(a,'small',null,ko&&t.hover_ko||t.hover);
      });
      note.replaceChildren(nf);
    }
  }
  if(typeof STARTUPS!=='undefined'&&Array.isArray(STARTUPS)&&STARTUPS.length){
    var df=document.createDocumentFragment(),total=put(df,'div','home-total');
    put(total,'strong',null,STARTUPS.length);
    put(total,'span',null,l('companies tracked','추적 중인 기업'));
    var count=STARTUPS.reduce(function(n,row){n[row.st]=(n[row.st]||0)+1;return n;},Object.create(null));
    put(df,'p','home-mini-stat',l('PRIVATE ','비상장 ')+(count.private||0)+l('  /  IPO ','  /  상장 ')+(count.ipo||0)+l('  /  M&A ','  /  인수 ')+(count.acquired||0));
    var rows=put(df,'div','home-data-list');
    var shopify=put(rows,'a','home-data-row');shopify.href='/startupdb/shopify';put(shopify,'strong',null,'Shopify ↗');put(shopify,'span',null,l('IPO','상장'));
    ['DoorDash','Airbnb','Snowflake','Canva'].forEach(function(n){
      var p=STARTUPS.find(function(r){return r.n===n;});if(!p)return;
      var row=put(rows,valid(p.url)?'a':'div','home-data-row');
      if(valid(p.url))row.href=p.url;
      put(row,'strong',null,p.n+(valid(p.url)?' ↗':''));
      var statuses={private:l('Private','비상장'),ipo:l('IPO','상장'),acquired:l('Acquired','인수'),defunct:l('Defunct','실패')};
      put(row,'span',null,statuses[p.st]||p.s);
    });
    data.replaceChildren(df);
  }
})();
