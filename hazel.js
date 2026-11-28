/* Hazel the squirrel as inline SVG. Same 200×200 geometry as the app (ui/Squirrel.kt). */
(function () {
  const C = {
    fur: '#FF9E2C', shade: '#EB7A0E', light: '#FFC475', tail: '#FF8F1F', tailShade: '#E66F00',
    cream: '#FFF3E0', ink: '#3A2A22', pink: '#FFA3A3', blush: '#FF7F7F', tongue: '#FF7A8A',
    nut: '#D9913F', nutShade: '#B8702A', cap: '#7A4A26', capLight: '#9A6436',
    red: '#FF4B4B', redShade: '#D93636', drop: '#5BC8FF',
  };
  const e = (cx, cy, rx, ry, f, rot = 0, extra = '') =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''} ${extra}/>`;
  const c = (cx, cy, r, f) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"/>`;
  const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
  const s = (d, col, w, extra = '') =>
    `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const rr = (x, y, w, h, r, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;

  function tail() {
    const L = [[150, 150, 30], [170, 112, 26], [166, 72, 23], [148, 42, 19], [128, 34, 12]];
    return `<g class="hz-tail">` + L.map(([x, y, r]) => c(x + 4, y + 4, r, C.tailShade)).join('') +
      L.map(([x, y, r]) => c(x, y, r, C.tail)).join('') +
      s('M146 160 Q176 132 168 96 Q160 66 146 50', C.light, 7, 'opacity=".9"') +
      s('M150 44 Q140 36 130 38', C.light, 5, 'opacity=".9"') + `</g>`;
  }
  const ears = () =>
    p('M48 66 C42 44 44 22 58 10 C70 22 82 38 86 54 Z', C.fur) + p('M56 58 C52 44 54 30 60 22 C68 32 74 42 76 52 Z', C.pink) +
    p('M152 66 C158 44 156 22 142 10 C130 22 118 38 114 54 Z', C.fur) + p('M144 58 C148 44 146 30 140 22 C132 32 126 42 124 52 Z', C.pink);
  const body = () => e(100, 150, 40, 38, C.fur) + e(100, 156, 26, 27, C.cream) + e(80, 186, 15, 8, C.shade) + e(120, 186, 15, 8, C.shade);
  const head = () =>
    e(100, 86, 54, 46, C.fur) + e(56, 102, 16, 14, C.fur) + e(144, 102, 16, 14, C.fur) + e(80, 52, 22, 10, C.light, -12) +
    e(100, 108, 30, 20, C.cream) + e(62, 108, 9, 5.5, C.blush, 0, 'opacity=".45"') + e(138, 108, 9, 5.5, C.blush, 0, 'opacity=".45"');
  function eyes(look = 0, pupil = 10, big = false) {
    return [78, 122].map(cx => `<g class="hz-eye" style="transform-origin:${cx}px 86px">` +
      e(cx, 84, 15, 18, '#fff') + c(cx + look, 88, pupil, C.ink) +
      c(cx + look + 3.5, 83, big ? 4.6 : 3.6, '#fff') + c(cx + look - 3, 92, big ? 2.2 : 1.6, '#fff') + `</g>`).join('');
  }
  const nose = () => p('M93 100 Q100 96 107 100 Q104 106 100 107 Q96 106 93 100 Z', C.ink);
  const teeth = y => rr(95, y, 4.8, 7, 1.6, '#fff') + rr(100.2, y, 4.8, 7, 1.6, '#fff');
  const mouthOpen = () =>
    p('M86 110 Q100 108 114 110 Q112 128 100 128 Q88 128 86 110 Z', C.ink) +
    p('M92 122 Q100 116 108 122 Q104 127 100 127 Q96 127 92 122 Z', C.tongue) + teeth(110);

  function face(m) {
    switch (m) {
      case 'happy': return eyes(1) + nose() + teeth(109.5) + s('M90 109 Q95 113 100 109 Q105 113 110 109', C.ink, 3);
      case 'wave': return eyes() + nose() + mouthOpen();
      case 'proud': return s('M64 88 Q78 74 92 88', C.ink, 5.5) + s('M108 88 Q122 74 136 88', C.ink, 5.5) + nose() + mouthOpen();
      case 'worried': return eyes(-3, 8) + s('M66 62 L86 56', C.shade, 6) + s('M134 62 L114 56', C.shade, 6) + nose() + teeth(110.5) +
        s('M88 112 Q92 108 96 112 Q100 116 104 112 Q108 108 112 112', C.ink, 3) + p('M150 52 Q158 64 154 70 Q148 74 145 68 Q144 62 150 52 Z', C.drop);
      case 'stop': return eyes(0, 9) + s('M66 58 L88 66', C.ink, 6) + s('M134 58 L112 66', C.ink, 6) + nose() + teeth(110.5) + s('M90 110 L110 110', C.ink, 3);
    }
    return '';
  }
  const acorn = (cx, cy, k) => `<g transform="translate(${cx} ${cy}) scale(${k})">` + e(0, 6, 12, 14, C.nut) +
    p('M4 -4 Q12 4 8 16 Q4 20 0 20 Q8 10 4 -4 Z', C.nutShade) + p('M-15 -2 Q-14 -13 0 -14 Q14 -13 15 -2 Q0 2 -15 -2 Z', C.cap) +
    s('M0 -14 Q2 -20 6 -21', C.cap, 3.5) + `</g>`;
  function pose(m) {
    switch (m) {
      case 'happy': case 'worried': return e(78, 142, 9, 13, C.shade, -35) + e(122, 142, 9, 13, C.shade, 35) + acorn(100, 136, 0.9);
      case 'wave': return e(80, 146, 9, 13, C.shade, -30) +
        `<g class="hz-wave" style="transform-origin:136px 136px">` + e(150, 122, 9, 17, C.shade, -40) + c(158, 108, 8, C.shade) + `</g>`;
      case 'proud': return e(46, 124, 9, 16, C.shade, 55) + e(154, 124, 9, 16, C.shade, -55);
      case 'stop': return e(76, 144, 9, 13, C.shade, -30) + s('M172 152 L172 92', C.capLight, 6) + c(172, 70, 22, C.redShade) +
        c(172, 68, 22, C.red) + rr(159, 63.5, 26, 9, 4.5, '#fff') + e(154, 136, 8, 15, C.shade, -58) + c(170, 126, 8, C.shade);
    }
    return '';
  }

  window.hazelSVG = function (mood = 'happy', label = 'Hazel the squirrel') {
    return `<svg viewBox="0 0 200 200" role="img" aria-label="${label}" class="hazel hazel-${mood}">` +
      e(100, 194, 46, 6, '#000', 0, 'opacity=".07"') + tail() + `<g class="hz-head">` + ears() + `</g>` + body() +
      `<g class="hz-head">` + head() + face(mood) + `</g>` + pose(mood) + `</svg>`;
  };
  window.hazelHeadSVG = function (mood = 'happy') {
    return `<svg viewBox="44 24 112 112" aria-hidden="true" class="hazel-head">` + ears() + head() + face(mood) + `</svg>`;
  };

  document.querySelectorAll('[data-hazel]').forEach(el => { el.innerHTML = hazelSVG(el.dataset.hazel, el.dataset.label); });
  document.querySelectorAll('[data-hazel-head]').forEach(el => { el.innerHTML = hazelHeadSVG(el.dataset.hazelHead); });
})();
