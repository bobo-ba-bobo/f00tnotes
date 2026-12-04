# f00tnotes1 브리핑

f00tnotes1은 뉴스와 기술을 읽다가 생긴 질문을 더 깊이 파고들고, 그 과정에서 정리한 산업·기업 공부를 공개하는 사이트야. 하나의 질문을 긴 리서치 글로 풀고, 본문에서 만나는 개념은 각주와 Notes로 연결해 다시 찾아볼 수 있게 해왔어.

## 지금까지 올린 것

- **Research**에서는 AI 에이전트가 기억을 유지하는 문제, 로봇 파운데이션 모델에 필요한 데이터, 비상장 유니콘의 기업가치처럼 한 주제를 깊게 다뤘어. [The Forgetting Problem](https://f00tnotes1.com/research/the-forgetting-problem) · [Robots Can't Read the Internet](https://f00tnotes1.com/research/robots-cant-read-the-internet) · [The World's Top 30 Unicorns](https://f00tnotes1.com/research/top-30-unicorns)
- **Notes**는 리서치 글에서 나온 용어와 배경 개념을 따로 찾아볼 수 있게 모아둔 곳이야. [Notes](https://f00tnotes1.com/notes)
- **Startup DB**에서는 기업을 개별 페이지로 정리해봤어. 데이터·AI 플랫폼 기업 Databricks가 그 예야. [Startup DB](https://f00tnotes1.com/startupdb) · [Databricks](https://f00tnotes1.com/startupdb/databricks)

## 같이 글을 올리는 방법

공개 사이트는 이 GitHub 저장소의 파일을 읽는 정적 사이트야. 새 리서치 글은 아래 흐름으로 추가할 수 있어.

1. 기존 글의 형식을 참고해 `research/posts/`에 Markdown 본문을 추가해. 한국어와 영어를 함께 발행한 글은 같은 이름에 `.ko.md`, `.en.md`를 붙였어. [기존 Markdown 원고](../research/posts/)
2. `_admin/posts/index.json`에 제목, 슬러그, 카테고리, 작성자, 발행 상태, 글 URL을 등록해. 커버가 있으면 `assets/`에 두고 경로를 함께 적어. [발행 목록](../_admin/posts/index.json)
3. 브랜치에 올려 PR을 열고, 본문과 목록 파일을 같이 확인한 뒤 `main`에 합쳐. 배포가 끝나면 공개 사이트의 Research 목록과 글 링크에서 확인하면 돼.

처음에는 요즘 같이 보고 있는 기업이나 기술에서 질문 하나를 골라 짧게 정리해도 좋아. 반복해서 쓸 만한 개념은 Notes로 남기고, 질문이 커지면 Research로 이어갈 수 있어.
