// 방문 집계 (Google Analytics 4). 측정 ID만 바꾸면 사이트 전체에 적용됩니다.
// 투어별 숫자는 GA 보고서의 "콘텐츠 그룹"에서 불국사 / 야경(월성) / 박물관 / AR 첫 화면 으로 나뉘어 보입니다.
(function () {
  var GA_ID = 'G-XXXXXXXXXX';
  if (!/^G-[A-Z0-9]{6,}$/.test(GA_ID) || GA_ID === 'G-XXXXXXXXXX') return;
  if (!/github\.io$/.test(location.hostname)) return; // 내 PC 테스트 등은 세지 않음
  var p = location.pathname, q = new URLSearchParams(location.search), tour = q.get('tour') || '';
  var group = '기타';
  if (/\/bulguksa\//.test(p) || tour === 'bulguksa') group = '불국사';
  else if (/\/wolseong\//.test(p) || tour === 'wolseong') group = '야경(월성)';
  else if (/\/museum\//.test(p) || tour === 'museum') group = '박물관';
  else if (/\/silla-ar\/(index\.html)?$/.test(p)) group = 'AR 첫 화면';
  else if (/\/play\/(index\.html)?$/.test(p)) group = '놀이터 첫 화면';
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID, { content_group: group, tour: tour || undefined, mode: q.get('mode') || undefined });
})();
