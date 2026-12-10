/* f00tnotes glossary data.
 * Bilingual: English fields + parallel <field>_ko (Korean). Renderer (glossary.js)
 * picks _ko when the language toggle is Korean, otherwise the English field.
 *   slug       - URL id (/glossary/<slug>)
 *   term       - display name            (+ term_ko)
 *   aliases    - phrases auto-linked on FIRST occurrence in an article body
 *   aliases_ko - the same, for the Korean article body
 *   category   - grouping label (English key; Korean label mapped in glossary.js)
 *   difficulty - 1..3 (3 = most jargon-heavy)
 *   hover      - one-line plain explanation in the footnote bubble  (+ hover_ko)
 *   infographic- ASCII blueprint (shared across languages)
 *   body       - array of paragraphs, the "sophisticated wikipedia" page  (+ body_ko)
 *   analogy    - one-line analogy callout  (+ analogy_ko)
 * Note: Korean keeps technical terms in their natural loanword form on purpose.
 */
window.F00T_GLOSSARY = {
  terms: [
    {
      slug: 'llm',
      term: 'Large Language Model (LLM)',
      term_ko: '대규모 언어 모델 (LLM)',
      aliases: ['the model', 'a language model'],
      aliases_ko: ['모델'],
      category: 'Foundations',
      difficulty: 2,
      hover: 'The text engine at the center of every AI agent. Its one trick is predicting the next word, extremely well.',
      hover_ko: '모든 AI 에이전트의 중심에 있는 텍스트 엔진. 다음 단어를 아주 잘 예측하는 것, 그 하나가 핵심 능력이다.',
      infographic:
        '"The capital of France is ___"  ->  [ MODEL ]  ->  "Paris"',
      body: [
        'A large language model, or LLM, is trained on enormous amounts of text to do a single thing: given some words, predict what comes next. At a large enough scale, that simple prediction trick turns into the ability to write, summarize, translate, code, and reason. Modern models like the Claude, GPT, and Gemini families are all LLMs at their core.',
        'On its own a model has no memory of yesterday and cannot take any action in the world. It only maps text in to text out, one run at a time. Everything else an agent appears to do, remembering you, looking things up, calling tools, is built around the model rather than inside it. This is precisely why the article argues the model is the part of the stack that is becoming a commodity: capability is converging and anyone can rent it.'
      ],
      body_ko: [
        '대규모 언어 모델(LLM)은 엄청난 양의 텍스트로 학습해 단 하나의 일을 한다. 앞에 주어진 단어들을 보고 다음에 올 단어를 예측하는 것이다. 규모가 충분히 커지면 이 단순한 예측이 글쓰기, 요약, 번역, 코딩, 추론 능력으로 바뀐다. Claude, GPT, Gemini 계열의 최신 모델은 모두 본질적으로 LLM이다.',
        '모델 자체는 어제의 기억이 없고 세상에서 어떤 행동도 직접 하지 못한다. 한 번에 한 번씩, 텍스트를 입력받아 텍스트를 내보낼 뿐이다. 에이전트가 하는 것처럼 보이는 나머지 모든 일(사용자를 기억하고, 정보를 찾고, 툴을 호출하는 것)은 모델 안이 아니라 모델 주변에 만들어진다. 이 글이 모델을 점점 범용재가 되어가는 부분이라고 보는 이유가 바로 이것이다. 성능이 비슷해지고 있고, 누구나 빌려 쓸 수 있기 때문이다.'
      ],
      analogy: 'A brilliant improviser who is also a complete amnesiac: dazzling in the moment, with no idea what happened five minutes ago.',
      analogy_ko: '뛰어난 즉흥 연기자이면서 동시에 완전한 기억상실증 환자. 순간은 눈부시지만 5분 전 일은 전혀 기억하지 못한다.'
    },
    {
      slug: 'token',
      term: 'Token / Tokenization',
      term_ko: '토큰 / 토큰화',
      aliases: ['tokenizing', 'tokens', 'tokenization'],
      aliases_ko: ['토큰화', '토큰'],
      category: 'Foundations',
      difficulty: 2,
      hover: 'Models do not read words, they read "tokens", small chunks of text. Tokenization is the chopping step.',
      hover_ko: '모델은 단어가 아니라 "토큰"이라는 작은 텍스트 조각을 읽는다. 토큰화는 그 조각으로 잘게 써는 단계다.',
      infographic:
        '"footnotes" -> [ foot | notes ]   (2 tokens)\n' +
        '"AI"        -> [ AI ]             (1 token)\n' +
        'rule of thumb:  1 token ~ 4 letters ~ three-quarters of a word',
      body: [
        'Before a model can read text, that text is split into tokens, pieces roughly the size of a short word or a fragment of one. A model processes and is billed per token, so longer inputs and outputs literally cost more money and more time. Tokenization is simply the step that turns a sentence into the list of chunks the model actually consumes.',
        'Tokens are the unit that almost everything else is measured in. A context window is measured in tokens, pricing is quoted per million tokens, and "the model is thinking" means it is generating tokens you pay for. When the article notes that "tokens spent thinking are tokens you pay for", this is the reason reasoning is expensive to run.'
      ],
      body_ko: [
        '모델이 텍스트를 읽기 전에, 그 텍스트는 토큰으로 쪼개진다. 토큰은 대략 짧은 단어 하나, 또는 그 일부 크기의 조각이다. 모델은 토큰 단위로 처리하고 토큰 단위로 과금되므로, 입력과 출력이 길수록 말 그대로 돈과 시간이 더 든다. 토큰화는 문장을, 모델이 실제로 소비하는 조각 목록으로 바꾸는 단계일 뿐이다.',
        '거의 모든 것이 토큰 단위로 측정된다. 컨텍스트 윈도우도 토큰으로 재고, 가격도 100만 토큰당으로 매기며, "모델이 생각 중"이라는 말은 곧 돈을 내는 토큰을 생성하고 있다는 뜻이다. 이 글에서 "생각에 쓰는 토큰도 결국 내가 내는 토큰"이라고 한 것이 추론이 비싼 이유다.'
      ],
      analogy: 'Like cutting a sentence into LEGO bricks before the machine can build with them.',
      analogy_ko: '기계가 조립할 수 있도록 문장을 레고 블록으로 잘라두는 것과 같다.'
    },
    {
      slug: 'context-window',
      term: 'Context Window',
      term_ko: '컨텍스트 윈도우',
      aliases: ['context windows', 'context window'],
      aliases_ko: ['컨텍스트 윈도우'],
      category: 'Foundations',
      difficulty: 2,
      hover: 'The model’s short-term memory: the most text it can "see" at one time. When it is full, things get dropped.',
      hover_ko: '모델의 단기 기억. 한 번에 "볼" 수 있는 텍스트의 최대량이다. 꽉 차면 오래된 내용부터 밀려난다.',
      infographic:
        '|<--------------- context window --------------->|\n' +
        '[ system rules | past messages | documents | your question ]\n' +
        '        anything that does not fit gets left out',
      body: [
        'A context window is the fixed amount of text, counted in tokens, that a model can consider in a single run. Everything the model knows in that moment, its instructions, the conversation so far, any documents you pasted in, and your actual question, has to fit inside it. When the window fills up, older or less relevant material falls out of view.',
        'Windows have grown quickly, from a few thousand tokens to hundreds of thousands and, in some models, a million or more. But a bigger window is not the same as perfect recall: models still retrieve information from the middle of a long window less reliably than from the beginning or end. The article points to growing windows as one of the two forces eroding the value of careful context engineering.'
      ],
      body_ko: [
        '컨텍스트 윈도우는 모델이 한 번의 실행에서 고려할 수 있는, 토큰으로 세는 고정된 텍스트 양이다. 그 순간 모델이 아는 모든 것(지시문, 지금까지의 대화, 붙여넣은 문서, 그리고 실제 질문)이 이 안에 들어가야 한다. 윈도우가 차면 오래되거나 덜 관련된 내용이 시야에서 빠진다.',
        '윈도우는 수천 토큰에서 수십만 토큰으로, 일부 모델은 100만 토큰 이상으로 빠르게 커졌다. 하지만 윈도우가 크다고 완벽히 기억하는 것은 아니다. 모델은 여전히 긴 윈도우의 중간에 있는 정보를 앞뒤보다 덜 안정적으로 끄집어낸다. 이 글은 커지는 윈도우를, 세심한 컨텍스트 엔지니어링의 가치를 깎는 두 힘 중 하나로 지목한다.'
      ],
      analogy: 'A desk you can only fit so many papers on. Add a new one and an old one slides off the edge.',
      analogy_ko: '서류를 일정 장수만 올릴 수 있는 책상. 새 서류를 올리면 오래된 게 가장자리로 밀려 떨어진다.'
    },
    {
      slug: 'inference',
      term: 'Inference (a "call")',
      term_ko: '추론 (한 번의 "호출")',
      aliases: ['a single call', 'a single forward pass'],
      aliases_ko: ['한 번의 호출'],
      category: 'Foundations',
      difficulty: 2,
      hover: 'One run of the model: text in, answer out. Each run is independent and forgets the last one.',
      hover_ko: '모델을 한 번 돌리는 것. 텍스트가 들어가고 답이 나온다. 매 실행은 독립적이고 직전 실행을 잊는다.',
      infographic:
        'call #1: question -> answer   (then the model forgets everything)\n' +
        'call #2: question -> answer   (starts fresh again)',
      body: [
        'Inference is the act of running the model once to produce an output. Each call is self-contained: the model does not automatically carry anything over from the previous call. Whatever you want it to "remember" has to be fed back in as text on the next call.',
        'This single fact explains a great deal about how agents are built. Because the model forgets between calls, memory cannot live inside the model; it has to be stored outside and re-injected. The amnesia the article opens with is not a bug, it is just what inference is.'
      ],
      body_ko: [
        '추론(inference)은 모델을 한 번 돌려 출력을 만드는 행위다. 매 호출은 그 자체로 완결된다. 모델은 이전 호출의 내용을 자동으로 가져오지 않는다. 무언가를 "기억"하게 하려면 다음 호출에 텍스트로 다시 넣어줘야 한다.',
        '이 한 가지 사실이 에이전트가 어떻게 만들어지는지를 많이 설명한다. 모델은 호출 사이에 잊어버리므로, 기억은 모델 안에 살 수 없고 바깥에 저장했다가 다시 주입해야 한다. 이 글이 시작에서 말한 기억상실은 버그가 아니라 추론이라는 것의 본모습이다.'
      ],
      analogy: 'Like talking to someone with no short-term memory: every sentence, you have to remind them what you were discussing.',
      analogy_ko: '단기 기억이 없는 사람과 대화하는 것과 같다. 매 문장마다 무슨 얘기를 하고 있었는지 다시 일러줘야 한다.'
    },
    {
      slug: 'context-engineering',
      term: 'Context Engineering',
      term_ko: '컨텍스트 엔지니어링',
      aliases: ['context engineering', 'context assembly', 'context-assembly'],
      aliases_ko: ['컨텍스트 엔지니어링', '컨텍스트 조립'],
      category: 'Context',
      difficulty: 3,
      hover: 'Choosing what to put in the model’s limited window each turn. The system-level, grown-up version of prompt engineering.',
      hover_ko: '매 턴 모델의 한정된 윈도우에 무엇을 넣을지 고르는 일. 프롬프트 엔지니어링의 시스템 차원 확장판이다.',
      infographic:
        'everything you COULD show:  [docs][history][memory][tools][user]\n' +
        'window only fits:           [____ pick the right subset ____]',
      body: [
        'Context engineering is the discipline of assembling exactly the right material into the model’s window every time it runs: which documents to include, how much conversation history to keep, what to summarize, what to leave out entirely. Because the window is limited and the model attends unevenly across it, choosing well can make the same model perform dramatically better than choosing badly.',
        'It is currently the most celebrated skill in applied AI, and for the last two years the praise has been deserved. The article’s contrarian claim is that it is a transitional craft. It exists to work around the model’s limitations, and those limitations are receding as windows grow and as the labs build retrieval, compression, and relevance-filtering into the model itself. Valuable now, depreciating quietly.'
      ],
      body_ko: [
        '컨텍스트 엔지니어링은 모델이 실행될 때마다 딱 맞는 재료를 윈도우에 조립해 넣는 기술이다. 어떤 문서를 넣고, 대화 기록을 얼마나 유지하며, 무엇을 요약하고, 무엇을 통째로 뺄지를 정한다. 윈도우는 한정돼 있고 모델은 그 안을 고르게 보지 않으므로, 잘 고르면 같은 모델이 못 고를 때보다 훨씬 좋은 성능을 낸다.',
        '지금 응용 AI에서 가장 떠받들어지는 기술이고, 지난 2년간 그 찬사는 정당했다. 이 글의 역발상 주장은 이것이 과도기적 기술이라는 점이다. 모델의 한계를 우회하려 존재하는데, 윈도우가 커지고 랩이 검색, 압축, 관련성 필터링을 모델 자체에 넣으면서 그 한계가 줄고 있다. 지금은 값지지만 조용히 감가상각되는 중이다.'
      ],
      analogy: 'Like a great chief of staff deciding which three documents land on the CEO’s desk, out of a thousand.',
      analogy_ko: '천 건의 문서 중 어떤 세 건을 CEO 책상에 올릴지 정하는 유능한 비서실장과 같다.'
    },
    {
      slug: 'prompt-caching',
      term: 'Prompt Caching',
      term_ko: '프롬프트 캐싱',
      aliases: ['Prompt caching', 'prompt caching'],
      aliases_ko: ['프롬프트 캐싱'],
      category: 'Context',
      difficulty: 3,
      hover: 'Reusing the unchanging part of a prompt so you do not pay to reprocess it every single time.',
      hover_ko: '프롬프트에서 안 바뀌는 부분을 재사용해, 매번 다시 처리하는 비용을 내지 않게 하는 것.',
      infographic:
        'without caching: [long fixed instructions + new question] -> pay for ALL of it, every call\n' +
        'with caching:    [cached fixed part]   + [new question]   -> pay mostly for the new part',
      body: [
        'Many prompts repeat the same large fixed section on every call: long system instructions, tool definitions, a reference document. Prompt caching stores that fixed section after the first call so it does not have to be reprocessed and re-billed each time, which sharply cuts the cost and latency of the repeated portion.',
        'It is offered as a feature by the model providers rather than something each application has to invent. In the article it is an example of the labs absorbing work that used to live in the application layer, the same pattern that is eroding context engineering as a source of advantage.'
      ],
      body_ko: [
        '많은 프롬프트는 매 호출마다 같은 큰 고정 구간을 반복한다. 긴 시스템 지시문, 툴 정의, 참고 문서 같은 것이다. 프롬프트 캐싱은 첫 호출 뒤 그 고정 구간을 저장해 매번 다시 처리하고 다시 과금하지 않게 한다. 반복되는 부분의 비용과 지연이 크게 준다.',
        '각 애플리케이션이 만들어야 하는 게 아니라 모델 제공사가 기능으로 제공한다. 이 글에서는 앱 레이어에 있던 일을 랩이 흡수하는 사례로 나온다. 컨텍스트 엔지니어링의 우위를 깎는 것과 같은 패턴이다.'
      ],
      analogy: 'Like keeping a frequently used document open in a tab instead of re-downloading it every time you need it.',
      analogy_ko: '자주 쓰는 문서를 매번 다시 받지 않고 탭에 열어두는 것과 같다.'
    },
    {
      slug: 'vector-database',
      term: 'Vector Database',
      term_ko: '벡터 데이터베이스',
      aliases: ['vector database', 'vector store'],
      aliases_ko: ['벡터 데이터베이스', '벡터 저장소'],
      category: 'Memory',
      difficulty: 3,
      hover: 'A search engine for meaning instead of exact keywords.',
      hover_ko: '정확한 키워드가 아니라 의미로 찾는 검색 엔진.',
      infographic:
        'keyword search: "car"  finds only the word "car"\n' +
        'vector search:  "car"  also finds "automobile", "vehicle", "sedan"\n' +
        '                       (it matches by meaning, not spelling)',
      body: [
        'A vector database stores text (and images, audio, and more) as lists of numbers called embeddings that capture meaning. To search, it returns the stored items whose meaning is closest to your query, even when they share no exact words. This is how an agent pulls "the few relevant past notes" out of an enormous pile.',
        'It is the standard storage engine behind AI memory and document retrieval, and the article’s point is that treating it as a checkbox ("we’ll add a vector database") badly understates the real problem. Storing vectors is easy; deciding what is worth storing, what to forget, and how to retrieve the right three items out of a million is the hard, unsolved part.'
      ],
      body_ko: [
        '벡터 데이터베이스는 텍스트(그리고 이미지, 오디오 등)를 의미를 담은 숫자 목록, 즉 임베딩으로 저장한다. 검색할 때는 정확히 같은 단어가 없어도, 질의와 의미가 가장 가까운 항목들을 돌려준다. 에이전트가 거대한 더미에서 "관련 있는 과거 메모 몇 개"를 끄집어내는 방식이 이것이다.',
        'AI 메모리와 문서 검색의 표준 저장 엔진이다. 이 글의 요점은, 이것을 "벡터 데이터베이스 하나 붙이면 됨" 식 체크박스로 취급하면 진짜 문제를 크게 과소평가한다는 것이다. 벡터를 저장하는 건 쉽다. 무엇을 저장할 가치가 있는지, 무엇을 잊을지, 100만 개 중 딱 맞는 세 개를 어떻게 꺼낼지가 어렵고 아직 풀리지 않은 부분이다.'
      ],
      analogy: 'Like a librarian who finds books by what they are about, not by exact title spelling.',
      analogy_ko: '제목 철자가 아니라 "무슨 내용인지"로 책을 찾아주는 사서와 같다.'
    },
    {
      slug: 'embedding',
      term: 'Embedding',
      term_ko: '임베딩',
      aliases: ['embeddings', 'embedding'],
      aliases_ko: ['임베딩'],
      category: 'Memory',
      difficulty: 3,
      hover: 'Turning text into a list of numbers that captures its meaning, so a computer can compare meanings.',
      hover_ko: '컴퓨터가 의미를 비교할 수 있도록, 텍스트를 그 의미를 담은 숫자 목록으로 바꾸는 것.',
      infographic:
        '"happy"  -> [0.91, -0.12, 0.44, ...]\n' +
        '"joyful" -> [0.89, -0.10, 0.47, ...]   close numbers -> close meaning\n' +
        '"tax"    -> [-0.33, 0.78, 0.02, ...]   far away      -> unrelated',
      body: [
        'An embedding is the numeric fingerprint of a piece of text. Texts with similar meaning are converted into similar lists of numbers, so a computer can measure how related two things are simply by how close their numbers sit in space.',
        'This is the trick that makes search-by-meaning possible. Vector databases, retrieval, and codebase indexing all run on embeddings underneath. Without them, a computer can only match exact characters; with them, it can match ideas.'
      ],
      body_ko: [
        '임베딩은 텍스트의 숫자로 된 지문이다. 의미가 비슷한 텍스트는 비슷한 숫자 목록으로 변환되므로, 컴퓨터는 두 대상이 얼마나 관련 있는지를 단지 숫자들이 공간상 얼마나 가까운지로 잴 수 있다.',
        '의미로 검색하는 것을 가능하게 하는 핵심 장치다. 벡터 데이터베이스, 검색, 코드베이스 인덱싱이 모두 그 아래에서 임베딩으로 돌아간다. 임베딩이 없으면 컴퓨터는 정확한 글자만 맞출 수 있지만, 임베딩이 있으면 의미를 맞출 수 있다.'
      ],
      analogy: 'Like GPS coordinates for meaning: "happy" and "joyful" end up on nearly the same spot of the map.',
      analogy_ko: '의미에 매긴 GPS 좌표 같은 것. "happy"와 "joyful"은 지도상 거의 같은 지점에 찍힌다.'
    },
    {
      slug: 'rag',
      term: 'RAG (Retrieval-Augmented Generation)',
      term_ko: 'RAG (검색 증강 생성)',
      aliases: ['RAG', 'retrieval'],
      aliases_ko: ['RAG'],
      category: 'Memory',
      difficulty: 3,
      hover: 'Let the model look things up before answering, instead of relying only on what it memorized.',
      hover_ko: '외운 것에만 의존하지 않고, 답하기 전에 모델이 자료를 찾아보게 하는 방식.',
      infographic:
        'your question -> search your documents -> paste the best matches into the prompt -> model answers from them',
      body: [
        'RAG is a pattern where, instead of trusting the model’s built-in knowledge, you first retrieve relevant documents (usually from a vector database) and feed them into the prompt so the model answers based on them. This keeps responses grounded in your specific, current data and cuts down on confidently made-up facts.',
        'It is the standard way to give an agent access to private or up-to-date information the model was never trained on. The article references the running industry debate, "is long context killing RAG?", and argues the framing is wrong: bigger windows are killing the manual, hand-tuned version of context assembly, not the underlying need to retrieve the right information.'
      ],
      body_ko: [
        'RAG는 모델의 내장 지식을 믿는 대신, 먼저 관련 문서를(보통 벡터 데이터베이스에서) 검색해 프롬프트에 넣어 그 자료를 근거로 답하게 하는 패턴이다. 이렇게 하면 답이 내 고유의 최신 데이터에 발을 붙이고, 그럴듯하게 지어낸 사실이 줄어든다.',
        '모델이 학습한 적 없는 비공개 정보나 최신 정보에 에이전트가 접근하게 하는 표준 방식이다. 이 글은 업계의 단골 논쟁인 "긴 컨텍스트가 RAG를 죽이나?"를 언급하며 그 틀이 틀렸다고 본다. 큰 윈도우가 죽이는 것은 손으로 다듬던 컨텍스트 조립이지, 맞는 정보를 검색해야 한다는 근본 필요가 아니다.'
      ],
      analogy: 'Like an open-book exam: rather than recite from memory, the model looks up the relevant page first.',
      analogy_ko: '오픈북 시험과 같다. 외운 걸 읊는 대신 모델이 먼저 해당 페이지를 찾아본다.'
    },
    {
      slug: 'knowledge-graph',
      term: 'Knowledge Graph (and Temporal Knowledge Graph)',
      term_ko: '지식 그래프 (그리고 시간 지식 그래프)',
      aliases: ['temporal knowledge graph', 'knowledge graph'],
      aliases_ko: ['시간 지식 그래프', '지식 그래프'],
      category: 'Memory',
      difficulty: 3,
      hover: 'Storing facts as a web of connected things, not loose text. The "temporal" version also tracks how facts changed over time.',
      hover_ko: '사실을 흩어진 텍스트가 아니라 연결된 관계망으로 저장하는 것. "시간" 버전은 사실이 시간에 따라 어떻게 바뀌었는지도 기록한다.',
      infographic:
        '[Alice] --works at--> [Acme] --located in--> [Seoul]\n' +
        'temporal:  Alice worked at Acme   2021 to 2024\n' +
        '           Alice works at Beta    2024 to now',
      body: [
        'A knowledge graph records information as entities (people, companies, places) joined by labeled relationships, like a map of how things connect. This lets an agent answer questions that depend on connections rather than on matching keywords, for example "who at this company reported to whom, and when".',
        'A temporal knowledge graph adds time, so it stores not only what is true now but how facts changed. That lets an agent reason about history instead of silently overwriting it, which matters for memory: a person’s job, preference, or address can change, and a good memory remembers the difference. The article notes this is the approach the startup Zep takes.'
      ],
      body_ko: [
        '지식 그래프는 정보를 엔티티(사람, 회사, 장소)와 그 사이의 이름 붙은 관계로 기록한다. 무엇이 어떻게 연결되는지를 그린 지도 같은 것이다. 덕분에 에이전트는 키워드 일치가 아니라 관계에 의존하는 질문, 예컨대 "이 회사에서 누가 누구에게 언제 보고했나" 같은 질문에 답할 수 있다.',
        '시간 지식 그래프는 여기에 시간을 더해, 지금 무엇이 참인지뿐 아니라 사실이 어떻게 바뀌었는지까지 저장한다. 덕분에 에이전트는 과거를 조용히 덮어쓰지 않고 그것에 대해 추론할 수 있다. 사람의 직장, 취향, 주소는 바뀔 수 있고 좋은 기억은 그 차이를 기억하므로, 메모리에서 이는 중요하다. 이 글은 이것이 스타트업 Zep이 택한 방식이라고 짚는다.'
      ],
      analogy: 'Like a detective’s wall of photos and string, except it also notes when each connection started and ended.',
      analogy_ko: '사진과 실로 이어 붙인 형사의 수사판 같은데, 각 연결이 언제 시작되고 끝났는지까지 적어둔 것이다.'
    },
    {
      slug: 'memory-types',
      term: 'The Four Types of AI Memory',
      term_ko: 'AI 메모리의 네 가지 유형',
      aliases: ['Episodic memory', 'episodic memory'],
      aliases_ko: ['에피소드 메모리'],
      category: 'Memory',
      difficulty: 2,
      hover: 'Agents need different kinds of memory, like people do: a scratchpad, a diary, a textbook, and a set of habits.',
      hover_ko: '에이전트도 사람처럼 여러 종류의 기억이 필요하다. 메모장, 일기장, 교과서, 그리고 몸에 밴 습관.',
      infographic:
        'Working    | the current scratchpad   | gone when the chat ends\n' +
        'Episodic   | a diary of what happened | "last Tuesday you tried X"\n' +
        'Semantic   | a textbook of facts      | your product specs, your codebase\n' +
        'Procedural | learned habits / how-to  | "always format reports like this"',
      body: [
        'Agents draw on four kinds of memory. Working memory is whatever sits in the current context window and disappears when the session ends. Episodic memory is the record of past events and conversations. Semantic memory is stable factual knowledge about a domain. Procedural memory is learned ways of doing things, the workflows and patterns that turn out to work for a given user.',
        'Today’s agents reliably have only the first kind. Making the other three persist and retrieve well is the genuinely hard, mostly unsolved problem, and it is the spine of the article’s thesis: the three durable kinds of memory are where lasting, compounding value accumulates, while everyone’s attention is fixed on reasoning.'
      ],
      body_ko: [
        '에이전트는 네 가지 기억에 의존한다. 작업 기억(working)은 지금 컨텍스트 윈도우에 든 것으로, 세션이 끝나면 사라진다. 에피소드 기억(episodic)은 과거 사건과 대화의 기록이다. 의미 기억(semantic)은 한 분야에 대한 안정적인 사실 지식이다. 절차 기억(procedural)은 일하는 법, 즉 특정 사용자에게 잘 통하는 것으로 드러난 워크플로와 패턴이다.',
        '오늘날의 에이전트는 사실상 첫 번째만 안정적으로 가진다. 나머지 셋을 잘 지속시키고 잘 끄집어내는 일이 진짜 어렵고 대체로 풀리지 않은 문제다. 이것이 이 글 논지의 척추다. 모두의 관심이 추론에 쏠려 있는 동안, 지속 가능한 세 종류의 기억이야말로 오래가고 복리로 쌓이는 가치가 모이는 곳이다.'
      ],
      analogy: 'Working = scratchpad, episodic = diary, semantic = textbook, procedural = muscle memory.',
      analogy_ko: '작업 기억은 메모장, 에피소드 기억은 일기장, 의미 기억은 교과서, 절차 기억은 몸이 외운 동작이다.'
    },
    {
      slug: 'chain-of-thought',
      term: 'Chain-of-Thought',
      term_ko: 'Chain-of-Thought (사고의 연쇄)',
      aliases: ['chain-of-thought'],
      aliases_ko: ['Chain-of-Thought', '사고의 연쇄'],
      category: 'Reasoning',
      difficulty: 2,
      hover: 'Asking the model to "show its work" step by step instead of blurting a final answer.',
      hover_ko: '최종 답을 툭 내뱉는 대신, 모델에게 단계별로 "풀이 과정을 적게" 하는 기법.',
      infographic:
        'without:  Q -> A                         (often wrong on hard problems)\n' +
        'with:     Q -> step 1 -> step 2 -> A     (more accurate)',
      body: [
        'Chain-of-thought is the technique of having the model write out its intermediate reasoning before giving a final answer. Working through the steps, rather than jumping straight to a conclusion, makes it noticeably more accurate on math, logic, and multi-part problems.',
        'The cost is more tokens, since the reasoning itself is generated text you pay for. In the article, chain-of-thought is one of several techniques that applications used to build by hand and that the foundation labs have since folded directly into the models.'
      ],
      body_ko: [
        'Chain-of-thought는 모델이 최종 답을 내기 전에 중간 추론을 적어 내려가게 하는 기법이다. 결론으로 바로 건너뛰지 않고 단계를 밟게 하면, 수학, 논리, 여러 단계로 된 문제에서 눈에 띄게 정확해진다.',
        '대가는 더 많은 토큰이다. 추론 자체가 돈을 내는 생성 텍스트이기 때문이다. 이 글에서 chain-of-thought는 예전엔 앱이 손으로 만들었지만 이후 파운데이션 랩이 모델 안에 직접 접어 넣은 여러 기법 중 하나로 등장한다.'
      ],
      analogy: 'Like a math teacher insisting you show your working: slower, but far fewer careless mistakes.',
      analogy_ko: '풀이 과정을 꼭 적으라는 수학 선생님과 같다. 느리지만 실수가 훨씬 준다.'
    },
    {
      slug: 'self-consistency',
      term: 'Self-Consistency',
      term_ko: 'Self-Consistency (자기 일관성)',
      aliases: ['self-consistency'],
      aliases_ko: ['Self-Consistency', '자기 일관성'],
      category: 'Reasoning',
      difficulty: 2,
      hover: 'Ask the model the same question several times and go with the answer it gives most often.',
      hover_ko: '같은 질문을 여러 번 물어보고, 모델이 가장 자주 내놓는 답으로 정하는 방식.',
      infographic:
        'run 1 -> 42\n' +
        'run 2 -> 42   ->  majority vote  ->  42\n' +
        'run 3 -> 17',
      body: [
        'Self-consistency improves reliability by sampling several independent answers to the same question and taking the most common one, rather than trusting a single run. It works because a model’s occasional wrong turns tend not to agree with each other, while correct reasoning tends to converge on the same result.',
        'The trade-off is cost: you run the model multiple times for one answer. Like chain-of-thought, it is a once-bespoke trick that has largely been absorbed into how modern reasoning models operate internally.'
      ],
      body_ko: [
        'Self-consistency는 한 번의 실행을 믿는 대신, 같은 질문에 대한 독립적인 답을 여러 개 뽑아 가장 흔한 것을 택해 신뢰도를 높인다. 모델이 가끔 틀리는 방향은 서로 잘 일치하지 않는 반면, 맞는 추론은 같은 결과로 수렴하는 경향이 있어 효과가 있다.',
        '대가는 비용이다. 답 하나를 위해 모델을 여러 번 돌린다. chain-of-thought처럼, 한때 따로 만들던 기법이 이제는 최신 추론 모델의 내부 동작에 대체로 흡수됐다.'
      ],
      analogy: 'Like asking three experts independently and going with the answer two of them agree on.',
      analogy_ko: '세 전문가에게 따로 물어보고 둘이 동의한 답으로 가는 것과 같다.'
    },
    {
      slug: 'tree-of-thought',
      term: 'Tree-of-Thought',
      term_ko: 'Tree-of-Thought (사고의 나무)',
      aliases: ['tree-of-thought'],
      aliases_ko: ['Tree-of-Thought', '사고의 나무'],
      category: 'Reasoning',
      difficulty: 3,
      hover: 'Exploring several lines of reasoning at once and keeping the most promising, like a chess player weighing options.',
      hover_ko: '체스 선수가 수를 재듯, 여러 갈래의 추론을 동시에 탐색하고 가장 유망한 것을 남기는 방식.',
      infographic:
        '            start\n' +
        '          /   |   \\\n' +
        '     path A  path B  path C\n' +
        '       x      ok      best   <- evaluate, keep the winner',
      body: [
        'Tree-of-thought lets the model branch into multiple possible lines of reasoning, evaluate them, and pursue the most promising rather than committing to the first idea it has. It suits hard planning and creative problems, where the first approach is often not the best one.',
        'It is the most expensive of the common reasoning techniques because it explores many branches before settling. In the article it stands in for the elaborate reasoning scaffolds that applications used to construct and that the labs are now subsuming.'
      ],
      body_ko: [
        'Tree-of-thought는 모델이 처음 떠올린 생각에 매달리지 않고, 가능한 추론을 여러 갈래로 뻗어 평가한 뒤 가장 유망한 길을 좇게 한다. 첫 접근이 최선이 아닌 경우가 많은 어려운 계획 문제와 창의적 문제에 잘 맞는다.',
        '여러 갈래를 탐색한 뒤에야 정하므로, 흔한 추론 기법 중 가장 비싸다. 이 글에서는 예전에 앱이 짜던, 그리고 이제 랩이 흡수하고 있는 정교한 추론 골조를 대표한다.'
      ],
      analogy: 'Like a chess player mentally playing out several moves down different lines before choosing one.',
      analogy_ko: '체스 선수가 여러 수순을 머릿속으로 끝까지 둬본 뒤 하나를 고르는 것과 같다.'
    },
    {
      slug: 'extended-thinking',
      term: 'Extended Thinking',
      term_ko: 'Extended Thinking (확장 사고)',
      aliases: ['extended thinking'],
      aliases_ko: ['Extended Thinking', '확장 사고'],
      category: 'Reasoning',
      difficulty: 2,
      hover: 'The model does a long, private "thinking" pass before answering. Now a built-in feature, not something apps build.',
      hover_ko: '모델이 답하기 전에 길게, 보이지 않는 "생각" 과정을 거치는 것. 이제 앱이 만드는 게 아니라 기본 내장 기능이다.',
      infographic:
        '[ your question ]\n' +
        '   -> (model thinks privately, at length) ...\n' +
        '   -> [ final answer ]',
      body: [
        'Extended thinking is when a model spends extra effort reasoning in a hidden internal scratchpad before producing its visible answer. It captures the accuracy benefit of techniques like chain-of-thought, but it is handled inside the model and switched on with a simple setting rather than hand-built by the application.',
        'Its arrival is the article’s clearest concrete example of foundation labs absorbing work that used to be an application-level craft. When Anthropic shipped extended thinking in Claude 3.7 in early 2025, a capability apps once engineered by hand became a flag you turn on.'
      ],
      body_ko: [
        'Extended thinking은 모델이 보이는 답을 내놓기 전에, 보이지 않는 내부 메모장에서 추가로 추론에 공을 들이는 것이다. chain-of-thought 같은 기법의 정확도 이점을 가져오되, 앱이 손으로 만드는 게 아니라 모델 안에서 처리되고 간단한 설정으로 켠다.',
        '이것의 등장은 파운데이션 랩이 앱 차원의 기술을 흡수하는 가장 분명한 사례다. Anthropic이 2025년 초 Claude 3.7에 extended thinking을 넣으면서, 한때 앱이 손으로 짜던 능력이 그냥 켜는 플래그가 됐다.'
      ],
      analogy: 'Like a contestant who gets to think silently for a full minute before answering, instead of blurting immediately.',
      analogy_ko: '바로 내뱉지 않고, 답하기 전에 1분 동안 조용히 생각할 시간을 받는 참가자와 같다.'
    },
    {
      slug: 'reasoning-loop',
      term: 'Reasoning Loop / Agent Loop (ReAct)',
      term_ko: '추론 루프 / 에이전트 루프 (ReAct)',
      aliases: ['reasoning loops', 'clever agent loop', 'reasoning loop', 'agent loop'],
      aliases_ko: ['추론 루프', '에이전트 루프'],
      category: 'Reasoning',
      difficulty: 2,
      hover: 'The cycle an agent repeats: think, act, look at the result, think again, until the task is done.',
      hover_ko: '에이전트가 반복하는 사이클. 생각하고, 행동하고, 결과를 보고, 다시 생각하기를 작업이 끝날 때까지.',
      infographic:
        'Think -> Act (use a tool) -> Observe result -> Think -> Act -> ... -> Done',
      body: [
        'A reasoning loop, a common version of which is called ReAct (short for "reason and act"), is the repeating cycle at the heart of most agents. The agent reasons about what to do, takes an action such as calling a tool, observes what came back, and feeds that observation into its next round of reasoning. This loop is what turns a one-shot answer into a multi-step task.',
        'It continues until the goal is reached or the agent gives up. The article notes that an agent whose only advantage is a clever loop is exposed, because the next model release tends to do this kind of orchestration better, for free, for everyone.'
      ],
      body_ko: [
        '추론 루프는, 흔한 형태가 ReAct("reason and act"의 약자)라 불리는데, 대부분 에이전트의 심장에 있는 반복 사이클이다. 에이전트는 무엇을 할지 추론하고, 툴 호출 같은 행동을 하고, 돌아온 결과를 관찰한 뒤 그 관찰을 다음 추론에 넣는다. 이 루프가 한 번의 답을 여러 단계 작업으로 바꾼다.',
        '목표에 닿거나 에이전트가 포기할 때까지 계속된다. 이 글은 영리한 루프 하나만이 유일한 우위인 에이전트는 위태롭다고 짚는다. 다음 모델이 이런 오케스트레이션을 모두에게 무료로 더 잘 해주는 경향이 있기 때문이다.'
      ],
      analogy: 'Like cooking from a recipe: do a step, taste, adjust, do the next step, repeat until it is done.',
      analogy_ko: '레시피대로 요리하는 것과 같다. 한 단계 하고, 맛보고, 조절하고, 다음 단계로, 완성될 때까지 반복한다.'
    },
    {
      slug: 'tool-use',
      term: 'Tool Use / Tool Calling',
      term_ko: '툴 사용 / 툴 호출',
      aliases: ['calling tools', 'tool calling', 'tool use'],
      aliases_ko: ['툴 호출', '툴 사용'],
      category: 'Action',
      difficulty: 2,
      hover: 'Letting the model actually do things (search, run code, send email) by calling outside functions.',
      hover_ko: '외부 함수를 호출해 모델이 실제로 일을 하게 하는 것(검색, 코드 실행, 이메일 발송 등).',
      infographic:
        'Model: "I need today’s weather"\n' +
        '   -> calls weather_tool(city) -> the system runs it -> result handed back to the model',
      body: [
        'On its own, a model can only produce text. Tool use lets it request real actions: the model outputs a structured call like "search the web for X" or "write this file", a surrounding system actually performs that action, and the result is handed back into the model’s context. This is how an agent reads files, queries databases, or sends messages.',
        'The key point is that the tools, not the model, are what touch the real world. The model decides what to do; the runtime does it. This division is what makes an agent useful and also what the security layer has to govern carefully.'
      ],
      body_ko: [
        '모델 혼자서는 텍스트만 만들 수 있다. 툴 사용은 모델이 실제 행동을 요청하게 한다. 모델이 "웹에서 X를 검색" 또는 "이 파일을 작성" 같은 구조화된 호출을 내놓으면, 주변 시스템이 그 행동을 실제로 수행하고, 결과가 다시 모델의 컨텍스트로 전달된다. 에이전트가 파일을 읽고, 데이터베이스를 조회하고, 메시지를 보내는 방식이 이것이다.',
        '핵심은 실제 세계에 닿는 것은 모델이 아니라 툴이라는 점이다. 모델은 무엇을 할지 결정하고, 런타임이 그것을 실행한다. 이 분업이 에이전트를 쓸모 있게 만들고, 동시에 보안 레이어가 신중히 통제해야 하는 부분이다.'
      ],
      analogy: 'Like a smart manager who cannot lift a box, but can tell the right worker exactly which box to move.',
      analogy_ko: '상자를 직접 들지는 못해도, 어느 작업자에게 어떤 상자를 옮기라고 정확히 지시하는 유능한 관리자와 같다.'
    },
    {
      slug: 'codebase-indexing',
      term: 'Codebase Indexing',
      term_ko: '코드베이스 인덱싱',
      aliases: ['indexed your entire codebase'],
      aliases_ko: ['코드베이스 전체를 인덱싱'],
      category: 'Plumbing',
      difficulty: 3,
      hover: 'Pre-scanning all of a project’s code so an AI tool can instantly find the parts that matter.',
      hover_ko: 'AI 도구가 중요한 부분을 즉시 찾도록, 프로젝트의 모든 코드를 미리 훑어두는 것.',
      infographic:
        'whole codebase  ---->  [ index: meaning + location of every chunk ]\n' +
        '                            ^\n' +
        '        your question -> jump straight to the 3 relevant files',
      body: [
        'Codebase indexing is when a coding assistant reads through an entire project ahead of time and builds a searchable map, usually using embeddings, of what each part of the code does and where it lives. Then, when you ask a question, it can jump straight to the few relevant files instead of rereading everything.',
        'The article points to this index as the real, hard-to-copy asset behind AI coding tools like Cursor. A rival can use a better model, but it cannot instantly reproduce months of a specific team’s indexed code and accumulated conventions. That index is memory, and it is the moat.'
      ],
      body_ko: [
        '코드베이스 인덱싱은 코딩 어시스턴트가 미리 프로젝트 전체를 훑어, 보통 임베딩을 써서 코드의 각 부분이 무엇을 하고 어디에 있는지에 대한 검색 가능한 지도를 만드는 것이다. 그러면 질문이 들어왔을 때 전부 다시 읽지 않고 관련 있는 몇 개 파일로 곧장 건너뛸 수 있다.',
        '이 글은 이 인덱스를 Cursor 같은 AI 코딩 도구 뒤에 있는, 진짜로 베끼기 어려운 자산으로 짚는다. 경쟁자는 더 나은 모델을 쓸 수는 있어도, 특정 팀이 몇 달간 인덱싱한 코드와 쌓인 관행을 즉시 재현하지는 못한다. 그 인덱스가 곧 메모리이고, 그것이 해자다.'
      ],
      analogy: 'Like a detailed table of contents for a 10,000-page book, so you never have to skim the whole thing again.',
      analogy_ko: '1만 쪽짜리 책의 상세한 목차 같은 것. 덕분에 전체를 다시 훑을 필요가 없다.'
    },
    {
      slug: 'rfm',
      term: 'Robot Foundation Model (RFM)',
      term_ko: '로봇 파운데이션 모델 (RFM)',
      aliases: ['Robot Foundation Model', 'RFM'],
      aliases_ko: ['로봇 파운데이션 모델', 'RFM'],
      category: 'Robotics',
      difficulty: 2,
      hover: 'A general-purpose AI model that takes a spoken command and camera view and outputs a robot’s actions. The robotics answer to GPT.',
      hover_ko: '말로 시키고 눈으로 본 것을 받아 로봇의 행동을 출력하는 범용 AI 모델. 로봇판 GPT를 노린다.',
      infographic:
        '"clear the table" + camera feed  ->  [ RFM ]  ->  how to move each joint',
      body: [
        'A robot foundation model is a single policy model pre-trained on large amounts of vision-language-action data. It takes a natural-language instruction, a camera image, and the robot’s joint state, and outputs how the robot should move. Just as an LLM found general capability in text, an RFM tries to find general capability in robot action.',
        'The term spread after Covariant unveiled RFM-1 in 2024, and became common as NVIDIA shipped GR00T and Physical Intelligence shipped the π series. The central claim is that one model can drive many tasks and, increasingly, many robot bodies.'
      ],
      body_ko: [
        '로봇 파운데이션 모델은 대규모의 영상-언어-행동 데이터로 미리 학습된 하나의 정책 모델이다. 자연어 지시와 카메라 영상, 로봇의 관절 상태를 입력받아 로봇이 어떻게 움직일지를 출력한다. LLM이 텍스트에서 범용성을 얻은 것처럼, RFM은 로봇 행동에서 범용성을 얻으려 한다.',
        'RFM이라는 말은 Covariant가 2024년 RFM-1을 공개하며 퍼졌고, NVIDIA의 GR00T와 Physical Intelligence의 π 시리즈가 나오며 일반화됐다. 핵심 주장은 하나의 모델이 여러 작업을, 점점 더 여러 로봇 몸을 구동할 수 있다는 것이다.'
      ],
      analogy: 'One driver’s license that lets you operate many different vehicles, instead of a separate manual for each machine.',
      analogy_ko: '기계마다 따로 있는 매뉴얼이 아니라, 여러 차량을 몰 수 있는 하나의 운전면허 같은 것.'
    },
    {
      slug: 'vla',
      term: 'Vision-Language-Action (VLA)',
      term_ko: '비전-언어-행동 (VLA)',
      aliases: ['Vision-Language-Action', 'VLA'],
      aliases_ko: ['VLA'],
      category: 'Robotics',
      difficulty: 3,
      hover: 'A model that turns camera images and words into tokens, feeds them to one network, and decodes actions directly.',
      hover_ko: '카메라 영상과 말을 토큰으로 바꿔 하나의 모델에 넣고, 곧장 행동을 뽑아내는 방식.',
      infographic:
        '[camera image] + [instruction]  ->  tokenize  ->  [ Transformer ]  ->  [action tokens]',
      body: [
        'A VLA is a single policy that fuses vision and language into one token sequence and decodes actions from it. Much as an LLM handles text as tokens, a VLA handles a robot’s see-hear-move loop inside one model. Google RT-2, Figure Helix, and OpenVLA are representative.',
        'The appeal is simplicity and transfer: one architecture, trained once, that can in principle be pointed at new tasks and new robots. It is the closest robotics analogue to the LLM recipe.'
      ],
      body_ko: [
        'VLA는 영상(Vision)과 언어(Language)를 하나의 토큰 시퀀스로 합쳐 넣고, 행동(Action)을 바로 디코딩하는 단일 정책이다. LLM이 텍스트를 토큰으로 다루듯, VLA는 로봇의 보고-듣고-움직이는 과정을 한 모델 안에서 처리한다. Google RT-2, Figure Helix, OpenVLA가 대표 사례다.',
        '장점은 단순함과 전이성이다. 한 번 학습한 하나의 아키텍처를 원칙적으로 새로운 작업과 새로운 로봇에 겨눌 수 있다. LLM 레시피에 가장 가까운 로보틱스 버전이다.'
      ],
      analogy: 'One universal translator that reads a scene, hears the request, and speaks back in the language of motion.',
      analogy_ko: '장면을 읽고 요청을 듣고 움직임의 언어로 답하는 하나의 만능 통역기.'
    },
    {
      slug: 'diffusion-policy',
      term: 'Diffusion Policy',
      term_ko: '확산 정책 (Diffusion Policy)',
      aliases: ['Diffusion Policy'],
      aliases_ko: ['Diffusion Policy', '확산 정책'],
      category: 'Robotics',
      difficulty: 3,
      hover: 'Borrows the technique behind image generators to shape a robot’s motion out of noise, step by step.',
      hover_ko: '그림 생성 AI가 쓰는 기법을 빌려, 로봇 행동을 노이즈에서 조금씩 다듬어 만들어 내는 방식.',
      infographic:
        'random noise -> refine -> refine -> smooth action trajectory',
      body: [
        'Diffusion Policy applies the diffusion models used in image generation to robot action. Instead of fixing a single action, it learns a distribution over possible actions, so the same situation can produce several natural motions. That makes it strong for fine, varied manipulation.',
        'The approach originated at Toyota Research Institute, and Physical Intelligence’s π0 is in this family. It is one of the two dominant recipes for RFMs alongside VLAs.'
      ],
      body_ko: [
        '확산 정책은 이미지 생성에 쓰이는 확산 모델을 로봇 행동에 적용한 방식이다. 행동을 하나로 딱 정하지 않고 가능한 행동의 분포로 학습해, 같은 상황에서 여러 자연스러운 동작을 표현할 수 있다. 그래서 미세하고 다양한 조작에 강점이 있다.',
        '이 접근은 Toyota Research Institute에서 시작됐고, Physical Intelligence의 π0가 이 계열이다. VLA와 더불어 RFM의 양대 레시피 중 하나다.'
      ],
      analogy: 'A sculptor starting from a rough block and refining until a smooth figure emerges.',
      analogy_ko: '거친 돌덩이에서 시작해 매끄러운 형상이 드러날 때까지 다듬는 조각가.'
    },
    {
      slug: 'hierarchical',
      term: 'Hierarchical Architecture (System 1 / 2)',
      term_ko: '계층형 아키텍처 (System 1 / 2)',
      aliases: ['hierarchical architecture', 'System 1', 'System 2'],
      aliases_ko: ['계층형', 'System 1', 'System 2'],
      category: 'Robotics',
      difficulty: 3,
      hover: 'Splits a slow thinking brain (reasoning) from a fast moving brain (motor control).',
      hover_ko: '느리게 생각하는 뇌(추론)와 빠르게 움직이는 뇌(모터 제어)를 나눠 둔 구조.',
      infographic:
        'System 2 (slow): what to do, reasoning  - VLM\n' +
        '        |\n' +
        'System 1 (fast): how to move, motor control',
      body: [
        'A hierarchical architecture borrows from the human split between fast intuition (System 1) and slow deliberation (System 2). An upper model looks at the scene and instruction and slowly reasons about what to do; a lower policy takes that plan and controls the joints quickly. Figure’s Helix and NVIDIA GR00T use this design.',
        'The split exists because reasoning and real-time control run at very different speeds. Keeping them in separate loops lets each run at the rate it needs.'
      ],
      body_ko: [
        '계층형 아키텍처는 사람의 빠른 직관(System 1)과 느린 사고(System 2)의 구분에서 빌려 왔다. 상위 모델이 장면과 지시를 보고 무엇을 할지 천천히 추론하면, 하위 정책이 그 계획을 받아 관절을 빠르게 제어한다. Figure의 Helix와 NVIDIA GR00T가 이 방식을 쓴다.',
        '이렇게 나누는 이유는 추론과 실시간 제어가 매우 다른 속도로 돌기 때문이다. 둘을 별도 루프로 두면 각자 필요한 주기로 돌릴 수 있다.'
      ],
      analogy: 'A driver deciding the route while reflexes handle the steering, moment to moment.',
      analogy_ko: '운전자가 경로를 정하는 동안, 순간순간의 핸들 조작은 반사신경이 맡는 것.'
    },
    {
      slug: 'world-model',
      term: 'World Model',
      term_ko: '월드 모델 (World Model)',
      aliases: ['world model'],
      aliases_ko: ['월드 모델'],
      category: 'Robotics',
      difficulty: 3,
      hover: 'Before learning actions, the model first learns how the world behaves, then plans on top of it.',
      hover_ko: '행동을 배우기 전에, 세상이 어떻게 움직이는지부터 학습해 두고 그 위에서 계획하는 방식.',
      infographic:
        'learn "push the cup -> it rolls -> it falls"  first, then plan the action',
      body: [
        'A world model first learns the physics and cause-and-effect of an environment (push it and it rolls), then fine-tunes an action policy on top. Because it can predict outcomes in a mental simulation without acting them out, it is more data-efficient. World Labs and DeepMind Genie point in this direction.',
        'For robotics, where real data is scarce and expensive, a model that can imagine consequences is an appealing way to stretch limited experience further.'
      ],
      body_ko: [
        '월드 모델은 환경의 물리 법칙과 인과(밀면 굴러간다)를 먼저 학습한 뒤, 그 위에서 행동 정책을 미세조정한다. 직접 해 보지 않고도 머릿속 시뮬레이션으로 결과를 예측할 수 있어 데이터 효율이 높다. World Labs, DeepMind Genie 등이 이 방향이다.',
        '실데이터가 부족하고 비싼 로보틱스에서, 결과를 상상할 수 있는 모델은 제한된 경험을 더 멀리 늘리는 매력적인 방법이다.'
      ],
      analogy: 'Rehearsing a move in your head before you make it on the board.',
      analogy_ko: '판에 두기 전에 머릿속으로 수를 미리 둬 보는 것.'
    },
    {
      slug: 'teleoperation',
      term: 'Teleoperation Demonstration',
      term_ko: '텔레오퍼레이션 시연',
      aliases: ['teleoperated demonstration', 'teleoperation'],
      aliases_ko: ['텔레오퍼레이션'],
      category: 'Data',
      difficulty: 2,
      hover: 'A person remotely puppeteers a robot to show the correct action, one demonstration at a time. The most expensive data.',
      hover_ko: '사람이 로봇을 직접 원격 조종해 올바른 행동을 한 번 한 번 시범 보이는 일. 가장 비싼 데이터.',
      infographic:
        'person drives robot arm  ->  record the motion  ->  the model’s training label',
      body: [
        'Teleoperation demonstration is when a person directly controls a robot to perform a task, and the resulting trajectory becomes training data. It is the most accurate source, but a human has to make each one, so it is the slowest and most expensive.',
        'This is the root reason robot data is scarce. Unlike text that simply accumulated on the internet, action data has to be manufactured by hand, which is why the whole field is data-starved.'
      ],
      body_ko: [
        '텔레오퍼레이션 시연은 사람이 로봇을 직접 조종해 작업을 해 보이고, 그 궤적을 학습 데이터로 삼는 방식이다. 가장 정확하지만 사람이 일일이 만들어야 해서 가장 느리고 비싸다.',
        '로봇 데이터가 부족한 근본 이유가 여기 있다. 인터넷에 그냥 쌓인 텍스트와 달리, 행동 데이터는 손으로 만들어야 하기에 이 분야 전체가 데이터에 굶주려 있다.'
      ],
      analogy: 'Teaching someone to cook by holding their hands and guiding every motion, dish by dish.',
      analogy_ko: '손을 잡고 모든 동작을 이끌며, 요리를 하나하나 가르치는 것.'
    },
    {
      slug: 'trajectory',
      term: 'Trajectory / RT-X',
      term_ko: 'Trajectory / RT-X',
      aliases: ['trajectories', 'trajectory', 'RT-X'],
      aliases_ko: ['trajectory', 'RT-X'],
      category: 'Data',
      difficulty: 2,
      hover: 'A trajectory is one full start-to-finish recording of a task. RT-X is the flagship public dataset of them.',
      hover_ko: 'trajectory는 작업 하나를 처음부터 끝까지 기록한 것. RT-X는 그걸 모은 대표 공개 데이터셋.',
      infographic:
        'LLM training:  trillions of tokens\n' +
        'RFM training:  RT-X ~1M trajectories, π0 ~10k hours   <- 6-7 orders short',
      body: [
        'A trajectory is one complete record of a robot performing a task from start to finish. RT-X is a well-known public dataset that pools trajectories from many labs, on the order of one million. Next to the trillions of tokens an LLM consumes, robot data is orders of magnitude smaller.',
        'This scale gap is the single biggest bottleneck for RFMs, and the reason data, not model architecture, is where the durable advantage sits.'
      ],
      body_ko: [
        'Trajectory는 로봇이 한 작업을 처음부터 끝까지 수행한 기록 한 묶음이다. RT-X는 여러 연구실의 trajectory를 합친 대표적 공개 데이터셋으로 100만 건 수준이다. 수조 토큰을 먹는 LLM과 비교하면 로봇 데이터는 자릿수가 한참 모자란다.',
        '이 규모 격차가 RFM의 가장 큰 병목이고, 지속적 우위가 모델 아키텍처가 아니라 데이터에 있는 이유다.'
      ],
      analogy: 'A million home videos of one chore versus the entire written internet. The robot got the small pile.',
      analogy_ko: '집안일 하나를 찍은 100만 개의 영상 대 인터넷 전체의 글. 로봇에게 온 건 작은 쪽이다.'
    },
    {
      slug: 'sim2real',
      term: 'Sim2Real Gap',
      term_ko: 'Sim2Real 갭',
      aliases: ['Sim2Real gap', 'Sim2Real'],
      aliases_ko: ['Sim2Real 갭', 'Sim2Real'],
      category: 'Data',
      difficulty: 3,
      hover: 'A robot that excelled in simulation drops in performance once it faces the real world.',
      hover_ko: '시뮬레이션에서 잘하던 로봇이 진짜 세계에 나오면 성능이 떨어지는 현상.',
      infographic:
        'in simulation:  100 (friction, light, noise all perfect)\n' +
        'in reality:      70 (full of unforeseen variables)\n' +
        '        closing this is Sim2Real',
      body: [
        'Simulation can mass-produce data cheaply, but a virtual environment never perfectly reproduces real friction, lighting, and sensor noise. So a policy trained in sim does not transfer cleanly and loses performance in the real world. Narrowing that loss is called Sim2Real, and it is one of the four hard problems of RFMs.',
        'It matters commercially because simulation is the only obvious way to escape the data bottleneck at scale, and the gap is the toll you pay to use that cheap data.'
      ],
      body_ko: [
        '시뮬레이션은 값싸게 데이터를 대량 생산할 수 있지만, 가상 환경은 실제 마찰, 조명, 센서 노이즈를 완벽히 재현하지 못한다. 그래서 시뮬에서 학습한 정책이 현실에서 그대로 통하지 않고 성능이 떨어진다. 이 차이를 줄이는 일을 Sim2Real이라 부르며, RFM 4대 난제 중 하나다.',
        '시뮬레이션은 데이터 병목을 대규모로 벗어날 거의 유일한 길이라 이 갭은 상업적으로 중요하다. 값싼 데이터를 쓰기 위해 치르는 통행료인 셈이다.'
      ],
      analogy: 'Acing every practice on a flight simulator, then feeling the real plane buck in a crosswind.',
      analogy_ko: '비행 시뮬레이터에서는 만점이다가, 실제 비행기가 옆바람에 흔들리는 걸 처음 겪는 것.'
    },
    {
      slug: 'embodiment-gap',
      term: 'Embodiment Gap',
      term_ko: '하드웨어 이질성 (Embodiment Gap)',
      aliases: ['embodiment gap'],
      aliases_ko: ['하드웨어 이질성', 'Embodiment'],
      category: 'Data',
      difficulty: 3,
      hover: 'A model trained on robot A is hard to move onto robot B with a different arm length or number of fingers.',
      hover_ko: 'A 로봇으로 배운 모델을, 팔 길이나 손가락 수가 다른 B 로봇에 그대로 옮기기 어려운 문제.',
      infographic:
        'trained body:  2 arms, 5 fingers\n' +
        'new body:      1 arm, a gripper   ->  what it learned no longer fits',
      body: [
        'The embodiment gap is the problem that arises when a model is moved to a robot whose form differs from the one it trained on. Different joint counts, arm lengths, and hand shapes make the same command produce different results. When model companies stress that one policy runs on any body, they are claiming to have crossed this gap.',
        'It is central to the commoditization argument: if a model truly transfers across bodies, it is by definition tied to no single hardware maker, and its value leaks toward whoever owns the data instead.'
      ],
      body_ko: [
        '하드웨어 이질성은 모델이 학습된 로봇과 형태가 다른 로봇으로 옮겨질 때 생기는 문제다. 관절 수, 팔 길이, 손 모양이 다르면 같은 명령이 다른 결과를 낸다. 모델 회사들이 하나의 정책이 어떤 몸에서도 돈다고 강조하는 건 이 격차를 넘었다고 주장하는 것이다.',
        '이는 commoditization 논점의 핵심이다. 모델이 정말 여러 몸으로 전이된다면, 정의상 특정 하드웨어 제조사에 묶이지 않고, 그 가치는 데이터를 소유한 쪽으로 새어 나간다.'
      ],
      analogy: 'Learning to drive a sedan, then being handed the keys to a forklift and a motorcycle.',
      analogy_ko: '세단으로 운전을 배운 뒤, 지게차와 오토바이 열쇠를 건네받는 것.'
    },
    {
      slug: 'zero-shot',
      term: 'Zero-shot Generalization',
      term_ko: '제로샷 일반화',
      aliases: ['zero-shot'],
      aliases_ko: ['zero-shot'],
      category: 'Data',
      difficulty: 2,
      hover: 'Handling a brand-new object or environment with no extra training, right out of the box.',
      hover_ko: '한 번도 배운 적 없는 새 물건이나 환경을, 추가 학습 없이 곧장 처리하는 능력.',
      infographic:
        'never-trained air fryer  ->  still opens and closes it  (zero-shot success)',
      body: [
        'Zero-shot means handling a situation absent from the training data with no additional training. It is the key indicator of whether a model is genuinely general. Physical Intelligence showed π0.5 cleaning a home it had never seen and π0.7 operating an air fryer it had barely encountered, zero-shot.',
        'In this piece it appears as evidence that model capability is improving and standardizing fast, which is precisely what makes the model layer a commodity.'
      ],
      body_ko: [
        'Zero-shot은 학습 데이터에 없던 상황을 추가 훈련 없이 처리하는 능력이다. 모델이 진짜로 범용적인지 보여 주는 핵심 지표다. Physical Intelligence는 π0.5가 처음 보는 가정을 청소하고, π0.7이 거의 본 적 없는 에어프라이어를 조작하는 것을 zero-shot으로 시연했다.',
        '이 글에서는 모델 능력이 빠르게 좋아지고 표준화된다는 증거로 등장한다. 그것이 바로 모델 층을 commodity로 만드는 요인이다.'
      ],
      analogy: 'A chef who nails a dish they have never cooked, just from knowing how cooking works.',
      analogy_ko: '요리의 원리를 알기에, 한 번도 만들어 본 적 없는 요리를 곧장 성공시키는 셰프.'
    },
    {
      slug: 'fine-tuning-robot',
      term: 'Fine-tuning',
      term_ko: '파인튜닝 (Fine-tuning)',
      aliases: ['fine-tuning', 'fine-tune'],
      aliases_ko: ['fine-tuning', '파인튜닝'],
      category: 'Data',
      difficulty: 2,
      hover: 'Taking an already-trained general model and training it a bit more on your own data to fit your task.',
      hover_ko: '이미 학습된 범용 모델을, 내 현장 데이터로 조금 더 훈련해 우리 작업에 맞게 다듬는 일.',
      infographic:
        'general RFM  +  our factory data  ->  a model tuned to our line',
      body: [
        'Fine-tuning takes a general model that was pre-trained at great cost and trains it further on a small amount of domain data to fit a specific setting. It is the point where you can differentiate with your own data without building a model from scratch. Carbon Robotics turned this into an edge by fine-tuning a new weed in minutes rather than days.',
        'For the thesis of this piece, fine-tuning on proprietary industrial data is the practical mechanism by which a data moat gets built on top of a rented model.'
      ],
      body_ko: [
        '파인튜닝은 큰 비용으로 미리 학습된 범용 모델을, 특정 도메인의 적은 데이터로 추가 훈련해 그 현장에 맞추는 작업이다. 모델을 처음부터 만들지 않고도 자기 데이터로 차별화할 수 있는 지점이다. Carbon Robotics는 새 잡초를 며칠이 아니라 몇 분 만에 파인튜닝하며 이를 강점으로 만들었다.',
        '이 글의 논점에서 파인튜닝은, 빌려 온 모델 위에 독자 산업 데이터로 데이터 해자를 쌓는 실질적 메커니즘이다.'
      ],
      analogy: 'Hiring a skilled generalist, then training them for a week on how your specific shop runs.',
      analogy_ko: '능력 있는 제너럴리스트를 뽑은 뒤, 우리 가게가 어떻게 돌아가는지 일주일간 교육하는 것.'
    },
    {
      slug: 'proprioception',
      term: 'Proprioception / End-effector',
      term_ko: '고유수용감각 / 엔드이펙터',
      aliases: ['proprioception', 'end-effector'],
      aliases_ko: ['proprioception', 'end-effector'],
      category: 'Hardware',
      difficulty: 3,
      hover: 'Proprioception is a robot sensing its own joint positions. The end-effector is the hand or gripper at the arm’s tip.',
      hover_ko: 'proprioception은 로봇이 느끼는 자기 관절의 위치와 각도. end-effector는 팔 끝에 달린 손이나 집게.',
      infographic:
        'proprioception: "my elbow is bent at 90 degrees"  (sense of own body)\n' +
        'end-effector:   the hand/gripper/tool at the very tip  (what touches things)',
      body: [
        'Proprioception is a robot’s sense of its own joint state, the way you know where your arm is with your eyes closed. It is one of the inputs an RFM reads. The end-effector is the part at the tip of the arm that actually contacts objects: a hand, a gripper, or a specialized tool.',
        'These are the plumbing terms behind the RFM input-output loop: joint state and camera in, joint torques and end-effector motion out.'
      ],
      body_ko: [
        'Proprioception은 사람이 눈을 감고도 팔 위치를 아는 것처럼, 로봇이 자기 관절 상태를 인식하는 감각이다. RFM의 입력 중 하나가 이 관절 상태값이다. End-effector는 로봇 팔 끝에서 실제로 물건과 접촉하는 부분으로, 손이나 집게, 특수 도구가 될 수 있다.',
        'RFM 입출력 루프의 배경이 되는 용어다. 관절 상태와 카메라가 들어가고, 관절 토크와 엔드이펙터 움직임이 나온다.'
      ],
      analogy: 'Knowing where your hand is without looking, and the fingertips that finally grip the cup.',
      analogy_ko: '보지 않고도 손의 위치를 아는 감각과, 마침내 컵을 쥐는 손끝.'
    },
    {
      slug: 'saas',
      term: 'SaaS',
      term_ko: 'SaaS',
      aliases: ['SaaS'],
      aliases_ko: ['SaaS'],
      category: 'Business',
      difficulty: 1,
      hover: 'Software you rent by subscription over the internet instead of buying and installing once.',
      hover_ko: '한 번 사서 설치하는 대신, 인터넷으로 구독해 빌려 쓰는 소프트웨어.',
      infographic: 'old way: buy a box, install it, own it\nSaaS:    rent access monthly, it lives on their servers',
      body: [
        'SaaS stands for software as a service. Instead of buying a program and running it on your own computers, you pay a recurring subscription and use it through a browser, while the vendor runs it on their servers.',
        'The subscription matters more than the technology. It turned software revenue into something that repeats every year, which made companies predictable, financeable, and valuable in a way one-time license sales never were.'
      ],
      body_ko: [
        'SaaS는 서비스형 소프트웨어라는 뜻이다. 프로그램을 사서 내 컴퓨터에 설치하는 대신, 정기 구독료를 내고 브라우저로 쓰며, 실행은 벤더의 서버에서 이뤄진다.',
        '기술보다 구독이 중요하다. 소프트웨어 매출이 매년 반복되는 것으로 바뀌면서, 기업은 일회성 라이선스 판매 시절에는 없던 예측 가능성과 자금 조달 가능성을 얻었다.'
      ],
      analogy: 'Renting an apartment with utilities included instead of buying a house and maintaining it yourself.',
      analogy_ko: '집을 사서 직접 관리하는 대신, 관리비가 포함된 집을 빌려 사는 것.'
    },
    {
      slug: 'gross-margin',
      term: 'Gross Margin',
      term_ko: '매출총이익률',
      aliases: ['gross margins', 'gross margin'],
      aliases_ko: ['매출총이익률'],
      category: 'Business',
      difficulty: 2,
      hover: 'Of each dollar of revenue, how much is left after the direct cost of delivering the product.',
      hover_ko: '매출 1달러 중, 제품을 전달하는 직접 비용을 빼고 얼마가 남는가.',
      infographic: 'revenue $100 - direct cost $10 = $90 left -> 90% gross margin\nrevenue $100 - direct cost $50 = $50 left -> 50% gross margin',
      body: [
        'Gross margin is revenue minus the direct cost of delivering the product, divided by revenue. It does not include salaries for sales, marketing, or building new features. It only asks: what does it cost to serve the customers you already have?',
        'Classic software had gross margins of 80 to 90 percent because serving one more customer cost almost nothing. AI products pay for compute on every request, so their margins land far lower. That gap is the subject of this piece.'
      ],
      body_ko: [
        '매출총이익률은 매출에서 제품을 전달하는 직접 비용을 빼고 매출로 나눈 값이다. 영업과 마케팅, 새 기능 개발 인건비는 포함되지 않는다. 이미 있는 고객을 상대하는 데 얼마가 드는가만 묻는다.',
        '고전적인 소프트웨어는 고객 한 명이 늘어도 비용이 거의 들지 않아 80~90%였다. AI 제품은 모든 요청에 컴퓨트 비용을 내므로 훨씬 낮게 나온다. 그 간격이 이 글의 주제다.'
      ],
      analogy: 'A bakery that keeps 90 cents of every dollar after flour and ovens, versus one that keeps 50.',
      analogy_ko: '밀가루와 오븐 비용을 빼고 1달러 중 90센트가 남는 빵집과 50센트가 남는 빵집의 차이.'
    },
    {
      slug: 'marginal-cost',
      term: 'Marginal Cost',
      term_ko: '한계비용',
      aliases: ['marginal cost'],
      aliases_ko: ['한계비용'],
      category: 'Business',
      difficulty: 2,
      hover: 'What it costs to serve one additional customer or one additional request.',
      hover_ko: '고객 한 명, 또는 요청 하나를 추가로 상대하는 데 드는 비용.',
      infographic: 'one more software user:   ~$0\none more AI request:      real compute, billed every time',
      body: [
        'Marginal cost is the cost of one more unit: one more customer, one more request, one more ticket resolved. It ignores everything already spent building the product and asks only what the next unit adds.',
        'Software was famous for near-zero marginal cost, which is why it scaled so profitably. AI breaks that: every additional request burns metered compute, so the next unit always costs something.'
      ],
      body_ko: [
        '한계비용은 한 단위가 더 늘어날 때의 비용이다. 고객 한 명, 요청 하나, 해결되는 티켓 하나. 제품을 만드는 데 이미 쓴 돈은 무시하고, 다음 단위가 무엇을 더하는지만 묻는다.',
        '소프트웨어는 한계비용이 거의 0이라 유명했고, 그래서 규모가 커질수록 수익성이 좋아졌다. AI는 그것을 깬다. 요청이 하나 늘 때마다 계량되는 컴퓨트가 타므로, 다음 단위는 항상 비용이 든다.'
      ],
      analogy: 'One more person watching a recorded video costs nothing; one more person at a live class needs a chair, a teacher, and time.',
      analogy_ko: '녹화 영상을 한 명이 더 보는 건 비용이 없지만, 실시간 수업에 한 명이 더 오면 의자와 선생님과 시간이 필요하다.'
    },
    {
      slug: 'multi-tenancy',
      term: 'Multi-tenancy',
      term_ko: '멀티테넌시',
      aliases: ['multi-tenancy'],
      aliases_ko: ['멀티테넌시'],
      category: 'Business',
      difficulty: 2,
      hover: 'One shared copy of the software serves every customer at once, instead of a separate copy each.',
      hover_ko: '고객마다 별도 사본이 아니라, 공유된 하나의 소프트웨어가 모든 고객을 동시에 상대하는 구조.',
      infographic: 'before: [copy][copy][copy]  one per customer\nSaaS:   [ one shared system ] -> every customer',
      body: [
        'Multi-tenancy means a single codebase and a single infrastructure serve all customers simultaneously, with their data kept separate inside it. It is the technical essence of SaaS.',
        'Earlier hosted software gave each customer their own copy, so costs never fell with scale. Sharing one system is what made serving the next customer nearly free.'
      ],
      body_ko: [
        '멀티테넌시는 하나의 코드베이스와 하나의 인프라가 모든 고객을 동시에 상대하고, 데이터만 그 안에서 분리되는 구조다. SaaS의 기술적 본질이다.',
        '이전의 호스팅 소프트웨어는 고객마다 사본을 줘서 규모가 커져도 비용이 줄지 않았다. 하나의 시스템을 공유한 것이 다음 고객을 거의 공짜로 만든 이유다.'
      ],
      analogy: 'An apartment building with shared plumbing and elevators, instead of a separate house built for every tenant.',
      analogy_ko: '세입자마다 집을 따로 짓는 대신, 배관과 엘리베이터를 공유하는 아파트 건물.'
    },
    {
      slug: 'arr',
      term: 'ARR',
      term_ko: 'ARR (연간 반복 매출)',
      aliases: ['ARR'],
      aliases_ko: ['ARR'],
      category: 'Business',
      difficulty: 2,
      hover: 'Annual recurring revenue: subscription revenue expressed as a yearly run rate.',
      hover_ko: '연간 반복 매출. 구독 매출을 1년 단위 속도로 환산한 값.',
      infographic: '$10,000/month in subscriptions -> $120,000 ARR',
      body: [
        'ARR, annual recurring revenue, takes recurring subscription revenue and expresses it as a yearly figure. A company collecting $10,000 a month in subscriptions has $120,000 of ARR.',
        'Investors loved ARR because it looked like locked-in revenue. When much of that revenue is usage-based rather than fixed subscription, ARR becomes closer to a forecast than a promise.'
      ],
      body_ko: [
        'ARR은 연간 반복 매출로, 반복되는 구독 매출을 1년 단위 수치로 환산한 것이다. 월 1만 달러의 구독 매출을 걷는 회사의 ARR은 12만 달러다.',
        '투자자들이 ARR을 사랑한 이유는 확정된 매출처럼 보였기 때문이다. 그 매출의 큰 부분이 고정 구독이 아니라 사용량 기반이면, ARR은 약속보다 예측에 가까워진다.'
      ],
      analogy: 'A salary quoted yearly even though it arrives monthly, except usage-based ARR is a salary that changes with overtime.',
      analogy_ko: '월급을 연봉으로 말하는 것과 비슷하다. 다만 사용량 기반 ARR은 야근에 따라 변하는 연봉이다.'
    },
    {
      slug: 'seat-pricing',
      term: 'Seat Pricing',
      term_ko: '시트 가격',
      aliases: ['seat pricing'],
      aliases_ko: ['시트 가격'],
      category: 'Business',
      difficulty: 1,
      hover: 'Charging a flat fee per person who uses the software, per month.',
      hover_ko: '소프트웨어를 쓰는 사람 한 명당 월 고정 요금을 받는 방식.',
      infographic: '100 employees x $20/seat = $2,000/month\nagent replaces 30 people -> 70 seats -> revenue falls',
      body: [
        'Seat pricing charges per named user. It assumes the number of people using the tool tracks the value delivered, so revenue grows as the customer hires.',
        'AI agents invert that assumption: if software does the work, fewer people need seats, and the vendor earns less precisely when the product works best.'
      ],
      body_ko: [
        '시트 가격은 사용자 한 명당 과금한다. 도구를 쓰는 사람의 수가 전달되는 가치를 따라간다고 가정하므로, 고객이 채용하면 매출도 는다.',
        'AI 에이전트는 그 가정을 뒤집는다. 소프트웨어가 일을 하면 시트가 필요한 사람이 줄고, 제품이 가장 잘 작동할 때 벤더는 적게 번다.'
      ],
      analogy: 'Charging per chair in a restaurant that just learned to serve takeout to the whole city.',
      analogy_ko: '도시 전체에 배달을 시작한 식당이 여전히 의자 수로만 돈을 받는 것.'
    },
    {
      slug: 'outcome-pricing',
      term: 'Outcome Pricing',
      term_ko: '성과 기반 가격',
      aliases: ['outcome pricing'],
      aliases_ko: ['성과 기반 가격'],
      category: 'Business',
      difficulty: 2,
      hover: 'Charging per finished result, like a resolved ticket, instead of per user or per use.',
      hover_ko: '사용자 수나 사용 횟수가 아니라, 해결된 티켓 같은 끝난 결과당 받는 방식.',
      infographic: 'per seat:    pay whether it works or not\nper outcome: pay $0.99 when a ticket is resolved',
      body: [
        'Outcome pricing charges for a completed result: a resolved support ticket, a booked meeting, a processed claim. If the result does not happen, the customer does not pay.',
        'It aligns price with value, but both sides must agree on what counts as success, and the vendor still pays the compute cost of failed attempts.'
      ],
      body_ko: [
        '성과 기반 가격은 완료된 결과에 과금한다. 해결된 고객 지원 티켓, 잡힌 미팅, 처리된 청구. 결과가 일어나지 않으면 고객은 내지 않는다.',
        '가격을 가치와 정렬시키지만, 무엇이 성공인지 양쪽이 합의해야 하고, 실패한 시도의 컴퓨트 비용은 여전히 벤더가 낸다.'
      ],
      analogy: 'Paying a locksmith only when the door opens, not by the hour spent trying.',
      analogy_ko: '열쇠공에게 시도한 시간이 아니라 문이 열렸을 때만 돈을 내는 것.'
    },
    {
      slug: 'tam',
      term: 'TAM',
      term_ko: 'TAM (전체 시장 규모)',
      aliases: ['TAM'],
      aliases_ko: ['TAM'],
      category: 'Business',
      difficulty: 2,
      hover: 'Total addressable market: the total revenue available if a company captured its whole market.',
      hover_ko: '전체 시장 규모. 회사가 시장 전체를 잡으면 얻을 수 있는 총매출.',
      infographic: 'software budget TAM:   what companies spend on tools\npayroll budget TAM:    what companies spend on people',
      body: [
        'TAM is the total addressable market, the revenue pool a company could capture if it won everything. It is a ceiling, not a forecast.',
        'AI companies often claim payroll-sized TAMs because they replace work rather than tools. The catch is that budgets do not open on size alone; accountability for wrong outputs has to be settled first.'
      ],
      body_ko: [
        'TAM은 전체 시장 규모로, 회사가 전부 이기면 잡을 수 있는 매출 풀이다. 예측이 아니라 천장이다.',
        'AI 기업들은 도구가 아니라 일을 교체한다며 급여 규모의 TAM을 주장하곤 한다. 함정은 예산이 크기만으로 열리지 않는다는 것이다. 틀린 결과물에 대한 책임이 먼저 정해져야 한다.'
      ],
      analogy: 'The size of the whole ocean, quoted by someone who still needs a boat, a crew, and permission to fish.',
      analogy_ko: '배와 선원과 낚시 허가가 아직 필요한 사람이 말하는 바다 전체의 크기.'
    },
    {
      slug: 'services-as-software',
      term: 'Services-as-Software',
      term_ko: '서비스형 소프트웨어',
      aliases: ['services-as-software'],
      aliases_ko: ['서비스형 소프트웨어'],
      category: 'Business',
      difficulty: 2,
      hover: 'Selling the finished work itself, priced against labor, instead of selling a tool humans operate.',
      hover_ko: '사람이 조작하는 도구가 아니라, 끝난 일 자체를 노동 가격과 비교해 파는 것.',
      infographic: 'SaaS:                rent the tool, your team does the work\nservices-as-software: buy the work, their agent does it',
      body: [
        'Services-as-software flips SaaS: instead of renting software for your team to operate, you buy the completed work, priced against the human labor or outsourcing it replaces.',
        'The market is far larger, but the vendor inherits service-like costs: human review, exception handling, and accountability when the output is wrong.'
      ],
      body_ko: [
        '서비스형 소프트웨어는 SaaS를 뒤집는다. 팀이 조작할 소프트웨어를 빌리는 대신, 교체되는 인간 노동이나 외주와 비교되는 가격으로 완료된 일을 산다.',
        '시장은 훨씬 크지만 벤더는 서비스 같은 비용을 물려받는다. 사람 검토, 예외 처리, 결과물이 틀렸을 때의 책임이다.'
      ],
      analogy: 'Buying clean laundry by the bag instead of renting a washing machine.',
      analogy_ko: '세탁기를 빌리는 대신, 깨끗한 빨래를 봉지 단위로 사는 것.'
    },
    {
      slug: 'forward-deployed-engineer',
      term: 'Forward Deployed Engineer (FDE)',
      term_ko: '전진 배치 엔지니어 (FDE)',
      aliases: ['forward deployed engineers'],
      aliases_ko: ['전진 배치 엔지니어'],
      category: 'Business',
      difficulty: 2,
      hover: 'An engineer embedded inside the customer to integrate and customize the product on site.',
      hover_ko: '고객사 안에 들어가 현장에서 제품을 통합하고 맞춤화하는 엔지니어.',
      infographic: 'normal SaaS: ship product, customer configures it\nFDE model:   engineer sits with customer, builds the last mile',
      body: [
        'A forward deployed engineer works embedded with a customer, integrating the product into messy real systems and customizing it to their workflow. Palantir popularized the model; AI startups adopted it widely.',
        'FDEs break adoption friction that pure software cannot, but they are expensive humans, so a company leaning on them starts to carry a services cost structure.'
      ],
      body_ko: [
        '전진 배치 엔지니어는 고객사에 들어가, 지저분한 실제 시스템에 제품을 통합하고 워크플로에 맞게 맞춤화한다. Palantir가 널리 알렸고 AI 스타트업들이 널리 받아들였다.',
        'FDE는 순수 소프트웨어가 넘지 못하는 도입 마찰을 깨지만 비싼 사람이라, 여기에 기대는 회사는 서비스 비용 구조를 지기 시작한다.'
      ],
      analogy: 'A chef who moves into your kitchen for a month instead of just selling you a cookbook.',
      analogy_ko: '요리책만 파는 대신, 한 달간 당신의 주방에 들어와 사는 셰프.'
    },
    {
      slug: 'system-of-record',
      term: 'System of Record',
      term_ko: '기록 시스템',
      aliases: ['system of record'],
      aliases_ko: ['기록 시스템'],
      category: 'Business',
      difficulty: 2,
      hover: 'The authoritative database where a company\u2019s core data lives, like its CRM or ledger.',
      hover_ko: 'CRM이나 원장처럼, 기업의 핵심 데이터가 사는 권위 있는 데이터베이스.',
      infographic: 'tools come and go -> the system of record stays\nwhoever holds the data can attach the AI',
      body: [
        'A system of record is the source of truth for a kind of data: the CRM for customers, the ledger for money, the medical record for patients. Other tools read from it and write back to it.',
        'In the AI era it is a powerful position, because whoever already holds the data can attach AI features better than any newcomer who must first beg for access.'
      ],
      body_ko: [
        '기록 시스템은 어떤 데이터의 진실의 원천이다. 고객에 대해서는 CRM, 돈에 대해서는 원장, 환자에 대해서는 의료 기록. 다른 도구들은 여기서 읽고 여기로 쓴다.',
        'AI 시대에 강력한 위치다. 이미 데이터를 보유한 쪽이, 접근 권한을 먼저 구걸해야 하는 신규 진입자보다 AI 기능을 더 잘 붙일 수 있기 때문이다.'
      ],
      analogy: 'The land registry office: everyone can build, but only its records say who owns what.',
      analogy_ko: '등기소. 누구나 지을 수 있지만, 누가 무엇을 소유하는지는 그 기록만이 말한다.'
    },
    {
      slug: 'ndr',
      term: 'NDR (Net Revenue Retention)',
      term_ko: 'NDR (순매출 유지율)',
      aliases: ['NDR'],
      aliases_ko: ['NDR'],
      category: 'Business',
      difficulty: 3,
      hover: 'How much revenue existing customers generate this year versus last, including expansion and churn.',
      hover_ko: '기존 고객이 확장과 이탈을 포함해, 작년 대비 올해 얼마의 매출을 만드는가.',
      infographic: 'NDR 120%: last year\u2019s customers now pay 20% more\nNDR 90%:  they pay 10% less, even before new sales',
      body: [
        'Net revenue retention compares what existing customers pay now with what they paid a year ago, counting expansion, contraction, and churn, but not new customers. Above 100 percent means the base grows by itself.',
        'With usage-based AI pricing, high NDR may simply mean customers used more, which also means the vendor\u2019s compute costs grew. The number needs its cost side read alongside it.'
      ],
      body_ko: [
        '순매출 유지율은 신규 고객을 빼고, 확장과 축소와 이탈을 포함해 기존 고객이 지금 내는 돈과 1년 전에 낸 돈을 비교한다. 100%를 넘으면 기반이 스스로 자란다.',
        '사용량 기반 AI 가격에서는 높은 NDR이 고객이 더 많이 썼다는 뜻일 뿐일 수 있고, 벤더의 컴퓨트 비용도 함께 자랐다는 뜻이다. 비용 쪽을 함께 읽어야 한다.'
      ],
      analogy: 'A gym whose existing members keep upgrading, versus one that must constantly recruit replacements.',
      analogy_ko: '기존 회원이 계속 업그레이드하는 헬스장과, 끊임없이 대체 회원을 모집해야 하는 헬스장.'
    }
  ]
};
