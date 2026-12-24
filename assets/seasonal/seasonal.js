// 기간 한정 장식(시즌 테마) 스위치.
// 기간 안에서만 <html>에 season-<id> 클래스를 붙이고 그 시즌의 CSS를 불러온다.
// 기간이 지나면 아무 일도 하지 않으므로 화면은 저절로 평소 모습으로 돌아간다.
// 원본 이미지와 평소 CSS는 건드리지 않는다. 끄려면 이 파일을 부르는 <script> 한 줄만 지우면 된다.
//   미리보기: 주소 끝에 ?season=xmas-2026   끄고 보기: ?season=off
(function(){
  var SEASONS=[
    // from: 실제 사이트에 올린 시각(한국 시간). null이면 저절로는 켜지지 않고 미리보기 주소로만 보인다.
    // days: from부터 며칠 동안 켤지. 그 뒤에는 저절로 꺼진다.
    {id:'xmas-2026',from:'2026-12-24T23:01:00+09:00',days:7,css:'xmas-2026/xmas.css?v=20261224-2',themeColor:'#1c4533'}
  ];
  function inPeriod(c,now){
    var start=c.from?Date.parse(c.from):NaN;
    return !isNaN(start)&&now>=start&&now<start+c.days*864e5;
  }
  try{
    var ask=new URLSearchParams(location.search).get('season');
    if(ask==='off')return;
    var now=Date.now(),s=null;
    for(var i=0;i<SEASONS.length;i++){var c=SEASONS[i];if(ask===c.id||(!ask&&inPeriod(c,now))){s=c;break}}
    if(!s)return;
    var me=document.currentScript,base=me&&me.src?me.src.split('?')[0].replace(/[^\/]*$/,''):'assets/seasonal/';
    var href=base+s.css;
    if(document.readyState==='loading'&&me&&!me.async&&!me.defer){
      // 쪽을 읽는 중이면 CSS를 먼저 받고 그리게 해서, 평소 색이 잠깐 보였다가 바뀌는 일을 막는다.
      document.write('<link rel="stylesheet" href="'+href+'">');
    }else{
      var link=document.createElement('link');link.rel='stylesheet';link.href=href;
      document.head.appendChild(link);
    }
    document.documentElement.classList.add('season-'+s.id);
    var meta=document.querySelector('meta[name="theme-color"]');
    if(meta&&s.themeColor)meta.setAttribute('content',s.themeColor);
  }catch(e){}
})();
