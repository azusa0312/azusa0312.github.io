/* ---------- 最上方的預覽：選副本時切換背景、介紹與按鈕 ---------- */
let cur = SIMS.find((s) => s.id === store.get('hub-last')) || SIMS[0];

$('art').innerHTML = SIMS.map((s) => `<img data-id="${s.id}" alt="" />`).join('');
$('thumbs').innerHTML = SIMS.map(
  (s) => `<button type="button" data-id="${s.id}"><span class="pic"><img src="img/${s.id}.jpg" alt="" />${wipTag(s)}</span>${s.name}</button>`,
).join('');

function renderButtons() {
  $('go').textContent = cur.roles ? `以 ${role} 開始練習` : '開啟';
  $('go').href = `sim.html?id=${cur.id}#start`;
  $('moreInfo').href = `sim.html?id=${cur.id}`;
}

function show(s) {
  cur = s;
  store.set('hub-last', s.id);
  document.querySelectorAll('#art img').forEach((im) => {
    const on = im.dataset.id === s.id;
    if (on && !im.src) im.src = `img/${s.id}.jpg`;
    im.classList.toggle('on', on);
  });
  for (const b of $('thumbs').children) {
    const on = b.dataset.id === s.id;
    b.setAttribute('aria-pressed', on);
    if (on) $('thumbs').scrollTo({ left: b.offsetLeft - $('thumbs').offsetLeft - ($('thumbs').clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
  }
  const n = s.stats ? record(s).clears : 0;
  $('info').innerHTML = `<span class="meta"><b class="${s.group}">${GROUPS[s.group]}</b>${wipTag(s)}Lv. ${s.level}　版本 ${s.patch}${n ? `<em>通過 ${n} 次</em>` : ''}</span>
    <h2>${s.name}</h2><p class="en" lang="en">${s.en}</p><p>${s.text}</p>
    <ul class="mechs">${s.mechs.map((m) => `<li>${m}</li>`).join('')}</ul>`;
  $('roles').hidden = !s.roles;
  renderButtons();
}

$('thumbs').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) show(SIMS.find((s) => s.id === b.dataset.id));
});
$('thumbs').addEventListener('keydown', (e) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  e.preventDefault();
  const s = SIMS[(SIMS.indexOf(cur) + step + SIMS.length) % SIMS.length];
  show(s);
  $('thumbs').querySelector(`[data-id=${s.id}]`).focus();
});

initRoles(renderButtons);
show(cur);

/* ---------- 下方的列表 ---------- */
$('dutyGrid').innerHTML = SIMS.filter((s) => s.group !== 'tool').map(cardHtml).join('');
$('toolGrid').innerHTML = SIMS.filter((s) => s.group === 'tool').map(cardHtml).join('');
