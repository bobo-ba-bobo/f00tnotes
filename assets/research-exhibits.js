/* Visual companions to the author's already published research.
   All content here is display-only: labeled summaries of the article's own data/argument,
   not new evidence or changes to the Research Markdown. */
(function(){
'use strict';
const slug=new URLSearchParams(location.search).get('slug')||location.pathname.replace(/\/$/,'').split('/').pop().replace(/\.html$/,'');
const ko=document.documentElement.lang==='ko', t=(a,b)=>ko?b:a;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const body=document.getElementById('art-body');if(!body)return;
const num=n=>String(n).padStart(2,'0');
function img(src,alt,caption,author,source,license,licenseUrl){
 return '<figure class="research-photo"><img src="'+esc(src)+'" alt="'+esc(alt)+'" loading="lazy" decoding="async"><figcaption><span>'+esc(caption)+'</span><small>'+esc(author)+' · <a href="'+esc(source)+'" target="_blank" rel="noopener">Wikimedia Commons</a> · <a href="'+esc(licenseUrl)+'" target="_blank" rel="noopener">'+esc(license)+'</a> · '+t('Resized, uncropped','크기 조정, 자르지 않음')+'</small></figcaption></figure>';
}
function exhibit(n,title,content,note){
 return '<figure class="research-exhibit"><figcaption><span class="exhibit-kicker">'+t('EXHIBIT ','도표 ')+num(n)+'</span><strong>'+esc(title)+'</strong></figcaption>'+content+'<div class="exhibit-source">'+note+'</div></figure>';
}
function table(head,rows){
 return '<div class="exhibit-table-wrap" tabindex="0" role="region" aria-label="'+t('Comparison table','비교표')+'"><table class="exhibit-table"><thead><tr>'+head.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,i)=>i===0?'<th scope="row">'+esc(x)+'</th>':'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
const based=t('Source: argument and examples in this article. Editorial summary, not new company data.','출처: 이 글의 논지와 사례를 재구성한 편집 도표. 별도 기업 실적 데이터가 아님.');
function diagram(steps,active){
 return '<ol class="research-flow">'+steps.map(([name,desc],i)=>'<li'+(i===active?' class="highlight"':'')+'><span class="step-number">'+num(i+1)+'</span><strong>'+esc(name)+'</strong><p>'+esc(desc)+'</p></li>').join('')+'</ol>';
}
function section(pattern){
 return Array.from(body.querySelectorAll('h2')).find(h=>pattern.test(h.textContent));
}
function place(pattern,markup,after=1){
 const h=section(pattern);if(!h)return false;
 let node=h,n=0;
 for(let next=h.nextElementSibling;next&&!/^H[12]$/.test(next.tagName);next=next.nextElementSibling){if(next.tagName==='P'||next.tagName==='DIV'&&next.classList.contains('margin-note-row')){node=next;if(++n>=after)break}}
 node.insertAdjacentHTML('afterend',markup);return true;
}
function condenseAscii(pattern){
 const h=section(pattern);if(!h)return;
 let p=h.nextElementSibling;
 while(p&&!/^H[12]$/.test(p.tagName)){
  if(p.tagName==='PRE'){const d=document.createElement('details');d.className='original-diagram';const s=document.createElement('summary');s.textContent=t('Original text diagram','원문 텍스트 도식');p.before(d);d.append(s,p);break}p=p.nextElementSibling;
 }
}
function margins(){
 let photo=img('/assets/research-exhibits/server-racks.webp',t('Server equipment in a data center','데이터센터의 서버 장비'),t('Server infrastructure (archival photograph, 2015). Context only; not an AI-inference deployment.','데이터센터 장비의 모습(2015년 자료 사진). 특정 AI 추론 설비가 아닌 맥락을 위한 사진.'),'Carl Lender','https://commons.wikimedia.org/wiki/File:Datacenter_Server_Racks_(22370909788).jpg','CC BY 2.0','https://creativecommons.org/licenses/by/2.0/');
 place(/SaaS는 원래|The Original Form/,photo,3);
 const bars=[['$0',0,90],['$15',15,75],['$30',30,60]].map(([label,c,g])=>'<div class="cost-row"><span>'+label+'</span><div class="cost-bar" aria-label="'+t('Direct cost $10, inference $','기타 직접비 10달러, 추론비 ')+c+t(', gross profit $','달러, 매출총이익 ')+g+(ko?'달러':'')+'"><i class="fixed" style="width:10%"></i><i class="inference" style="width:'+c+'%"></i><i class="profit" style="width:'+g+'%"></i></div><b>'+g+'%</b></div>').join('');
 const chart='<div class="cost-chart"><div class="cost-key"><span><i class="fixed"></i>'+t('Other direct cost','기타 직접비')+'</span><span><i class="inference"></i>'+t('Inference','추론비')+'</span><span><i class="profit"></i>'+t('Gross profit','매출총이익')+'</span></div><small>'+t('Inference cost / month','월 추론 비용')+'</small>'+bars+'</div>';
 place(/요청 한 번마다|Every Request Now/,exhibit(1,t('What changes when inference is added?','추론 비용이 늘면 매출총이익률은 어떻게 달라질까?'),chart,t('Illustration from the article: $100 monthly revenue and $10 of other direct costs. No actual company data.','본문 가상 사례: 월 매출 $100, 기타 직접비 $10을 고정. 실제 기업 실적이 아님.')),2);
 const rows=ko?[['Hybrid Pricing','기본 구독 + 사용량 초과 요금','고객의 월 비용 예측'],['Credits','사용량을 크레딧으로 환산','환산 비율·잔액의 투명성'],['Outcome Pricing','완료된 결과당 요금','실패한 시도 비용과 성과 정의'],['Agent SKU','Agent당 월 고정 요금','사람 인건비와의 비교']]:[['Hybrid Pricing','Base subscription + overage','Budget predictability'],['Credits','Usage converted to credits','Conversion rate and balance transparency'],['Outcome Pricing','Charge per completed result','Cost of failed attempts; outcome definition'],['Agent SKU','Fixed monthly fee per agent','Comparison with labor cost']];
 place(/사용자 수 기준 과금|The Seat Inverts/,exhibit(2,t('Four pricing responses','Seat Pricing 이후의 네 가지 과금 방식'),table(ko?['방식','과금 단위','검토해야 할 점']:['Model','Billing unit','Diligence question'],rows),based),3);
 const placeLab=()=>{const lab=document.getElementById('margin-lab'), h=section(/요청 한 번마다|Every Request Now/);if(!lab||!h)return false;
  let fig=h.nextElementSibling;
  while(fig&&!/^H[12]$/.test(fig.tagName)&&!fig.classList.contains('research-exhibit'))fig=fig.nextElementSibling;
  if(fig&&fig.classList.contains('research-exhibit')){if(lab.parentElement!==body)fig.after(lab);return true;}return false;};
 if(!placeLab()){const o=new MutationObserver(()=>{if(placeLab())o.disconnect()});o.observe(document.querySelector('.art-main')||document.body,{childList:true,subtree:true});setTimeout(()=>o.disconnect(),15000)}
 const moat=ko?[['모델·인터페이스','경쟁사가 같은 모델과 기능을 도입할 수 있음'],['고객 고유 데이터','접근 권한·재사용·내보내기 가능성'],['업무 시스템 연동','실제 실행 권한과 배치 난이도'],['유통·신뢰','기존 고객 관계, 규제·감사 절차']]:[['Model & interface','Competitors can acquire similar capability'],['Proprietary customer data','Access, reuse and portability'],['Workflow integration','Execution permissions and deployment difficulty'],['Distribution & trust','Customer relationships, regulatory/audit processes']];
 place(/해자는 제품 밖|The Moat Moves/,exhibit(3,t('Where does defensibility come from?','기업의 경쟁우위는 어디에서 생길까?'),table(ko?['자산','실사에서 확인할 것']:['Asset','What to verify'],moat),based),2);
}
function memory(){
 const steps=ko?[['Ingestion','입력 파싱·토큰화'],['Context','작업에 필요한 문맥 구성'],['Memory','과거 작업 기록과 사실 검색'],['Security','권한과 요청 검토'],['Reasoning','계획과 판단'],['Action','도구 호출·업무 실행'],['Output','응답 생성·정리']]:[['Ingestion','Parse and tokenize'],['Context','Assemble the working context'],['Memory','Retrieve prior records and facts'],['Security','Check permissions'],['Reasoning','Plan and decide'],['Action','Use tools and execute'],['Output','Generate the response']];
 place(/돈은 일곱 단계|The Seven Layers/,exhibit(1,t('An agent is more than a model','AI Agent의 일곱 단계'),diagram(steps,2),t('Conceptual structure as described by the author; implementation order varies by system.','본문에서 제시한 개념 구조. 실제 구현 순서와 구성은 시스템에 따라 달라질 수 있음.')),1);
 condenseAscii(/돈은 일곱 단계|The Seven Layers/);
 const types=ko?[['Episodic Memory','경험과 사건','지난 대화·실패 이력'],['Semantic Memory','지식과 사실','제품 사양·투자 기준'],['Procedural Memory','일하는 절차','검증된 업무 방식'],['Working Memory','현재 작업 문맥','이번 요청에 들어간 자료']]:[['Episodic Memory','Experiences and events','Prior conversation; failure history'],['Semantic Memory','Facts and knowledge','Product specs; investment criteria'],['Procedural Memory','Working procedures','Verified workflow'],['Working Memory','Current working context','Inputs to the current request']];
 place(/진짜 문제는 망각|The Forgetting Problem/,exhibit(2,t('Four memory functions','Agent가 저장하고 사용하는 네 가지 기억'),table(ko?['기억 유형','역할','이 글의 예시']:['Type','Role','Example in the article'],types),based),3);
 const cos=ko?[['Mem0','세션 간 메모리 인프라','기록·검색 방식'],['Letta','MemGPT 연구의 계층형 메모리','필요할 때 문맥 불러오기'],['Zep','시간 지식 그래프','사실이 변화한 시점 추적']]:[['Mem0','Cross-session memory infrastructure','Record and retrieve'],['Letta','Hierarchical memory from MemGPT research','Retrieve context as needed'],['Zep','Temporal knowledge graph','Track changes to facts over time']];
 place(/업종 전용|The Vertical Agents/,exhibit(3,t('Different approaches to memory','메모리 인프라 기업들의 접근 방식'),table(ko?['기업','본문에서 다룬 접근','검토할 기능']:['Company','Approach in the article','Function to examine'],cos),t('Article references: ','본문 참고 자료: ')+'<a href="https://arxiv.org/abs/2310.08560" target="_blank" rel="noopener">MemGPT</a> · <a href="https://resources.rework.com/tools/ai-data-infra/mem0-vs-zep-vs-letta" target="_blank" rel="noopener">'+t('Company comparison','기업별 비교')+'</a>'),1);
}
function robotics(){
 let photo=img('/assets/research-exhibits/industrial-gripper.webp',t('Robotic gripper handling manufactured parts','제조 장비에서 부품을 다루는 로봇 그리퍼'),t('A manufacturing robot handling components. Context photo of physical interaction; not Figure, 1X or a cited model deployment.','제조 현장에서 부품을 다루는 로봇. 물리적 상호작용의 맥락 사진이며, 본문에 인용된 기업의 모델이나 배치 사례는 아님.'),'Lexington Medical, Inc.','https://commons.wikimedia.org/wiki/File:Lexington_Medical,_Inc._Manufacturing_Robot_Arm.jpg','CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/');
 place(/데이터 없이 시작|Every Robot Wakes/,photo,1);
 const segments=ko?[['데이터 인프라','시연·실패 기록의 수집과 정제','재사용 가능한 현장 데이터'],['행동 모델','관측과 지시를 행동으로 변환','모델의 실제 일반화 성능'],['하드웨어','물리적 작업을 실행','현장 배치에 따른 비용과 성능']]:[['Data infrastructure','Collect and prepare demonstrations/failures','Reusable field data'],['Action model','Convert observations and instruction to action','Real generalization performance'],['Hardware','Execute physical tasks','Deployment cost and performance']];
 place(/시장은 세 갈래|The Three Camps/,exhibit(1,t('Three parts of the robot stack','로봇 시장의 세 가지 가치사슬'),table(ko?['시장','역할','확인할 것']:['Segment','Role','What to verify'],segments),t('Author’s analytical segmentation; a company may span more than one segment.','본문의 분석 분류. 한 회사가 여러 영역을 맡을 수 있음.')),1);
 condenseAscii(/시장은 세 갈래|The Three Camps/);
 const types=ko?[['Teleoperation','사람의 원격 조작 시연','데이터 수집 노동·비용'],['Simulation','가상 환경에서 행동 생성','Sim2Real 차이'],['Field-operation Logs','실제 배치 중 관측·행동 기록','권한·실패 포착·재사용']]:[['Teleoperation','Human-operated demonstration','Collection labor and cost'],['Simulation','Generate behavior in a virtual environment','Sim2Real gap'],['Field-operation Logs','Observations and actions in real deployment','Rights, failure capture, reuse']];
 place(/진짜 문제는 데이터|The Data Problem/,exhibit(2,t('Three sources of robot learning data','로봇 학습 데이터의 세 가지 출처'),table(ko?['데이터','수집 방식','검토해야 할 제한']:['Data','Collection','Constraints to examine'],types),based),3);
 const loop=ko?[['관측','영상·힘·각도'],['실패 기록','부품 낙하 등 예외'],['교정','작업자의 대응과 기록'],['재사용','새 배치에 적용·검증']]:[['Observe','Video, force, angle'],['Record failure','Dropped part or exception'],['Correct','Operator response and record'],['Reuse','Apply and validate in later deployment']];
 place(/로봇 데이터에도 파운드리|Can robot data have a foundry/,exhibit(3,t('From field failure to reusable knowledge','현장 실패를 재사용 가능한 지식으로'),diagram(loop,1),t('Conceptual workflow from the article; actual use depends on data rights and deployment validation.','본문의 개념적 흐름. 실제 재사용 여부는 데이터 권한과 현장 검증에 따라 달라짐.')),1);
}
const methods={'the-90-percent-margin-is-dead':margins,'the-forgetting-problem':memory,'robots-cant-read-the-internet':robotics};
function run(){
 if(!methods[slug]||body.dataset.articleRendered!=='true'||!body.querySelector('h2'))return false;
 if(body.querySelector('.research-exhibit'))return true;
 body.dataset.exhibits='ready';methods[slug]();
 for(const table of body.querySelectorAll('table:not(.exhibit-table)'))if(!table.closest('.exhibit-table-wrap,.tablewrap')){
  const wrapper=document.createElement('div');wrapper.className='exhibit-table-wrap';wrapper.tabIndex=0;wrapper.setAttribute('role','region');wrapper.setAttribute('aria-label',t('Article data table','기사 표'));table.before(wrapper);wrapper.append(table)
 }
 return true;
}
if(!run()){const ob=new MutationObserver(()=>{if(run())ob.disconnect()});ob.observe(body,{childList:true,subtree:true});setTimeout(()=>ob.disconnect(),15000)}
})();
