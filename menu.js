/* ===================================================================
   월암영업소 업무 - 화면 맨 위 '메뉴 줄'   버전 : 20261227-01
   각 앱 파일은 이 파일을 불러오는 한 줄만 가지고 있습니다.
   메뉴를 바꾸려면 이 파일(과 main.html)만 고치면 됩니다.
   =================================================================== */
(function(){
  const BASE = 'https://richardlyeo-commits.github.io/';
  // 1. 메뉴 목록 (main.html 의 목록과 같은 id 를 씁니다)
  // subs = 그 메뉴 아래의 '부메뉴'. 주소 끝의 #car 같은 글자가 CCTV 화면의 칸을 고릅니다
  const 기본메뉴 = [
    { id:'veh', name:'차량 관리', path:'/SB_CCTV_APP/#car', subs:[
        { name:'차량 명단',       path:'/SB_CCTV_APP/#car' },
        { name:'영업소 차량현황', path:'/SB_Vehicle_Status/' } ] },
    { id:'cam', name:'CCTV 관리', path:'/SB_CCTV_APP/#fault', subs:[
        { name:'고장·수리 입력', path:'/SB_CCTV_APP/#fault' },
        { name:'기록',           path:'/SB_CCTV_APP/#list' },
        { name:'팩 관리',        path:'/SB_CCTV_APP/#pack' } ] },
    { id:'phone', name:'기사 전화 검색', path:'/SB_CCTV_APP/phone.html' },
    { id:'list',  name:'기사 입력·명단', path:'/SB_DRIVER_APP/' }
  ];
  const 아이콘 = {"veh": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20rx%3D%227%22%20fill%3D%22%235b3a9e%22%2F%3E%3Cg%20transform%3D%22translate%284%204%29%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M5%204h14v12H5zM5%2011h14M8%2020v-3M16%2020v-3%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E", "home": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20rx%3D%227%22%20fill%3D%22%2314213d%22%2F%3E%3Cg%20transform%3D%22translate%284%204%29%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%2011l8-7%208%207M6%2010v10h12V10M10%2020v-6h4v6%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E", "phone": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20rx%3D%227%22%20fill%3D%22%230b5cad%22%2F%3E%3Cg%20transform%3D%22translate%284%204%29%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M5%204h4l2%205-3%202c1%203%203%205%205%206l2-3%205%202v4c0%201-1%201-2%201C10%2021%203%2014%203%206c0-1%201-2%202-2z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E", "list": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20rx%3D%227%22%20fill%3D%22%231f6f43%22%2F%3E%3Cg%20transform%3D%22translate%284%204%29%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M9%204h6v3H9zM9%205H5v16h14V5h-4M8%2012h8M8%2016h8%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E", "cal": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20rx%3D%227%22%20fill%3D%22%236b3fa0%22%2F%3E%3Cg%20transform%3D%22translate%284%204%29%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%206h16v15H4zM4%2011h16M8%203v5M16%203v5M8%2016l3%202%205-4%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E", "cam": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20rx%3D%227%22%20fill%3D%22%239a4a00%22%2F%3E%3Cg%20transform%3D%22translate%284%204%29%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%207h12v10H3zM15%2011l6-4v10l-6-4z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E"};

  // 2. 지금 보고 있는 화면이 무엇인지 찾기
  const 화면 = () => location.pathname.replace(/index\.html$/, '').toLowerCase();
  function 지금메뉴(){
    const p = 화면();
    if (p === '/sb_cctv_app/') return location.hash === '#car' ? 'veh' : 'cam';
    if (p === '/sb_vehicle_status/') return 'veh';
    if (p === '/sb_cctv_app/phone.html') return 'phone';
    if (p === '/sb_driver_app/') return 'list';
    return '';
  }

  // 3. 인터넷 탭에 보이는 아이콘 달기
  function 탭아이콘(){
    const 그림 = 지금메뉴() || (화면() === '/sb_holiday_app/' ? 'cal' : '');
    if (!그림) return;
    document.querySelectorAll('link[rel~="icon"]').forEach(x => x.remove());   // 예전 탭 아이콘은 치움
    const tab = document.createElement('link');
    tab.rel = 'icon'; tab.href = 아이콘[그림];
    document.head.appendChild(tab);
  }

  // 4. 메인 화면에서 정한 추가·삭제·이름·순서를 그대로 읽기
  let 저장 = {};
  try { 저장 = JSON.parse(localStorage.getItem('sb_main_menu')) || {}; } catch(e) {}
  const 목록 = [];
  (저장.items || []).forEach(s => {
    const m = 기본메뉴.find(x => x.id === s.id);
    if (m) 목록.push({ ...m, name:s.name || m.name });
    else if (/^https?:\/\//i.test(s.url || '')) 목록.push({ id:s.id, name:s.name, url:s.url });  // 메인에서 추가한 웹
  });
  기본메뉴.forEach(m => {
    if ((저장.removed || []).includes(m.id) || 목록.some(x => x.id === m.id)) return;   // 삭제한 것은 뺌
    if (m.id === 'veh') 목록.unshift(m); else 목록.push(m);                             // 새로 생긴 '차량 관리'는 맨 앞
  });

  // 5. 입력하던 칸을 기억해 두었다가, 다른 메뉴로 갈 때 한 번 물어보기
  const 만진칸 = new Set();
  const 찾기칸 = ['q','qname','f_find','f_search'];          // 찾기용 칸은 물어보지 않음
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.matches && t.matches('textarea, input:not([type]), input[type=text], input[type=tel]') && !찾기칸.includes(t.id)) 만진칸.add(t);
  }, true);
  function 입력중(){
    return [...만진칸].some(t => t.isConnected && t.offsetParent !== null && t.value.trim() !== '');
  }

  // 6. 메뉴 줄 그리기
  const style = document.createElement('style');
  style.textContent =
    '#sbnav{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 10px;padding:8px;background:#14213d;border-radius:10px;font-family:"Malgun Gothic",sans-serif}' +
    '#sbnav a{display:flex;align-items:center;gap:6px;min-height:40px;padding:0 10px;border-radius:8px;background:#fff;color:#14213d;text-decoration:none;font-size:15px;font-weight:700;line-height:1.2}' +
    '#sbnav a.now{background:#ffd23f}' +
    '#sbsub{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:-4px 0 10px;font-family:"Malgun Gothic",sans-serif}' +
    '#sbsub a{display:flex;align-items:center;justify-content:center;min-height:42px;padding:0 14px;border:2px solid #14213d;border-radius:8px;background:#fff;color:#14213d;text-decoration:none;font-size:15px;font-weight:700}' +
    '#sbsub a.now{background:#14213d;color:#fff}' +
    '#sbnav img{width:22px;height:22px;margin:0}' +
    // 좁은 휴대폰에서는 아이콘 아래에 글씨를 두어 한 줄로
    '@media (max-width:600px){#sbnav{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;padding:6px}#sbnav a{min-width:0;overflow-wrap:anywhere;flex-direction:column;justify-content:center;gap:3px;padding:6px 2px;font-size:12px;text-align:center;word-break:keep-all}}' +
    '@media print{#sbnav,#sbsub{display:none !important}}';          // 인쇄할 때는 안 나옴
  document.head.appendChild(style);

  const 새아이콘 = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#46536e"/><g fill="none" stroke="#fff" stroke-width="2.2"><circle cx="16" cy="16" r="9"/><path d="M7 16h18M16 7c-6 6-6 12 0 18M16 7c6 6 6 12 0 18"/></g></svg>');
  const nav = document.createElement('div');
  nav.id = 'sbnav';
  const 부 = document.createElement('div');
  부.id = 'sbsub';
  // 다른 화면으로 넘어갈 때만 물어봄 (같은 화면에서 칸만 바꾸면 입력이 그대로 남음)
  function 이동확인(a){
    a.addEventListener('click', e => {
      if (new URL(a.href).pathname.replace(/index\.html$/, '').toLowerCase() === 화면()) return;
      if (입력중() && !confirm("입력하던 내용이 있습니다. '등록'이나 '저장'을 안 했으면 사라질 수 있습니다.\n그래도 이동할까요?")) e.preventDefault();
    });
  }
  function 단추(상자, 글, 그림, 주소, 지금화면){
    const a = document.createElement('a');
    a.href = 주소;
    if (지금화면) { a.className = 'now'; a.setAttribute('aria-current','page'); }
    if (그림) { const img = document.createElement('img'); img.src = 그림; img.alt = ''; a.append(img); }
    a.append(글);
    이동확인(a);
    상자.appendChild(a);
  }
  function 그리기(){
    const 여기 = 지금메뉴();
    nav.textContent = ''; 부.textContent = '';
    단추(nav, '메인', 아이콘.home, BASE + 'SB_CCTV_APP/main.html', false);
    목록.forEach(m => 단추(nav, m.name, 아이콘[m.id] || 새아이콘, m.url || BASE + m.path.slice(1), m.id === 여기));
    // 지금 메뉴에 부메뉴가 있으면 둘째 줄에 보여 줌
    const 묶음 = 목록.find(m => m.id === 여기 && m.subs);
    if (묶음) 묶음.subs.forEach(x => {
      const u = new URL(BASE + x.path.slice(1));
      const 켜짐 = u.pathname.toLowerCase() === 화면() && (!u.hash || u.hash === location.hash);
      단추(부, x.name, '', u.href, 켜짐);
    });
    부.hidden = !묶음;
    탭아이콘();
  }
  document.body.prepend(nav, 부);
  그리기();
  window.addEventListener('hashchange', 그리기);   // 주소 끝(#car 등)이 바뀌면 다시 표시
  window.addEventListener('sbmenu', 그리기);       // CCTV 화면 안에서 칸을 바꿨을 때
})();
