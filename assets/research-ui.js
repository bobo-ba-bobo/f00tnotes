/* Display-only Korean summaries of existing published English takeaway metadata.
   Research Markdown, source claims, original titles and dates remain unchanged. */
window.F00TResearchUI = {
 takeaways:{
  'the-forgetting-problem':[
   '추론은 기반 모델 기업이 제공하며, 누구나 API를 통해 이용할 수 있다.',
   'Context Engineering은 모델의 Context Window가 늘고 관련 기능이 모델에 통합되면서 차별화가 어려워질 수 있다.',
   '축적된 고유한 기억과 작업 이력은 시간이 지날수록 전환 비용을 높인다.',
   '기억의 핵심은 저장 공간이 아니라 무엇을 기억하고 삭제하며 다시 찾아올지 결정하는 것이다.',
   '특정 업무에 특화된 AI Agent의 경쟁우위는 그 업무에서 쌓은 기억에 있을 수 있다.'
  ],
  'robots-cant-read-the-internet':[
   '토큰 수와 로봇의 행동 궤적은 다른 단위다. 실제 실패 상황을 얼마나 포괄하는지 살펴봐야 한다.',
   'LLM과 마찬가지로 로봇 기반 모델 자체의 차별화는 빠르게 어려워질 수 있다는 것이 이 글의 관점이다.',
   '하드웨어에는 큰 자본이 필요하다. 시연은 현장 배치와 다르다.',
   '물리적 상호작용 데이터가 쌓이면 경쟁자가 그대로 복제하기 어려운 자산이 될 수 있다.',
   '한 공장에서 얻은 교정을 다른 공장에 재사용할 수 있는지, 현장 로그의 권한은 누구에게 있는지 확인해야 한다.'
  ],
  'top-30-unicorns':[
   '비상장 기업가치는 수개월 간격으로 이뤄진 서로 다른 거래에서 책정될 수 있다.',
   '구주 거래 가격과 신주 투자 라운드의 가격은 같은 기준이 아니다.',
   '매출 Run Rate와 기업가치는 함께 살펴봐야 한다.',
   '순위는 기업들의 사업 자체보다 빠르게 바뀔 수 있다.'
  ],
  'the-90-percent-margin-is-dead':[
   'AI는 추가 요청마다 추론 비용을 발생시켜 기존 SaaS의 낮은 한계비용 구조를 바꾼다.',
   '월 100달러 구독 예시에서 기타 직접비가 10달러일 때 추론 비용 30달러를 더하면 매출총이익률은 90%에서 60%로 내려간다.',
   'AI Agent가 일을 더 많이 대신할수록 사용자 좌석 수가 줄어 Seat Pricing과 충돌할 수 있다.',
   'TAM은 인건비 예산으로 확대될 가능성이 있지만, 결과에 대한 책임을 누가 지는지가 관건이다.',
   '경쟁우위는 데이터, 업무 통합, 유통, 신뢰 등 제품 밖의 요소에서도 만들어진다.'
  ]
 },
 formatTitle(el,title,lang){
  if(!el)return;
  el.textContent=title;
  if(lang!=='ko')return;
  const split=title.indexOf(': ');
  if(split<0)return;
  el.replaceChildren(document.createTextNode(title.slice(0,split)));
  const sub=document.createElement('span');sub.className='art-title-sub';sub.textContent=title.slice(split+2);el.append(sub);
 }
};
