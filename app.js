/* Hero demo + supported-apps strip. */
(function () {
  // ---- Supported apps (real logos, styled like their app icons) ----
  const APPS = [
    { name: 'Instagram Reels', logo: 'instagram', bg: 'linear-gradient(45deg,#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5)', fill: '#fff', tag: 'Free' },
    { name: 'YouTube Shorts', logo: 'shorts', bg: '#fff', fill: '#FF0033', border: true, tag: 'Pro' },
    { name: 'TikTok', logo: 'tiktok', bg: '#010101', fill: '#fff', tag: 'Pro' },
    { name: 'Facebook Reels', logo: 'facebook', bg: '#fff', fill: '#0866FF', border: true, tag: 'Pro' },
    { name: 'Snapchat Spotlight', logo: 'snapchat', bg: '#FFFC00', fill: '#fff', stroke: '#000', tag: 'Pro' },
  ];
  const list = document.getElementById('appList');
  if (list && window.LOGOS) {
    list.innerHTML = APPS.map(a => {
      const d = window.LOGOS[a.logo];
      const stroke = a.stroke ? ` stroke="${a.stroke}" stroke-width="1.4" stroke-linejoin="round"` : '';
      return `<li><span class="tile${a.border ? ' border' : ''}" style="background:${a.bg}">` +
        `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="${a.fill}"${stroke}/></svg></span>` +
        `${a.name} <span class="tag${a.tag === 'Pro' ? ' pro' : ''}">${a.tag}</span></li>`;
    }).join('');
  }

  // ---- Hero: reels whiz by, Hazel counts 17 → 20, then her stop screen slides up ----
  const reels = document.getElementById('reels');
  const count = document.getElementById('count');
  const bubble = document.getElementById('bubble');
  const face = document.getElementById('bubbleFace');
  const block = document.getElementById('block');
  if (!reels) return;

  const CAPS = [
    ['POV: it\'s 2 a.m. again', '@nightowl', '#7F5AF0,#2CB1BC'],
    ['wait for it…', '@cliffhanger', '#FF8E53,#FE6B8B'],
    ['part 47 of 112', '@neverending', '#43C6AC,#191654'],
    ['one more. ok one more.', '@samejoke', '#F7971E,#FFD200'],
    ['you\'re still here?', '@hazel', '#1CB0F6,#58CC02'],
    ['this changed my life (it didn\'t)', '@hottakes', '#EE0979,#FF6A00'],
  ];
  reels.innerHTML = CAPS.map(([cap, user, g]) =>
    `<div class="reel" style="background:linear-gradient(160deg,${g})">` +
    `<div class="reel-icons"><span></span><span></span><span></span></div>` +
    `<p class="reel-cap">${cap}</p><p class="reel-user">${user}</p></div>`).join('');

  const START = 17, LIMIT = 20;
  let n = START, i = 0;
  const setFace = mood => { face.innerHTML = window.hazelHeadSVG(mood); };
  const render = () => {
    count.textContent = n;
    count.classList.toggle('full', n >= LIMIT);
    setFace(n >= LIMIT ? 'stop' : 'worried');
  };
  render();

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function tick() {
    if (n >= LIMIT) { // the next swipe hits the bouncer
      block.classList.add('on');
      setTimeout(() => {
        block.classList.remove('on');
        n = START; i = 0;
        reels.style.transition = 'none';
        reels.style.transform = 'translateY(0)';
        void reels.offsetHeight;
        reels.style.transition = '';
        render();
        setTimeout(tick, 1600);
      }, 3400);
      return;
    }
    i = (i + 1) % CAPS.length;
    reels.style.transform = `translateY(-${i * 100}%)`;
    n++;
    bubble.classList.add('bump');
    setTimeout(() => { bubble.classList.remove('bump'); render(); }, 140);
    setTimeout(tick, 1500);
  }
  setTimeout(tick, 1800);
})();
