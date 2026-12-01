// 방문자 통계(구글 애널리틱스 GA4). 경주트립 홈페이지(gjtrip.co.kr)와 같은 측정 ID를 씁니다.
// 이 파일 하나만 고치면 모든 AR 페이지에 적용됩니다.
(function () {
  var GA_MEASUREMENT_ID = "G-70BR5MP80H";
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID);
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID;
  document.head.appendChild(s);
})();
