const lessons = [
{
 company:'Airbnb', year:2009, round:'초기 투자', concept:'Supply Density',
 title:'빈방이 몇 개 있어야 시장이 열릴까?',
 scene:'여행자가 호텔 대신 개인의 빈방을 예약합니다. 창업팀은 뉴욕을 직접 찾아가 집주인들을 만나고 숙소 사진을 개선합니다. Paul Graham의 2020년 회고에 따르면, 당시 창업팀은 집주인이 임대료를 마련하기 위해 서비스를 이용한다는 사실도 알게 됐습니다. 이 팀에 투자하자는 동료는 사진만 바꿔도 예약이 늘 수 있다고 말합니다. 다른 동료는 도시마다 창업자가 직접 뛰어야 한다면 확장이 어렵다고 봅니다.',
 lesson:'여행객에게 중요한 건 전 세계의 방 개수보다 원하는 날짜에 목적지 근처에서 예약할 수 있는 방의 수입니다. 이렇게 거래가 일어나는 좁은 범위에 공급이 얼마나 모여 있는지를 공급 밀도라고 합니다.',
 task:'서울의 한 대학 축제 기간에만 예약이 몰렸다고 가정해 보세요. 관광객의 평소 수요와 행사 특수를 구분하려면 어떤 날짜와 지역을 비교하겠어요?',
 test:'사진을 바꾼 집은 주인도 더 적극적이었을 수 있습니다. 비슷한 위치와 가격의 숙소를 무작위로 나눠 한쪽만 먼저 촬영하고, 같은 기간 검색 노출당 예약률을 비교해 보세요. 예약률이 그대로라면 사진보다 가격이나 신뢰가 문제일 수 있습니다.',
 person:'Fred Wilson', view:'Union Square Ventures는 투자하지 않았습니다. 윌슨은 나중에 낯선 사람의 집에서 자는 초기 이용 방식을 넘어 시장이 어떻게 확장될지 충분히 보지 못했다고 회고했습니다.',
 outcome:'Sequoia Capital는 투자했고 Airbnb는 2020년 상장했습니다. 상장 사실만으로 사진 촬영의 효과를 입증할 수 있을까요? 당시의 실험 기록과 훗날의 회사 성과를 구분해 보세요.',
 sources:[
 ['투자자 블로그','Fred Wilson의 투자 거절 회고','https://avc.com/2011/03/airbnb/','거절 당시의 우려 중 지금도 유효한 것을 고르세요.'],
 ['에세이','Paul Graham이 기억하는 초기 창업팀','https://essays.paulgraham.com/airbnbs.html','창업자가 직접 움직여서만 알 수 있었던 정보는 무엇인가요?'],
 ['기업 공시','Airbnb 상장 신고서','https://www.sec.gov/Archives/edgar/data/1559720/000119312520294801/d81668ds1.htm','숙소 제공자와 여행자 양쪽의 위험을 찾아보세요.']]
},
{
 company:'DoorDash', year:2013, round:'창업 초기', concept:'Repeat Demand',
 title:'창업자의 직접 배달은 실제 수요를 입증할까?',
 scene:'미국 팰로앨토에서 학생 창업팀이 식당 메뉴와 전화번호를 웹에 올립니다. 손님이 전화하면 팀이 직접 음식을 나릅니다. 주문이 들어온다는 사실은 확인했습니다. 이제 배달 기사를 고용해도 손님이 감당할 가격으로 서비스할 수 있을까요?',
 lesson:'반복 수요는 같은 고객이 다시 비용을 지불하는지로 확인합니다. 주문이 두 배가 돼도 새 고객만 계속 들어온다면 기존 고객의 만족도를 알기 어렵습니다. 첫 주문 주차가 같은 사람을 묶어 이후 행동을 추적하세요.',
 task:'가상의 대학가에서 첫 주문자 100명 중 40명이 다시 주문했고 그중 30명은 쿠폰을 썼습니다. 쿠폰 없이 돌아온 비율을 구하고, 쿠폰을 없애면 얼마나 돌아올지 왜 아직 모르는지 적어보세요.',
 test:'쿠폰 없이 돌아온 사람은 10명입니다. 쿠폰을 쓴 30명 중 일부는 제값에도 주문했을 수 있습니다. 다음 주 신규 고객을 무작위로 나눠 한 집단에만 쿠폰을 주고 4주간 재주문율과 배달비를 뺀 이익을 함께 비교하세요.',
 person:'Paul Graham', view:'DoorDash는 Y Combinator의 2013년 여름 기수에 참여했습니다. 공동 창업자 Paul Graham은 초기에는 사람이 직접 서비스를 제공하며 배울 수 있다고 썼습니다. 이 글은 일반적인 창업 조언이며 DoorDash의 내부 심사 기록은 공개 자료에 포함되지 않습니다.',
 outcome:'DoorDash는 2020년 상장했습니다. 신고서에서 가입 시기가 다른 고객들의 지출 변화를 비교해 보세요. 오래된 고객의 지출이 늘어도 배달 한 건마다 이익이 남는지는 따로 확인해야 합니다.',
 sources:[
 ['기업 기록','Y Combinator의 DoorDash 소개','https://www.ycombinator.com/companies/doordash','현재의 회사 설명에서 창업 초기에는 없던 기능을 찾으세요.'],
 ['에세이','Paul Graham의 초기 고객 확보법','https://paulgraham.com/ds.html','직접 배달하며 배울 수 있는 것과 검증하기 어려운 것을 나누세요.'],
 ['기업 공시','DoorDash 상장 신고서','https://www.sec.gov/Archives/edgar/data/1792789/000119312520292381/d752207ds1.htm','첫 주문 시기별 고객 지출을 확인하세요.']]
},
{
 company:'Coupang', year:2015, round:'SoftBank 투자', concept:'Contribution Margin',
 title:'배송망에 먼저 돈을 써도 될까?',
 scene:'Coupang은 상품을 직접 사들이고 배송망을 구축하고 있습니다. 고객은 빠르게 물건을 받지만 회사는 팔리지 않은 재고와 물류센터 비용까지 부담합니다. 전국으로 확대하기 전에 한 지역의 성과를 검토해 봅시다.',
 lesson:'주문당 기여이익은 주문 한 건에서 상품 원가와 주문에 따라 늘어나는 포장비, 배송비 등을 뺀 금액입니다. 이 돈이 쌓여야 센터 임차료처럼 주문이 없어도 나가는 비용을 감당합니다.',
 task:'연습용 수치입니다. 한 건에 3만 원을 받고 상품 원가 2만 4천 원, 포장·배송비 5천 원이 듭니다. 월 고정비가 1억 원이라면 몇 건이 필요할까요? 배송비가 500원 줄어들 때도 계산하세요.',
 test:'건당 1천 원이 남으므로 월 10만 건이 필요합니다. 비용이 500원 줄면 1,500원이 남아 66,667건이면 됩니다. 다만 센터가 월 6만 건까지만 처리할 수 있다면 두 경우 모두 증설 비용을 다시 넣어야 합니다.',
 person:'Masayoshi Son', view:'Masayoshi Son가 이끄는 SoftBank는 2015년 Coupang에 10억 달러 투자를 발표했습니다. 당시 발표에서 강조한 고객 경험을 직접 검증한다면 배송 속도가 빨라진 동네에서 재구매가 얼마나 늘었는지부터 물어볼 수 있습니다. 이 질문은 수업에서 구성했습니다.',
 outcome:'Coupang은 2021년 미국 증시에 상장했습니다. 상장 신고서의 고객당 매출 증가와 물류 관련 비용을 함께 읽으세요. 고객이 더 많이 샀다는 사실로 개별 센터가 고정비를 회수했다고 결론 내릴 수 있을까요?',
 sources:[
 ['당시 발표','SoftBank의 Coupang 투자 발표','https://group.softbank/en/news/press/20150603_0','투자자가 강조한 강점을 검증 가능한 질문으로 바꾸세요.'],
 ['기업 공시','Coupang 상장 신고서','https://www.sec.gov/Archives/edgar/data/1834584/000162828021001984/coupang-sx1.htm','물류비가 어떤 비용 항목에 포함되는지 살펴보세요.']]
}
]
lessons[0].sources.push(['도서','Andrew Chen의 《콜드 스타트》','https://www.coldstart.com/','처음으로 거래가 반복될 만큼 작은 시장을 어떻게 정할까요?'])
lessons.push(...[
  {
    "company": "Slack",
    "concept": "Free-to-paid Conversion",
    "title": "무료 조직 50만 곳은 잠재 매출일까?",
    "scene": "2019년 1월 말 유료 고객은 8만 8천 곳을 넘었고 무료 조직은 50만 곳을 넘었습니다.",
    "lesson": "오늘 유료인 조직의 비중과 지난달 가입한 조직 중 유료로 바뀐 비중은 다릅니다. 전환을 보려면 출발선과 관찰 기간을 맞춰야 합니다.",
    "task": "학교 동아리 100곳이 가입했습니다. 한 달 뒤 20곳이 유료, 30곳이 무료로 남았습니다. 전환율이 40%라는 주장에 답하세요.",
    "test": "40%는 남은 50곳 중 유료 비중입니다. 최초 가입 기준으로는 20%입니다. 다음 학기에 사라진 동아리가 돌아오는지도 확인하세요.",
    "outcome": "무료 조직을 잠재 매출로 잡기 전에 결제 권한이 있는 담당자를 초대한 비율을 요청하세요.",
    "year": 2019,
    "round": "공시 분석",
    "sources": [
      [
        "기업 공시",
        "Slack 증권신고서 · 2019-04-26",
        "https://www.sec.gov/Archives/edgar/data/1764925/000162828019004786/slacks-1.htm",
        "본문의 수치와 원문에서 정의한 기간, 단위, 고객 범위를 대조하세요."
      ]
    ]
  },
  {
    "company": "Zoom",
    "concept": "고객 구성",
    "title": "매출의 78%가 큰 회사에서 나올까?",
    "scene": "직원 10명 초과 고객의 매출 비중은 2017년부터 2019년까지 매년 1월에 끝난 회계연도 기준 69%, 75%, 78%였습니다.",
    "lesson": "분류 기준이 낮으면 작은 회사도 대기업처럼 보입니다. 직원 11명인 학원과 전국 지점이 있는 은행이 한 묶음입니다.",
    "task": "매출 100억 원 중 이 집단이 78억 원을 냅니다. 직원 1천 명 이상 기업 매출의 가능한 범위를 구하세요.",
    "test": "0원부터 78억 원까지 모두 가능합니다. 직원 수 구간별 매출과 계약 갱신 기간을 함께 요청하세요.",
    "outcome": "기업 고객 확대가 투자 근거라면 소규모 팀의 카드 결제와 전사 단위 계약을 구분하세요.",
    "year": 2019,
    "round": "공시 분석",
    "sources": [
      [
        "기업 공시",
        "Zoom 증권신고서 · 2019-03-22",
        "https://www.sec.gov/Archives/edgar/data/1585521/000119312519083351/d642624ds1.htm",
        "본문의 수치와 원문에서 정의한 기간, 단위, 고객 범위를 대조하세요."
      ]
    ]
  },
  {
    "company": "Snowflake",
    "concept": "Net Revenue Retention (NRR)",
    "title": "고객이 떠나는데 매출은 158%가 될까?",
    "scene": "2020년 7월 말 공시한 순매출 유지율은 158%였습니다. 데이터 처리량이 커지면 기존 고객의 지출도 늘어납니다.",
    "lesson": "같은 고객 묶음에서 발생한 두 기간의 매출을 나눕니다. 떠난 고객은 뒷기간 매출이 0이고 신규 고객은 제외합니다.",
    "task": "첫해 열 곳이 각각 1천만 원을 썼습니다. 네 곳이 떠나고 나머지 여섯 곳이 총 1억 5,800만 원을 썼다면 고객 수와 매출은 각각 얼마나 유지됐나요?",
    "test": "고객 수는 60%, 매출은 158%입니다. 남은 여섯 곳 중 한 곳이 증가분을 전부 만들었다면 다음 해에 같은 성장을 기대하기 어렵습니다.",
    "outcome": "상위 한 곳을 제외한 유지율을 다시 구하세요. 신규 고객 확보 없이도 성장한다는 가설을 시험할 수 있습니다.",
    "year": 2020,
    "round": "공시 분석",
    "sources": [
      [
        "기업 공시",
        "Snowflake 증권신고서 · 2020-08-24",
        "https://www.sec.gov/Archives/edgar/data/1640147/000162828020013010/snowflakes-1.htm",
        "본문의 수치와 원문에서 정의한 기간, 단위, 고객 범위를 대조하세요."
      ]
    ]
  },
  {
    "company": "CrowdStrike",
    "concept": "Cross-sell",
    "title": "기능을 네 개나 쓰면 해지하기 어려울까?",
    "scene": "2019년 1월 말 구독 고객 중 47%가 보안 기능 묶음 네 개 이상을 도입했습니다.",
    "lesson": "기존 고객에게 다른 상품을 추가로 파는 것이 교차 판매입니다. 묶음 할인으로 산 기능과 실제 업무에 정착한 기능의 가치는 다릅니다.",
    "task": "여러 기능을 쓰는 고객의 해지율이 절반입니다. 창업자는 기능 추가가 해지를 줄였다고 말합니다. 다른 설명을 두 가지 제시하세요.",
    "test": "큰 고객은 원래 오래 남고 도입 예산도 큽니다. 오래 남은 고객에게 추가 구매 기회가 더 많았을 수도 있습니다. 규모와 가입 시기가 비슷한 고객끼리 비교하세요.",
    "outcome": "기능별 실제 사용 기록과 할인이 끝난 뒤의 갱신 금액을 확인하세요.",
    "year": 2019,
    "round": "공시 분석",
    "sources": [
      [
        "기업 공시",
        "CrowdStrike 증권신고서 · 2019-05-14",
        "https://www.sec.gov/Archives/edgar/data/1535527/000104746919003095/a2238800zs-1.htm",
        "본문의 수치와 원문에서 정의한 기간, 단위, 고객 범위를 대조하세요."
      ]
    ]
  },
  {
    "company": "Atlassian",
    "concept": "구매 단위",
    "title": "사용자 500만 명 중 누가 예산을 쥐고 있을까?",
    "scene": "상장 신고서는 월간 이용자 500만 명 이상과 고객 조직 5만 1천 곳 이상을 구분합니다. 고객에는 월 10달러 초과 결제 기준이 붙습니다.",
    "lesson": "제품을 쓰는 사람, 결제를 승인하는 사람, 계약을 맺은 조직이 다릅니다. 영업비는 계약 단위로, 서비스 비용은 사용 단위로 늘 수 있습니다.",
    "task": "학생 2천 명이 같은 대학 계정으로 협업합니다. 유료 계약은 한 건입니다. 대학 100곳으로 확장할 때 첫 인터뷰 상대를 고르세요.",
    "test": "전산 담당자에게 보안 심사와 예산 시기를 묻고 학생에게는 어떤 과제에서 다시 쓰는지 묻습니다. 두 답이 맞물려야 사용이 계약으로 이어집니다.",
    "outcome": "공시의 두 숫자를 나눈 값을 평균 유료 좌석 수로 쓰면 무료 이용자가 섞일 수 있습니다.",
    "year": 2015,
    "round": "공시 분석",
    "sources": [
      [
        "기업 공시",
        "Atlassian 증권신고서 · 2015-11-09",
        "https://www.sec.gov/Archives/edgar/data/1650372/000104746915008450/a2226437zf-1.htm",
        "본문의 수치와 원문에서 정의한 기간, 단위, 고객 범위를 대조하세요."
      ]
    ]
  },
  {
    "company": "Upwork",
    "concept": "GMV vs. Revenue",
    "title": "프리랜서가 번 돈은 누구의 매출일까?",
    "scene": "2018년 6월 말까지 12개월간 플랫폼의 총서비스 거래액은 15억 달러 이상이고 회사 매출은 2억 2,500만 달러 이상이었습니다.",
    "lesson": "거래액은 플랫폼을 통과한 일감의 규모입니다. 회사 몫은 수수료나 별도 서비스 대가입니다. 계약에서 누가 서비스를 책임지는지도 살펴야 합니다.",
    "task": "번역료 100만 원에서 플랫폼은 10만 원을 떼고 의뢰인에게 별도 이용료 3만 원을 받습니다. 번역료 대비 회사 수입은 얼마인가요?",
    "test": "총 13만 원으로 13%입니다. 의뢰인이 낸 103만 원을 분모로 쓰면 약 12.6%입니다. 공시의 두 하한값만으로 실제 수수료율을 확정할 수도 없습니다.",
    "outcome": "큰 의뢰인이 거래를 반복할 때 수수료율이 달라지는지 확인하세요.",
    "year": 2018,
    "round": "공시 분석",
    "sources": [
      [
        "기업 공시",
        "Upwork 증권신고서 · 2018-09-06",
        "https://www.sec.gov/Archives/edgar/data/1627475/000119312518267594/d575528ds1.htm",
        "본문의 수치와 원문에서 정의한 기간, 단위, 고객 범위를 대조하세요."
      ]
    ]
  },
  {
    "company": "Lyft",
    "concept": "이용 빈도",
    "title": "분기에 한 번 탄 사람도 단골일까?",
    "scene": "2018년 4분기 이용 승객은 1,860만 명이었습니다. 같은 기간 운행한 기사는 110만 명을 넘었습니다.",
    "lesson": "활성 이용자는 정해진 기간에 기준을 충족한 사람입니다. 기간이 길어질수록 가끔 쓰는 사람까지 포함됩니다.",
    "task": "승객 100명이 월 500번 탑승합니다. 10명이 각각 41번 탔다면 나머지의 평균은 얼마인가요?",
    "test": "나머지 90명이 90번 탔으니 평균 한 번입니다. 전체 평균 다섯 번으로는 상위 고객을 잃을 위험이 보이지 않습니다.",
    "outcome": "공항 행사와 일상 통근을 분리하고 다음 분기에도 같은 승객이 돌아오는지 보세요.",
    "year": 2019,
    "round": "공시 분석",
    "sources": [
      [
        "기업 공시",
        "Lyft 증권신고서 · 2019-03-01",
        "https://www.sec.gov/Archives/edgar/data/1759509/000119312519059849/d633517ds1.htm",
        "본문의 수치와 원문에서 정의한 기간, 단위, 고객 범위를 대조하세요."
      ]
    ]
  },
  {
    "company": "Uber",
    "concept": "Marketplace Liquidity",
    "title": "하루 1,400만 건인데 왜 차가 안 잡힐까?",
    "scene": "Uber는 2018년 하루 평균 약 1,400만 건의 서비스를 제공했다고 밝혔습니다. 이 지표에는 음식 배달도 포함됩니다.",
    "lesson": "이동 서비스는 출발지와 시간이 맞아야 거래됩니다. 여러 도시와 서비스를 합친 규모로 특정 동네의 대기시간을 설명하기 어렵습니다.",
    "task": "비 오는 금요일 밤 강남역에서 요청 100건 중 80건이 성사됐습니다. 다음 주는 200건 중 130건입니다. 공급을 늘릴까요?",
    "test": "성사 건수는 62.5% 늘었지만 성사율은 80%에서 65%로 낮아졌습니다. 배차 실패와 요금 확인 후 취소를 나눠야 기사 부족인지 알 수 있습니다.",
    "outcome": "기사 보상금을 올리기 전에 인접 지역 기사가 이동해 다른 동네의 대기시간을 늘리는지 확인하세요.",
    "year": 2019,
    "round": "공시 분석",
    "sources": [
      [
        "기업 공시",
        "Uber 증권신고서 · 2019-04-11",
        "https://www.sec.gov/Archives/edgar/data/1543151/000119312519103850/d647752ds1.htm",
        "본문의 수치와 원문에서 정의한 기간, 단위, 고객 범위를 대조하세요."
      ]
    ]
  },
  {
    "company": "DiDi",
    "concept": "관찰 기간",
    "title": "연간 이용자를 월간 이용자로 나누면 무엇이 보일까?",
    "scene": "2021년 3월까지 12개월간 중국의 연간 이용자는 3억 7,700만 명, 월평균 이용자는 1억 5,600만 명이었습니다.",
    "lesson": "매달 이용한 사람 수를 더하면 한 사람이 활동한 달마다 한 번씩 잡힙니다. 이 합을 연간 순이용자 수로 나누면 평균 활동 개월 수가 됩니다.",
    "task": "같은 범위의 이용자라고 가정하고 한 사람이 평균 몇 개월 활동했는지 계산하세요. 연속으로 썼다고 볼 수 있을까요?",
    "test": "1억 5,600만에 12를 곱해 3억 7,700만으로 나누면 약 5개월입니다. 한 달씩 건너뛰어도 같은 결과가 나옵니다.",
    "outcome": "다음 달에도 남을 확률을 알고 싶다면 첫 이용 월별로 이후 이용 기록을 요청하세요.",
    "year": 2021,
    "round": "공시 분석",
    "sources": [
      [
        "기업 공시",
        "DiDi 증권신고서 · 2021-06-10",
        "https://www.sec.gov/Archives/edgar/data/1764757/000104746921001194/a2243272zf-1.htm",
        "본문의 수치와 원문에서 정의한 기간, 단위, 고객 범위를 대조하세요."
      ]
    ]
  },
  {
    "company": "REVOLVE",
    "concept": "Net Margin",
    "title": "매출이 28% 늘면 반품비를 감당할 수 있을까?",
    "scene": "2017년 패션 쇼핑몰 REVOLVE의 순매출은 약 3억 9,960만 달러로 전년보다 28% 늘었습니다. 순이익은 약 500만 달러였습니다.",
    "lesson": "순이익률은 매출 중 마지막에 남는 비율입니다. 반품 처리비처럼 작은 비용 변화가 이익 전체에 얼마나 큰지 가늠할 수 있습니다.",
    "task": "다른 조건과 세금 효과를 고정합니다. 추가 처리비가 순매출의 1%라면 순이익은 얼마나 남을까요?",
    "test": "추가 비용은 약 400만 달러입니다. 이익은 약 100만 달러만 남습니다. 이미 순매출에서 뺀 반품 상품 가격을 비용으로 다시 빼면 안 됩니다.",
    "outcome": "판매 경로별 반품률과 재판매 가능 비율을 함께 확인하세요.",
    "year": 2018,
    "round": "공시 분석",
    "sources": [
      [
        "기업 공시",
        "REVOLVE 증권신고서 · 2018-09-28",
        "https://www.sec.gov/Archives/edgar/data/1746618/000156459018023704/ck0001746618-s1.htm",
        "본문의 수치와 원문에서 정의한 기간, 단위, 고객 범위를 대조하세요."
      ]
    ]
  },
  {
    "company": "Carvana",
    "concept": "잠정 실적",
    "title": "두 배 넘게 판 차는 이미 인도됐을까?",
    "scene": "2018년 4월 신고서에서 회사는 1분기 소매 판매 대수를 약 18,450대로 예상했습니다. 전년 같은 분기는 8,334대였습니다.",
    "lesson": "분기가 끝나도 결산이 끝났다는 뜻은 아닙니다. 잠정 수치와 확정 수치를 구분해야 나중에 투자 판단을 공정하게 복기할 수 있습니다.",
    "task": "예상 성장률을 계산하고 투자위원회에 보고할 문장을 작성하세요.",
    "test": "전년 동기 대비 약 121% 증가할 것으로 회사가 추정했다고 씁니다. 올해 판매량은 작년의 약 221%이고 증가율은 121%입니다.",
    "outcome": "판매 대수와 함께 차량 한 대가 팔리기까지 걸린 날짜를 요청하세요. 오래 묵은 재고의 할인 판매일 수 있습니다.",
    "year": 2018,
    "round": "공시 분석",
    "sources": [
      [
        "기업 공시",
        "Carvana 증권신고서 · 2018-04-23",
        "https://www.sec.gov/Archives/edgar/data/1690820/000119312518126767/d408328ds1.htm",
        "본문의 수치와 원문에서 정의한 기간, 단위, 고객 범위를 대조하세요."
      ]
    ]
  },
  {
    "company": "Robinhood",
    "concept": "매출 집중도",
    "title": "수수료가 무료인데 거래가 줄면 왜 위험할까?",
    "scene": "2020년 거래 기반 매출은 약 7억 2천만 달러, 총순매출은 약 9억 5,900만 달러였습니다. 주문을 전달받는 거래 업체 등이 대가를 지불합니다.",
    "lesson": "최종 사용자가 직접 내는 가격만 보면 돈을 내는 다른 고객을 놓칩니다. 매출원을 나눠 보면 거래 환경 변화에 대한 노출을 계산할 수 있습니다.",
    "task": "거래 기반 매출만 40% 줄고 나머지가 같다면 전체 순매출은 몇 퍼센트 줄까요?",
    "test": "거래 기반 매출 비중은 약 75%입니다. 그중 40%가 사라지므로 전체는 약 30% 감소합니다. 비용까지 같은 비율로 줄어든다는 근거는 없습니다.",
    "outcome": "거래 건수와 건당 수입을 따로 살펴보세요. 규제 변화가 건당 수입을 낮추면 사용자가 늘어도 매출이 줄 수 있습니다.",
    "year": 2021,
    "round": "공시 분석",
    "sources": [
      [
        "기업 공시",
        "Robinhood 증권신고서 · 2021-08-05",
        "https://www.sec.gov/Archives/edgar/data/1783879/000162828021015656/robinhoodresales-1.htm",
        "본문의 수치와 원문에서 정의한 기간, 단위, 고객 범위를 대조하세요."
      ]
    ]
  }
])

lessons[0].sources.push(['투자자 회고','Paul Graham · What We Look for in Founders (2010)','https://essays.paulgraham.com/founders.html','창업자의 문제 해결 방식과 초기 시장의 불확실성을 구분해 보세요.'])
lessons.push({
 company:'WeWork', year:2019, round:'상장 직전 검토', concept:'기간 불일치',
 title:'고객은 단기로 계약하지만 회사는 장기로 빌린다',
 scene:'2019년 8월, WeWork는 상장 신고서를 제출했습니다. 6월 말 기준 계약된 미래 최소 리스 지급액(할인 전)은 472억 달러였습니다. 공유 오피스 고객은 유연한 공간 사용을 원하지만, 회사는 건물주에게 장기 임차료를 지급해야 합니다.',
 lesson:'매출이 반복된다는 사실과 현금 지급 의무가 같은 기간에 발생한다는 사실은 별개입니다. 수요가 줄어도 남아 있는 리스 계약은 바로 사라지지 않습니다.',
 task:'경기 침체로 멤버십의 재계약률이 크게 하락한다고 가정하세요. 지점별로 어떤 데이터를 받아야 고정 지급 의무를 버틸 수 있을지 판단할 수 있나요? 계약을 종료할 수 있는 권리도 검토하세요.',
 test:'공실률, 신규 계약 기간, 현금성 자산, 임대료 지급 일정과 해지 조항을 함께 보세요. 전체 매출 성장률만으로 자금 여력을 판단할 수 없습니다. 472억 달러는 일시에 갚는 부채가 아니라 여러 기간에 걸친 할인 전 리스 의무입니다.',
 outcome:'2019년 9월 30일 회사는 상장 신청을 철회했습니다. 당시의 철회 사실은 모든 초기 투자 판단이 잘못됐음을 증명하지 않습니다. 가격, 투자조건과 당시 정보에 따라 합리적 판단은 달라질 수 있습니다.',
 sources:[
 ['당시 공시','WeWork 2019년 8월 S-1','https://www.sec.gov/Archives/edgar/data/1533523/000119312519220499/d781982ds1.htm','Lease obligations와 risk factors를 함께 읽으세요.'],
 ['사후 결과','SEC 상장 신청 철회 · 2019-09-30','https://www.sec.gov/Archives/edgar/data/1533523/000119312519258913/0001193125-19-258913-index-headers.html','판단을 기록한 뒤 결과를 확인하세요.']]
})
lessons.push(
{company:'Twilio',year:2009,round:'시드 · 실제 투자 메모',concept:'Product Velocity',title:'매출이 더디게 늘어도 좋은 투자일까?',scene:'2009년 11월 Bessemer Venture Partners(BVP)의 투자 검토 당시 Twilio는 개발자가 통신 기능을 웹 API로 구현하도록 돕는 서비스였습니다. 출시 9개월 후 월 반복매출은 약 2만 달러였습니다. 대기업과의 협의가 진행 중이었지만 실제 유료 도입 여부와 사용량은 더 확인해야 했습니다.',lesson:'초기에는 현재 매출만으로 미래 시장을 판단하기 어렵습니다. 제품을 사용해 문제를 해결하는 속도, 재사용, 사용량 증가, 고객이 직접 도입하는 경로가 더 강한 선행 신호일 수 있습니다.',task:'한정된 시드 투자 예산이 있습니다. 성장세가 아직 폭발적이지 않은 통신 API 회사에 투자하려면 어떤 개발자와 어떤 대기업 담당자를 만나겠습니까? 사용 실험과 본계약을 구분하는 질문을 적으세요.',test:'고객 개발자에게 기존 방법으로 걸린 시간과 새 방법으로 걸린 시간을 묻고, 재구현 시 떠날 비용과 제품 장애 시 대체재를 확인하세요. 대기업에서는 예산·트래픽·서비스 배포 범위가 실제로 확정됐는지 조사할 수 있습니다.',person:'Bessemer Venture Partners (BVP)',view:'2009년 11월 6일 공개된 당시 메모에는 12만 5천 달러 초기 투자 권고가 담겨 있습니다. 팀의 제품 개발 속도와 고객 반응을 긍정적으로 보되 시장 크기와 영업 성과를 더 확인하려 했습니다.',outcome:'후속 투자 과정은 BVP의 2017년 회고에서 확인할 수 있습니다. 초기 소액 투자와 시리즈 A 전체를 결정하는 절차를 구분했던 점을 복기해 보세요.',sources:[['원본 투자 메모','Bessemer · Twilio (2009-11-06)','https://www.bvp.com/memos/twilio','당시 투자자가 확인한 고객 사례와 미확정 영업 기회를 구분하세요.'],['투자자 회고','Bessemer · An inside look at our investment process for Twilio','https://www.bvp.com/atlas/an-inside-look-at-our-investment-process-for-twilio/','후속 라운드에서 새롭게 확인한 근거를 비교하세요.']]},
{company:'Shopify',year:2010,round:'시리즈 A · 실제 투자 메모',concept:'Platform Expansion',title:'작은 판매자에서 시작해 더 큰 고객으로 확장할 수 있을까?',scene:'2010년 Shopify는 중소 판매자에게 온라인 상점을 만드는 소프트웨어를 제공했습니다. 기본 제품 밖의 기능은 외부 앱 개발자가 제공할 수 있었습니다. 기존 기업용 솔루션의 복잡함을 줄이는 동시에 더 큰 판매자로 확장할 수 있을지가 관건이었습니다.',lesson:'소규모 고객에게 단순하게 제공하는 제품과 복잡한 기능을 모두 자체 개발하는 방식은 다릅니다. 외부 개발자가 기능을 공급하는 생태계가 고객의 확장과 함께 성장한다면 기존 핵심 제품을 복잡하게 만들지 않고도 새 시장에 접근할 수 있습니다.',task:'매장 다섯 곳을 운영하는 고객과 매장 하나를 운영하는 고객이 있습니다. 두 고객을 같은 제품으로 만족시키려면 무엇은 핵심 제품에 넣고 무엇은 외부 앱에서 해결해야 할까요? 누가 앱을 만들어야 경제성이 생길까요?',test:'고객 규모별 잔존율, 실제 앱 설치 이후 활용률, 개발자의 수익 및 플랫폼 의존도를 비교하세요. 앱 숫자가 늘어도 유료 가치가 커지지 않는다면 플랫폼 투자 가설을 다시 검토해야 합니다.',person:'Bessemer Venture Partners (BVP)',view:'2010년 10월 12일 메모는 2,500만 달러 프리머니에 500만 달러를 투자하는 시리즈 A 조건을 설명합니다. 저비용으로 확보한 고객이 성장하면서 거래수익을 늘리고 앱 생태계가 차별화한다는 관점이었습니다.',outcome:'Shopify는 2015년 상장했습니다. 메모에 포함된 당시 기업가치 기대와 사후 회고를 함께 읽고, 초기 분석이 과소평가했던 성장 경로를 생각해 보세요.',sources:[['원본 투자 메모','Bessemer · Shopify (2010-10-12)','https://www.bvp.com/memos/shopify','제품, 경쟁, 투자 조건과 결과 분석 부분을 비교하세요.'],['투자사 포트폴리오','Bessemer · Shopify','https://www.bvp.com/portfolio/shopify','실제 상장 결과와 초기 가설을 구분하세요.']]},
{company:'Twitch',year:2012,round:'시리즈 B · 실제 투자 메모',concept:'Latent Market',title:'게임을 하는 사람이 아니라 보는 사람에게 투자한다',scene:'2012년 게임 방송 시장은 아직 낯설었습니다. Twitch는 Justin.tv에서 게임 중심으로 방향을 바꾼 뒤 방송하는 게이머와 시청자의 상호작용을 만들고 있었습니다. YouTube 같은 대형 영상 플랫폼이 따라올 가능성도 있었습니다.',lesson:'현재 지출이 적은 시장이라도 사람들이 이미 시간과 관심을 쓰고 있다면 다른 사업 모델이 만들어질 수 있습니다. 다만 관심이 실제 수익으로 전환될지, 방송자가 경쟁 서비스로 이동하기 쉬운지를 분리해서 봐야 합니다.',task:'시청 시간이 빠르게 늘지만 유료 구독의 미래가 불확실합니다. 경쟁사가 더 많은 방송자 창작 보상을 제안하면 방송자와 시청자가 얼마나 이탈할까요? 투자 판단에 필요한 증거와 그렇지 않은 지표를 구분해 보세요.',test:'시청 횟수보다 동시 시청, 팬과 방송자의 관계 지속성, 방송자 다중 플랫폼 사용, 대체 플랫폼의 기능 격차를 조사하세요. 시장 규모는 기존 게임 판매액이 아니라 새로운 시청 행태에 근거해 가설로 모델링해야 합니다.',person:'Bessemer Venture Partners (BVP)',view:'2012년 투자 메모에서 BVP는 5,300만 달러 프리머니의 1,800만 달러 라운드에 1,300만 달러 투자를 권고했습니다. 게임을 시청하는 잠재 수요를 믿었지만 시장 크기를 핵심 위험으로 보았습니다.',outcome:'2014년 Amazon이 Twitch를 인수했습니다. 투자 이후 성과와 2012년 당시 합리적으로 확인할 수 있었던 증거를 따로 평가하세요.',sources:[['원본 투자 메모','Bessemer · Twitch (2012)','https://www.bvp.com/memos/twitch','시장 크기 및 YouTube 경쟁 위험을 어떤 증거로 검토했는지 읽으세요.'],['투자자 회고','Bessemer · Twitch와 Periscope의 투자 메모','https://www.bvp.com/atlas/a-look-at-the-internal-memos-of-twitch-and-periscope','유사한 기술과 다른 시장 진입 시점을 비교하세요.'],['투자사 포트폴리오','Bessemer · Twitch','https://www.bvp.com/portfolio/twitch','인수 결과를 확인하세요.']]}
)
const groups=[{id:'early',label:'초기 시장과 팀',indices:[0,1,2,16,17,18]},{id:'software',label:'소프트웨어와 고객',indices:[3,4,5,6,7]},{id:'marketplace',label:'플랫폼과 유통',indices:[8,9,10,11]},{id:'risk',label:'성장과 위험',indices:[12,13,14,15]}]
const menu={learn:'둘러보기',cases:'투자 사례',library:'자료실',people:'투자자',concepts:'핵심 개념',notes:'내 노트'}
const main=document.querySelector('main'),nav=document.querySelector('.vc-subnav')
const legacyNames=["에어비앤비", "도어대시", "쿠팡", "슬랙", "줌", "스노우플레이크", "크라우드스트라이크", "아틀라시안", "업워크", "리프트", "우버", "디디", "리볼브", "카바나", "로빈후드", "위워크", "트윌리오", "쇼피파이", "트위치"]
const key=i=>'venture:'+(legacyNames[i]||lessons[i].company)
const read=i=>{try{return JSON.parse(localStorage.getItem(key(i)))||{}}catch{return{}}}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const actual=i=>i<3||i>=16
const kind=i=>i>=16?'원본 투자 메모':i<3?'초기 투자 재구성':'공시 기반 사례'
const number=i=>String(i+1).padStart(2,'0')
const groupOf=i=>groups.find(g=>g.indices.includes(i)).label
const caseHref=i=>'#case-'+i
const examples=[
 ['같은 숙소 100개, 다른 선택 폭','가상 · 동네별 공급량을 균등 분배한다는 가정',[['10개 동네 분산',10,'10개'],['2개 동네 집중',50,'50개']],'실제 Airbnb 수치가 아닌 공급 밀도 설명용 예시.'],
 ['첫 주문자 100명의 재주문','가상 · 동일 관찰 기간의 100명',[['재주문 없음',60,'60명'],['쿠폰 재주문',30,'30명'],['제값 재주문',10,'10명']],'쿠폰 사용자를 모두 쿠폰 의존 고객으로 단정할 수 없다.'],
 ['물류센터 손익분기 주문량','가상 · 월 고정비 1억 원',[['건당 1천 원',100000,'100,000'],['건당 1,500원',66667,'66,667']],'처리능력과 증설 비용은 별도 검토해야 한다.'],
 ['전환율의 분모','가상 · 최초 100개 조직, 잔존 50개, 결제 20개',[['최초 가입 기준',20,'20%'],['잔존 조직 기준',40,'40%']],'동일한 20곳이라도 분모가 다르면 결과가 달라진다.'],
 ['직원 10명 초과 고객의 매출 비중','공시 · 2017~2019년 1월 말 종료 회계연도',[['2017',69,'69%'],['2018',75,'75%'],['2019',78,'78%']],'아래 공시 원문에서 고객 정의를 확인. 직원 10명 초과는 대기업과 동일하지 않다.'],
 ['같은 고객 집단의 두 유지율','가상 · 최초 10개 조직, 6개 잔존',[['고객 유지율',60,'60%'],['매출 유지율',158,'158%']],'기존 고객 집단의 매출 변화와 고객 수 변화는 다른 지표다.'],
 ['도입한 보안 모듈 수','공시 · 2019년 1월 말 유료 구독 고객',[['4개 미만',53,'53%'],['4개 이상',47,'47%']],'단순 도입 수를 실제 사용량이나 인과관계로 해석할 수 없다.'],
 ['사용과 구매는 다르다','가상 · 대학 협업 소프트웨어 계약',null,'사용자 2,000명 → 구매 권한자 → 대학 1곳 계약'],
 ['거래액 100만 원의 플랫폼 수입','가상 · 공급자가 부담하는 수수료와 구매자 이용료',[['공급자 수수료',10,'10만 원'],['구매자 이용료',3,'3만 원']],'총 거래액과 회계상 매출은 다를 수 있다.'],
 ['월간 사용 빈도의 분포','가상 · 100명, 총 500회 탑승',[['상위 10명',41,'41회'],['나머지 90명',1,'1회']],'전체 평균은 5회이나 특정 고객군 의존도를 가린다.'],
 ['요청 중 성사된 비율','가상 · 같은 지역, 시간대의 두 주',[['첫째 주',80,'80%'],['둘째 주',65,'65%']],'성사 건수는 80건에서 130건으로 증가했지만 비율은 하락.'],
 ['연간 순이용자와 월평균 이용자','공시 · 2021년 3월까지 12개월, 중국',[['연간',377,'3.77억'],['월평균',156,'1.56억']],'기간이 달라 동일한 활동 지표가 아님.'],
 ['처리비가 순이익에 미치는 영향','가상 민감도 · 2017년 공시 수치를 기반으로 기타 비용과 세금 고정',[['기존 순이익',500,'$5M'],['매출의 1% 추가 비용',100.4,'$1M']],'반올림. 실제 미래 수익 예측이 아닌 가정.'],
 ['1분기 소매 판매 대수','공시 · 2018년은 당시 회사 예상치',[['2017년 실적',8334,'8,334'],['2018년 예상',18450,'18,450']],'예상과 확정 실적을 구분해야 한다.'],
 ['2020년 총순매출 구성','공시 · 거래 기반 $720M, 총순매출 약 $959M',[['거래 기반',75,'75%'],['이자 및 기타',25,'25%']],'반올림. 매출 의존도와 이익 의존도는 다르다.'],
 ['리스 계약과 수요의 시간 차','구조도 · 계약 기간 불일치',null,'단기 고객 계약 → 공실 가능성 → 장기 임차료 지급 의무'],
 ['시드에서 확인할 신호','투자 메모 · 2009년 11월',null,'제품 사용 → 실제 배포 → 반복 사용량 → 매출'],
 ['성장의 두 번째 축','투자 메모 · 2010년 10월',null,'판매자 유입 → 앱 개발 수요 → 외부 개발자 → 더 많은 기능'],
 ['새 시장의 만들어지는 과정','투자 메모 · 2012년',null,'방송자 → 시청자 커뮤니티 → 광고·구독 수요']
]
const lenses=[
 ['직접 관찰해서 새로운 거래 방식이 확인되면 작은 지역에서도 가설을 검증할 수 있다.','특정 행사 특수와 적극적인 집주인의 효과를 일반 수요로 잘못 해석할 위험.'],
 ['팀이 직접 배달하면서 고객이 어떤 불편에 돈을 내는지 빠르게 확인할 수 있다.','창업자가 시간을 무료로 투입한 경제성이 유료 배달로 확장되지 않을 수 있다.'],
 ['빠른 배송이 재구매를 만들고 지역 주문 밀도가 높아지면 고정비 회수가 가능하다.','주문 밀도가 낮은 신규 지역에서 투자비를 회수하기 전 현금이 소진될 수 있다.'],
 ['무료 팀이 유료 기능을 자연스럽게 필요로 한다면 효율적인 고객 확보 경로가 된다.','무료 이용의 이유가 가격이라면 팀 수가 늘어도 유료 예산은 늘지 않는다.'],
 ['사용자가 고객 조직에서 자체적으로 확산될 수 있다.','고객 분류가 작동 방식보다 과장된 기업영업 기대를 만들 수 있다.'],
 ['기존 고객의 작업량 성장에 따라 매출이 복리로 늘어날 수 있다.','고객 집중도와 인프라 비용이 확대되면 순매출 유지율이 이익으로 이어지지 않을 수 있다.'],
 ['모듈을 추가할수록 고객 업무에 통합되고 교체가 어려워질 가능성.','할인 묶음 판매와 대형 고객 선택 효과라면 락인 신호가 아니다.'],
 ['팀 단위의 도입이 전사 계약으로 전환되는 제품 주도 성장 경로.','사용과 구매 권한이 분리되어 보안 심사나 예산 타이밍에 막힐 수 있다.'],
 ['기업이 반복해서 인력을 구하면 플랫폼에 남을 이유와 거래량이 증가한다.','거래 상대가 직접 계약으로 이탈하거나 경쟁 플랫폼을 병행할 수 있다.'],
 ['통근 고객이 반복 사용하면 수요가 예측 가능해진다.','일회성 행사 고객이 활동 지표를 부풀리거나 일부 고객이 대부분의 매출을 만들 수 있다.'],
 ['지역 거래가 쌓이면 차량과 승객이 서로를 더 빠르게 찾는다.','도시별 공급 균형과 기사 인센티브 비용이 다르면 전체 규모가 방어력을 보장하지 않는다.'],
 ['다양한 주행 목적이 이용 빈도를 높이고 다른 서비스를 교차 판매할 가능성.','연간·월간 이용자 집합의 관찰 기간이 달라 실제 이탈 원인을 알기 어렵다.'],
 ['브랜드와 상품 선별이 반복 구매를 만들면 고객 확보비 부담을 낮출 수 있다.','반품, 재고와 물류에 작은 비용 증가만 발생해도 이익이 크게 줄 수 있다.'],
 ['구매와 배송 경험을 표준화하면 기존 중고차 거래보다 신뢰를 얻을 수 있다.','재고 보유와 자금 조달 비용이 성장과 함께 급격히 늘어날 수 있다.'],
 ['거래 접근성을 개선하고 직접 수수료가 없어 신규 고객이 빠르게 유입된다.','거래빈도, 규제와 거래상대방 지급 단가가 매출을 좌우한다.'],
 ['유연한 오피스가 기업의 고정 사무실 수요를 대체하는 새로운 카테고리가 될 수 있다.','고객은 쉽게 떠날 수 있어도 건물 임차료 지급 의무는 남는다.'],
 ['고객이 직접 API를 사용하며 제품 개발 속도와 적용 범위를 확인할 수 있다.','대기업의 시험 도입이 본계약으로 이어지지 않거나 통신 사업자가 가격 결정권을 쥘 수 있다.'],
 ['작은 판매자가 성장하고 외부 앱이 고객별 기능을 제공하면 시장 확장성이 생긴다.','판매자의 이탈과 앱 개발자 수익성이 나쁘면 생태계가 성장하지 못한다.'],
 ['방송과 채팅이 결합되어 게임 플레이와 다른 새로운 소비 행태를 만들 수 있다.','규모 있는 영상 플랫폼이 기능을 복제하면 방송자가 이동하거나 광고·구독 수요가 부족할 수 있다.']
]
function graphic(i){
 const colors=['#9bb0a6','#d46155','#c8b084']; const c=colors[i%3]
 if(i===18)return '<svg viewBox="0 0 250 130" role="img" aria-label="방송과 시청자 연결 도식"><rect x="23" y="30" width="98" height="65" rx="3" fill="none" stroke="currentColor"/><path d="M60 48l29 15-29 15z" fill="'+c+'"/><path d="M121 62h35m0 0v-30m0 30v30" stroke="currentColor" fill="none"/><g fill="'+c+'"><circle cx="173" cy="31" r="6"/><circle cx="173" cy="61" r="6"/><circle cx="173" cy="92" r="6"/></g><path d="M180 31h40m-40 30h32m-32 31h43" stroke="currentColor" opacity=".35"/></svg>'
 if(i===17)return '<svg viewBox="0 0 250 130" role="img" aria-label="판매자와 외부 앱 생태계"><rect x="90" y="43" width="70" height="48" rx="3" fill="'+c+'"/><path d="M90 51H43V28m117 23h47V28M90 82H43v25m117-25h47v25" stroke="currentColor" fill="none"/><g fill="none" stroke="currentColor"><rect x="25" y="14" width="36" height="25"/><rect x="189" y="14" width="36" height="25"/><rect x="25" y="95" width="36" height="25"/><rect x="189" y="95" width="36" height="25"/></g><text x="125" y="71" fill="#141716" text-anchor="middle" font-size="11">STORE</text></svg>'
 return '<svg viewBox="0 0 250 130" role="img" aria-label="API 연결 도식"><g fill="none" stroke="currentColor"><rect x="20" y="38" width="60" height="51" rx="3"/><rect x="105" y="38" width="43" height="51" rx="3"/><rect x="178" y="18" width="49" height="34" rx="3"/><rect x="178" y="75" width="49" height="34" rx="3"/><path d="M80 64h25m43 0h16V35h14m-14 29v28h14"/></g><rect x="108" y="41" width="37" height="45" fill="'+c+'"/><text x="126" y="67" fill="#121514" text-anchor="middle" font-size="11">API</text><path d="M31 56h38m-38 8h26m-26 8h32" stroke="currentColor" opacity=".55"/></svg>'
}
function sourceList(l){return '<ol class="source-list">'+l.sources.map(([type,name,url,hint])=>'<li><small>'+esc(type)+'</small><br><a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(name)+' ↗</a><p>'+esc(hint)+'</p></li>').join('')+'</ol>'}
function row(l,i){return '<a class="case-row" href="'+caseHref(i)+'"><span class="number">'+number(i)+'</span><span class="company">'+esc(l.company)+'<small>'+l.year+' · '+esc(kind(i))+'</small></span><span class="question">'+esc(l.title)+'</span><span class="status">'+(read(i).choice?'✓ 기록':esc(l.concept))+' ↗</span></a>'}
function exhibit(i,l){const [title,sub,data,note]=examples[i];let body=data?'<div class="bars">'+data.map(([label,value,display])=>'<div class="bar"><span>'+esc(label)+'</span><div class="bar-track"><i style="width:'+value/Math.max(...data.map(r=>r[1]),([0,1,3,4,6,10,14].includes(i)?100:0))*100+'%"></i></div><b>'+esc(display)+'</b></div>').join('')+'</div>':'<div class="callout">'+esc(note)+'</div>';return '<figure class="exhibit"><figcaption>'+esc(title)+'</figcaption><div class="legend">'+esc(sub)+'</div>'+body+'<div class="exhibit-note">'+(data?esc(note)+' · ':'')+'<a href="'+esc(l.sources[0][2])+'" target="_blank" rel="noopener">관련 원문 ↗</a></div></figure>'}
function renderIndex(page){
 const done=lessons.filter((_,i)=>read(i).choice).length
 main.innerHTML='<section class="vc-hero"><div><div class="eyebrow">f00tnotes¹ / vc</div><h1>투자자의 관점으로<br>기업을 읽는 법.</h1><p>성장하기 전의 기업을 어떤 근거로 평가할 수 있었을까요? 실제 자료를 읽고 투자 가설을 세운 뒤 당시의 판단과 결과를 복기합니다.</p></div><div class="stats"><div><strong>'+lessons.length+'</strong><small>기업 사례</small></div><div><strong>'+done+'</strong><small>나의 기록</small></div></div></section><div class="vc-index"><aside><h3>사례 탐색</h3><div class="index-filter"><button data-filter="all" aria-pressed="true">전체 사례</button>'+groups.map(g=>'<button data-filter="'+g.id+'" aria-pressed="false">'+esc(g.label)+'</button>').join('')+'<button data-filter="memo" aria-pressed="false">원본 투자 메모</button></div><input class="search" type="search" aria-label="기업이나 개념 검색" placeholder="기업, 개념 검색"></aside><div><div id="featured"><div class="eyebrow">실제 투자 메모</div><h2>원문에서 시작하기</h2><div class="feature-grid">'+[16,17,18].map(i=>'<a class="feature" href="'+caseHref(i)+'"><div class="feature-graphic">'+graphic(i)+'</div><div class="feature-text"><small>'+lessons[i].year+' · BVP</small><h3>'+esc(lessons[i].company)+'</h3><small>'+esc(lessons[i].title)+'</small></div></a>').join('')+'</div></div><div style="display:flex;justify-content:space-between;align-items:center"><h2>사례 아카이브</h2><small id="result-count"></small></div><div id="case-list"></div></div></div>'
 let selected='all';const search=main.querySelector('.search'),list=main.querySelector('#case-list')
 function update(){
  const q=search.value.trim().toLocaleLowerCase()
  const found=i=>(!q||[lessons[i].company,legacyNames[i],lessons[i].concept,lessons[i].title,kind(i)].join(' ').toLocaleLowerCase().includes(q))&&(selected==='all'||(selected==='memo'&&i>=16)||groups.find(g=>g.id===selected)?.indices.includes(i))
  let count=0;list.innerHTML=groups.map(g=>{const indices=g.indices.filter(found);count+=indices.length;return indices.length?'<h3 class="group-label">'+esc(g.label)+'</h3><div class="case-table">'+indices.map(i=>row(lessons[i],i)).join('')+'</div>':''}).join('')||'<p class="empty">일치하는 사례가 없습니다.</p>'
  main.querySelector('#result-count').textContent=count+'개 사례';main.querySelector('#featured').hidden=q!==''||selected!=='all'||page==='cases'
 }
 main.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{selected=b.dataset.filter;main.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));update()})
 search.addEventListener('input',update);update()
}
function renderCase(i){
 const l=lessons[i],saved=read(i),outline=[['context','당시 상황'],['mechanism',l.concept],['judgment','투자 논점'],['memo','나의 투자 메모'],['review','실제 논리와 복기'],['sources','원문 자료']]
 main.innerHTML='<div class="case-layout"><aside class="case-outline"><div class="outline-label">CASE '+number(i)+' · 목차</div>'+outline.map(([id,name])=>'<a data-section="'+id+'" href="#'+id+'">'+esc(name)+'</a>').join('')+'</aside><article class="case-article"><a class="muted" href="#cases">← 전체 사례</a><div class="eyebrow" style="margin-top:24px">CASE '+number(i)+' / '+esc(groupOf(i))+'</div><h1>'+esc(l.company)+'</h1><p class="subtitle">'+esc(l.title)+'</p><div class="case-meta"><span>'+l.year+'년 · '+esc(l.round)+'</span><span>'+esc(kind(i))+'</span><span>'+l.sources.length+'개 원문</span></div><section id="context"><h2>당시 상황</h2><p>'+esc(l.scene)+' <a href="'+esc(l.sources[0][2])+'" target="_blank" rel="noopener" style="color:var(--accent)">[1]</a></p><small>'+(actual(i)?'공개 자료를 바탕으로 구성한 학습 사례입니다. 회고 자료와 당시 기록을 구분합니다.':'상장 전후 공시를 이용한 분석 사례입니다. 실제 초기 투자 결정을 복원한 자료는 아닙니다.')+'</small></section><section id="mechanism"><h2>'+esc(l.concept)+'</h2><p>'+esc(l.lesson)+'</p>'+exhibit(i,l)+'</section><section id="judgment"><h2>투자 논점</h2><div class="lens-grid"><div class="lens"><h3>투자를 검토할 이유</h3><p>'+esc(lenses[i][0])+'</p></div><div class="lens"><h3>반대 논리</h3><p>'+esc(lenses[i][1])+'</p></div></div><p class="callout">'+esc(l.task)+'</p><small>양쪽 논리는 학습을 위한 분석 가설이며 실제 투자자의 발언이 아닙니다.</small></section><section id="memo"><h2>나의 투자 메모</h2><p>투자 여부보다 근거와 반증 조건이 중요합니다. 결론을 내리기 전에 어떤 질문을 더 할지 기록하세요.</p><form class="memo-form"><label for="choice">나의 판단</label><select id="choice" required><option value="">선택</option><option>투자</option><option>보류 후 추가 조사</option><option>투자 거절</option></select><label for="memo-text">핵심 가설 · 반대 논리 · 확인할 증거</label><textarea id="memo-text" required placeholder="이 기업이 성공하려면 무엇이 사실이어야 할까? 어떤 증거가 나오면 생각을 바꿀까?"></textarea><small>메모는 현재 브라우저에만 저장됩니다.</small><br><button type="submit">기록하고 복기하기</button><span role="status"></span></form></section><section id="review"><h2>실제 논리와 복기</h2><details class="review"><summary>검토할 증거와 이후 전개 읽기</summary><h3>가설 검증</h3><p>'+esc(l.test)+'</p>'+(l.person?'<h3>'+esc(l.person)+'의 관점</h3><p>'+esc(l.view)+'</p>':'')+'<h3>복기</h3><p>'+esc(l.outcome)+'</p><small>나중의 성공·실패는 당시 판단의 질과 동일하지 않습니다.</small></details></section><section id="sources"><h2>원문 자료</h2><p>기록과 회고를 구분하여 직접 읽어 보세요. 일부 원문은 영어입니다.</p>'+sourceList(l)+'</section><a class="primary-link" href="'+caseHref((i+1)%lessons.length)+'">다음 사례 · '+esc(lessons[(i+1)%lessons.length].company)+' →</a></article><aside class="case-related"><small>연결해서 읽기</small><a href="#concepts">'+esc(l.concept)+' · 개념 비교 ↗</a><a href="#library">원문 아카이브 ↗</a>'+groups.find(g=>g.indices.includes(i)).indices.filter(j=>j!==i).slice(0,3).map(j=>'<a href="'+caseHref(j)+'">'+esc(lessons[j].company)+'<small>'+esc(lessons[j].concept)+'</small></a>').join('')+'</aside></div>'
 const form=main.querySelector('form'),choice=form.querySelector('select'),memo=form.querySelector('textarea');choice.value=saved.choice||'';memo.value=saved.memo||''
 form.onsubmit=e=>{e.preventDefault();const status=form.querySelector('[role=status]');if(!memo.value.trim()){status.textContent='근거를 적어 주세요.';return}try{localStorage.setItem(key(i),JSON.stringify({choice:choice.value,memo:memo.value}));status.textContent='이 브라우저에 기록했습니다.'}catch{status.textContent='저장할 수 없습니다.'}const review=main.querySelector('.review');review.open=true;review.scrollIntoView({block:'start'})}
 main.querySelectorAll('[data-section]').forEach(a=>a.onclick=e=>{e.preventDefault();const target=document.getElementById(a.dataset.section);target?.scrollIntoView({block:'start'});if(a.dataset.section==='review')main.querySelector('.review').open=true})
 const sections=outline.map(([id])=>document.getElementById(id));function highlight(){let n=0;sections.forEach((s,j)=>{if(s.getBoundingClientRect().top<155)n=j});main.querySelectorAll('[data-section]').forEach((a,j)=>a.classList.toggle('current',n===j))}
 window.addEventListener('scroll',highlight,{passive:true,signal:scrollController.signal});highlight()
}

const pathways=[
 ['창업자와 초기 수요','Paul Graham · Do Things that Don’t Scale','https://essays.paulgraham.com/ds.html','스타트업이 수동으로 초기 고객을 만나면서 무엇을 학습하는지 읽고 DoorDash의 직접 배달과 연결하세요.',1],
 ['제품과 시장','Sequoia · The Arc Product-Market Fit Framework','https://sequoiacap.com/article/pmf-framework','고객이 문제를 인식하는 방식에 따라 제품 검증의 방향이 달라지는지 검토합니다.',16],
 ['네트워크 효과','NFX · The Network Effects Manual','https://www.nfx.com/post/network-effects-manual','사용자가 늘 때 각 사용자에게 가치가 증가하는 경로를 구체적으로 비교합니다.',0],
 ['시장과 지표','Paul Graham · Startup = Growth','https://essays.paulgraham.com/growth.html','성장률 자체보다 반복 성장의 조건과 제약을 생각하세요.',2],
 ['창업자 판단','Paul Graham · What We Look for in Founders','https://essays.paulgraham.com/founders.html','이력보다 관찰할 수 있는 실행 행동을 어떻게 평가할지 생각하세요.',0],
 ['도서','Andrew Chen · The Cold Start Problem','https://www.coldstart.com/','시장 초기의 공급과 수요를 어떤 좁은 단위에서 동시에 해결할 수 있을지 검토하세요.',18],
 ['제품 성장','Sequoia · Evolution of a Product','https://articles.sequoiacap.com/evolution-of-a-product','제품의 초기 검증, 확장 단계에서 각기 어떤 증거가 필요한지 비교하세요.',17],
 ['네트워크 효과','NFX · The Network Effects Bible','https://www.nfx.com/post/network-effects-bible','멀티호밍과 거래 우회가 플랫폼에 미치는 영향이 무엇인지 검토하세요.',8]
]

function renderResources(page){
 const headings={library:['원문을 읽고, 연결하기','공개 투자 메모·공시·에세이·회고. 원문의 성격에 따라 근거의 무게를 다르게 봅니다.'],people:['투자자의 관점','실제 투자 당시 문서와 이후 설명을 구분합니다.'],concepts:['개념을 사례로 연결하기','개념의 정의보다 어떤 결정에 활용하는지 생각해 보세요.'],notes:['나의 투자 기록','같은 브라우저에 저장한 판단을 다시 읽고 수정할 수 있습니다.']}
 const [title,subtitle]=headings[page]
 main.innerHTML='<div class="vc-hero"><div><div class="eyebrow">VC / '+esc(page)+'</div><h1>'+title+'</h1><p>'+subtitle+'</p></div></div><div class="vc-index"><aside><a href="#cases">← 투자 사례 전체</a></aside><div id="resource-list"></div></div>'
 const target=main.querySelector('#resource-list')
 let rows=lessons.map((l,i)=>({l,i})); if(page==='people')rows=rows.filter(({l})=>l.person);if(page==='notes')rows=rows.filter(({i})=>read(i).choice)
 if(page==='library')rows.sort((a,b)=>Number(b.i>=16)-Number(a.i>=16))
 target.innerHTML=rows.map(({l,i})=>'<article class="resource"><small>'+number(i)+' · '+l.year+' · '+esc(kind(i))+'</small><h3><a href="'+caseHref(i)+'">'+esc(page==='concepts'?l.concept+' · '+l.company:page==='people'?l.person+' · '+l.company:l.company)+' ↗</a></h3>'+(page==='library'?sourceList(l):'<p>'+esc(page==='notes'?read(i).choice+' / '+read(i).memo:page==='people'?l.view:l.lesson)+'</p>')+'</article>').join('')||'<p class="empty">아직 남긴 기록이 없습니다. 사례에서 첫 투자 메모를 작성해 보세요.</p>'
 if(page==='library')target.insertAdjacentHTML('afterbegin','<div class="eyebrow">읽기 경로</div><h2>사례에서 관점으로</h2><div class="pathways">'+pathways.map(([type,name,url,hint,i])=>'<div class="resource"><small>'+esc(type)+'</small><h3><a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(name)+' ↗</a></h3><p>'+esc(hint)+'</p><a class="muted" href="'+caseHref(i)+'">연결 사례 · '+esc(lessons[i].company)+' →</a></div>').join('')+'</div><h2 style="margin-top:36px">기업별 원문</h2>')

}
let scrollController=new AbortController()
function render(){
 scrollController.abort();scrollController=new AbortController()
 const route=location.hash.slice(1),id=Number(route.match(/^case-(\d+)$/)?.[1]),i=lessons[id]?id:-1,page=i>=0?'cases':Object.hasOwn(menu,route)?route:'learn'
 nav.innerHTML=Object.entries(menu).map(([k,v])=>'<a href="#'+k+'" '+(k===page?'aria-current="page"':'')+'>'+v+'</a>').join('')
 if(i>=0)renderCase(i);else if(page==='learn'||page==='cases')renderIndex(page);else renderResources(page)
 main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'})
 document.title=(i>=0?lessons[i].company+' · ':'')+'VC · f00tnotes¹'
}
addEventListener('hashchange',render);render()
