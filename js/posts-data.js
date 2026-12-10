/*
  글 목록 데이터
  - 새 글은 맨 위에 한 덩어리씩 추가하세요. (순서는 날짜로 자동 정렬돼요)
  - type: 'work'(일하는 AI) / 'time'(내 시간 찾기) / 'step'(한 걸음 도전)
  - source: 'site'(이 사이트 글) / 'naver'(네이버 블로그 글)

  네이버 글 등록 예시 (앞의 // 를 지우고, 제목·요약·날짜·주소를 실제 글로 바꾸세요):
  // { id: 'naver-1', type: 'work', source: 'naver', date: '2026-12-01', minutes: 4,
  //   title: '네이버에 쓴 글 제목', summary: '한두 줄 요약',
  //   url: 'https://blog.naver.com/yoro2/글번호' },
*/
window.POSTS = [
  {
    id: 'drum-one-song', type: 'step', source: 'site', date: '2026-12-10', minutes: 3,
    title: '꾸준하지 못한 내가 「예뻤어」 한 곡을 마쳤어요',
    summary: '꾸준하지 못해 늘 멈췄던 드럼 연습. AI가 연습 시간을 알려 준 일주일 동안 한 곡을 끝낸 이야기를 나눠요.',
    url: 'posts/drum-one-song.html'
  },
  {
    id: 'dream-in-drawer', type: 'step', source: 'site', date: '2026-12-09', minutes: 3,
    title: '서랍 속 꿈, AI로 꺼내 본 퇴근길',
    summary: '사느라 바빠 미뤄 둔 꿈은 사라진 게 아니라 서랍 속에 있어요. AI와 함께 큰 꿈을 작은 첫걸음으로 나누는 방법을 나눠요.',
    url: 'posts/dream-in-drawer.html'
  },
  {
    id: 'start-with-ai', type: 'work', source: 'site', date: '2026-12-08', minutes: 3,
    title: 'AI 블로그 시작, 빈 화면 앞에서 건넨 손',
    summary: '빈 화면 앞에서 멈춰 있던 날, AI에게 먼저 말을 건네 봤어요. 블로그를 시작하며 AI에게 받은 도움을 나눠요.',
    url: 'posts/start-with-ai.html'
  },
  {
    id: 'no-room', type: 'step', source: 'site', date: '2026-12-03', minutes: 4,
    title: '여력이 없다고 느끼는 당신에게',
    summary: '하고 싶은 건 있는데 하루가 이미 꽉 찼을 때. 크게 시작하지 않아도 괜찮다는 이야기.',
    url: 'posts/no-room.html'
  }
];

window.POST_TYPES = {
  work: { label: '일하는 AI',   desc: '직장에서 AI와 함께 일하는 당신' },
  time: { label: '내 시간 찾기', desc: 'AI로 하루의 틈을 되찾는 당신' },
  step: { label: '한 걸음 도전', desc: '여력이 없어도 시작하고 싶은 당신' }
};

window.POST_ICONS = {
  work: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="6" y="7" width="20" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M3 25h26" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  time: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M16 10v6l4 3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  step: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 27h7v-6h7v-6h7V9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M25 9V3l4 2-4 2" fill="currentColor"/></svg>'
};
