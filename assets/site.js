/* ながれぼしナビ 公開サイト。スクリプトが動かなくても、内容はすべて読めるようにしてある。 */
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canObserve = 'IntersectionObserver' in window;

  // ヘッダー: 少しスクロールしたら背景をつける
  const header = document.querySelector('.site-header');
  if (header && !header.classList.contains('solid')) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 画面に入った部分を、ふわっと表示する
  const targets = document.querySelectorAll('.reveal');
  if (canObserve && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach((el) => io.observe(el));
  } else {
    targets.forEach((el) => el.classList.add('in'));
  }

  // ヒーローの動画は、見えている間だけ再生する
  const video = document.querySelector('video[data-autoplay]');
  if (video) {
    if (reduceMotion) {
      video.controls = true;   // 「視差効果を減らす」の人には自動で動かさず、自分で再生できるようにする
    } else if (canObserve) {
      new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) video.play().catch(() => {});
          else video.pause();
        }
      }, { threshold: 0.2 }).observe(video);
    } else {
      video.play().catch(() => {});
    }
  }

  // 一年の流星群: きょうから見て次に来るものに印をつける(日付は毎年ほぼ同じ時期の目安)
  const showers = [...document.querySelectorAll('[data-peak]')];
  if (showers.length) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let next = null;
    let nextWait = Infinity;
    for (const el of showers) {
      const [month, day] = el.dataset.peak.split('-').map(Number);
      let peak = new Date(today.getFullYear(), month - 1, day);
      if (peak < today) peak = new Date(today.getFullYear() + 1, month - 1, day);
      const wait = peak - today;
      if (wait < nextWait) { nextWait = wait; next = el; }
    }
    const name = next && next.querySelector('.shower-name');
    if (name) {
      const tag = document.createElement('span');
      tag.className = 'tag next';
      tag.textContent = 'つぎはこれ';
      name.appendChild(tag);
    }
  }

  // App Storeで公開されたら、「近日公開」を入手ボタンに自動で切り替える。
  // Appleの公開情報(iTunes Search API)に、このアプリが載っているかだけを問い合わせる。
  const slots = document.querySelectorAll('[data-store]');
  if (slots.length && window.fetch) {
    const APP_ID = '6797236878';
    fetch(`https://itunes.apple.com/lookup?id=${APP_ID}&country=jp`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !data.resultCount) return;
        slots.forEach((slot) => {
          const link = document.createElement('a');
          link.className = 'btn';
          link.href = `https://apps.apple.com/jp/app/id${APP_ID}`;
          link.textContent = 'App Storeで入手';
          slot.replaceChildren(link);
        });
      })
      .catch(() => {});
  }
})();
