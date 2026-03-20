(function () {
  const page = location.pathname.split('/').pop();
  const map = {
    'food-strategy.html':    { key: '美食', tpl: 'officialFood' },
    'spot-strategy.html':    { key: '景点', tpl: 'officialSpot' },
    'traffic-strategy.html': { key: '交通', tpl: 'officialTraffic' }
  };
  const cfg = map[page];
  if (!cfg) return;

  const container = document.querySelector('.route-container');
  if (!container) return;

  /* 1. 官方预置攻略（只读） */
  const official = document.getElementById(cfg.tpl);
  let html = official ? official.innerHTML : '';

  /* 2. 用户发布的攻略（可删） */
  const userList = JSON.parse(localStorage.getItem(cfg.key + 'Strategies') || '[]');
  userList.forEach((it, idx) => {
    html += `
    <li class="route-card" data-id="${it.id}" data-cate="${cfg.key}">
      <img src="${it.img}" class="route-image">
      <div class="route-content">
        <div class="route-title">
          <span>${it.title}</span>
          <button class="del-btn" style="background:#ff7e5f;color:#fff;border:none;padding:4px 8px;border-radius:4px;font-size:12px;">删除</button>
        </div>
        <div class="route-features">
          <strong>🌟 作者：${it.author} · ${it.createAt}</strong>
          <p style="margin:10px 0;">${it.content}</p>
        </div>
      </div>
    </li>`;
  });

  container.innerHTML = html || '<li style="grid-column:1/-1;text-align:center;color:#999;">暂无攻略，快去发布第一条吧！</li>';

  /* 3. 绑定删除按钮 */
  container.addEventListener('click', e => {
    if (!e.target.classList.contains('del-btn')) return;
    const card = e.target.closest('.route-card');
    const id   = card.dataset.id;
    const cate = card.dataset.cate;
    let arr = JSON.parse(localStorage.getItem(cate + 'Strategies') || '[]');
    arr = arr.filter(v => v.id !== id);
    localStorage.setItem(cate + 'Strategies', JSON.stringify(arr));
    card.remove();   // DOM 直接删掉，无需刷新
  });
})();