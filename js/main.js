/* 모든 페이지 공통 기능 */
{
  /* ▼ 네이버 블로그 주소. 바뀌면 여기 한 곳만 고치면 돼요. */
  const NAVER_URL = 'https://blog.naver.com/yoro2';

  // 네이버 블로그 링크 연결 (새 창으로 열기)
  document.querySelectorAll('[data-naver]').forEach(a => {
    a.href = NAVER_URL;
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // 모바일 메뉴
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  }

  // 맨 위로 버튼
  const top = document.createElement('button');
  top.className = 'to-top';
  top.type = 'button';
  top.setAttribute('aria-label', '맨 위로');
  top.textContent = '↑';
  document.body.appendChild(top);
  top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  const onScroll = () => top.classList.toggle('show', window.scrollY > 600);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 올해 연도
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
}
