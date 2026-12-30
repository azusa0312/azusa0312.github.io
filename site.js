/* 首頁和副本頁共用 */
const $ = (id) => document.getElementById(id);

const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
};

// 練習場把成績存在同網域的 localStorage，所以這裡讀得到
function record(s) {
  try {
    const r = JSON.parse(store.get(s.stats));
    return { tries: Number(r.tries) || 0, clears: Number(r.clears) || 0 };
  } catch (e) {
    return { tries: 0, clears: 0 };
  }
}

const wipTag = (s) => (s.wip ? '<b class="wip">製作中</b>' : '');

function cardHtml(s) {
  const n = s.stats ? record(s).clears : 0;
  return `<a class="card" href="sim.html?id=${s.id}">
    <span class="pic"><img src="img/${s.id}.jpg" alt="" loading="lazy" /></span>
    <span class="body">
      <span class="meta"><b class="${s.group}">${GROUPS[s.group]}</b>${wipTag(s)}版本 ${s.patch}${n ? `<em>通過 ${n} 次</em>` : ''}</span>
      <strong>${s.name}</strong>
      <span class="txt">${s.text}</span>
    </span>
  </a>`;
}

/* ---------- 職能選擇（首頁與副本頁共用同一個選擇） ---------- */
const ROLES = { MT: 'tank', ST: 'tank', H1: 'heal', H2: 'heal', D1: 'dps', D2: 'dps', D3: 'dps', D4: 'dps' };
let role = ROLES[store.get('hub-role')] ? store.get('hub-role') : 'D1';

function initRoles(onChange) {
  $('roleBtns').innerHTML = Object.entries(ROLES)
    .map(([r, c]) => `<button type="button" class="${c}" aria-pressed="${r === role}">${r}</button>`)
    .join('');
  $('roleBtns').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    role = b.textContent;
    store.set('hub-role', role);
    for (const x of $('roleBtns').children) x.setAttribute('aria-pressed', x === b);
    if (onChange) onChange();
  });
}

/* ---------- 贊助視窗：右上角按鈕打開，QR code 圖是 img/donate.png，網址寫在按鈕的 href ---------- */
$('tip').addEventListener('click', (e) => {
  e.preventDefault();
  let d = $('donate');
  if (!d) {
    d = document.createElement('dialog');
    d.id = 'donate';
    d.setAttribute('aria-labelledby', 'donateTitle');
    d.innerHTML = `<h2 id="donateTitle">請我喝杯咖啡</h2>
      <p>這裡的練習場都可以免費使用。<br />如果有幫到你，歡迎請我喝杯咖啡。</p>
      <img src="img/donate.png" width="246" height="246" alt="歐付寶贊助頁的 QR code" />
      <p>用手機掃描，或直接開啟贊助頁。</p>
      <div class="acts">
        <a class="btn main" href="${$('tip').href}" target="_blank" rel="noopener">前往歐付寶</a>
        <button class="btn" type="button">關閉</button>
      </div>`;
    document.body.append(d);
    d.addEventListener('click', (ev) => {
      if (ev.target === d || ev.target.closest('button')) d.close();
    });
  }
  d.showModal();
});
