/* f00tnotes glossary engine
 * - autolink(root): wrap the FIRST occurrence of each glossary term in body text
 * - initTooltips(root): footnote-style hover bubble on .gloss links
 * - renderConceptPage(): render a single concept page from the slug in the URL
 * Depends on window.F00T_GLOSSARY (assets/glossary-data.js).
 */
(function () {
  'use strict';

  var DATA = (window.F00T_GLOSSARY && window.F00T_GLOSSARY.terms) || [];
  var BY_SLUG = {};
  DATA.forEach(function (t) { BY_SLUG[t.slug] = t; });

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function escReg(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  /* ---------- i18n ---------- */
  function L() { return (window.F00TLang && window.F00TLang.get && window.F00TLang.get() === 'ko') ? 'ko' : 'en'; }
  function isKo() { return L() === 'ko'; }
  // pick a localized field: returns <field>_ko in Korean when present
  function pick(o, field) { var k = field + '_ko'; return (isKo() && o[k] != null) ? o[k] : o[field]; }
  var koreanFirst = new Set(['token','gross-margin','marginal-cost','gmv','secondary-sale','revenue-multiple','quantization']);
  function leadTerm(t){return !isKo() || !koreanFirst.has(t.slug) ? t.term : t.term_ko||t.term;}
  function aliasesOf(t) { return (isKo() && t.aliases_ko) ? t.aliases_ko : (t.aliases || []); }

  var STR = {
    en: { openNote: 'Open full note &rarr;', related: 'Related notes', more: 'More notes',
          appearsIn: 'Appears in: ', thinkLike: 'Think of it like', contents: 'Contents',
          glossaryAll: 'ALL NOTES', glossary: 'NOTES', notFound: 'Note not found',
          notExist: 'That note does not exist (yet).',
          indexLede: 'A bilingual dictionary for the ideas behind tech and business. Look up a term in either language, then follow the footnote to see where it matters.',
          searchPlaceholder: 'Search in English or Korean (e.g. GMV, 총거래액)', noResult: 'No terms match that search.',
          notes: function (n) { return n + ' notes'; }, articleTitle: 'The Forgetting Problem' },
    ko: { openNote: '전체 각주 열기 &rarr;', related: '관련 각주', more: '다른 각주',
          appearsIn: '연결된 리서치: ', thinkLike: '비유하자면', contents: '목차',
          glossaryAll: '각주 전체', glossary: '각주', notFound: '각주를 찾을 수 없습니다',
          notExist: '아직 등록되지 않은 각주입니다.',
          indexLede: '투자와 기술을 이해하는 데 필요한 개념입니다. 정의와 작동 원리, 실제 기업 사례를 함께 살펴보세요.',
          searchPlaceholder: '한·영 용어 검색 (예: 총거래액, GMV)', noResult: '검색 결과가 없습니다.',
          notes: function (n) { return n + '개'; }, articleTitle: '망각의 문제' }
  };
  function S(k) { return (STR[L()] || STR.en)[k]; }
  var CAT_KO = { 'Foundations': '기초', 'Context': '컨텍스트', 'Memory': '메모리',
    'Reasoning': '추론', 'Action': '실행', 'Business': '비즈니스', 'Plumbing': '인프라',
    'Robotics': '로보틱스', 'Data': '데이터', 'Hardware': '하드웨어' };
  function catLabel(c) { return isKo() ? (CAT_KO[c] || c) : c; }

  /* ---------- 1. AUTOLINK ---------- */
  // Wrap the first occurrence of each term. One link per term across the whole body.
  function autolink(root) {
    if (!root) return;
    var used = {};
    var aliases = [];
    DATA.forEach(function (t) {
      aliasesOf(t).forEach(function (a) {
        aliases.push({ slug: t.slug, text: a, len: a.length });
      });
    });
    // longest aliases first so "context window" wins over a bare "context"
    aliases.sort(function (a, b) { return b.len - a.len; });
    aliases.forEach(function (a) {
      // boundary: not preceded/followed by a word char or hyphen
      a.re = new RegExp('(^|[^\\w-])(' + escReg(a.text) + ')(?![\\w-])', 'i');
    });

    // snapshot eligible text nodes (skip code, pre, headings, existing links, .no-gloss)
    var nodes = [];
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p = n.parentNode;
        while (p && p !== root) {
          var tag = p.nodeName;
          if (tag === 'CODE' || tag === 'PRE' || tag === 'A' || /^H[1-6]$/.test(tag)) {
            return NodeFilter.FILTER_REJECT;
          }
          if (p.classList && p.classList.contains('no-gloss')) return NodeFilter.FILTER_REJECT;
          p = p.parentNode;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(processNode);
    renderMarginNotes(root);

    function processNode(node) {
      var text = node.nodeValue;
      var best = null;
      for (var i = 0; i < aliases.length; i++) {
        var a = aliases[i];
        if (used[a.slug]) continue;
        var m = a.re.exec(text);
        if (!m) continue;
        var idx = m.index + m[1].length;
        if (best === null || idx < best.idx || (idx === best.idx && a.len > best.matchLen)) {
          best = { a: a, idx: idx, matchLen: m[2].length, matched: m[2] };
        }
      }
      if (!best) return;
      used[best.a.slug] = true;

      var before = text.slice(0, best.idx);
      var after = text.slice(best.idx + best.matchLen);
      var frag = document.createDocumentFragment();
      if (before) frag.appendChild(document.createTextNode(before));

      var link = document.createElement('a');
      link.href = '/notes/' + best.a.slug;
      link.className = 'gloss';
      link.setAttribute('data-slug', best.a.slug);
      link.textContent = best.matched;
      frag.appendChild(link);

      var afterNode = document.createTextNode(after);
      frag.appendChild(afterNode);
      node.parentNode.replaceChild(frag, node);

      if (after) processNode(afterNode); // catch other terms later in the same sentence
    }
  }

  /* ---------- 2. TOOLTIP ---------- */
  function initTooltips(root) {
    root = root || document;
    var tip = document.getElementById('gloss-tip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'gloss-tip';
      tip.setAttribute('role', 'tooltip');
      tip.hidden = true;
      document.body.appendChild(tip);
    }
    var showTimer = null, hideTimer = null;

    function fill(slug) {
      var t = BY_SLUG[slug];
      if (!t) return false;
      tip.setAttribute('data-slug', slug);
      tip.innerHTML =
        '<div class="tip-head">' +
          '<span class="tip-term">' + escHtml(leadTerm(t)) + '</span>' +
          '<span class="tip-cat">' + escHtml(catLabel(t.category)) + '</span>' +
        '</div>' +
        '<div class="tip-body">' + escHtml(pick(t, 'hover')) + '</div>' +
        '<div class="tip-foot">' + S('openNote') + '</div>';
      return true;
    }

    function place(linkEl) {
      // measure off-screen first
      tip.hidden = false;
      var r = linkEl.getBoundingClientRect();
      var tr = tip.getBoundingClientRect();
      var margin = 10, gap = 8;
      var left = r.left + (r.width / 2) - (tr.width / 2);
      left = Math.max(margin, Math.min(left, window.innerWidth - tr.width - margin));
      var top = r.bottom + gap;            // below the word by default
      var below = true;
      if (top + tr.height > window.innerHeight - margin && r.top - gap - tr.height > margin) {
        top = r.top - gap - tr.height;     // flip above if no room below
        below = false;
      }
      tip.style.left = (left + window.scrollX) + 'px';
      tip.style.top = (top + window.scrollY) + 'px';
      tip.setAttribute('data-pos', below ? 'below' : 'above');
    }

    function show(linkEl) {
      var slug = linkEl.getAttribute('data-slug');
      if (!fill(slug)) return;
      place(linkEl);
      requestAnimationFrame(function () { tip.classList.add('show'); });
    }
    function cancelHide() { clearTimeout(hideTimer); }
    function scheduleHide() {
      clearTimeout(hideTimer);
      // generous delay so the cursor can travel from the word into the bubble
      hideTimer = setTimeout(function () {
        tip.classList.remove('show');
        setTimeout(function () { if (!tip.classList.contains('show')) tip.hidden = true; }, 160);
      }, 240);
    }

    function onEnter(e) {
      var link = e.target.closest && e.target.closest('a.gloss');
      if (!link) return;
      cancelHide();
      clearTimeout(showTimer);
      showTimer = setTimeout(function () { show(link); }, 110);
    }
    function onLeave(e) {
      var link = e.target.closest && e.target.closest('a.gloss');
      if (!link) return;
      clearTimeout(showTimer);
      scheduleHide();
    }

    root.addEventListener('mouseover', onEnter);
    root.addEventListener('mouseout', onLeave);

    // keep the bubble alive while the cursor is inside it; click opens the note
    tip.addEventListener('mouseenter', cancelHide);
    tip.addEventListener('mouseleave', scheduleHide);
    tip.addEventListener('click', function () {
      var slug = tip.getAttribute('data-slug');
      if (slug) location.href = '/notes/' + slug;
    });

    // keyboard accessibility
    root.addEventListener('focusin', function (e) {
      var link = e.target.closest && e.target.closest('a.gloss');
      if (link) { cancelHide(); show(link); }
    });
    root.addEventListener('focusout', function (e) {
      var link = e.target.closest && e.target.closest('a.gloss');
      if (link) scheduleHide();
    });
    window.addEventListener('scroll', function () { if (tip.classList.contains('show')) scheduleHide(); }, { passive: true });
  }

  /* ---------- 3. CONCEPT PAGE ---------- */
  function stars(n) {
    n = n || 1;
    return '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n);
  }
  function slugFromUrl() {
    var qs = new URLSearchParams(location.search);
    if (qs.get('term')) return qs.get('term');
    var parts = location.pathname.replace(/\/+$/, '').split('/');
    var last = parts[parts.length - 1];
    if (last && last !== 'notes' && last !== 'notes.html') return last.replace(/\.html$/, '');
    return '';
  }

  function renderConceptPage() {
    var slug = slugFromUrl();
    var titleEl = document.getElementById('g-title');
    var bodyWrap = document.getElementById('g-content');
    if (!bodyWrap) return;
    document.documentElement.lang = L();
    var topicPaths = document.getElementById('topics'); if(topicPaths)topicPaths.hidden=!!slug;
    var backLink = document.getElementById('g-back');
    if (backLink) backLink.hidden = !slug;

    // no slug -> the glossary index (navigator)
    if (!slug) { renderIndex(titleEl, bodyWrap); return; }

    var t = BY_SLUG[slug];
    if (!t) {
      if (titleEl) titleEl.textContent = S('notFound');
      var catEl0 = document.getElementById('g-cat'); if (catEl0) catEl0.textContent = S('glossary');
      bodyWrap.innerHTML =
        '<p class="g-lede">' + escHtml(S('notExist')) + '</p>' +
        relatedList(null);
      return;
    }

    var leadLang = isKo() && koreanFirst.has(t.slug) ? 'ko' : 'en';
    var lead = leadTerm(t);
    var alternate = leadLang === 'ko' ? t.term : t.term_ko;
    document.title = lead + ' - f00tnotes¹';
    if (titleEl) { titleEl.textContent = lead; titleEl.lang = leadLang; }
    var alternateEl = document.getElementById('g-alternate');
    if (alternateEl && alternate && alternate !== lead) {
      alternateEl.textContent = alternate;
      alternateEl.lang = leadLang === 'ko' ? 'en' : 'ko';
      alternateEl.hidden = false;
    }
    var catEl = document.getElementById('g-cat');
    if (catEl) catEl.textContent = S('glossary') + ' / ' + catLabel(t.category).toUpperCase();
    var diffEl = document.getElementById('g-diff');
    if (diffEl) diffEl.textContent = stars(t.difficulty);

    var html = '';
    html += '<p class="g-lede">' + escHtml(pick(t, 'hover')) + '</p>';
    var visual = window.F00TFigures && window.F00TFigures.render(t.slug, L());
    if(!visual && isKo()){
      const flows={
        'llm':['텍스트 입력','토큰 단위 처리','다음 토큰 예측'],
        'token':['원문 텍스트','토크나이저','토큰 목록'],
        'context-window':['문서 · 대화 · 지시','Context Window','모델이 응답 생성'],
        'context-engineering':['작업 목표','관련 문서와 기억 선별','입력 문맥 구성'],
        'vector-database':['질문 벡터','유사도 비교','관련 자료 검색'],
        'knowledge-graph':['개체','관계와 시점','연결된 정보'],
        'reasoning-loop':['계획','도구 실행','결과 확인 · 다시 계획'],
        'tool-use':['Agent 요청','외부 도구 호출','실행 결과 반환'],
        'codebase-indexing':['프로젝트 파일','코드 색인','관련 함수와 맥락 검색'],
        'rfm':['관측값 · 언어 지시','로봇 기반 모델','행동 출력'],
        'diffusion-policy':['초기 잡음','행동 후보 반복 정제','실행할 행동'],
        'hierarchical':['상위 작업 계획','하위 행동 결정','로봇 제어'],
        'world-model':['현재 환경 · 행동','다음 상태 예측','계획 평가'],
        'teleoperation':['사람의 원격 조작','로봇 작업','관측·행동 기록'],
        'trajectory':['시작 상태','시간별 관측과 행동','종료 상태'],
        'sim2real':['시뮬레이션 학습','환경 차이','현장 성능 검증'],
        'embodiment-gap':['로봇 A의 학습','관절·센서 차이','로봇 B 적응'],
        'fine-tuning-robot':['사전 학습 모델','현장 데이터 추가 학습','작업에 맞춘 모델'],
        'multi-tenancy':['고객별 데이터 · 권한','공유 인프라','고객별 서비스'],
        'tam':['목표 시장 정의','잠재 고객 수 × 단가','전체 잠재 매출 기회'],
        'services-as-software':['고객 업무','소프트웨어로 작업 수행','서비스 결과 제공'],
        'system-of-record':['업무 이벤트','공식 기록 저장','관련 시스템이 참조'],
        'field-operation-logs':['현장 센서와 행동','작업 성공 · 실패 기록','분석과 개선'],
        'batch-inference':['여러 요청 수집','배치로 묶어 처리','결과 반환'],
        'quantization':['기존 수치 표현','낮은 정밀도로 변환','메모리 · 연산 절약'],
        'eval-set':['평가 데이터와 기준','동일한 테스트 반복','결과 비교'],
        'secondary-sale':['매수 투자자','기존 주주에게 대금 지급','기존 주식 이전']
      };
      const f=flows[t.slug];
      if(f)visual='<figure class="note-flow"><figcaption>작동 원리</figcaption><div class="note-flow-grid">'+f.map((v,i)=>'<div><small>0'+(i+1)+'</small><strong>'+escHtml(v)+'</strong></div>').join('')+'</div></figure>';
    }

    if (visual) html += visual;
    else if (t.infographic) {
      html += '<pre class="g-fig">' + escHtml(pick(t, 'infographic')) + '</pre>';
    }
    (pick(t, 'body') || []).forEach(function (p) { html += '<p>' + escHtml(p) + '</p>'; });
    (t.sections || []).forEach(function (s) {
      html += '<section class="g-article-section"><h2>' + escHtml(pick(s, 'heading')) + '</h2>';
      (pick(s, 'paragraphs') || []).forEach(function (p) { html += '<p>' + escHtml(p) + '</p>'; });
      html += '</section>';
    });
    if (t.sources && t.sources.length) {
      html += '<section class="g-article-section g-sources"><h2>' + (isKo() ? '출처' : 'Sources') + '</h2><ul>';
      t.sources.forEach(function (s) {
        if (/^https:\/\//.test(s.url)) html += '<li><a href="' + escHtml(s.url) + '">' + escHtml(pick(s, 'label')) + ' ↗</a></li>';
      });
      html += '</ul></section>';
    }
    if (pick(t, 'analogy')) {
      html += '<blockquote class="g-analogy"><span class="g-analogy-label">' + escHtml(S('thinkLike')) + '</span>' +
              escHtml(pick(t, 'analogy')) + '</blockquote>';
    }
    var robotics = ['Robotics','Data','Hardware'].indexOf(t.category) !== -1 || ['raas','business-models'].indexOf(t.slug) !== -1;
    if (t.research) html += '<div class="g-appears">' + (isKo() ? '연결된 리서치: ' : 'In the research: ') +
      '<a href="' + escHtml(t.research.url) + '">' + escHtml(pick(t.research, 'label')) + ' ↗</a></div>';
    else if (!t.sections) {
      var business = t.category === 'Business';
      var fbUrl = robotics ? 'robots-cant-read-the-internet' : business ? 'the-90-percent-margin-is-dead' : 'the-forgetting-problem';
      var fbLabel = robotics ? (isKo() ? '로봇은 인터넷을 읽을 수 없다' : "Robots Can't Read the Internet")
        : business ? (isKo() ? '90% 마진의 시대는 끝났다' : 'The 90% Margin Is Dead') : S('articleTitle');
      html += '<div class="g-appears">' + (isKo() ? '관련 리서치: ' : 'Explore the research: ') +
        '<a href="/research/' + fbUrl + '">' + escHtml(fbLabel) + '</a></div>';
    }
    html += relatedList(t.slug);
    bodyWrap.innerHTML = html;
  }


  function renderIndex(titleEl, bodyWrap) {
    var title = isKo() ? '각주 사전' : 'Notes Dictionary';
    document.title = title + ' - f00tnotes¹';
    if (titleEl) titleEl.textContent = title;
    var catEl = document.getElementById('g-cat');
    if (catEl) catEl.textContent = isKo() ? 'NOTES / 개념' : 'NOTES / INDEX';
    var diffEl = document.getElementById('g-diff');
    if (diffEl) diffEl.textContent = S('notes')(DATA.length);
    var order = ['Foundations','Context','Memory','Reasoning','Action','Plumbing','Data','Robotics','Hardware','Business'];
    var counts = Object.create(null);
    DATA.forEach(function (t) { if (!order.includes(t.category)) order.push(t.category); counts[t.category] = (counts[t.category] || 0) + 1; });
    var topics = order.filter(function(cat){return counts[cat];});
    var placeholder = S('searchPlaceholder');
    var basics = new Set(['saas','llm','token','inference']);
    var start = ['model-routing','secondary-sale','context-compaction','gmv'].filter(function(s){return BY_SLUG[s];});
    bodyWrap.innerHTML = '<p class="g-lede">' + escHtml(S('indexLede')) + '</p>' +
      '<div class="g-search-wrap"><input id="g-search" type="search" placeholder="' + escHtml(placeholder) + '" aria-label="' + escHtml(placeholder) + '" autocomplete="off" spellcheck="false"><span class="g-search-count" id="g-search-count" role="status"></span></div>' +
      '<div class="g-dictionary-controls"><span class="g-sort-label" id="g-sort-label">' + (isKo() ? '보기' : 'Browse') + '</span><select id="g-sort" aria-labelledby="g-sort-label"><option value="alpha">' + (isKo() ? '가나다 · A–Z' : 'A–Z · 가나다') + '</option><option value="topic">' + (isKo() ? '주제별' : 'By topic') + '</option></select><label class="g-basics"><input type="checkbox" id="g-basics" checked> ' + (isKo() ? '기초 용어 포함' : 'Include foundational terms') + '</label></div>' +
      '<div class="g-topics" aria-label="' + (isKo() ? '주제 선택' : 'Filter by topic') + '"><button class="g-topic" data-topic="" aria-pressed="true">' + (isKo() ? '전체' : 'All topics') + '</button>' + topics.map(function(cat) {
        return '<button class="g-topic" data-topic="' + escHtml(cat) + '" aria-pressed="false">' + escHtml(catLabel(cat)) + '</button>';
      }).join('') + '</div><div class="g-start" id="g-start"><div class="g-start-label">' + (isKo() ? '먼저 읽을 만한 각주' : 'Start here') + '</div><div class="g-start-links">' +
      start.map(function(slug){return '<a href="/notes/' + slug + '">' + escHtml(leadTerm(BY_SLUG[slug])) + ' ↗</a>';}).join('') +
      '</div></div><div class="g-index" id="g-index"></div><p class="g-noresult" id="g-noresult" hidden>' + escHtml(S('noResult')) + '</p>';
    var input = document.getElementById('g-search'), sort = document.getElementById('g-sort');
    var results = document.getElementById('g-index'), count = document.getElementById('g-search-count');
    var basicToggle = document.getElementById('g-basics');
    var featured = document.getElementById('g-start'), empty = document.getElementById('g-noresult');
    const topicPaths=document.getElementById('topics');
    if(topicPaths){featured.before(topicPaths);topicPaths.hidden=false;}

    var active = '';
    var urlSearch = new URLSearchParams(location.search);
    input.value = urlSearch.get('q') || '';
    sort.value = urlSearch.get('view') === 'topic' ? 'topic' : 'alpha';
    var collator = new Intl.Collator(L(), {sensitivity:'base', numeric:true});
    function normalize(x) { return (x || '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(); }
    function compact(x) { return x.replace(/\s+/g, ''); }
    var list = DATA.map(function(t) {
      var all = [t.slug,t.term,t.term_ko,t.hover,t.hover_ko,t.category,CAT_KO[t.category]].concat(t.aliases || [],t.aliases_ko || [],t.search || []);
      return {term:t,hay:normalize(all.filter(Boolean).join(' ')),names:[t.term,t.term_ko].concat(t.aliases || [],t.aliases_ko || [],t.search || []).map(normalize)};
    });
    function escapeEntry(t) {
      var primary=leadTerm(t), alt=isKo()&&koreanFirst.has(t.slug)?t.term:t.term_ko;
      return '<a class="g-entry" href="/notes/' + encodeURIComponent(t.slug) + '"><span class="g-entry-term">' + escHtml(primary) +
        (window.F00TFigures && window.F00TFigures.slugs.includes(t.slug) ? '<span class="nfig-badge">' + (isKo() ? '그림' : 'DIAGRAM') + '</span>' : '') +
        (alt && alt !== primary ? '<span class="g-alternate-entry" lang="' + (isKo()?'en':'ko') + '">' + escHtml(alt) + '</span>' : '') +
        '</span><span class="g-entry-hover">' + escHtml(pick(t,'hover')) + '</span></a>';
    }
    function render() {
      var query = normalize(input.value);
      var hits = list.filter(function(row){
        return (query || basicToggle.checked || !basics.has(row.term.slug)) && (!active || row.term.category === active) && (!query || compact(row.hay).indexOf(compact(query)) !== -1 || query.split(' ').every(function(w){return row.hay.indexOf(w) !== -1;}));
      });
      hits.sort(function(a,b){
        if (query) {
          var aExact=a.names.some(function(n){return compact(n)===compact(query);});
          var bExact=b.names.some(function(n){return compact(n)===compact(query);});
          if(aExact!==bExact) return bExact-aExact;
        }
        return collator.compare(leadTerm(a.term),leadTerm(b.term));
      });
      if(sort.value === 'topic' && !query) {
        results.innerHTML = topics.map(function(cat) {
          var rows=hits.filter(function(row){return row.term.category===cat;});
          return rows.length ? '<section class="g-group"><h2 class="g-group-label">' + escHtml(catLabel(cat)) + '</h2>' + rows.map(function(row){return escapeEntry(row.term);}).join('') + '</section>' : '';
        }).join('');
      } else {
        results.innerHTML = '<div class="g-group">' + hits.map(function(row){return escapeEntry(row.term);}).join('') + '</div>';
      }
      featured.hidden = !!query || !!active;
      empty.hidden = !!hits.length;
      count.textContent = hits.length === DATA.length ? (isKo()?'전체 ':'All ')+S('notes')(hits.length) : (isKo()?'검색 결과 ':'Results ')+hits.length + ' / ' + DATA.length;
    }
    function update() {
      var url = new URL(location.href);
      if(input.value.trim()) url.searchParams.set('q',input.value.trim()); else url.searchParams.delete('q');
      if(sort.value==='topic') url.searchParams.set('view','topic'); else url.searchParams.delete('view');
      history.replaceState(null,'',url);
      render();
    }
    input.addEventListener('input',update);
    sort.addEventListener('change',update);
    basicToggle.addEventListener('change',render);
    bodyWrap.querySelectorAll('.g-topic').forEach(function(button){
      button.addEventListener('click',function(){
        active=button.getAttribute('data-topic');
        bodyWrap.querySelectorAll('.g-topic').forEach(function(b){b.setAttribute('aria-pressed',String(b===button));});
        render();
      });
    });
    render();
  }

  function renderMarginNotes(root) {
    var parent = root.parentElement;
    var old = parent.querySelector('.article-notes');
    if (old) old.remove();
    var rail = document.createElement('aside');
    rail.className = 'article-notes no-gloss';
    rail.setAttribute('aria-label', isKo() ? '기술 각주' : 'Technical notes');
    var label=document.createElement('div');label.className='side-label';
    label.textContent=isKo() ? '기술 각주' : 'Technical notes';rail.appendChild(label);
    var number=0;
    root.querySelectorAll('a.gloss').forEach(function(link){
      var term=BY_SLUG[link.getAttribute('data-slug')];if(!term)return;
      number++;link.setAttribute('data-number',number);
      var note=document.createElement('details');note.className='rail-note';
      var summary=document.createElement('summary');
      summary.textContent=String(number).padStart(2,'0')+' / '+leadTerm(term);
      note.appendChild(summary);
      var text=document.createElement('p');text.textContent=pick(term,'hover');note.appendChild(text);
      var more=document.createElement('a');more.href='/notes/'+term.slug;more.textContent=isKo() ? '전체 설명 →' : 'Full explanation →';note.appendChild(more);
      if(number===1)note.open=true;
      function reveal(){rail.querySelectorAll('details').forEach(function(d){d.open=d===note;});}
      link.addEventListener('mouseenter',reveal);link.addEventListener('focus',reveal);
      rail.appendChild(note);
    });
    if(number){parent.classList.add('has-article-notes');parent.appendChild(rail);}
  }

  var STOP = ('the and for that this with from into your you are but not can its it is they them their what ' +
    'when which will would than then more most some such only just like over even also does done each every ' +
    'one two thing things kind used uses use real about other another need needs make makes made being been ' +
    'have has had how why who out off per via across before after both many much very own way ways lot lots ' +
    'across still keep keeps gets get got let lets').split(' ').reduce(function (m, w) { m[w] = 1; return m; }, {});

  function tokensOf(t) {
    var text = (t.term + ' ' + t.hover + ' ' + (t.body || []).join(' ') + ' ' +
                (t.aliases || []).join(' ') + ' ' + (t.analogy || '')).toLowerCase();
    var set = {};
    text.split(/[^a-z0-9]+/).forEach(function (w) {
      if (w.length > 3 && !STOP[w]) set[w] = 1;
    });
    return set;
  }

  // pick the N most related terms: same-category bonus + shared-keyword overlap
  function relatedTerms(cur, n) {
    var curTok = tokensOf(cur);
    return DATA
      .filter(function (t) { return t.slug !== cur.slug; })
      .map(function (t) {
        var score = (t.category === cur.category) ? 4 : 0;
        var tok = tokensOf(t);
        for (var w in tok) { if (curTok[w]) score += 1; }
        return { t: t, score: score };
      })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, n)
      .map(function (x) { return x.t; });
  }

  function relatedList(currentSlug) {
    var cur = BY_SLUG[currentSlug];
    var list = cur ? (cur.related ? cur.related.map(function(slug){return BY_SLUG[slug];}).filter(Boolean) : relatedTerms(cur, 10))
                   : DATA.filter(function (t) { return t.slug !== currentSlug; }).slice(0, 10);
    var label = cur ? S('related') : S('more');
    var items = list.map(function (t) {
      return '<a class="g-chip" href="/notes/' + t.slug + '">' + escHtml(leadTerm(t)) + '</a>';
    }).join('');
    return '<div class="g-more"><div class="g-more-label">' + label + '</div>' +
           '<div class="g-chips">' + items + '</div></div>';
  }

  window.F00T = {
    autolink: autolink,
    initTooltips: initTooltips,
    renderConceptPage: renderConceptPage,
    data: DATA,
    bySlug: BY_SLUG
  };
})();
