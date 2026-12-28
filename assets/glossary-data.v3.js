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
  "terms": [
    {
      "slug": "llm",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "Large Language Model (LLM)",
      "term_ko": "대규모 언어 모델",
      "aliases": [
        "the model",
        "a language model"
      ],
      "aliases_ko": [
        "모델"
      ],
      "category": "Foundations",
      "difficulty": 2,
      "hover": "The text engine at the center of every AI agent. Its one trick is predicting the next word, extremely well.",
      "hover_ko": "방대한 데이터로 학습해 주어진 문맥에 이어질 토큰을 예측하는 언어 모델이다.",
      "infographic": "\"The capital of France is ___\"  ->  [ MODEL ]  ->  \"Paris\"",
      "body": [
        "A large language model, or LLM, is trained on enormous amounts of text to do a single thing: given some words, predict what comes next. At a large enough scale, that simple prediction trick turns into the ability to write, summarize, translate, code, and reason. Modern models like the Claude, GPT, and Gemini families are all LLMs at their core.",
        "On its own a model has no memory of yesterday and cannot take any action in the world. It only maps text in to text out, one run at a time. Everything else an agent appears to do, remembering you, looking things up, calling tools, is built around the model rather than inside it. This is precisely why the article argues the model is the part of the stack that is becoming a commodity: capability is converging and anyone can rent it."
      ],
      "body_ko": [
        "LLM은 방대한 텍스트 등 데이터로 학습한 언어 모델이다. 주어진 문맥 다음에 나올 토큰을 예측하는 학습 방식은 글쓰기, 요약, 번역, 코딩 등 다양한 능력의 기반이 된다. Claude, GPT, Gemini 계열에는 이러한 언어 모델이 핵심 구성 요소로 사용된다.",
        "언어 모델 자체의 입력과 출력만으로는 이전 요청이나 외부 서비스의 정보를 자동으로 이용할 수 없다. Agent가 기억을 불러오고 자료를 찾거나 도구를 실행하도록 애플리케이션이 별도 기능을 연결한다. 이 글에서는 이러한 구조를 바탕으로 모델 자체의 차별화와 그 밖의 경쟁우위를 구분한다."
      ],
      "analogy": "A brilliant improviser who is also a complete amnesiac: dazzling in the moment, with no idea what happened five minutes ago.",
      "analogy_ko": "즉흥 연기는 기가 막히는데 5분 전 일은 기억하지 못하는 배우와 같다.",
      "search": [
        "LLM (다음 단어를 맞히는 모델)",
        "대규모 언어 모델"
      ]
    },
    {
      "slug": "token",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "Token / Tokenization",
      "term_ko": "토큰 / 토큰화",
      "aliases": [
        "tokenizing",
        "tokens",
        "tokenization"
      ],
      "aliases_ko": [
        "토큰화",
        "토큰"
      ],
      "category": "Foundations",
      "difficulty": 2,
      "hover": "Models do not read words, they read \"tokens\", small chunks of text. Tokenization is the chopping step.",
      "hover_ko": "모델이 처리하는 텍스트의 기본 단위를 토큰이라고 한다. 토큰화는 입력을 이 단위로 나누는 과정이다.",
      "infographic": "\"footnotes\" -> [ foot | notes ]   (2 tokens)\n\"AI\"        -> [ AI ]             (1 token)\nrule of thumb:  1 token ~ 4 letters ~ three-quarters of a word",
      "body": [
        "Before a model can read text, that text is split into tokens, pieces roughly the size of a short word or a fragment of one. A model processes and is billed per token, so longer inputs and outputs literally cost more money and more time. Tokenization is simply the step that turns a sentence into the list of chunks the model actually consumes.",
        "Tokens are the unit that almost everything else is measured in. A context window is measured in tokens, pricing is quoted per million tokens, and \"the model is thinking\" means it is generating tokens you pay for. When the article notes that \"tokens spent thinking are tokens you pay for\", this is the reason reasoning is expensive to run."
      ],
      "body_ko": [
        "모델에 텍스트를 전달하기 전에는 먼저 토큰으로 나눈다. 토큰은 단어 전체, 단어의 일부, 문자나 기호 등이 될 수 있으며 토크나이저와 언어에 따라 크기가 달라진다. 많은 모델 서비스가 입력·출력 토큰 수를 바탕으로 요금을 부과하므로 길이와 비용을 함께 살펴야 한다.",
        "Context Window의 크기나 100만 토큰당 가격처럼 여러 지표가 토큰을 기준으로 제시된다. 일부 추론형 모델에서는 최종 답 외에 중간 추론을 생성하는 데 사용한 토큰도 과금 대상이 된다. 정확한 계산은 모델별 요금과 토큰 정의를 확인해야 한다."
      ],
      "analogy": "Like cutting a sentence into LEGO bricks before the machine can build with them.",
      "analogy_ko": "기계가 조립할 수 있게 문장을 레고 블록으로 잘라 두는 셈이다.",
      "search": [
        "토큰 / 토큰화"
      ]
    },
    {
      "slug": "context-window",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "Context Window",
      "term_ko": "문맥 처리 한도",
      "aliases": [
        "context windows",
        "context window"
      ],
      "aliases_ko": [
        "컨텍스트 윈도우"
      ],
      "category": "Foundations",
      "difficulty": 2,
      "hover": "The model’s short-term memory: the most text it can \"see\" at one time. When it is full, things get dropped.",
      "hover_ko": "모델이 한 번의 요청에서 처리할 수 있는 토큰의 범위다. 한도를 넘길 때의 처리 방식은 모델과 애플리케이션에 따라 다르다.",
      "infographic": "|<--------------- context window --------------->|\n[ system rules | past messages | documents | your question ]\n        anything that does not fit gets left out",
      "body": [
        "A context window is the fixed amount of text, counted in tokens, that a model can consider in a single run. Everything the model knows in that moment, its instructions, the conversation so far, any documents you pasted in, and your actual question, has to fit inside it. When the window fills up, older or less relevant material falls out of view.",
        "Windows have grown quickly, from a few thousand tokens to hundreds of thousands and, in some models, a million or more. But a bigger window is not the same as perfect recall: models still retrieve information from the middle of a long window less reliably than from the beginning or end. The article points to growing windows as one of the two forces eroding the value of careful context engineering."
      ],
      "body_ko": [
        "컨텍스트 윈도우는 모델이 한 번에 살필 수 있는 텍스트 양이다. 단위는 토큰이다. 지시문, 지금까지의 대화, 붙여 넣은 문서, 실제 질문까지 그 순간 알아야 할 내용이 전부 안에 들어가야 한다. 자리가 차면 오래됐거나 덜 중요한 내용이 밖으로 밀린다.",
        "윈도우는 수천 토큰에서 수십만 토큰으로 커졌고, 일부 모델은 100만 토큰을 넘는다. 그렇다고 다 정확히 기억하지는 못한다. 긴 윈도우 한가운데 있는 정보는 앞뒤보다 놓치기 쉽다. 이 글은 커지는 윈도우를 세심한 컨텍스트 엔지니어링의 가치를 깎는 두 힘 중 하나로 본다."
      ],
      "analogy": "A desk you can only fit so many papers on. Add a new one and an old one slides off the edge.",
      "analogy_ko": "서류를 정해진 만큼만 올릴 수 있는 책상과 같아서, 새 서류를 올리면 오래된 서류가 밀려 떨어진다.",
      "search": [
        "컨텍스트 윈도우",
        "문맥 처리 한도"
      ]
    },
    {
      "slug": "inference",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "Inference (a \"call\")",
      "term_ko": "추론 · 모델 실행",
      "aliases": [
        "a single call",
        "a single forward pass"
      ],
      "aliases_ko": [
        "한 번의 호출"
      ],
      "category": "Foundations",
      "difficulty": 2,
      "hover": "One run of the model: text in, answer out. Each run is independent and forgets the last one.",
      "hover_ko": "학습된 AI 모델에 입력을 넣고 결과를 생성하는 과정이다. 이전 요청의 정보가 필요하면 현재 요청에 전달해야 한다.",
      "infographic": "call #1: question -> answer   (then the model forgets everything)\ncall #2: question -> answer   (starts fresh again)",
      "body": [
        "Inference is the act of running the model once to produce an output. Each call is self-contained: the model does not automatically carry anything over from the previous call. Whatever you want it to \"remember\" has to be fed back in as text on the next call.",
        "This single fact explains a great deal about how agents are built. Because the model forgets between calls, memory cannot live inside the model; it has to be stored outside and re-injected. The amnesia the article opens with is not a bug, it is just what inference is."
      ],
      "body_ko": [
        "추론(inference)은 모델을 한 번 실행해 결과를 내는 일이다. 호출마다 따로 논다. 앞 호출에서 본 내용을 알아서 이어받지 않는다. 기억하게 하고 싶으면 다음 호출에 텍스트로 다시 넣어야 한다.",
        "에이전트를 만드는 방식은 여기서 갈린다. 모델이 호출 사이에 잊으니 기억은 밖에 저장했다가 다시 넣어야 한다. 글머리의 기억상실은 버그가 아니다. 추론이 원래 그렇다."
      ],
      "analogy": "Like talking to someone with no short-term memory: every sentence, you have to remind them what you were discussing.",
      "analogy_ko": "단기 기억이 없는 사람과 말할 때처럼, 무슨 얘기 중이었는지 매번 다시 알려 줘야 한다.",
      "search": [
        "Inference (모델을 한 번 돌리는 일)",
        "추론 · 모델 실행"
      ]
    },
    {
      "slug": "context-engineering",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "Context Engineering",
      "term_ko": "문맥 설계",
      "aliases": [
        "context engineering",
        "context assembly",
        "context-assembly"
      ],
      "aliases_ko": [
        "컨텍스트 엔지니어링",
        "컨텍스트 조립"
      ],
      "category": "Context",
      "difficulty": 3,
      "hover": "Choosing what to put in the model’s limited window each turn. The system-level, grown-up version of prompt engineering.",
      "hover_ko": "모델이 작업을 수행할 때 필요한 지시, 문서, 기억과 도구의 결과를 선별하고 구성하는 일이다.",
      "infographic": "everything you COULD show:  [docs][history][memory][tools][user]\nwindow only fits:           [____ pick the right subset ____]",
      "body": [
        "Context engineering is the discipline of assembling exactly the right material into the model’s window every time it runs: which documents to include, how much conversation history to keep, what to summarize, what to leave out entirely. Because the window is limited and the model attends unevenly across it, choosing well can make the same model perform dramatically better than choosing badly.",
        "It is currently the most celebrated skill in applied AI, and for the last two years the praise has been deserved. The article’s contrarian claim is that it is a transitional craft. It exists to work around the model’s limitations, and those limitations are receding as windows grow and as the labs build retrieval, compression, and relevance-filtering into the model itself. Valuable now, depreciating quietly."
      ],
      "body_ko": [
        "컨텍스트 엔지니어링은 모델을 돌릴 때마다 윈도우에 딱 맞는 재료만 골라 넣는 기술이다. 어떤 문서를 넣을지, 대화 기록을 얼마나 남길지, 무엇을 요약하고 무엇을 아예 뺄지 정한다. 윈도우는 좁고 모델이 안을 고르게 보지도 않아서, 고르는 솜씨만으로 같은 모델의 성능이 크게 갈린다.",
        "지금 응용 AI에서 가장 대접받는 기술이고, 지난 2년 동안 그럴 만했다. 다만 이 글은 과도기 기술로 본다. 모델의 한계를 피해 가려고 생겼는데, 윈도우가 커지고 랩이 검색과 압축, 관련성 선별을 모델 안에 넣으면서 한계 자체가 줄고 있다. 지금은 값지지만 가치는 조용히 닳고 있다."
      ],
      "analogy": "Like a great chief of staff deciding which three documents land on the CEO’s desk, out of a thousand.",
      "analogy_ko": "문서 천 건 가운데 CEO 책상에 올릴 세 건을 고르는 비서실장과 같다.",
      "search": [
        "컨텍스트 엔지니어링",
        "문맥 설계"
      ]
    },
    {
      "slug": "prompt-caching",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "Prompt Caching",
      "term_ko": "프롬프트 캐싱",
      "aliases": [
        "Prompt caching",
        "prompt caching"
      ],
      "aliases_ko": [
        "프롬프트 캐싱"
      ],
      "category": "Context",
      "difficulty": 3,
      "hover": "Reusing the unchanging part of a prompt so you do not pay to reprocess it every single time.",
      "hover_ko": "반복되는 입력 처리 결과를 재사용해 동일한 부분을 다시 계산하는 비용과 시간을 줄이는 방식이다.",
      "infographic": "without caching: [long fixed instructions + new question] -> pay for ALL of it, every call\nwith caching:    [cached fixed part]   + [new question]   -> pay mostly for the new part",
      "body": [
        "Many prompts repeat the same large fixed section on every call: long system instructions, tool definitions, a reference document. Prompt caching stores that fixed section after the first call so it does not have to be reprocessed and re-billed each time, which sharply cuts the cost and latency of the repeated portion.",
        "It is offered as a feature by the model providers rather than something each application has to invent. In the article it is an example of the labs absorbing work that used to live in the application layer, the same pattern that is eroding context engineering as a source of advantage."
      ],
      "body_ko": [
        "프롬프트에는 매 호출마다 똑같이 반복되는 긴 구간이 많다. 시스템 지시문, 툴 정의, 참고 문서가 그렇다. 프롬프트 캐싱은 첫 호출 뒤 이 구간을 저장해 둔다. 매번 다시 처리하고 과금하지 않으니 반복 구간의 비용과 지연이 크게 준다.",
        "앱마다 따로 만들 필요 없이 모델 제공사가 기능으로 준다. 이 글에서는 앱이 하던 일을 랩이 가져가는 사례로 든다. 컨텍스트 엔지니어링의 우위가 깎이는 흐름과 같다."
      ],
      "analogy": "Like keeping a frequently used document open in a tab instead of re-downloading it every time you need it.",
      "analogy_ko": "자주 보는 문서를 매번 내려받지 않고 탭에 열어 두는 셈이다.",
      "search": [
        "프롬프트 캐싱"
      ]
    },
    {
      "slug": "vector-database",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "Vector Database",
      "term_ko": "벡터 데이터베이스",
      "aliases": [
        "vector database",
        "vector store"
      ],
      "aliases_ko": [
        "벡터 데이터베이스",
        "벡터 저장소"
      ],
      "category": "Memory",
      "difficulty": 3,
      "hover": "A search engine for meaning instead of exact keywords.",
      "hover_ko": "벡터 형태로 저장한 데이터의 거리나 유사도를 계산해 관련 자료를 검색하는 데이터베이스다.",
      "infographic": "keyword search: \"car\"  finds only the word \"car\"\nvector search:  \"car\"  also finds \"automobile\", \"vehicle\", \"sedan\"\n                       (it matches by meaning, not spelling)",
      "body": [
        "A vector database stores text (and images, audio, and more) as lists of numbers called embeddings that capture meaning. To search, it returns the stored items whose meaning is closest to your query, even when they share no exact words. This is how an agent pulls \"the few relevant past notes\" out of an enormous pile.",
        "It is the standard storage engine behind AI memory and document retrieval, and the article’s point is that treating it as a checkbox (\"we’ll add a vector database\") badly understates the real problem. Storing vectors is easy; deciding what is worth storing, what to forget, and how to retrieve the right three items out of a million is the hard, unsolved part."
      ],
      "body_ko": [
        "벡터 데이터베이스는 텍스트와 이미지, 오디오를 임베딩이라는 숫자 목록으로 저장한다. 숫자에 뜻이 담긴다. 검색하면 단어가 똑같지 않아도 뜻이 가장 가까운 자료를 돌려준다. 에이전트가 거대한 더미에서 관련 메모 몇 개를 꺼내는 방식이다.",
        "AI 메모리와 문서 검색에서는 표준 저장 엔진이다. 문제는 벡터 데이터베이스 하나 붙이면 끝난다고 보는 태도다. 저장 자체는 쉽다. 무엇을 남기고 무엇을 잊을지, 100만 개 중 딱 맞는 세 개를 어떻게 꺼낼지가 어렵고 아직 풀리지 않았다."
      ],
      "analogy": "Like a librarian who finds books by what they are about, not by exact title spelling.",
      "analogy_ko": "제목 철자가 아니라 내용으로 책을 찾아 주는 사서와 같다.",
      "search": [
        "벡터 데이터베이스"
      ]
    },
    {
      "slug": "embedding",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "Embedding",
      "term_ko": "임베딩 · 벡터 표현",
      "aliases": [
        "embeddings",
        "embedding"
      ],
      "aliases_ko": [
        "임베딩"
      ],
      "category": "Memory",
      "difficulty": 3,
      "hover": "Turning text into a list of numbers that captures its meaning, so a computer can compare meanings.",
      "hover_ko": "텍스트 등 데이터를 수치 벡터로 표현해 유사도와 관계를 계산할 수 있게 만든 표현이다.",
      "infographic": "\"happy\"  -> [0.91, -0.12, 0.44, ...]\n\"joyful\" -> [0.89, -0.10, 0.47, ...]   close numbers -> close meaning\n\"tax\"    -> [-0.33, 0.78, 0.02, ...]   far away      -> unrelated",
      "body": [
        "An embedding is the numeric fingerprint of a piece of text. Texts with similar meaning are converted into similar lists of numbers, so a computer can measure how related two things are simply by how close their numbers sit in space.",
        "This is the trick that makes search-by-meaning possible. Vector databases, retrieval, and codebase indexing all run on embeddings underneath. Without them, a computer can only match exact characters; with them, it can match ideas."
      ],
      "body_ko": [
        "임베딩은 텍스트를 숫자로 찍은 지문이다. 뜻이 비슷하면 숫자 목록도 비슷해진다. 컴퓨터는 숫자가 공간에서 얼마나 가까운지 보고 두 자료가 얼마나 관련 있는지 잰다.",
        "뜻으로 검색할 수 있는 이유가 여기 있다. 벡터 데이터베이스와 검색, 코드베이스 인덱싱이 모두 임베딩 위에서 돈다. 임베딩이 없으면 글자가 똑같은지만 맞출 수 있고, 있으면 뜻을 맞출 수 있다."
      ],
      "analogy": "Like GPS coordinates for meaning: \"happy\" and \"joyful\" end up on nearly the same spot of the map.",
      "analogy_ko": "뜻에 찍은 GPS 좌표와 같아서 \"happy\"와 \"joyful\"은 지도에서 거의 같은 자리에 놓인다.",
      "search": [
        "임베딩",
        "임베딩 · 벡터 표현"
      ]
    },
    {
      "slug": "rag",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "RAG (Retrieval-Augmented Generation)",
      "term_ko": "검색 증강 생성",
      "aliases": [
        "RAG",
        "retrieval"
      ],
      "aliases_ko": [
        "RAG"
      ],
      "category": "Memory",
      "difficulty": 3,
      "hover": "Let the model look things up before answering, instead of relying only on what it memorized.",
      "hover_ko": "관련 자료를 먼저 검색한 뒤 찾은 정보를 모델의 입력에 포함해 답을 생성하는 방식이다.",
      "infographic": "your question -> search your documents -> paste the best matches into the prompt -> model answers from them",
      "body": [
        "RAG is a pattern where, instead of trusting the model’s built-in knowledge, you first retrieve relevant documents (usually from a vector database) and feed them into the prompt so the model answers based on them. This keeps responses grounded in your specific, current data and cuts down on confidently made-up facts.",
        "It is the standard way to give an agent access to private or up-to-date information the model was never trained on. The article references the running industry debate, \"is long context killing RAG?\", and argues the framing is wrong: bigger windows are killing the manual, hand-tuned version of context assembly, not the underlying need to retrieve the right information."
      ],
      "body_ko": [
        "RAG는 모델이 아는 내용을 그대로 믿지 않는다. 먼저 관련 문서를 찾고, 보통 벡터 데이터베이스에서 가져와 프롬프트에 넣는다. 모델은 그 자료를 근거로 답한다. 내 데이터와 최신 정보에 붙어 답하니 그럴듯한 거짓말도 준다.",
        "모델이 배우지 않은 비공개 정보와 최신 정보를 에이전트에게 주는 표준 방식이다. 업계에서는 긴 컨텍스트가 RAG를 죽이는지 자주 묻는다. 이 글은 질문 자체가 틀렸다고 본다. 큰 윈도우가 없애는 쪽은 손으로 다듬던 컨텍스트 조립이지, 맞는 정보를 찾아야 한다는 필요 자체가 아니다."
      ],
      "analogy": "Like an open-book exam: rather than recite from memory, the model looks up the relevant page first.",
      "analogy_ko": "외운 내용을 읊지 않고 해당 페이지를 찾아보는 오픈북 시험과 같다.",
      "search": [
        "RAG (찾아보고 답하기)",
        "검색 증강 생성"
      ]
    },
    {
      "slug": "knowledge-graph",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "Knowledge Graph (and Temporal Knowledge Graph)",
      "term_ko": "지식 그래프 / 시간 지식 그래프",
      "aliases": [
        "temporal knowledge graph",
        "knowledge graph"
      ],
      "aliases_ko": [
        "시간 지식 그래프",
        "지식 그래프"
      ],
      "category": "Memory",
      "difficulty": 3,
      "hover": "Storing facts as a web of connected things, not loose text. The \"temporal\" version also tracks how facts changed over time.",
      "hover_ko": "개체와 관계를 연결해 사실을 표현하는 방식이다. 시간 정보까지 기록하면 관계가 언제 바뀌었는지 추적할 수 있다.",
      "infographic": "[Alice] --works at--> [Acme] --located in--> [Seoul]\ntemporal:  Alice worked at Acme   2021 to 2024\n           Alice works at Beta    2024 to now",
      "body": [
        "A knowledge graph records information as entities (people, companies, places) joined by labeled relationships, like a map of how things connect. This lets an agent answer questions that depend on connections rather than on matching keywords, for example \"who at this company reported to whom, and when\".",
        "A temporal knowledge graph adds time, so it stores not only what is true now but how facts changed. That lets an agent reason about history instead of silently overwriting it, which matters for memory: a person’s job, preference, or address can change, and a good memory remembers the difference. The article notes this is the approach the startup Zep takes."
      ],
      "body_ko": [
        "지식 그래프는 사람과 회사, 장소 같은 엔티티를 이름 붙은 관계로 잇는다. 무엇이 무엇과 연결됐는지 그린 지도다. 그래서 키워드가 맞는지가 아니라 관계를 따라가며 답할 수 있다. 누가 누구에게 언제 보고했는지 같은 질문이 그렇다.",
        "시간 지식 그래프는 여기에 시간을 얹는다. 지금 맞는 사실만이 아니라 사실이 어떻게 바뀌었는지도 저장한다. 과거를 덮어쓰지 않고 따져 볼 수 있다. 직장과 취향, 주소는 바뀌고 좋은 기억은 그 차이를 남긴다. 스타트업 Zep이 이 방식을 쓴다."
      ],
      "analogy": "Like a detective’s wall of photos and string, except it also notes when each connection started and ended.",
      "analogy_ko": "사진과 실로 연결한 수사판에 각 연결이 시작되고 끝난 날짜까지 적어 둔 모습이다.",
      "search": [
        "Knowledge Graph / Temporal Knowledge Graph",
        "지식 그래프 / 시간 지식 그래프"
      ]
    },
    {
      "slug": "memory-types",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "The Four Types of AI Memory",
      "term_ko": "AI Agent의 네 가지 기억",
      "aliases": [
        "Episodic memory",
        "episodic memory"
      ],
      "aliases_ko": [
        "에피소드 메모리"
      ],
      "category": "Memory",
      "difficulty": 2,
      "hover": "Agents need different kinds of memory, like people do: a scratchpad, a diary, a textbook, and a set of habits.",
      "hover_ko": "일시적인 작업 문맥, 과거 경험, 축적된 지식, 반복 작업의 절차를 구분해 Agent의 기억을 설계하는 관점이다.",
      "infographic": "Working    | the current scratchpad   | gone when the chat ends\nEpisodic   | a diary of what happened | \"last Tuesday you tried X\"\nSemantic   | a textbook of facts      | your product specs, your codebase\nProcedural | learned habits / how-to  | \"always format reports like this\"",
      "body": [
        "Agents draw on four kinds of memory. Working memory is whatever sits in the current context window and disappears when the session ends. Episodic memory is the record of past events and conversations. Semantic memory is stable factual knowledge about a domain. Procedural memory is learned ways of doing things, the workflows and patterns that turn out to work for a given user.",
        "Today’s agents reliably have only the first kind. Making the other three persist and retrieve well is the genuinely hard, mostly unsolved problem, and it is the spine of the article’s thesis: the three durable kinds of memory are where lasting, compounding value accumulates, while everyone’s attention is fixed on reasoning."
      ],
      "body_ko": [
        "에이전트 기억은 네 가지다. 작업 기억(working)은 지금 컨텍스트 윈도우에 든 내용이라 세션이 끝나면 사라진다. 에피소드 기억(episodic)은 지난 사건과 대화 기록이다. 의미 기억(semantic)은 한 분야의 안정적인 사실이다. 절차 기억(procedural)은 특정 사용자에게 잘 통하는 일 처리 방식과 패턴이다.",
        "지금 에이전트가 제대로 갖춘 쪽은 사실상 작업 기억뿐이다. 나머지 셋을 오래 남기고 잘 꺼내는 일이 어렵고 대부분 풀리지 않았다. 이 글의 중심 주장도 여기 있다. 다들 추론만 볼 때, 오래 남는 세 기억 쪽에 시간이 갈수록 커지는 가치가 모인다."
      ],
      "analogy": "Working = scratchpad, episodic = diary, semantic = textbook, procedural = muscle memory.",
      "analogy_ko": "작업 기억은 메모장, 에피소드 기억은 일기장, 의미 기억은 교과서, 절차 기억은 몸이 익힌 동작이다.",
      "search": [
        "AI 메모리 네 가지",
        "AI Agent의 네 가지 기억"
      ]
    },
    {
      "slug": "chain-of-thought",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "Chain-of-Thought",
      "term_ko": "단계별 추론",
      "aliases": [
        "chain-of-thought"
      ],
      "aliases_ko": [
        "Chain-of-Thought"
      ],
      "category": "Reasoning",
      "difficulty": 2,
      "hover": "Asking the model to \"show its work\" step by step instead of blurting a final answer.",
      "hover_ko": "복잡한 문제를 여러 중간 단계로 나누어 풀이하도록 유도하는 접근법이다.",
      "infographic": "without:  Q -> A                         (often wrong on hard problems)\nwith:     Q -> step 1 -> step 2 -> A     (more accurate)",
      "body": [
        "Chain-of-thought is the technique of having the model write out its intermediate reasoning before giving a final answer. Working through the steps, rather than jumping straight to a conclusion, makes it noticeably more accurate on math, logic, and multi-part problems.",
        "The cost is more tokens, since the reasoning itself is generated text you pay for. In the article, chain-of-thought is one of several techniques that applications used to build by hand and that the foundation labs have since folded directly into the models."
      ],
      "body_ko": [
        "Chain-of-thought는 최종 답 전에 중간 추론을 적게 한다. 결론으로 바로 뛰지 않고 단계를 밟으면 수학과 논리, 여러 단계가 얽힌 문제에서 정확도가 눈에 띄게 오른다.",
        "대신 토큰을 더 쓴다. 추론 과정 자체가 돈을 내고 만드는 텍스트다. 예전에는 앱이 손으로 만들던 기법인데, 파운데이션 랩이 모델 안에 직접 넣었다."
      ],
      "analogy": "Like a math teacher insisting you show your working: slower, but far fewer careless mistakes.",
      "analogy_ko": "풀이 과정을 꼭 적으라는 수학 선생님과 같아서 느리지만 실수는 훨씬 준다.",
      "search": [
        "Chain-of-Thought",
        "단계별 추론"
      ]
    },
    {
      "slug": "self-consistency",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "Self-Consistency",
      "term_ko": "여러 풀이의 결과 비교",
      "aliases": [
        "self-consistency"
      ],
      "aliases_ko": [
        "Self-Consistency"
      ],
      "category": "Reasoning",
      "difficulty": 2,
      "hover": "Ask the model the same question several times and go with the answer it gives most often.",
      "hover_ko": "같은 문제를 여러 방식으로 풀고 결과를 비교해 일관된 답을 선택하는 방법이다.",
      "infographic": "run 1 -> 42\nrun 2 -> 42   ->  majority vote  ->  42\nrun 3 -> 17",
      "body": [
        "Self-consistency improves reliability by sampling several independent answers to the same question and taking the most common one, rather than trusting a single run. It works because a model’s occasional wrong turns tend not to agree with each other, while correct reasoning tends to converge on the same result.",
        "The trade-off is cost: you run the model multiple times for one answer. Like chain-of-thought, it is a once-bespoke trick that has largely been absorbed into how modern reasoning models operate internally."
      ],
      "body_ko": [
        "Self-consistency는 한 번 나온 답을 믿지 않는다. 같은 질문에 독립적으로 여러 번 답하게 하고 가장 흔한 답을 고른다. 틀린 추론은 제각각으로 흩어지기 쉽고, 맞는 추론은 같은 답으로 모이는 경향이 있다.",
        "대신 비용이 든다. 답 하나에 모델을 여러 번 돌려야 한다. chain-of-thought처럼 한때 따로 만들던 기법이지만, 이제는 최신 추론 모델이 안에서 대체로 처리한다."
      ],
      "analogy": "Like asking three experts independently and going with the answer two of them agree on.",
      "analogy_ko": "전문가 세 명에게 따로 묻고 두 명이 동의한 답을 고르는 셈이다.",
      "search": [
        "Self-Consistency",
        "여러 풀이의 결과 비교"
      ]
    },
    {
      "slug": "tree-of-thought",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "Tree-of-Thought",
      "term_ko": "여러 갈래의 추론 탐색",
      "aliases": [
        "tree-of-thought"
      ],
      "aliases_ko": [
        "Tree-of-Thought"
      ],
      "category": "Reasoning",
      "difficulty": 3,
      "hover": "Exploring several lines of reasoning at once and keeping the most promising, like a chess player weighing options.",
      "hover_ko": "여러 후보 풀이를 탐색하고 평가하면서 유망한 추론 경로를 선택하는 방식이다.",
      "infographic": "            start\n          /   |   \\\n     path A  path B  path C\n       x      ok      best   <- evaluate, keep the winner",
      "body": [
        "Tree-of-thought lets the model branch into multiple possible lines of reasoning, evaluate them, and pursue the most promising rather than committing to the first idea it has. It suits hard planning and creative problems, where the first approach is often not the best one.",
        "It is the most expensive of the common reasoning techniques because it explores many branches before settling. In the article it stands in for the elaborate reasoning scaffolds that applications used to construct and that the labs are now subsuming."
      ],
      "body_ko": [
        "Tree-of-thought는 처음 떠오른 생각에 매달리지 않는다. 가능한 추론을 여러 갈래로 펼치고 평가한 뒤 가장 유망한 길을 따라간다. 첫 접근이 최선이 아닌 어려운 계획 문제와 창의적인 문제에 잘 맞는다.",
        "갈래를 여럿 탐색한 뒤에야 정하니 흔한 추론 기법 중 가장 비싸다. 예전에 앱이 짜던 복잡한 추론 방식을 대표한다. 지금은 랩이 그 일을 모델 안으로 가져가고 있다."
      ],
      "analogy": "Like a chess player mentally playing out several moves down different lines before choosing one.",
      "analogy_ko": "체스 선수가 여러 수순을 머릿속으로 끝까지 둬 본 뒤 하나를 고르는 모습이다.",
      "search": [
        "Tree-of-Thought",
        "여러 갈래의 추론 탐색"
      ]
    },
    {
      "slug": "extended-thinking",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "Extended Thinking",
      "term_ko": "추가 추론 연산",
      "aliases": [
        "extended thinking"
      ],
      "aliases_ko": [
        "Extended Thinking"
      ],
      "category": "Reasoning",
      "difficulty": 2,
      "hover": "The model does a long, private \"thinking\" pass before answering. Now a built-in feature, not something apps build.",
      "hover_ko": "모델이 최종 답을 생성하기 전에 더 많은 연산을 사용해 복잡한 문제를 검토하는 기능이다.",
      "infographic": "[ your question ]\n   -> (model thinks privately, at length) ...\n   -> [ final answer ]",
      "body": [
        "Extended thinking is when a model spends extra effort reasoning in a hidden internal scratchpad before producing its visible answer. It captures the accuracy benefit of techniques like chain-of-thought, but it is handled inside the model and switched on with a simple setting rather than hand-built by the application.",
        "Its arrival is the article’s clearest concrete example of foundation labs absorbing work that used to be an application-level craft. When Anthropic shipped extended thinking in Claude 3.7 in early 2025, a capability apps once engineered by hand became a flag you turn on."
      ],
      "body_ko": [
        "Extended thinking에서는 모델이 답을 내놓기 전에 보이지 않는 메모장에서 더 오래 추론한다. chain-of-thought로 얻던 정확도를 가져오되 앱이 손으로 만들 필요는 없다. 모델 안에서 처리하고 설정으로 켠다.",
        "파운데이션 랩이 앱이 만들던 기능을 가져간다는 가장 또렷한 사례다. Anthropic이 2025년 초 Claude 3.7에 extended thinking을 넣자, 앱이 손으로 짜던 능력이 켜고 끄는 플래그가 됐다."
      ],
      "analogy": "Like a contestant who gets to think silently for a full minute before answering, instead of blurting immediately.",
      "analogy_ko": "바로 답하지 않고 1분 동안 조용히 생각할 시간을 받는 참가자와 같다.",
      "search": [
        "Extended Thinking",
        "추가 추론 연산"
      ]
    },
    {
      "slug": "reasoning-loop",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "Reasoning Loop / Agent Loop (ReAct)",
      "term_ko": "추론과 행동의 반복",
      "aliases": [
        "reasoning loops",
        "clever agent loop",
        "reasoning loop",
        "agent loop"
      ],
      "aliases_ko": [
        "추론 루프",
        "에이전트 루프"
      ],
      "category": "Reasoning",
      "difficulty": 2,
      "hover": "The cycle an agent repeats: think, act, look at the result, think again, until the task is done.",
      "hover_ko": "Agent가 계획을 세우고 도구를 실행한 뒤 결과를 확인하며 다음 행동을 결정하는 반복 과정이다.",
      "infographic": "Think -> Act (use a tool) -> Observe result -> Think -> Act -> ... -> Done",
      "body": [
        "A reasoning loop, a common version of which is called ReAct (short for \"reason and act\"), is the repeating cycle at the heart of most agents. The agent reasons about what to do, takes an action such as calling a tool, observes what came back, and feeds that observation into its next round of reasoning. This loop is what turns a one-shot answer into a multi-step task.",
        "It continues until the goal is reached or the agent gives up. The article notes that an agent whose only advantage is a clever loop is exposed, because the next model release tends to do this kind of orchestration better, for free, for everyone."
      ],
      "body_ko": [
        "추론 루프는 대부분 에이전트의 심장이다. 흔한 형태인 ReAct는 \"reason and act\"의 줄임말이다. 에이전트는 할 일을 따지고, 도구를 호출하는 식으로 행동하고, 돌아온 결과를 본 뒤 다음 추론에 넣는다. 한 번의 답이 여러 단계 작업으로 바뀌는 이유다.",
        "목표에 닿거나 포기할 때까지 돈다. 영리한 루프 하나만으로 버티는 에이전트는 위태롭다. 다음 모델이 이런 오케스트레이션을 모두에게 무료로 더 잘 해주는 일이 잦기 때문이다."
      ],
      "analogy": "Like cooking from a recipe: do a step, taste, adjust, do the next step, repeat until it is done.",
      "analogy_ko": "한 단계 해 보고 맛을 본 뒤 간을 맞추고 다음 단계로 넘어가는 요리와 같다.",
      "search": [
        "Reasoning Loop / Agent Loop (ReAct)",
        "추론과 행동의 반복"
      ]
    },
    {
      "slug": "tool-use",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "Tool Use / Tool Calling",
      "term_ko": "외부 도구 호출",
      "aliases": [
        "calling tools",
        "tool calling",
        "tool use"
      ],
      "aliases_ko": [
        "툴 호출",
        "툴 사용"
      ],
      "category": "Action",
      "difficulty": 2,
      "hover": "Letting the model actually do things (search, run code, send email) by calling outside functions.",
      "hover_ko": "모델이 검색, 코드 실행 등 연결된 외부 기능을 호출해 필요한 정보나 실행 결과를 받아오는 방식이다.",
      "infographic": "Model: \"I need today’s weather\"\n   -> calls weather_tool(city) -> the system runs it -> result handed back to the model",
      "body": [
        "On its own, a model can only produce text. Tool use lets it request real actions: the model outputs a structured call like \"search the web for X\" or \"write this file\", a surrounding system actually performs that action, and the result is handed back into the model’s context. This is how an agent reads files, queries databases, or sends messages.",
        "The key point is that the tools, not the model, are what touch the real world. The model decides what to do; the runtime does it. This division is what makes an agent useful and also what the security layer has to govern carefully."
      ],
      "body_ko": [
        "모델 혼자서는 텍스트만 만든다. 툴을 쓰면 실제 행동을 요청할 수 있다. 모델이 \"웹에서 X를 검색하라\"거나 \"이 파일을 쓰라\"는 구조화된 호출을 내놓으면 주변 시스템이 실행하고 결과를 컨텍스트에 돌려준다. 에이전트가 파일을 읽고 데이터베이스를 조회하고 메시지를 보내는 방식이다.",
        "현실에 닿는 쪽은 모델이 아니라 툴이다. 모델은 할 일을 정하고 런타임이 실행한다. 이렇게 나눠야 에이전트가 쓸모 있어진다. 보안 쪽에서 꼼꼼히 막아야 할 지점도 여기서 생긴다."
      ],
      "analogy": "Like a smart manager who cannot lift a box, but can tell the right worker exactly which box to move.",
      "analogy_ko": "상자를 직접 들지 못해도 어느 작업자에게 어떤 상자를 옮기라고 정확히 지시하는 관리자와 같다.",
      "search": [
        "Tool Use / Tool Calling",
        "외부 도구 호출"
      ]
    },
    {
      "slug": "codebase-indexing",
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "term": "Codebase Indexing",
      "term_ko": "코드베이스 색인",
      "aliases": [
        "indexed your entire codebase"
      ],
      "aliases_ko": [
        "코드베이스 전체를 인덱싱"
      ],
      "category": "Plumbing",
      "difficulty": 3,
      "hover": "Pre-scanning all of a project’s code so an AI tool can instantly find the parts that matter.",
      "hover_ko": "프로젝트의 코드를 미리 분석하고 색인으로 만들어 필요한 파일이나 함수, 관련 맥락을 빠르게 찾을 수 있게 한다.",
      "infographic": "whole codebase  ---->  [ index: meaning + location of every chunk ]\n                            ^\n        your question -> jump straight to the 3 relevant files",
      "body": [
        "Codebase indexing is when a coding assistant reads through an entire project ahead of time and builds a searchable map, usually using embeddings, of what each part of the code does and where it lives. Then, when you ask a question, it can jump straight to the few relevant files instead of rereading everything.",
        "The article points to this index as the real, hard-to-copy asset behind AI coding tools like Cursor. A rival can use a better model, but it cannot instantly reproduce months of a specific team’s indexed code and accumulated conventions. That index is memory, and it is the moat."
      ],
      "body_ko": [
        "코드베이스 인덱싱에서는 코딩 어시스턴트가 프로젝트 전체를 미리 읽는다. 보통 임베딩을 써서 각 코드가 무슨 일을 하고 어디 있는지 검색 가능한 지도로 만든다. 질문이 들어오면 전부 다시 읽지 않고 관련 파일 몇 개로 바로 간다.",
        "이 글은 이 인덱스를 Cursor 같은 AI 코딩 도구의 베끼기 어려운 자산으로 본다. 경쟁자는 더 좋은 모델을 쓸 수 있어도 특정 팀이 몇 달간 색인한 코드와 쌓인 관행까지 바로 복제하지 못한다. 인덱스가 곧 메모리이고 해자다."
      ],
      "analogy": "Like a detailed table of contents for a 10,000-page book, so you never have to skim the whole thing again.",
      "analogy_ko": "1만 쪽짜리 책에 상세한 목차를 달아 전체를 다시 훑지 않게 만든 셈이다.",
      "search": [
        "코드베이스 인덱싱",
        "코드베이스 색인"
      ]
    },
    {
      "slug": "rfm",
      "research": {
        "url": "/research/robots-cant-read-the-internet",
        "label": "Robots Can't Read the Internet",
        "label_ko": "로봇은 인터넷을 읽을 수 없다"
      },
      "term": "Robot Foundation Model (RFM)",
      "term_ko": "로봇 기반 모델",
      "aliases": [
        "Robot Foundation Model",
        "RFM"
      ],
      "aliases_ko": [
        "로봇 파운데이션 모델",
        "RFM"
      ],
      "category": "Robotics",
      "difficulty": 2,
      "hover": "A general-purpose AI model that takes a spoken command and camera view and outputs a robot’s actions. The robotics answer to GPT.",
      "hover_ko": "여러 로봇 작업에 활용할 수 있도록 다양한 데이터를 학습하고 지시와 환경 정보를 행동으로 연결하는 모델이다.",
      "infographic": "\"clear the table\" + camera feed  ->  [ RFM ]  ->  how to move each joint",
      "body": [
        "A robot foundation model is a single policy model pre-trained on large amounts of vision-language-action data. It takes a natural-language instruction, a camera image, and the robot’s joint state, and outputs how the robot should move. Just as an LLM found general capability in text, an RFM tries to find general capability in robot action.",
        "The term spread after Covariant unveiled RFM-1 in 2024, and became common as NVIDIA shipped GR00T and Physical Intelligence shipped the π series. The central claim is that one model can drive many tasks and, increasingly, many robot bodies."
      ],
      "body_ko": [
        "RFM은 영상과 언어, 행동 데이터로 미리 학습한 모델 하나다. 자연어 지시와 카메라 영상, 로봇 관절 상태를 받아 움직임을 내놓는다. LLM이 텍스트 하나로 여러 일을 하듯, RFM은 로봇 행동 하나로 여러 작업을 노린다.",
        "Covariant가 2024년 RFM-1을 공개하면서 이름이 퍼졌다. NVIDIA의 GR00T와 Physical Intelligence의 π 시리즈가 나오며 흔한 말이 됐다. 핵심 주장은 모델 하나가 여러 작업을 맡고, 점점 더 여러 로봇 몸까지 움직인다는 데 있다."
      ],
      "analogy": "One driver’s license that lets you operate many different vehicles, instead of a separate manual for each machine.",
      "analogy_ko": "기계마다 매뉴얼을 따로 두지 않고 여러 차량을 몰 수 있는 운전면허 하나와 같다.",
      "search": [
        "Robot Foundation Model (RFM)",
        "로봇 기반 모델"
      ]
    },
    {
      "slug": "vla",
      "research": {
        "url": "/research/robots-cant-read-the-internet",
        "label": "Robots Can't Read the Internet",
        "label_ko": "로봇은 인터넷을 읽을 수 없다"
      },
      "term": "Vision-Language-Action (VLA)",
      "term_ko": "시각·언어·행동 모델",
      "aliases": [
        "Vision-Language-Action",
        "VLA"
      ],
      "aliases_ko": [
        "VLA"
      ],
      "category": "Robotics",
      "difficulty": 3,
      "hover": "A model that turns camera images and words into tokens, feeds them to one network, and decodes actions directly.",
      "hover_ko": "시각 정보와 언어 지시를 함께 처리해 로봇의 행동을 생성하는 모델 계열이다.",
      "infographic": "[camera image] + [instruction]  ->  tokenize  ->  [ Transformer ]  ->  [action tokens]",
      "body": [
        "A VLA is a single policy that fuses vision and language into one token sequence and decodes actions from it. Much as an LLM handles text as tokens, a VLA handles a robot’s see-hear-move loop inside one model. Google RT-2, Figure Helix, and OpenVLA are representative.",
        "The appeal is simplicity and transfer: one architecture, trained once, that can in principle be pointed at new tasks and new robots. It is the closest robotics analogue to the LLM recipe."
      ],
      "body_ko": [
        "VLA는 영상(Vision)과 언어(Language)를 토큰으로 바꿔 한 모델에 넣고, 행동(Action)을 바로 뽑아낸다. LLM이 텍스트를 토큰으로 다루듯 로봇의 보고 듣고 움직이는 과정을 한 모델에서 처리한다. Google RT-2, Figure Helix, OpenVLA가 대표 사례다.",
        "단순하고 옮겨 쓰기 쉽다는 점이 매력이다. 한 번 학습하면 새 작업과 새 로봇에도 쓸 수 있다. 로보틱스에서 LLM 방식에 가장 가깝다."
      ],
      "analogy": "One universal translator that reads a scene, hears the request, and speaks back in the language of motion.",
      "analogy_ko": "장면을 읽고 요청을 들은 뒤 움직임의 언어로 답하는 만능 통역기와 같다.",
      "search": [
        "Vision-Language-Action (VLA)",
        "시각·언어·행동 모델"
      ]
    },
    {
      "slug": "diffusion-policy",
      "research": {
        "url": "/research/robots-cant-read-the-internet",
        "label": "Robots Can't Read the Internet",
        "label_ko": "로봇은 인터넷을 읽을 수 없다"
      },
      "term": "Diffusion Policy",
      "term_ko": "확산 기반 행동 정책",
      "aliases": [
        "Diffusion Policy"
      ],
      "aliases_ko": [
        "Diffusion Policy"
      ],
      "category": "Robotics",
      "difficulty": 3,
      "hover": "Borrows the technique behind image generators to shape a robot’s motion out of noise, step by step.",
      "hover_ko": "확산 모델의 반복적인 잡음 제거 방식을 활용해 로봇이 실행할 행동을 생성하는 정책이다.",
      "infographic": "random noise -> refine -> refine -> smooth action trajectory",
      "body": [
        "Diffusion Policy applies the diffusion models used in image generation to robot action. Instead of fixing a single action, it learns a distribution over possible actions, so the same situation can produce several natural motions. That makes it strong for fine, varied manipulation.",
        "The approach originated at Toyota Research Institute, and Physical Intelligence’s π0 is in this family. It is one of the two dominant recipes for RFMs alongside VLAs."
      ],
      "body_ko": [
        "Diffusion Policy는 이미지 생성에 쓰는 확산 모델을 로봇 행동에 적용한다. 행동을 하나로 고정하지 않고 가능한 행동의 분포를 배운다. 같은 상황에서도 자연스러운 동작을 여럿 표현할 수 있어 미세하고 다양한 조작에 강하다.",
        "Toyota Research Institute에서 시작했고 Physical Intelligence의 π0가 이 방식이다. VLA와 함께 RFM을 만드는 두 가지 큰 방식 중 하나다."
      ],
      "analogy": "A sculptor starting from a rough block and refining until a smooth figure emerges.",
      "analogy_ko": "거친 돌덩이를 다듬어 매끄러운 형상을 드러내는 조각가와 같다.",
      "search": [
        "Diffusion Policy",
        "확산 기반 행동 정책"
      ]
    },
    {
      "slug": "hierarchical",
      "research": {
        "url": "/research/robots-cant-read-the-internet",
        "label": "Robots Can't Read the Internet",
        "label_ko": "로봇은 인터넷을 읽을 수 없다"
      },
      "term": "Hierarchical Architecture (System 1 / 2)",
      "term_ko": "계층형 구조",
      "aliases": [
        "hierarchical architecture",
        "System 1",
        "System 2"
      ],
      "aliases_ko": [
        "System 1",
        "System 2"
      ],
      "category": "Robotics",
      "difficulty": 3,
      "hover": "Splits a slow thinking brain (reasoning) from a fast moving brain (motor control).",
      "hover_ko": "상위 단계가 계획을 세우고 하위 단계가 빠른 제어를 수행하는 등 서로 다른 역할의 모델을 구성하는 방식이다.",
      "infographic": "System 2 (slow): what to do, reasoning  - VLM\n        |\nSystem 1 (fast): how to move, motor control",
      "body": [
        "A hierarchical architecture borrows from the human split between fast intuition (System 1) and slow deliberation (System 2). An upper model looks at the scene and instruction and slowly reasons about what to do; a lower policy takes that plan and controls the joints quickly. Figure’s Helix and NVIDIA GR00T use this design.",
        "The split exists because reasoning and real-time control run at very different speeds. Keeping them in separate loops lets each run at the rate it needs."
      ],
      "body_ko": [
        "Hierarchical Architecture는 빠른 직관(System 1)과 느린 사고(System 2)를 나누는 사람 머릿속 구분을 빌려 왔다. 위쪽 모델은 장면과 지시를 보고 할 일을 천천히 따진다. 아래쪽 모델은 그 계획을 받아 관절을 빠르게 움직인다. Figure의 Helix와 NVIDIA GR00T가 이 방식을 쓴다.",
        "추론과 실시간 제어는 도는 속도가 크게 달라서 나눈다. 루프를 따로 두면 각자 필요한 주기로 돌릴 수 있다."
      ],
      "analogy": "A driver deciding the route while reflexes handle the steering, moment to moment.",
      "analogy_ko": "운전자가 경로를 정하는 동안 반사신경이 순간순간 핸들을 맡는 모습이다.",
      "search": [
        "Hierarchical Architecture (System 1 / 2)",
        "계층형 구조"
      ]
    },
    {
      "slug": "world-model",
      "research": {
        "url": "/research/robots-cant-read-the-internet",
        "label": "Robots Can't Read the Internet",
        "label_ko": "로봇은 인터넷을 읽을 수 없다"
      },
      "term": "World Model",
      "term_ko": "환경의 변화 예측",
      "aliases": [
        "world model"
      ],
      "aliases_ko": [
        "월드 모델"
      ],
      "category": "Robotics",
      "difficulty": 3,
      "hover": "Before learning actions, the model first learns how the world behaves, then plans on top of it.",
      "hover_ko": "환경이 어떤 상태인지, 행동에 따라 다음 상태가 어떻게 바뀔지 학습해 계획 수립에 활용하는 모델이다.",
      "infographic": "learn \"push the cup -> it rolls -> it falls\"  first, then plan the action",
      "body": [
        "A world model first learns the physics and cause-and-effect of an environment (push it and it rolls), then fine-tunes an action policy on top. Because it can predict outcomes in a mental simulation without acting them out, it is more data-efficient. World Labs and DeepMind Genie point in this direction.",
        "For robotics, where real data is scarce and expensive, a model that can imagine consequences is an appealing way to stretch limited experience further."
      ],
      "body_ko": [
        "World Model은 세상이 어떻게 움직이는지 먼저 배운다. 밀면 굴러간다는 식이다. 그다음 행동을 가르친다. 직접 해 보지 않고 머릿속으로 결과를 그려 볼 수 있어 데이터가 적게 든다. World Labs와 DeepMind Genie가 이 방향을 본다.",
        "로봇 데이터는 부족하고 비싸다. 결과를 미리 그려 볼 수 있으면 적은 경험으로도 더 멀리 갈 수 있다."
      ],
      "analogy": "Rehearsing a move in your head before you make it on the board.",
      "analogy_ko": "판에 두기 전에 머릿속으로 수를 미리 둬 보는 셈이다.",
      "search": [
        "World Model",
        "환경의 변화 예측"
      ]
    },
    {
      "slug": "teleoperation",
      "research": {
        "url": "/research/robots-cant-read-the-internet",
        "label": "Robots Can't Read the Internet",
        "label_ko": "로봇은 인터넷을 읽을 수 없다"
      },
      "term": "Teleoperation Demonstration",
      "term_ko": "원격 조작 시범 데이터",
      "aliases": [
        "teleoperated demonstration",
        "teleoperation"
      ],
      "aliases_ko": [
        "텔레오퍼레이션"
      ],
      "category": "Data",
      "difficulty": 2,
      "hover": "A person remotely puppeteers a robot to show the correct action, one demonstration at a time. The most expensive data.",
      "hover_ko": "사람이 로봇을 원격 조작하며 작업을 시연하고, 관측값과 행동을 학습 데이터로 기록하는 방식이다.",
      "infographic": "person drives robot arm  ->  record the motion  ->  the model’s training label",
      "body": [
        "Teleoperation demonstration is when a person directly controls a robot to perform a task, and the resulting trajectory becomes training data. It is the most accurate source, but a human has to make each one, so it is the slowest and most expensive.",
        "This is the root reason robot data is scarce. Unlike text that simply accumulated on the internet, action data has to be manufactured by hand, which is why the whole field is data-starved."
      ],
      "body_ko": [
        "텔레오퍼레이션 시연에서는 사람이 로봇을 직접 조종해 작업을 해 보인다. 그 궤적이 학습 데이터가 된다. 가장 정확하지만 사람이 일일이 만들어야 해서 가장 느리고 비싸다.",
        "로봇 데이터가 부족한 근본 이유다. 인터넷에 저절로 쌓인 텍스트와 달리 행동 데이터는 손으로 만들어야 한다. 분야 전체가 데이터에 굶주린 이유다."
      ],
      "analogy": "Teaching someone to cook by holding their hands and guiding every motion, dish by dish.",
      "analogy_ko": "손을 잡고 동작 하나하나를 이끌며 요리를 가르치는 모습이다.",
      "search": [
        "Teleoperation (원격 조종으로 보여 주기)",
        "원격 조작 시범 데이터"
      ]
    },
    {
      "slug": "trajectory",
      "research": {
        "url": "/research/robots-cant-read-the-internet",
        "label": "Robots Can't Read the Internet",
        "label_ko": "로봇은 인터넷을 읽을 수 없다"
      },
      "term": "Trajectory / RT-X",
      "term_ko": "행동 궤적 / RT-X",
      "aliases": [
        "trajectories",
        "trajectory",
        "RT-X"
      ],
      "aliases_ko": [
        "trajectory",
        "RT-X"
      ],
      "category": "Data",
      "difficulty": 2,
      "hover": "A trajectory is one full start-to-finish recording of a task. RT-X is the flagship public dataset of them.",
      "hover_ko": "로봇의 관측과 행동이 시간 순서대로 기록된 자료가 행동 궤적이다. RT-X는 여러 로봇의 데이터를 활용한 대표 연구 계열이다.",
      "infographic": "LLM training:  trillions of tokens\nRFM training:  RT-X ~1M trajectories, π0 ~10k hours   <- 6-7 orders short",
      "body": [
        "A trajectory is one complete record of a robot performing a task from start to finish. RT-X is a well-known public dataset that pools trajectories from many labs, on the order of one million. Next to the trillions of tokens an LLM consumes, robot data is orders of magnitude smaller.",
        "This scale gap is the single biggest bottleneck for RFMs, and the reason data, not model architecture, is where the durable advantage sits."
      ],
      "body_ko": [
        "Trajectory는 로봇이 작업 하나를 처음부터 끝까지 해낸 기록 한 묶음이다. RT-X는 여러 연구실의 trajectory를 합친 대표 공개 데이터셋으로 100만 건 수준이다. 수조 토큰을 먹는 LLM과 견주면 로봇 데이터는 자릿수부터 한참 모자란다.",
        "이 규모 격차가 RFM의 가장 큰 병목이다. 오래가는 우위가 모델 아키텍처보다 데이터에 있는 이유이기도 하다."
      ],
      "analogy": "A million home videos of one chore versus the entire written internet. The robot got the small pile.",
      "analogy_ko": "집안일 하나를 찍은 영상 100만 개와 인터넷에 쌓인 글 전체를 견주는 셈이라 로봇 쪽 몫이 훨씬 작다.",
      "search": [
        "Trajectory / RT-X",
        "행동 궤적 / RT-X"
      ]
    },
    {
      "slug": "sim2real",
      "research": {
        "url": "/research/robots-cant-read-the-internet",
        "label": "Robots Can't Read the Internet",
        "label_ko": "로봇은 인터넷을 읽을 수 없다"
      },
      "term": "Sim2Real Gap",
      "term_ko": "시뮬레이션과 현실의 차이",
      "aliases": [
        "Sim2Real gap",
        "Sim2Real"
      ],
      "aliases_ko": [
        "Sim2Real"
      ],
      "category": "Data",
      "difficulty": 3,
      "hover": "A robot that excelled in simulation drops in performance once it faces the real world.",
      "hover_ko": "시뮬레이션에서 학습한 정책이 실제 장비나 환경의 차이로 인해 같은 성능을 내지 못하는 문제다.",
      "infographic": "in simulation:  100 (friction, light, noise all perfect)\nin reality:      70 (full of unforeseen variables)\n        closing this is Sim2Real",
      "body": [
        "Simulation can mass-produce data cheaply, but a virtual environment never perfectly reproduces real friction, lighting, and sensor noise. So a policy trained in sim does not transfer cleanly and loses performance in the real world. Narrowing that loss is called Sim2Real, and it is one of the four hard problems of RFMs.",
        "It matters commercially because simulation is the only obvious way to escape the data bottleneck at scale, and the gap is the toll you pay to use that cheap data."
      ],
      "body_ko": [
        "시뮬레이션에서는 데이터를 싸게 대량으로 만들 수 있다. 하지만 가상 환경이 실제 마찰과 조명, 센서 노이즈까지 완벽히 흉내 내지는 못한다. 시뮬에서 배운 행동이 현실에서는 그대로 통하지 않는다. 이 차이를 줄이는 일이 Sim2Real이고, RFM의 큰 난제 네 가지 중 하나다.",
        "데이터 병목을 대규모로 벗어날 길은 사실상 시뮬레이션뿐이라 상업적으로도 중요하다. 값싼 데이터를 쓰는 대가로 치르는 통행료가 이 갭이다."
      ],
      "analogy": "Acing every practice on a flight simulator, then feeling the real plane buck in a crosswind.",
      "analogy_ko": "비행 시뮬레이터에서는 만점을 받다가 실제 비행기가 옆바람에 흔들리는 순간을 처음 겪는 모습이다.",
      "search": [
        "Sim2Real Gap",
        "시뮬레이션과 현실의 차이"
      ]
    },
    {
      "slug": "embodiment-gap",
      "research": {
        "url": "/research/robots-cant-read-the-internet",
        "label": "Robots Can't Read the Internet",
        "label_ko": "로봇은 인터넷을 읽을 수 없다"
      },
      "term": "Embodiment Gap",
      "term_ko": "로봇 신체 구조의 차이",
      "aliases": [
        "embodiment gap"
      ],
      "aliases_ko": [
        "Embodiment"
      ],
      "category": "Data",
      "difficulty": 3,
      "hover": "A model trained on robot A is hard to move onto robot B with a different arm length or number of fingers.",
      "hover_ko": "팔의 길이, 센서, 관절이나 그리퍼 구조가 다른 로봇 간에 학습된 행동을 그대로 옮기기 어려운 문제다.",
      "infographic": "trained body:  2 arms, 5 fingers\nnew body:      1 arm, a gripper   ->  what it learned no longer fits",
      "body": [
        "The embodiment gap is the problem that arises when a model is moved to a robot whose form differs from the one it trained on. Different joint counts, arm lengths, and hand shapes make the same command produce different results. When model companies stress that one policy runs on any body, they are claiming to have crossed this gap.",
        "It is central to the commoditization argument: if a model truly transfers across bodies, it is by definition tied to no single hardware maker, and its value leaks toward whoever owns the data instead."
      ],
      "body_ko": [
        "Embodiment Gap은 학습한 로봇과 몸이 다른 로봇으로 모델을 옮길 때 생긴다. 관절 수와 팔 길이, 손 모양이 다르면 같은 명령도 다른 결과를 낸다. 모델 회사가 모델 하나로 어떤 몸에서도 돌아간다고 강조하면 이 격차를 넘었다는 주장이다.",
        "모델이 흔해져 차별화가 안 된다는 주장의 핵심이다. 모델이 여러 로봇 몸으로 정말 옮겨 가면 특정 하드웨어 제조사에 묶이지 않는다. 가치는 데이터를 가진 쪽으로 옮겨 간다."
      ],
      "analogy": "Learning to drive a sedan, then being handed the keys to a forklift and a motorcycle.",
      "analogy_ko": "세단으로 운전을 배운 뒤 지게차와 오토바이 열쇠를 건네받는 셈이다.",
      "search": [
        "Embodiment Gap (로봇 몸이 달라서 생기는 문제)",
        "로봇 신체 구조의 차이"
      ]
    },
    {
      "slug": "zero-shot",
      "research": {
        "url": "/research/robots-cant-read-the-internet",
        "label": "Robots Can't Read the Internet",
        "label_ko": "로봇은 인터넷을 읽을 수 없다"
      },
      "term": "Zero-shot Generalization",
      "term_ko": "추가 학습 없는 일반화",
      "aliases": [
        "zero-shot"
      ],
      "aliases_ko": [
        "zero-shot"
      ],
      "category": "Data",
      "difficulty": 2,
      "hover": "Handling a brand-new object or environment with no extra training, right out of the box.",
      "hover_ko": "해당 물체나 환경을 대상으로 별도 학습하지 않고도 주어진 작업을 수행하는 능력이다.",
      "infographic": "never-trained air fryer  ->  still opens and closes it  (zero-shot success)",
      "body": [
        "Zero-shot means handling a situation absent from the training data with no additional training. It is the key indicator of whether a model is genuinely general. Physical Intelligence showed π0.5 cleaning a home it had never seen and π0.7 operating an air fryer it had barely encountered, zero-shot.",
        "In this piece it appears as evidence that model capability is improving and standardizing fast, which is precisely what makes the model layer a commodity."
      ],
      "body_ko": [
        "Zero-shot은 학습 데이터에 없던 상황을 추가 훈련 없이 처리하는 능력이다. 모델이 처음 보는 일도 해내는지 보여 주는 핵심 지표다. Physical Intelligence는 π0.5가 처음 보는 집을 청소하고 π0.7이 거의 본 적 없는 에어프라이어를 조작하는 모습을 zero-shot으로 시연했다.",
        "이 글에서는 모델 성능이 빠르게 좋아지고 서로 비슷해진다는 증거로 쓴다. 모델만으로는 차별화가 안 되는 이유도 거기에 있다."
      ],
      "analogy": "A chef who nails a dish they have never cooked, just from knowing how cooking works.",
      "analogy_ko": "요리 원리를 알아 한 번도 만들어 본 적 없는 요리도 바로 성공시키는 셰프와 같다.",
      "search": [
        "Zero-shot (처음 보는 것도 바로 하기)",
        "추가 학습 없는 일반화"
      ]
    },
    {
      "slug": "fine-tuning-robot",
      "research": {
        "url": "/research/robots-cant-read-the-internet",
        "label": "Robots Can't Read the Internet",
        "label_ko": "로봇은 인터넷을 읽을 수 없다"
      },
      "term": "Fine-tuning",
      "term_ko": "추가 학습을 통한 모델 조정",
      "aliases": [
        "fine-tuning",
        "fine-tune"
      ],
      "aliases_ko": [
        "fine-tuning",
        "파인튜닝"
      ],
      "category": "Data",
      "difficulty": 2,
      "hover": "Taking an already-trained general model and training it a bit more on your own data to fit your task.",
      "hover_ko": "이미 학습된 모델을 특정 작업이나 현장 데이터로 추가 학습시켜 목적에 맞게 조정하는 과정이다.",
      "infographic": "general RFM  +  our factory data  ->  a model tuned to our line",
      "body": [
        "Fine-tuning takes a general model that was pre-trained at great cost and trains it further on a small amount of domain data to fit a specific setting. It is the point where you can differentiate with your own data without building a model from scratch. Carbon Robotics turned this into an edge by fine-tuning a new weed in minutes rather than days.",
        "For the thesis of this piece, fine-tuning on proprietary industrial data is the practical mechanism by which a data moat gets built on top of a rented model."
      ],
      "body_ko": [
        "파인튜닝은 큰돈을 들여 미리 학습한 모델을 내 분야의 적은 데이터로 더 훈련한다. 현장에 맞게 다듬는 작업이다. 모델을 처음부터 만들지 않고 자기 데이터로 차별화할 수 있다. Carbon Robotics는 새 잡초를 며칠이 아니라 몇 분 만에 파인튜닝해 강점으로 만들었다.",
        "이 글에서 파인튜닝은 빌려 온 모델에 내 산업 데이터를 얹어 해자를 만드는 현실적인 방법이다."
      ],
      "analogy": "Hiring a skilled generalist, then training them for a week on how your specific shop runs.",
      "analogy_ko": "실력 있는 제너럴리스트를 뽑아 우리 가게 돌아가는 법을 일주일 동안 가르치는 셈이다.",
      "search": [
        "Fine-tuning (파인튜닝)",
        "추가 학습을 통한 모델 조정"
      ]
    },
    {
      "slug": "proprioception",
      "research": {
        "url": "/research/robots-cant-read-the-internet",
        "label": "Robots Can't Read the Internet",
        "label_ko": "로봇은 인터넷을 읽을 수 없다"
      },
      "term": "Proprioception / End-effector",
      "term_ko": "고유감각 / 말단 장치",
      "aliases": [
        "proprioception",
        "end-effector"
      ],
      "aliases_ko": [
        "proprioception",
        "end-effector"
      ],
      "category": "Hardware",
      "difficulty": 3,
      "hover": "Proprioception is a robot sensing its own joint positions. The end-effector is the hand or gripper at the arm’s tip.",
      "hover_ko": "고유감각은 로봇이 관절 위치나 움직임 등 자신의 상태를 파악하는 감각이다. End-effector는 팔 끝에서 작업을 수행하는 장치다.",
      "infographic": "proprioception: \"my elbow is bent at 90 degrees\"  (sense of own body)\nend-effector:   the hand/gripper/tool at the very tip  (what touches things)",
      "body": [
        "Proprioception is a robot’s sense of its own joint state, the way you know where your arm is with your eyes closed. It is one of the inputs an RFM reads. The end-effector is the part at the tip of the arm that actually contacts objects: a hand, a gripper, or a specialized tool.",
        "These are the plumbing terms behind the RFM input-output loop: joint state and camera in, joint torques and end-effector motion out."
      ],
      "body_ko": [
        "Proprioception은 눈을 감고도 팔 위치를 아는 감각과 닮았다. 로봇이 자기 관절 상태를 알아차리는 감각이며 RFM 입력 중 하나다. End-effector는 팔 끝에서 물건에 실제로 닿는 부분이다. 손이나 집게, 특수 도구가 될 수 있다.",
        "RFM 입출력 루프를 설명할 때 쓰는 기본 용어다. 관절 상태와 카메라 영상이 들어가고 관절 토크와 엔드이펙터 움직임이 나온다."
      ],
      "analogy": "Knowing where your hand is without looking, and the fingertips that finally grip the cup.",
      "analogy_ko": "보지 않고도 손 위치를 아는 감각과 마침내 컵을 쥐는 손끝을 함께 떠올리면 된다.",
      "search": [
        "Proprioception / End-effector",
        "고유감각 / 말단 장치"
      ]
    },
    {
      "slug": "saas",
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "term": "SaaS",
      "term_ko": "서비스형 소프트웨어",
      "aliases": [
        "SaaS"
      ],
      "aliases_ko": [
        "SaaS"
      ],
      "category": "Business",
      "difficulty": 1,
      "hover": "Software you rent by subscription over the internet instead of buying and installing once.",
      "hover_ko": "소프트웨어를 설치형 제품으로 판매하는 대신 온라인 서비스로 제공하는 방식이다. 구독이나 사용량에 따라 과금하는 경우가 많다.",
      "infographic": "old way: buy a box, install it, own it\nSaaS:    rent access monthly, it lives on their servers",
      "body": [
        "SaaS stands for software as a service. Instead of buying a program and running it on your own computers, you pay a recurring subscription and use it through a browser, while the vendor runs it on their servers.",
        "The subscription matters more than the technology. It turned software revenue into something that repeats every year, which made companies predictable, financeable, and valuable in a way one-time license sales never were."
      ],
      "body_ko": [
        "SaaS는 소프트웨어를 구독으로 파는 방식이다. 프로그램을 사서 내 컴퓨터에 설치하지 않는다. 정기 구독료를 내고 브라우저로 쓰며 실행은 벤더 서버에서 맡는다.",
        "기술보다 구독이 중요하다. 매출이 매년 반복되니 기업 실적을 예측하기 쉬워지고 자금도 조달하기 쉬워지며 가치도 커졌다. 일회성 라이선스 판매 시절에는 없던 일이다."
      ],
      "analogy": "Renting an apartment with utilities included instead of buying a house and maintaining it yourself.",
      "analogy_ko": "집을 사서 직접 관리하지 않고 관리비가 포함된 집을 빌려 사는 셈이다.",
      "search": [
        "SaaS",
        "서비스형 소프트웨어"
      ]
    },
    {
      "slug": "gross-margin",
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "term": "Gross Margin",
      "term_ko": "매출총이익률",
      "aliases": [
        "gross margins",
        "gross margin"
      ],
      "aliases_ko": [
        "매출총이익률"
      ],
      "category": "Business",
      "difficulty": 2,
      "hover": "Of each dollar of revenue, how much is left after the direct cost of delivering the product.",
      "hover_ko": "매출에서 매출원가를 뺀 매출총이익을 매출로 나눈 비율이다. 제품·서비스 제공 원가를 제하고 얼마나 남는지 보여 준다.",
      "infographic": "revenue $100 - direct cost $10 = $90 left -> 90% gross margin\nrevenue $100 - direct cost $50 = $50 left -> 50% gross margin",
      "body": [
        "Gross margin is revenue minus the direct cost of delivering the product, divided by revenue. It does not include salaries for sales, marketing, or building new features. It only asks: what does it cost to serve the customers you already have?",
        "Classic software had gross margins of 80 to 90 percent because serving one more customer cost almost nothing. AI products pay for compute on every request, so their margins land far lower. That gap is the subject of this piece."
      ],
      "body_ko": [
        "매출총이익률은 매출에서 제품 제공에 드는 직접 비용을 빼고 매출로 나눈 값이다. 영업과 마케팅, 새 기능 개발 인건비는 넣지 않는다. 이미 있는 고객에게 제품을 주는 데 얼마 드는지만 본다.",
        "고전적인 소프트웨어는 고객이 한 명 늘어도 비용이 거의 들지 않아 매출총이익률이 80~90%였다. AI 제품은 요청마다 컴퓨트 비용을 내니 훨씬 낮다. 이 글은 그 간격을 다룬다."
      ],
      "analogy": "A bakery that keeps 90 cents of every dollar after flour and ovens, versus one that keeps 50.",
      "analogy_ko": "밀가루와 오븐 비용을 빼고 1달러 중 90센트가 남는 빵집과 50센트만 남는 빵집의 차이다.",
      "search": [
        "매출총이익률"
      ]
    },
    {
      "slug": "marginal-cost",
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "term": "Marginal Cost",
      "term_ko": "한계비용",
      "aliases": [
        "marginal cost"
      ],
      "aliases_ko": [
        "한계비용"
      ],
      "category": "Business",
      "difficulty": 2,
      "hover": "What it costs to serve one additional customer or one additional request.",
      "hover_ko": "제품 한 단위나 서비스 요청 한 건을 추가로 제공할 때 늘어나는 비용이다.",
      "infographic": "one more software user:   ~$0\none more AI request:      real compute, billed every time",
      "body": [
        "Marginal cost is the cost of one more unit: one more customer, one more request, one more ticket resolved. It ignores everything already spent building the product and asks only what the next unit adds.",
        "Software was famous for near-zero marginal cost, which is why it scaled so profitably. AI breaks that: every additional request burns metered compute, so the next unit always costs something."
      ],
      "body_ko": [
        "한계비용은 한 단위가 더 늘 때 드는 비용이다. 고객 한 명, 요청 하나, 해결되는 티켓 하나가 단위다. 제품을 만드는 데 이미 쓴 돈은 빼고 다음 단위가 더하는 비용만 본다.",
        "소프트웨어는 한계비용이 거의 0이라 규모가 커질수록 수익성이 좋아졌다. AI는 다르다. 요청이 늘 때마다 계량되는 컴퓨트를 태우니 다음 단위에도 늘 비용이 든다."
      ],
      "analogy": "One more person watching a recorded video costs nothing; one more person at a live class needs a chair, a teacher, and time.",
      "analogy_ko": "녹화 영상을 한 명이 더 보는 데는 비용이 없지만 실시간 수업에 한 명이 더 오면 의자와 선생님과 시간이 필요하다.",
      "search": [
        "한계비용"
      ]
    },
    {
      "slug": "multi-tenancy",
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "term": "Multi-tenancy",
      "term_ko": "멀티테넌시",
      "aliases": [
        "multi-tenancy"
      ],
      "aliases_ko": [
        "멀티테넌시"
      ],
      "category": "Business",
      "difficulty": 2,
      "hover": "One shared copy of the software serves every customer at once, instead of a separate copy each.",
      "hover_ko": "여러 고객이 동일한 소프트웨어 인프라를 공유하되 각 고객의 데이터와 권한은 분리하는 구조다.",
      "infographic": "before: [copy][copy][copy]  one per customer\nSaaS:   [ one shared system ] -> every customer",
      "body": [
        "Multi-tenancy means a single codebase and a single infrastructure serve all customers simultaneously, with their data kept separate inside it. It is the technical essence of SaaS.",
        "Earlier hosted software gave each customer their own copy, so costs never fell with scale. Sharing one system is what made serving the next customer nearly free."
      ],
      "body_ko": [
        "멀티테넌시에서는 코드베이스 하나와 인프라 하나가 모든 고객을 한꺼번에 받는다. 데이터만 안에서 나눠 둔다. SaaS가 기술적으로 돌아가는 핵심 방식이다.",
        "예전 호스팅 소프트웨어는 고객마다 사본을 줘서 규모가 커져도 비용이 줄지 않았다. 시스템을 하나로 공유하자 고객 한 명이 더 늘어도 비용이 거의 들지 않게 됐다."
      ],
      "analogy": "An apartment building with shared plumbing and elevators, instead of a separate house built for every tenant.",
      "analogy_ko": "세입자마다 집을 따로 짓지 않고 배관과 엘리베이터를 공유하는 아파트와 같다.",
      "search": [
        "멀티테넌시"
      ]
    },
    {
      "slug": "arr",
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "term": "ARR",
      "term_ko": "연간 반복매출",
      "aliases": [
        "ARR"
      ],
      "aliases_ko": [
        "ARR"
      ],
      "category": "Business",
      "difficulty": 2,
      "hover": "Annual recurring revenue: subscription revenue expressed as a yearly run rate.",
      "hover_ko": "반복적인 계약 매출을 연간 기준으로 환산한 지표다. 실제 인식매출이나 회사가 제시하는 매출 Run Rate와 구분해야 한다.",
      "infographic": "$10,000/month in subscriptions -> $120,000 ARR",
      "body": [
        "ARR, annual recurring revenue, takes recurring subscription revenue and expresses it as a yearly figure. A company collecting $10,000 a month in subscriptions has $120,000 of ARR.",
        "Investors loved ARR because it looked like locked-in revenue. When much of that revenue is usage-based rather than fixed subscription, ARR becomes closer to a forecast than a promise."
      ],
      "body_ko": [
        "ARR은 연간 반복 매출이다. 반복되는 구독 매출을 1년 단위 수치로 바꾼 값이다. 월 1만 달러를 구독 매출로 걷는 회사의 ARR은 12만 달러다.",
        "투자자는 ARR을 확정된 매출처럼 봐서 좋아했다. 매출 상당 부분이 고정 구독이 아니라 사용량에 따라 움직이면 ARR은 약속보다 예측에 가까워진다."
      ],
      "analogy": "A salary quoted yearly even though it arrives monthly, except usage-based ARR is a salary that changes with overtime.",
      "analogy_ko": "월급을 연봉으로 말하는 셈인데 사용량 기반 ARR은 야근에 따라 달라지는 연봉과 같다.",
      "search": [
        "ARR (연간 반복 매출)",
        "연간 반복매출"
      ]
    },
    {
      "slug": "seat-pricing",
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "term": "Seat Pricing",
      "term_ko": "사용자 좌석 수 기반 과금",
      "aliases": [
        "seat pricing"
      ],
      "aliases_ko": [
        "사용자 수 기준 과금"
      ],
      "category": "Business",
      "difficulty": 1,
      "hover": "Charging a flat fee per person who uses the software, per month.",
      "hover_ko": "소프트웨어를 이용할 수 있는 사용자 좌석 수를 기준으로 요금을 정하는 방식이다.",
      "infographic": "100 employees x $20/seat = $2,000/month\nagent replaces 30 people -> 70 seats -> revenue falls",
      "body": [
        "Seat pricing charges per named user. It assumes the number of people using the tool tracks the value delivered, so revenue grows as the customer hires.",
        "AI agents invert that assumption: if software does the work, fewer people need seats, and the vendor earns less precisely when the product works best."
      ],
      "body_ko": [
        "사용자 수 기준 과금은 쓰는 사람 한 명당 돈을 받는다. 시트 수만큼 가치가 생긴다고 본다. 고객이 사람을 더 뽑으면 매출도 는다.",
        "AI 에이전트는 이 가정을 뒤집는다. 소프트웨어가 일을 맡으면 시트가 필요한 사람이 줄고 제품이 가장 잘 작동할 때 벤더 매출이 오히려 준다."
      ],
      "analogy": "Charging per chair in a restaurant that just learned to serve takeout to the whole city.",
      "analogy_ko": "도시 전체에 배달을 시작한 식당이 여전히 의자 수로만 돈을 받는 셈이다.",
      "search": [
        "사용자 수 기준 과금",
        "사용자 좌석 수 기반 과금"
      ]
    },
    {
      "slug": "outcome-pricing",
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "term": "Outcome Pricing",
      "term_ko": "성과 기반 과금",
      "aliases": [
        "outcome pricing"
      ],
      "aliases_ko": [
        "성과 기반 과금"
      ],
      "category": "Business",
      "difficulty": 2,
      "hover": "Charging per finished result, like a resolved ticket, instead of per user or per use.",
      "hover_ko": "사용자 수나 호출 횟수보다 처리된 작업이나 합의한 결과를 기준으로 요금을 부과하는 방식이다.",
      "infographic": "per seat:    pay whether it works or not\nper outcome: pay $0.99 when a ticket is resolved",
      "body": [
        "Outcome pricing charges for a completed result: a resolved support ticket, a booked meeting, a processed claim. If the result does not happen, the customer does not pay.",
        "It aligns price with value, but both sides must agree on what counts as success, and the vendor still pays the compute cost of failed attempts."
      ],
      "body_ko": [
        "성과 기반 과금은 끝난 결과에 돈을 받는다. 해결된 고객 지원 티켓, 잡힌 미팅, 처리된 청구가 그렇다. 결과가 나오지 않으면 고객은 내지 않는다.",
        "가격과 가치가 맞아떨어진다. 다만 무엇을 성공으로 볼지 양쪽이 합의해야 하고 실패한 시도에 든 컴퓨트 비용은 벤더가 낸다."
      ],
      "analogy": "Paying a locksmith only when the door opens, not by the hour spent trying.",
      "analogy_ko": "열쇠공에게 시도한 시간이 아니라 문이 열렸을 때만 돈을 내는 셈이다.",
      "search": [
        "성과 기반 과금"
      ]
    },
    {
      "slug": "tam",
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "term": "TAM",
      "term_ko": "전체 잠재 시장 규모",
      "aliases": [
        "TAM"
      ],
      "aliases_ko": [
        "TAM"
      ],
      "category": "Business",
      "difficulty": 2,
      "hover": "Total addressable market: the total revenue available if a company captured its whole market.",
      "hover_ko": "정의한 시장 전체를 대상으로 공급할 수 있다고 가정했을 때의 연간 잠재 매출 기회를 추정한 값이다.",
      "infographic": "software budget TAM:   what companies spend on tools\npayroll budget TAM:    what companies spend on people",
      "body": [
        "TAM is the total addressable market, the revenue pool a company could capture if it won everything. It is a ceiling, not a forecast.",
        "AI companies often claim payroll-sized TAMs because they replace work rather than tools. The catch is that budgets do not open on size alone; accountability for wrong outputs has to be settled first."
      ],
      "body_ko": [
        "TAM은 전체 시장 규모다. 회사가 전부 이겼을 때 잡을 수 있는 매출이다. 예측이 아니라 상한이다.",
        "AI 기업은 도구가 아니라 일을 대신한다며 인건비만큼 큰 TAM을 내세우곤 한다. 예산은 시장이 크다고 바로 열리지 않는다. 틀린 결과물에 누가 책임지는지 먼저 정해야 한다."
      ],
      "analogy": "The size of the whole ocean, quoted by someone who still needs a boat, a crew, and permission to fish.",
      "analogy_ko": "배와 선원, 낚시 허가가 아직 필요한 사람이 바다 전체 크기를 말하는 셈이다.",
      "search": [
        "TAM (전체 시장 규모)",
        "전체 잠재 시장 규모"
      ]
    },
    {
      "slug": "services-as-software",
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "term": "Services-as-Software",
      "term_ko": "소프트웨어를 통한 서비스 제공",
      "aliases": [
        "services-as-software"
      ],
      "aliases_ko": [
        "Services-as-Software"
      ],
      "category": "Business",
      "difficulty": 2,
      "hover": "Selling the finished work itself, priced against labor, instead of selling a tool humans operate.",
      "hover_ko": "소프트웨어 이용권만 판매하는 대신 기술을 활용해 특정 업무나 서비스의 결과를 제공하는 사업 모델이다.",
      "infographic": "SaaS:                rent the tool, your team does the work\nservices-as-software: buy the work, their agent does it",
      "body": [
        "Services-as-software flips SaaS: instead of renting software for your team to operate, you buy the completed work, priced against the human labor or outsourcing it replaces.",
        "The market is far larger, but the vendor inherits service-like costs: human review, exception handling, and accountability when the output is wrong."
      ],
      "body_ko": [
        "Services-as-Software는 소프트웨어를 빌려주는 게 아니라 끝난 일을 파는 방식이다. 팀이 쓸 도구를 사는 게 아니라 완료된 일을 산다. 가격은 대신하는 인건비나 외주 비용과 견준다.",
        "시장은 훨씬 크지만 벤더가 서비스 비용까지 떠안는다. 사람 검토와 예외 처리, 결과물이 틀렸을 때의 책임이다."
      ],
      "analogy": "Buying clean laundry by the bag instead of renting a washing machine.",
      "analogy_ko": "세탁기를 빌리지 않고 깨끗한 빨래를 봉지 단위로 사는 셈이다.",
      "search": [
        "Services-as-Software",
        "소프트웨어를 통한 서비스 제공"
      ]
    },
    {
      "slug": "forward-deployed-engineer",
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "term": "Forward Deployed Engineer (FDE)",
      "term_ko": "고객 현장 투입 엔지니어",
      "aliases": [
        "forward deployed engineers"
      ],
      "aliases_ko": [
        "FDE"
      ],
      "category": "Business",
      "difficulty": 2,
      "hover": "An engineer embedded inside the customer to integrate and customize the product on site.",
      "hover_ko": "고객 현장에서 실제 업무를 파악하고 제품의 연동과 배치를 지원하는 엔지니어다.",
      "infographic": "normal SaaS: ship product, customer configures it\nFDE model:   engineer sits with customer, builds the last mile",
      "body": [
        "A forward deployed engineer works embedded with a customer, integrating the product into messy real systems and customizing it to their workflow. Palantir popularized the model; AI startups adopted it widely.",
        "FDEs break adoption friction that pure software cannot, but they are expensive humans, so a company leaning on them starts to carry a services cost structure."
      ],
      "body_ko": [
        "FDE는 고객사에 직접 들어가 일하는 엔지니어다. 지저분한 실제 시스템에 제품을 연결하고 워크플로에 맞게 다듬는다. Palantir가 이 방식을 널리 알렸고 AI 스타트업이 많이 받아들였다.",
        "FDE는 소프트웨어만으로는 넘기 어려운 도입의 걸림돌을 없앤다. 다만 비싼 사람이라 여기에 기대는 회사는 서비스 비용까지 떠안는다."
      ],
      "analogy": "A chef who moves into your kitchen for a month instead of just selling you a cookbook.",
      "analogy_ko": "요리책만 팔지 않고 한 달 동안 고객 주방에 들어와 사는 셰프와 같다.",
      "search": [
        "FDE (고객사에 직접 들어가 일하는 엔지니어)",
        "고객 현장 투입 엔지니어"
      ]
    },
    {
      "slug": "system-of-record",
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "term": "System of Record",
      "term_ko": "기준 데이터 시스템",
      "aliases": [
        "system of record"
      ],
      "aliases_ko": [
        "시스템 오브 레코드"
      ],
      "category": "Business",
      "difficulty": 2,
      "hover": "The authoritative database where a company’s core data lives, like its CRM or ledger.",
      "hover_ko": "CRM이나 회계 원장처럼 업무에 필요한 공식 기록을 저장하고 관리하는 시스템이다.",
      "infographic": "tools come and go -> the system of record stays\nwhoever holds the data can attach the AI",
      "body": [
        "A system of record is the source of truth for a kind of data: the CRM for customers, the ledger for money, the medical record for patients. Other tools read from it and write back to it.",
        "In the AI era it is a powerful position, because whoever already holds the data can attach AI features better than any newcomer who must first beg for access."
      ],
      "body_ko": [
        "시스템 오브 레코드는 원본 데이터가 모이는 시스템이다. 고객 데이터는 CRM, 돈은 원장, 환자는 의료 기록이 맡는다. 다른 도구는 여기서 읽고 여기로 쓴다.",
        "AI 시대에는 강한 자리다. 데이터를 이미 가진 쪽이 접근 권한부터 구해야 하는 신규 진입자보다 AI 기능을 더 잘 붙일 수 있다."
      ],
      "analogy": "The land registry office: everyone can build, but only its records say who owns what.",
      "analogy_ko": "누구나 건물을 지을 수 있어도 누가 무엇을 소유하는지는 등기소 기록이 정하는 셈이다.",
      "search": [
        "시스템 오브 레코드",
        "기준 데이터 시스템"
      ]
    },
    {
      "slug": "ndr",
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "term": "NDR (Net Revenue Retention)",
      "term_ko": "순매출 유지율",
      "aliases": [
        "NDR"
      ],
      "aliases_ko": [
        "NDR"
      ],
      "category": "Business",
      "difficulty": 3,
      "hover": "How much revenue existing customers generate this year versus last, including expansion and churn.",
      "hover_ko": "기존 고객 집단의 반복매출이 확장, 축소, 이탈을 반영해 이후 기간에 얼마나 유지됐는지 나타낸다. 신규 고객 매출은 제외한다.",
      "infographic": "NDR 120%: last year’s customers now pay 20% more\nNDR 90%:  they pay 10% less, even before new sales",
      "body": [
        "Net revenue retention compares what existing customers pay now with what they paid a year ago, counting expansion, contraction, and churn, but not new customers. Above 100 percent means the base grows by itself.",
        "With usage-based AI pricing, high NDR may simply mean customers used more, which also means the vendor’s compute costs grew. The number needs its cost side read alongside it."
      ],
      "body_ko": [
        "순매출 유지율은 신규 고객을 빼고 기존 고객이 지금 내는 돈과 1년 전에 낸 돈을 견준다. 확장과 축소, 이탈을 모두 넣는다. 100%를 넘으면 기존 기반만으로 매출이 자란다.",
        "사용량 기반 AI 가격에서는 NDR이 높아도 고객이 더 많이 썼다는 뜻일 수 있다. 벤더 컴퓨트 비용도 함께 늘었다는 뜻이다. 비용 쪽까지 같이 봐야 한다."
      ],
      "analogy": "A gym whose existing members keep upgrading, versus one that must constantly recruit replacements.",
      "analogy_ko": "기존 회원이 계속 업그레이드하는 헬스장과 대체 회원을 끊임없이 모집해야 하는 헬스장의 차이다.",
      "search": [
        "NDR (순매출 유지율)",
        "순매출 유지율"
      ]
    },
    {
      "slug": "gmv",
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "term": "Gross Merchandise Volume (GMV)",
      "term_ko": "총거래액 (GMV)",
      "aliases": [
        "gross merchandise volume",
        "GMV"
      ],
      "aliases_ko": [
        "총거래액",
        "GMV"
      ],
      "search": [
        "gross merchandise value",
        "gross transaction value",
        "marketplace sales",
        "platform transaction volume",
        "거래액",
        "총 거래액",
        "거래금액",
        "거래대금",
        "지엠브이",
        "쇼피파이",
        "Shopify",
        "총거래액 (GMV)"
      ],
      "category": "Business",
      "difficulty": 1,
      "hover": "The total value of orders a platform facilitates over a period. It is not the platform’s own revenue.",
      "hover_ko": "일정 기간 플랫폼을 통해 발생한 거래 금액의 합계다. 플랫폼 자체 매출과는 다르며 회사별 산정 기준을 확인해야 한다.",
      "sections": [
        {
          "heading": "An analogy",
          "heading_ko": "장터의 장부를 떠올려보자",
          "paragraphs": [
            "Say stores at a market sell ₩1,000,000 and the market operator collects a ₩50,000 commission. The market’s GMV is ₩1,000,000. The operator’s commission revenue is ₩50,000."
          ],
          "paragraphs_ko": [
            "장터에서 가게들이 100만 원어치를 팔고 운영자가 수수료로 5만 원을 받았다고 하자. 이 장터의 GMV는 100만 원이고, 운영자가 수수료로 번 매출은 5만 원이다."
          ]
        },
        {
          "heading": "In practice: Shopify",
          "heading_ko": "실제 사례: Shopify",
          "paragraphs": [
            "For Q2 2026, Shopify reported US$115.6 billion in GMV and US$3.58 billion in revenue. One measures orders across its platform; the other measures revenue from Shopify’s own business, including subscriptions and merchant services."
          ],
          "paragraphs_ko": [
            "Shopify는 2026년 2분기 총거래액 1,155.7억 달러와 매출 35.83억 달러를 따로 발표했다. 앞 숫자는 플랫폼을 통해 이뤄진 주문 규모다. 뒤 숫자는 Shopify가 구독과 판매자 서비스 등으로 벌어들인 매출이다."
          ]
        },
        {
          "heading": "What to check next",
          "heading_ko": "다음 실적에서 볼 것",
          "paragraphs": [
            "Read the company’s definition before comparing GMV across businesses. Shopify deducts refunds but includes shipping and handling, duties, and value-added taxes. Then compare changes in GMV and revenue: is the platform only handling more orders, or is it also earning more per unit of activity? The ratio of total revenue to GMV is not necessarily a transaction fee rate; revenue can include subscriptions."
          ],
          "paragraphs_ko": [
            "회사끼리 비교하기 전에 GMV 정의부터 확인하자. Shopify는 환불을 빼고 배송·취급비, 관세, 부가가치세는 넣는다. 그다음 거래액과 매출의 움직임을 함께 보자. 주문만 늘었는지, 거래 규모 대비 회사가 버는 돈도 늘었는지가 다르다. 전체 매출에는 구독료도 들어가므로 매출을 GMV로 나눈 값을 곧바로 거래 수수료율로 읽으면 안 된다."
          ]
        }
      ],
      "sources": [
        {
          "label": "Shopify Q2 2026 results and GMV definition",
          "label_ko": "Shopify 2026년 2분기 실적 및 GMV 정의",
          "url": "https://www.shopify.com/investors/press-releases/shopify-delivers-big-30-growth-across-gmv-revenue-gross-profit"
        }
      ],
      "related": [
        "gross-margin",
        "arr",
        "tam"
      ]
    },
    {
      "slug": "context-compaction",
      "term": "Context compaction",
      "term_ko": "문맥 압축",
      "category": "Context",
      "aliases": [
        "context compression",
        "context compaction"
      ],
      "aliases_ko": [
        "컨텍스트 압축",
        "컨텍스트를 압축"
      ],
      "difficulty": 2,
      "hover": "Carry forward a smaller representation of a long interaction so an agent can continue without replaying all of it.",
      "hover_ko": "긴 대화에서 필요한 정보를 요약·압축해 다음 모델 요청에 전달하는 방법이다.",
      "sections": [
        {
          "heading": "An example",
          "heading_ko": "쉽게 말하면",
          "paragraphs": [
            "Replace a long handoff transcript with the decisions, open questions, and constraints. The agent saves space but may lose the exact wording of an exception."
          ],
          "paragraphs_ko": [
            "긴 인수인계 녹취 대신 결정·남은 질문·제약만 한 장에 넘기는 셈이다. 자리는 덜 차지만 예외 조건의 정확한 표현이 사라질 수 있다."
          ]
        },
        {
          "heading": "In practice",
          "heading_ko": "실제로는",
          "paragraphs": [
            "OpenAI documents compaction for long-running work in its Responses API. It is not durable memory or a guarantee of perfect recall."
          ],
          "paragraphs_ko": [
            "OpenAI Responses API에는 긴 작업을 위한 압축 기능이 있다. 압축은 영구 기억이 아니며, 앞서 나온 모든 사실을 보존한다는 뜻도 아니다."
          ]
        },
        {
          "heading": "What to check",
          "heading_ko": "다음에 볼 것",
          "paragraphs": [
            "After compaction, rerun tasks that depend on old decisions, exceptions, and exact quotes."
          ],
          "paragraphs_ko": [
            "압축 전후로 초반 결정, 예외, 원문 인용을 다시 쓰는 작업의 성공률을 비교하자."
          ]
        }
      ],
      "sources": [
        {
          "label": "OpenAI API",
          "label_ko": "OpenAI API",
          "url": "https://developers.openai.com/api/docs/guides/compaction"
        }
      ],
      "research": {
        "url": "/research/the-forgetting-problem",
        "label": "The Forgetting Problem",
        "label_ko": "망각의 문제"
      },
      "related": [
        "context-window",
        "prompt-caching"
      ],
      "search": [
        "컨텍스트 압축",
        "문맥 압축"
      ]
    },
    {
      "slug": "field-operation-logs",
      "term": "Field-operation logs",
      "term_ko": "현장 운영 로그",
      "category": "Data",
      "aliases": [
        "field-operation logs",
        "field operation logs"
      ],
      "aliases_ko": [
        "현장 운영 로그"
      ],
      "difficulty": 2,
      "hover": "Data collected while a deployed system does real work, including the situations it encounters and what happened.",
      "hover_ko": "로봇이 실제 현장에서 관측한 상황, 실행한 행동, 작업 결과와 실패 등을 기록한 데이터다.",
      "sections": [
        {
          "heading": "An example",
          "heading_ko": "쉽게 말하면",
          "paragraphs": [
            "A staged lesson records the right move. A shift log also shows jams, failed grips and human interventions."
          ],
          "paragraphs_ko": [
            "시범 수업은 올바른 동작을 보여준다. 실제 교대일지엔 걸림, 물건 놓침, 사람 개입도 남는다."
          ]
        },
        {
          "heading": "In practice",
          "heading_ko": "실제로는",
          "paragraphs": [
            "Waymo describes using real driving footage as a starting point for simulations. Field logs are different from deliberately recorded demonstrations or synthetic data."
          ],
          "paragraphs_ko": [
            "Waymo는 실도로 영상에서 출발해 시뮬레이션을 만든다고 설명한다. 현장 로그는 의도적으로 녹화한 시연이나 합성 데이터와 출처가 다르다."
          ]
        },
        {
          "heading": "What to check",
          "heading_ko": "다음에 볼 것",
          "paragraphs": [
            "How many rare failures are captured, labeled, and turned into repeatable tests? Log volume alone is not coverage."
          ],
          "paragraphs_ko": [
            "희귀한 실패를 얼마나 남기고 분류해서 재현 가능한 테스트로 옮기는지 보자. 로그가 많다고 예외를 많이 본 건 아니다."
          ]
        }
      ],
      "sources": [
        {
          "label": "Waymo",
          "label_ko": "Waymo",
          "url": "https://waymo.com/blog/2026/02/the-waymo-world-model-a-new-frontier-for-autonomous-driving-simulation/"
        }
      ],
      "research": {
        "url": "/research/robots-cant-read-the-internet",
        "label": "Robots Can’t Read the Internet",
        "label_ko": "로봇은 인터넷을 읽을 수 없다"
      },
      "related": [
        "teleoperation",
        "sim2real"
      ],
      "search": [
        "현장 운영 로그"
      ]
    },
    {
      "slug": "batch-inference",
      "term": "Batch inference",
      "term_ko": "배치 추론",
      "category": "Plumbing",
      "aliases": [
        "batching",
        "batch inference"
      ],
      "aliases_ko": [
        "배칭",
        "배치 추론"
      ],
      "difficulty": 2,
      "hover": "Process requests together, often by queuing work that does not need an immediate answer.",
      "hover_ko": "실시간 응답이 필요하지 않은 여러 모델 요청을 묶어 처리하는 방식이다.",
      "sections": [
        {
          "heading": "An example",
          "heading_ko": "쉽게 말하면",
          "paragraphs": [
            "Send tomorrow’s thousand invoices in one pickup. A live support chat cannot wait for that pickup."
          ],
          "paragraphs_ko": [
            "내일 아침까지 필요한 청구서 천 장은 모아 보낼 수 있다. 지금 답을 기다리는 고객 상담은 그럴 수 없다."
          ]
        },
        {
          "heading": "In practice",
          "heading_ko": "실제로는",
          "paragraphs": [
            "OpenAI’s Batch API accepts asynchronous groups of requests. It illustrates queued batch work; it is not identical to the internal batching a serving system may also do."
          ],
          "paragraphs_ko": [
            "OpenAI Batch API는 여러 요청을 비동기로 받는다. 대기열에 모으는 방식의 예이고, 모델 서버 내부에서 묶어 계산하는 방식과는 구분해야 한다."
          ]
        },
        {
          "heading": "What to check",
          "heading_ko": "다음에 볼 것",
          "paragraphs": [
            "Compare cost per completed job and the share that misses its deadline, retry costs included."
          ],
          "paragraphs_ko": [
            "재시도까지 포함한 완료 건당 비용과 마감 시간을 넘긴 비율을 같이 보자."
          ]
        }
      ],
      "sources": [
        {
          "label": "OpenAI Batch API",
          "label_ko": "OpenAI Batch API",
          "url": "https://developers.openai.com/api/docs/guides/batch"
        }
      ],
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "related": [
        "marginal-cost",
        "prompt-caching"
      ],
      "search": [
        "배치 추론"
      ]
    },
    {
      "slug": "model-routing",
      "term": "Model routing",
      "term_ko": "모델 라우팅",
      "category": "Plumbing",
      "aliases": [
        "routing to smaller models",
        "model routing"
      ],
      "aliases_ko": [
        "작은 모델로 돌리기",
        "모델 라우팅"
      ],
      "difficulty": 2,
      "hover": "Choose a model for each request instead of running every request through the same model.",
      "hover_ko": "요청의 특성과 성능·비용 요건에 맞춰 작업을 처리할 모델을 선택하는 방식이다.",
      "sections": [
        {
          "heading": "An example",
          "heading_ko": "쉽게 말하면",
          "paragraphs": [
            "A desk sends routine forms to the quick queue and messy exceptions to a specialist. A bad triage decision sends the hard work to the wrong person."
          ],
          "paragraphs_ko": [
            "접수대가 단순 서류는 빠른 창구로, 복잡한 예외는 전문가에게 보낸다. 분류가 틀리면 어려운 일이 잘못 배정된다."
          ]
        },
        {
          "heading": "In practice",
          "heading_ko": "실제로는",
          "paragraphs": [
            "Microsoft Foundry documents routing requests to different models. A cheaper model is not a saving if weak results require costly retries or human correction."
          ],
          "paragraphs_ko": [
            "Microsoft Foundry는 요청별로 모델을 선택하는 방식을 문서화했다. 싼 모델을 써도 재시도나 사람 수정이 늘면 절감이 아닐 수 있다."
          ]
        },
        {
          "heading": "What to check",
          "heading_ko": "다음에 볼 것",
          "paragraphs": [
            "Measure cost and latency per accepted result, including escalations, not just the first model call."
          ],
          "paragraphs_ko": [
            "첫 호출 단가가 아니라 상향 라우팅까지 포함한 최종 성공 건당 비용과 지연을 보자."
          ]
        }
      ],
      "sources": [
        {
          "label": "Microsoft Foundry",
          "label_ko": "Microsoft Foundry",
          "url": "https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router-how-it-works"
        }
      ],
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "related": [
        "marginal-cost",
        "eval-set"
      ],
      "search": [
        "모델 라우팅"
      ]
    },
    {
      "slug": "quantization",
      "term": "Quantization",
      "term_ko": "양자화",
      "category": "Plumbing",
      "aliases": [
        "quantization"
      ],
      "aliases_ko": [
        "양자화"
      ],
      "difficulty": 2,
      "hover": "Store model numbers at lower precision so they can use less memory.",
      "hover_ko": "모델의 수치 표현을 더 낮은 정밀도로 변환해 메모리 사용량과 계산 부담을 줄이는 기법이다.",
      "sections": [
        {
          "heading": "An example",
          "heading_ko": "쉽게 말하면",
          "paragraphs": [
            "Rounding a price table saves space but can erase small distinctions. Model quality may change when precision drops."
          ],
          "paragraphs_ko": [
            "가격표를 반올림하면 기록이 가벼워지지만 작은 차이가 사라진다. 모델도 정밀도를 낮추면 품질이 달라질 수 있다."
          ]
        },
        {
          "heading": "In practice",
          "heading_ko": "실제로는",
          "paragraphs": [
            "Hugging Face documents lower-bit model formats. Lower memory is the direct goal; speed and quality depend on the method and hardware."
          ],
          "paragraphs_ko": [
            "Hugging Face는 적은 비트로 모델을 담는 방식을 문서화했다. 직접적인 효과는 메모리 절감이고, 속도와 품질은 방식과 장비에 따라 다르다."
          ]
        },
        {
          "heading": "What to check",
          "heading_ko": "다음에 볼 것",
          "paragraphs": [
            "Check memory, speed and task-level accuracy on the same hardware and representative inputs."
          ],
          "paragraphs_ko": [
            "같은 장비와 실제 입력에서 메모리·속도·작업 정확도를 함께 비교하자."
          ]
        }
      ],
      "sources": [
        {
          "label": "Hugging Face Transformers",
          "label_ko": "Hugging Face Transformers",
          "url": "https://huggingface.co/docs/transformers/quantization/overview"
        }
      ],
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "related": [
        "marginal-cost",
        "eval-set"
      ],
      "search": [
        "양자화"
      ]
    },
    {
      "slug": "eval-set",
      "term": "Evaluation set (eval set)",
      "term_ko": "평가 데이터 세트",
      "category": "Reasoning",
      "aliases": [
        "eval set",
        "evaluation set"
      ],
      "aliases_ko": [
        "eval 세트",
        "평가 세트"
      ],
      "difficulty": 2,
      "hover": "A repeatable set of cases and scoring criteria used to check how well a system does real work.",
      "hover_ko": "모델이나 시스템의 성능을 일관된 기준으로 평가하기 위해 구성한 입력, 기대 결과와 채점 기준의 묶음이다.",
      "sections": [
        {
          "heading": "An example",
          "heading_ko": "쉽게 말하면",
          "paragraphs": [
            "A practice test with real edge cases is more useful than one handpicked demo. A good score can still hide a failed rare case."
          ],
          "paragraphs_ko": [
            "잘된 데모 하나보다 실제 예외가 들어간 모의고사가 유용하다. 점수가 좋아도 드문 실패는 가려질 수 있다."
          ]
        },
        {
          "heading": "In practice",
          "heading_ko": "실제로는",
          "paragraphs": [
            "OpenAI’s example for document Q&A separates retrieval from final-answer quality. Test cases should reflect real usage rather than only easy, familiar inputs."
          ],
          "paragraphs_ko": [
            "OpenAI의 문서 질의응답 예시는 자료 검색과 최종 답변의 품질을 나눠 본다. 쉽고 익숙한 문제만으로 실제 사용을 대표할 수 없다."
          ]
        },
        {
          "heading": "What to check",
          "heading_ko": "다음에 볼 것",
          "paragraphs": [
            "Track held-out examples and the failure categories customers actually care about; watch for regressions after a model switch."
          ],
          "paragraphs_ko": [
            "학습에 쓰지 않은 예시와 고객이 중요하게 보는 실패 유형을 따로 두고, 모델을 바꾼 뒤 성능이 퇴보하는지 보자."
          ]
        }
      ],
      "sources": [
        {
          "label": "OpenAI evaluation guidance",
          "label_ko": "OpenAI evaluation guidance",
          "url": "https://developers.openai.com/api/docs/guides/evaluation-best-practices"
        }
      ],
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "related": [
        "rag",
        "model-routing"
      ],
      "search": [
        "평가 세트 (eval set)",
        "평가 데이터 세트"
      ]
    },
    {
      "slug": "cac-payback",
      "term": "CAC payback",
      "term_ko": "고객 획득 비용 회수 기간",
      "category": "Business",
      "aliases": [
        "CAC payback"
      ],
      "aliases_ko": [
        "CAC 회수 기간",
        "고객획득비용 회수 기간"
      ],
      "difficulty": 2,
      "hover": "How long it takes for gross profit from a new customer to pay back what it cost to acquire them.",
      "hover_ko": "신규 고객 확보에 사용한 비용을 해당 고객에게서 발생하는 매출총이익으로 회수하기까지 걸리는 기간이다.",
      "sections": [
        {
          "heading": "An example",
          "heading_ko": "쉽게 말하면",
          "paragraphs": [
            "Spend 120 to win a customer. At 20 in monthly gross profit, payback is six months; at 10, it doubles to twelve even if sales stay flat."
          ],
          "paragraphs_ko": [
            "고객 확보에 120을 쓴 경우 월 매출총이익이 20이면 6개월, 10이면 매출이 그대로여도 12개월이다."
          ]
        },
        {
          "heading": "In practice",
          "heading_ko": "실제로는",
          "paragraphs": [
            "Bessemer describes payback on a gross-margin-adjusted basis. Do not simply divide acquisition cost by subscription revenue."
          ],
          "paragraphs_ko": [
            "Bessemer는 매출총이익 기준 회수를 설명한다. 고객획득비용을 구독 매출로만 나누면 직접비가 빠진다."
          ]
        },
        {
          "heading": "What to check",
          "heading_ko": "다음에 볼 것",
          "paragraphs": [
            "Compare new-customer cohorts by channel and include delivery costs such as inference and servicing where appropriate."
          ],
          "paragraphs_ko": [
            "유입 채널별 신규 고객군을 나누고, 추론·서비스 제공 등 직접비를 반영한 회수 기간을 보자."
          ]
        }
      ],
      "sources": [
        {
          "label": "Bessemer cloud metrics",
          "label_ko": "Bessemer cloud metrics",
          "url": "https://www.bvp.com/atlas/10-laws-of-cloud"
        }
      ],
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "related": [
        "gross-margin",
        "ndr"
      ],
      "search": [
        "CAC 회수 기간",
        "고객 획득 비용 회수 기간"
      ]
    },
    {
      "slug": "rule-of-40",
      "term": "Rule of 40",
      "term_ko": "성장률과 수익성의 균형",
      "category": "Business",
      "aliases": [
        "Rule of 40"
      ],
      "aliases_ko": [
        "Rule of 40",
        "40의 법칙"
      ],
      "difficulty": 2,
      "hover": "A software-company heuristic that adds revenue growth and a profitability margin, using 40 as a reference point.",
      "hover_ko": "소프트웨어 기업의 매출 성장률과 이익률을 합한 값을 40%라는 참고 기준과 비교하는 방식이다. 이익률의 정의를 확인해야 한다.",
      "sections": [
        {
          "heading": "An example",
          "heading_ko": "쉽게 말하면",
          "paragraphs": [
            "Thirty percent growth plus a 10% margin reaches 40, as does 50% growth with a negative 10% margin. Those businesses do not have the same cash profile."
          ],
          "paragraphs_ko": [
            "성장률 30%와 이익률 10%도, 성장률 50%와 이익률 −10%도 합계는 40이다. 현금 사정은 같지 않다."
          ]
        },
        {
          "heading": "In practice",
          "heading_ko": "실제로는",
          "paragraphs": [
            "Bessemer uses free-cash-flow margin in one formulation. Other analyses use a different margin, so the figure is not comparable without the definition."
          ],
          "paragraphs_ko": [
            "Bessemer의 한 방식은 잉여현금흐름 마진을 쓴다. 다른 분석은 다른 이익률을 쓸 수 있으니 정의가 같아야 비교할 수 있다."
          ]
        },
        {
          "heading": "What to check",
          "heading_ko": "다음에 볼 것",
          "paragraphs": [
            "Check which margin and time window were used, then read the two components separately. Forty is a heuristic, not a pass mark."
          ],
          "paragraphs_ko": [
            "어떤 이익률과 기간을 사용했는지 확인하고, 합계보다 두 항목을 따로 보자. 40은 합격선이 아니다."
          ]
        }
      ],
      "sources": [
        {
          "label": "Bessemer vertical software research",
          "label_ko": "Bessemer vertical software research",
          "url": "https://www.bvp.com/atlas/ten-lessons-from-a-decade-of-vertical-software-investing"
        }
      ],
      "research": {
        "url": "/research/the-90-percent-margin-is-dead",
        "label": "The 90% Margin Is Dead",
        "label_ko": "90% 마진의 시대는 끝났다"
      },
      "related": [
        "gross-margin",
        "cac-payback"
      ],
      "search": [
        "40의 법칙 (Rule of 40)",
        "성장률과 수익성의 균형"
      ]
    },
    {
      "slug": "post-money-valuation",
      "term": "Post-money valuation",
      "term_ko": "투자 후 기업가치",
      "category": "Business",
      "aliases": [
        "post-money valuation",
        "post-money"
      ],
      "aliases_ko": [
        "투자 후 기업가치",
        "포스트머니",
        "post-money"
      ],
      "difficulty": 2,
      "hover": "The implied value of a company after a funding round, based on the share price and applicable share count.",
      "hover_ko": "투자 라운드 직후의 지분가치를 해당 거래가격과 합의한 기준 주식 수에 따라 산정한 값이다.",
      "sections": [
        {
          "heading": "An example",
          "heading_ko": "쉽게 말하면",
          "paragraphs": [
            "If a company valued at 80 raises 20 of new equity, the simple post-money value is 100. It does not mean anyone paid 100 for the company."
          ],
          "paragraphs_ko": [
            "투자 전 가치 80인 회사가 신주로 20을 받으면 단순 예시의 투자 후 가치는 100이다. 누가 회사 전체에 100을 냈다는 뜻은 아니다."
          ]
        },
        {
          "heading": "In practice",
          "heading_ko": "실제로는",
          "paragraphs": [
            "Anthropic’s Series H announcement separately reported capital raised and post-money valuation. Real financings may include other securities, secondaries or dilution assumptions."
          ],
          "paragraphs_ko": [
            "Anthropic의 시리즈 H 발표는 조달 금액과 투자 후 가치를 따로 적었다. 실제 거래는 다른 증권이나 구주, 희석 기준이 함께 들어갈 수 있다."
          ]
        },
        {
          "heading": "What to check",
          "heading_ko": "다음에 볼 것",
          "paragraphs": [
            "Check how much was new capital, what share count was used, and whether the number refers to before or after the round."
          ],
          "paragraphs_ko": [
            "어느 금액이 신규 자본인지, 어떤 주식 수로 환산했는지, 투자 전·후 중 어느 값인지 확인하자."
          ]
        }
      ],
      "sources": [
        {
          "label": "Anthropic Series H announcement",
          "label_ko": "Anthropic Series H announcement",
          "url": "https://www.anthropic.com/news/series-h"
        }
      ],
      "research": {
        "url": "/research/top-30-unicorns",
        "label": "The World’s Top 30 Unicorns",
        "label_ko": "세계에서 가장 비싼 비상장 기업 30곳"
      },
      "related": [
        "secondary-sale",
        "revenue-multiple"
      ],
      "search": [
        "투자 후 기업가치 (포스트머니)",
        "투자 후 기업가치"
      ]
    },
    {
      "slug": "secondary-sale",
      "term": "Secondary share sale",
      "term_ko": "구주 거래",
      "category": "Business",
      "aliases": [
        "secondary sale",
        "secondary trade",
        "tender offer"
      ],
      "aliases_ko": [
        "구주 거래",
        "구주 매각",
        "세컨더리"
      ],
      "difficulty": 2,
      "hover": "An existing shareholder sells shares. In a pure secondary, the money goes to the seller rather than into the company.",
      "hover_ko": "기존 주주가 보유 주식을 다른 투자자에게 매각하는 거래다. 순수 구주 거래의 대금은 회사가 아니라 매도 주주에게 돌아간다.",
      "sections": [
        {
          "heading": "An example",
          "heading_ko": "쉽게 말하면",
          "paragraphs": [
            "Buying a used ticket pays the previous holder. Buying a newly issued ticket pays the organizer. A financing can include both types."
          ],
          "paragraphs_ko": [
            "중고 티켓을 사면 전 주인에게 돈이 가고, 새 티켓을 사면 발행자에게 간다. 한 투자 라운드에 둘 다 있을 수 있다."
          ]
        },
        {
          "heading": "In practice",
          "heading_ko": "실제로는",
          "paragraphs": [
            "Stripe announced a tender offer to provide liquidity to current and former employees. Its implied valuation is tied to that transaction, not a live public-market price."
          ],
          "paragraphs_ko": [
            "Stripe는 전·현직 직원에게 현금화 기회를 주는 공개매수를 발표했다. 그때 환산한 가치는 해당 거래 가격의 결과이지 실시간 시장가는 아니다."
          ]
        },
        {
          "heading": "What to check",
          "heading_ko": "다음에 볼 것",
          "paragraphs": [
            "Ask who received the proceeds, how much stock could trade, and which class of shares set the headline price."
          ],
          "paragraphs_ko": [
            "돈을 누가 받았는지, 주식이 얼마나 거래될 수 있었는지, 어떤 종류의 주식이 가격을 정했는지 보자."
          ]
        }
      ],
      "sources": [
        {
          "label": "Stripe tender offer announcement",
          "label_ko": "Stripe tender offer announcement",
          "url": "https://stripe.com/newsroom/news/stripe-2025-update"
        }
      ],
      "research": {
        "url": "/research/top-30-unicorns",
        "label": "The World’s Top 30 Unicorns",
        "label_ko": "세계에서 가장 비싼 비상장 기업 30곳"
      },
      "related": [
        "post-money-valuation",
        "revenue-multiple"
      ],
      "search": [
        "구주 거래 (세컨더리)",
        "구주 거래"
      ]
    },
    {
      "slug": "revenue-multiple",
      "term": "Revenue multiple",
      "term_ko": "매출 배수",
      "category": "Business",
      "aliases": [
        "revenue multiple",
        "revenue multiples",
        "times revenue"
      ],
      "aliases_ko": [
        "매출 배수",
        "매출의 몇 배"
      ],
      "difficulty": 2,
      "hover": "A valuation expressed as a multiple of revenue. Equity value over sales and enterprise value over sales are different measures.",
      "hover_ko": "기업가치(EV) 또는 지분가치를 매출로 나눈 평가 지표다. 가치의 정의와 매출 산정 기간을 통일해야 비교할 수 있다.",
      "sections": [
        {
          "heading": "An example",
          "heading_ko": "쉽게 말하면",
          "paragraphs": [
            "A business valued at 100 on sales of 10 trades at ten times sales. That does not tell you how much of each sale it keeps."
          ],
          "paragraphs_ko": [
            "매출 10인 회사 가치를 100으로 보면 매출 10배다. 매출에서 얼마가 남는지는 이 숫자로 알 수 없다."
          ]
        },
        {
          "heading": "In practice",
          "heading_ko": "실제로는",
          "paragraphs": [
            "Damodaran’s sector tables report different types of sales multiples alongside margins. Trailing sales, forward sales and annualized run rates are not interchangeable."
          ],
          "paragraphs_ko": [
            "Damodaran의 업종별 표는 매출 배수의 종류와 마진을 함께 보여준다. 과거 매출, 예상 매출, 연환산 매출은 바꿔 쓸 수 없다."
          ]
        },
        {
          "heading": "What to check",
          "heading_ko": "다음에 볼 것",
          "paragraphs": [
            "Before comparing, align the numerator, denominator, date, margins, and growth. A high multiple can also come from a small denominator."
          ],
          "paragraphs_ko": [
            "분자·분모·기준일과 마진·성장률부터 맞추자. 분모가 작아 배수가 커지는 경우도 있다."
          ]
        }
      ],
      "sources": [
        {
          "label": "Damodaran revenue multiples",
          "label_ko": "Damodaran revenue multiples",
          "url": "https://pages.stern.nyu.edu/adamodar/New_Home_Page/datafile/psdata.html"
        }
      ],
      "research": {
        "url": "/research/top-30-unicorns",
        "label": "The World’s Top 30 Unicorns",
        "label_ko": "세계에서 가장 비싼 비상장 기업 30곳"
      },
      "related": [
        "gross-margin",
        "post-money-valuation"
      ],
      "search": [
        "매출 배수"
      ]
    }
  ]
};
