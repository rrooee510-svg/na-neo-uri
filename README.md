# 나 너 우리 — 운영 안내

AI와 함께하는 삶을 기록하고, 같은 고민을 하는 사람에게 공감을 건네는 블로그 웹사이트예요.
`index.html`을 더블클릭하면 컴퓨터에서 바로 열려요.

## 파일 구성

```
index.html          홈
about.html          소개 ("나 너 우리"의 뜻, 글쓴이)
posts.html          글 목록 (카테고리별 골라 보기)
book.html           웹북(작은 책) 소개. 지금은 "준비 중"
posts/no-room.html  예시 글 (새 글을 쓸 때 양식으로 써요)
css/style.css       색, 글꼴, 여백 등 디자인 전체
js/main.js          공통 기능 + 네이버 블로그 주소
js/posts-data.js    글 목록 데이터 (새 글은 여기에 등록)
js/posts.js         글 카드 그리기, 카테고리 필터
images/logo.svg     로고 겸 브라우저 탭 아이콘
CLAUDE.md           Claude와 이 폴더에서 일할 때의 규칙
_블루아워-디자인/    파란색으로 바꿔 봤던 디자인 (필요 없으면 지워도 돼요)
```

## 1. 네이버 글을 목록에 보여 주기 (가장 먼저 할 일)

`js/posts-data.js`를 메모장으로 열고 `window.POSTS = [` 바로 아래에 이렇게 추가해요.

```js
{ id: 'naver-1', type: 'work', source: 'naver', date: '2026-12-01', minutes: 4,
  title: '네이버 글 제목', summary: '한두 줄 요약',
  url: 'https://blog.naver.com/yoro2/글번호' },
```

- `type`은 `work`(일하는 AI) / `time`(내 시간 찾기) / `step`(한 걸음 도전) 중 하나예요.
- `id`는 글마다 다르게 붙여요. (naver-1, naver-2 …)
- 카드에는 "네이버에서 읽기 ↗"가 붙고, 누르면 네이버 원문이 새 창으로 열려요.

## 2. 이 사이트에 새 글 쓰기

1. `posts/no-room.html`을 복사해 새 이름으로 저장해요. 예: `posts/my-post.html`
2. 바꿀 곳: `<title>`, 설명(`description`), 카테고리 표시(`t-work`/`t-time`/`t-step`과 글자), 제목, 날짜, 본문, 아래쪽 `data-current="my-post"`
3. `js/posts-data.js`에 `source: 'site'`, `url: 'posts/my-post.html'`로 한 덩어리를 추가해요.

## 3. 처음에 바꿔 둘 것

- `about.html`의 글쓴이 소개 (지금은 예시 문구)
- `posts/no-room.html` 예시 글: 내 글로 바꾸거나, 지우고 `js/posts-data.js`에서도 해당 덩어리를 빼요
- 책 제목과 목차가 정해지면 `book.html`의 "1장~4장" 부분

## 4. 글쓰기 관리판과 함께 쓰기

「0 실습 파일」 안의 `글쓰기-관리판/index.html`을 열면 글감부터 발행까지 관리할 수 있어요.

- 발행한 글 카드에 네이버 주소를 적고 **사이트 목록 코드 만들기**를 누르면, `js/posts-data.js`에 붙여 넣을 코드가 만들어져요.
- 관리판 내용은 그 브라우저에만 저장돼요. 가끔 **백업**으로 복사해 메모장에 저장해 두세요.

## 5. 인터넷에 올리기 (무료)

- **Netlify:** netlify.com 가입 → "Add new site → Deploy manually" → 이 폴더를 통째로 끌어다 놓기
- **GitHub Pages:** 저장소를 만들어 파일을 올리고 Settings → Pages에서 켜기

올린 뒤에는 네이버 블로그 프로필이나 공지 글에 사이트 주소를 걸어 두면 양쪽이 서로 연결돼요.

## 참고

- 글꼴은 Pretendard예요. 불러오지 못하면 Noto Sans KR로 대신 보여요.
- 네이버 블로그 주소가 바뀌면 `js/main.js` 맨 위 `NAVER_URL` 한 줄만 고치면 돼요.
