const s = SIMS.find((x) => x.id === new URLSearchParams(location.search).get('id')) || SIMS[0];
const isTool = s.group === 'tool';
const url = `${SITE}${s.path}/`;

/* ---------- 頁面內容 ---------- */
const dl = (rows) => rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');

document.title = `${s.name}｜光之戰士練習場`;
$('crumbGroup').textContent = isTool ? '工具與小遊戲' : '副本練習';
$('crumbGroup').href = isTool ? 'index.html#tools' : 'index.html#duties';
$('name').innerHTML = s.name + wipTag(s);
$('en').textContent = s.en;
$('text').textContent = s.text;
$('poster').src = `img/${s.id}.jpg`;
$('tab').href = url;
$('old').hidden = !s.old;
if (s.old) $('old').href = `${SITE}${s.old}/`;
$('roles').hidden = !s.roles;
$('go').textContent = isTool ? '開啟' : '開始練習';
$('mechs').innerHTML = s.mechs.map((m) => `<li>${m}</li>`).join('');
$('keys').innerHTML = dl(s.keys.map(([k, v]) => [`<kbd>${k}</kbd>`, v]));
initRoles();

function renderFacts() {
  const r = s.stats && record(s);
  $('facts').innerHTML = dl(
    [
      ['類型', GROUPS[s.group]],
      ['等級', s.level],
      ['版本', s.patch],
      s.guide && ['攻略依據', s.guide],
      s.auto && ['自動示範', '可以看 8 人自動跑一遍'],
      r && ['練習紀錄', r.tries ? `通過 ${r.clears}／嘗試 ${r.tries}` : '還沒有紀錄'],
    ].filter(Boolean),
  );
}
renderFacts();

const others = SIMS.filter((x) => x !== s);
const pair = others.find((x) => x.id === s.pair);
$('more').innerHTML = [pair, ...others.filter((x) => x !== pair)].filter(Boolean).slice(0, 3).map(cardHtml).join('');

/* ---------- 開始／結束 ---------- */
function applyRole(frame) {
  // 上線後和練習場同網域，可以替玩家選好職能；不同網域時瀏覽器會擋，維持練習場的預設值
  try {
    const sel = frame.contentDocument.getElementById('role');
    sel.value = role;
    sel.dispatchEvent(new Event('change'));
  } catch (e) {}
}
function setPlaying(on) {
  $('sim').classList.toggle('playing', on);
  $('start').hidden = on;
  $('stop').hidden = $('full').hidden = !on;
}
function start() {
  const f = document.createElement('iframe');
  f.title = s.name;
  f.allow = 'fullscreen; clipboard-write; autoplay';
  f.src = url;
  f.addEventListener('load', () => {
    if (s.roles) applyRole(f);
    f.classList.add('on');
    $('player').classList.remove('loading');
    f.contentWindow.focus();
  });
  $('stage').replaceChildren(f);
  $('player').classList.add('loading');
  setPlaying(true);
  $('player').scrollIntoView({ block: 'center', behavior: 'smooth' });
}
function stop() {
  $('stage').replaceChildren();
  $('player').classList.remove('loading');
  setPlaying(false);
  renderFacts();
}

$('go').addEventListener('click', start);
$('stop').addEventListener('click', stop);
$('full').addEventListener('click', () => $('player').requestFullscreen().catch(() => {}));
document.addEventListener('fullscreenchange', () => {
  const f = $('stage').firstElementChild;
  if (f) f.contentWindow.focus();
});

// 從首頁按「開始練習」過來：直接開始，並清掉 #start，重新整理時才不會又自動開始
if (location.hash === '#start') {
  history.replaceState(null, '', location.pathname + location.search);
  start();
}
