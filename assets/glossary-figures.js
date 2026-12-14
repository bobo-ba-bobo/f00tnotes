/* Bilingual visual examples for the Notes dictionary. Values marked as examples are illustrative. */
(function () {
  'use strict';
  function bi(en, ko) {return {en:en,ko:ko};}
  function item(en,ko,detail,detailKo){return {title:bi(en,ko),detail:bi(detail,detailKo)};}
  function fig(type,en,ko,caption,captionKo,items,options){
    return Object.assign({type:type,title:bi(en,ko),caption:bi(caption,captionKo),items:items}, options || {});
  }
  var data={
    gmv:fig('split','The money moves through the market','100만 원은 어디로 갈까?',
      'The total transaction is GMV. In this example, the operator records only its commission as revenue.',
      '거래 전체가 GMV다. 이 예시에서 운영자 매출은 수수료 5만 원뿐이다.',
      [Object.assign(item('Sellers receive','판매자에게','After the platform fee, before their own costs','플랫폼 수수료를 뺀 뒤, 판매자 자체 비용을 빼기 전'),{share:95,value:bi('₩950,000','95만 원')}),
       Object.assign(item('Platform commission','플랫폼 수수료','Platform revenue in this example','이 예시의 플랫폼 매출'),{share:5,value:bi('₩50,000','5만 원'),accent:true})],
      {total:bi('GMV · ₩1,000,000','총거래액 · 100만 원')}),
    'gross-margin':fig('split','What stays after direct costs?','매출에서 직접비를 빼면',
      'Illustrative: gross profit ÷ revenue = 60%. This is before operating expenses.',
      '예시: 매출총이익 ÷ 매출 = 60%. 아직 판관비 등 영업비용은 빼지 않았다.',
      [Object.assign(item('Direct costs','직접비','Costs to provide the product','상품이나 서비스를 제공하는 데 든 비용'),{share:40,value:bi('$40','40달러')}),
       Object.assign(item('Gross profit','매출총이익','What is left from the sale','매출에서 직접비를 뺀 금액'),{share:60,value:bi('$60','60달러'),accent:true})],
      {total:bi('Revenue · $100','매출 · 100달러')}),
    'marginal-cost':fig('steps','Measure the next unit, not the average','평균이 아니라 ‘하나 더’의 비용',
      'In this example, one more unit costs $3 to deliver. No claim is made about every product’s cost.',
      '이 예시에서 한 건을 더 처리하는 비용은 3달러다. 제품마다 추가 비용은 다르다.',
      [item('100 jobs','100건 처리','Total cost: $240','총비용 240달러'),item('101 jobs','101건 처리','Total cost: $243','총비용 243달러'),item('One more job','추가 1건','Marginal cost: $3','한계비용 3달러')]),
    arr:fig('steps','A run rate, not cash already collected','1년치 속도이지, 이미 받은 돈은 아니다',
      'Illustrative for stable recurring subscriptions. It excludes one-off fees and does not guarantee next year’s revenue.',
      '안정적인 반복 구독료를 가정한 예시. 일회성 수수료는 빼며 내년 매출을 보장하지 않는다.',
      [item('$10,000 per month','월 1만 달러','Recurring subscriptions only','반복 구독료만'),item('× 12 months','× 12개월','Annualize the current rate','현재 월간 금액을 연간으로 환산'),item('$120,000 ARR','ARR 12만 달러','Annual recurring revenue run rate','연간 반복매출 환산액')]),
    ndr:fig('ledger','Keep the same customer cohort','같은 고객만 놓고 비교한다',
      '105 ÷ 100 = 105% NDR. New customers do not enter this calculation.',
      '105 ÷ 100 = NDR 105%. 새 고객 매출은 계산에 넣지 않는다.',
      [Object.assign(item('Starting revenue','기존 고객의 시작 매출','',''),{value:'100'}),
       Object.assign(item('Expansion','업그레이드·추가 사용','',''),{value:'+20'}),
       Object.assign(item('Contraction','축소','',''),{value:'−10'}),
       Object.assign(item('Churn','이탈','',''),{value:'−5'}),
       Object.assign(item('Ending cohort revenue','같은 고객의 기말 매출','',''),{value:'105',accent:true})]),
    'seat-pricing':fig('compare','Same price per seat, fewer seats','좌석 단가가 같아도',
      'Illustrative: at $20 per seat, a drop from 100 to 70 seats reduces the bill by $600 per month.',
      '예시: 좌석당 20달러일 때, 100석에서 70석으로 줄면 월 청구액은 600달러 감소한다.',
      [item('100 seats','100석','× $20 per seat → $2,000/month','좌석당 20달러 → 월 2,000달러'),item('70 seats','70석','× $20 per seat → $1,400/month','좌석당 20달러 → 월 1,400달러')]),
    'outcome-pricing':fig('compare','The billing unit changes','청구 기준이 달라진다',
      'With outcome pricing, both sides need to agree on what counts as a resolution.',
      '성과에 과금하려면 무엇을 ‘해결’로 볼지 양쪽이 합의해야 한다.',
      [item('Per seat','좌석당 과금','10 agent seats → 10 billable seats','상담원 계정 10개 → 10석 청구'),item('Per resolution','해결 건당 과금','100 tickets, 80 resolved → 80 billable outcomes','문의 100건 중 해결 80건 → 80건 청구')]),
    'context-window':fig('steps','A capacity, not permanent memory','한 번에 올려놓을 수 있는 작업대',
      'The window is measured in tokens. What gets shortened, removed or rejected when it fills depends on the product.',
      '단위는 토큰이다. 한도를 넘길 때 무엇을 줄이거나 빼거나 거절하는지는 제품마다 다르다.',
      [item('Instructions','지시문','What the model should do','모델에 맡긴 일'),item('History + references','대화 + 참고자료','What it can see this turn','이번 요청에서 참고할 정보'),item('Question','이번 질문','What needs an answer','답해야 할 내용'),item('Within one window','하나의 창 안에','All included input shares a finite space','포함한 입력이 한정된 공간을 함께 쓴다')]),
    'prompt-caching':fig('compare','The opening repeats; the question changes','앞부분은 같고, 질문은 바뀐다',
      'Eligible repeated prefixes can be reused. The new suffix still has to be processed.',
      '조건에 맞는 공통 앞부분을 재사용할 수 있다. 새로 붙인 부분은 따로 처리한다.',
      [item('Request 1','첫 번째 요청','Shared instructions + Question A','공통 지침 + 질문 A'),item('Request 2','두 번째 요청','Same prefix, eligible to reuse + Question B','조건이 맞으면 같은 앞부분 재사용 + 질문 B')]),
    embedding:fig('compare','Meaning has a location','단어가 달라도 뜻이 비슷하면 가깝게',
      'Conceptual picture only: actual embeddings have many coordinates, and distances depend on the model.',
      '이해를 위한 그림이다. 실제 임베딩은 좌표가 훨씬 많고, 거리는 모델마다 다르다.',
      [item('Nearby','가까운 쪽','“Buy a train ticket” ≈ “Book a rail journey”','“기차표 사기” ≈ “열차 예약하기”'),item('Farther apart','더 먼 쪽','“Buy a train ticket” ≠ “Bake sourdough”','“기차표 사기” ≠ “빵 굽기”')]),
    rag:fig('steps','Look up first, then answer','먼저 찾아보고, 그다음 답한다',
      'Retrieval supplies evidence; it does not guarantee the evidence is relevant or that the answer is correct.',
      '검색은 근거를 가져오지만, 근거가 적절하거나 답이 정확하다는 보장은 아니다.',
      [item('Question','질문','“What is the refund window?”','“환불 기한이 며칠이야?”'),item('Retrieve','검색','Find the relevant policy paragraph','관련 환불 규정 찾기'),item('Add context','입력에 추가','Give that passage to the model','찾은 문단을 모델에 함께 전달'),item('Answer','답변','Generate an answer from the available passage','전달받은 문단을 바탕으로 답 생성')]),
    vla:fig('steps','See, understand, move','보고, 뜻을 파악하고, 움직인다',
      'A simplified robot example. Real systems may send actions to a separate control layer.',
      '로봇이 움직이는 과정을 단순화한 예시다. 실제로는 별도의 제어기가 동작을 실행하기도 한다.',
      [item('Vision','시각','Camera image of a cup on a table','탁자 위 컵이 찍힌 카메라 영상'),item('Language','언어','“Put the cup on the tray.”','“컵을 쟁반 위에 올려.”'),item('Action','동작','Output to reach, grasp and place','뻗고 잡고 놓는 동작을 출력')])
  };
  function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c];});}
  function paint(slug, lang){
    if(!Object.prototype.hasOwnProperty.call(data,slug))return '';
    var f=data[slug], t=function(x){return esc(typeof x==='object'&&x?x[lang]:x);};
    var h='<figure class="nfig nfig--'+f.type+'" aria-labelledby="nfig-title"><div class="nfig-kicker">'+(lang==='ko'?'그림으로 읽기':'VISUAL NOTE')+'</div><h2 id="nfig-title">'+t(f.title)+'</h2>';
    if(f.type==='split'){
      h+='<div class="nfig-total">'+t(f.total)+'</div><div class="nfig-bar" aria-hidden="true">';
      f.items.forEach(function(z){h+='<span class="'+(z.accent?'nfig-positive':'')+'" style="--n:'+Number(z.share)+'"></span>';});
      h+='</div>';
    }
    var listTag=f.type==='steps'?'ol':'ul';
    h+='<'+listTag+' class="nfig-items">';
    f.items.forEach(function(z,i){
      h+='<li'+(z.accent?' class="nfig-selected"':'')+'>';
      if(f.type==='steps')h+='<span class="nfig-step" aria-hidden="true">'+String(i+1).padStart(2,'0')+'</span>';
      h+='<div class="nfig-copy"><strong>'+t(z.title)+'</strong>';
      if(t(z.detail))h+='<span class="nfig-detail">'+t(z.detail)+'</span>';
      h+='</div>';
      if(f.type==='ledger' && /^[+−]\d+$/.test(z.value)) {
        h+='<span aria-hidden="true" class="nfig-delta nfig-delta--'+(z.value[0]==='+'?'up':'down')+'"><i style="--delta:'+Number(z.value.slice(1))+'"></i></span>';
      }
      if(z.value!=null)h+='<span class="nfig-number">'+t(z.value)+'</span>';
      h+='</li>';
    });
    return h+'</'+listTag+'><figcaption>'+t(f.caption)+'</figcaption></figure>';
  }
  window.F00TFigures={render:paint,slugs:Object.keys(data)};
})();
