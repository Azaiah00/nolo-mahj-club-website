/* The Nolo Mahj Club — tile engine
   Draws American mahjong tiles as crisp inline SVG.
   Codes: d1-d9 (Dots), b1-b9 (Bams), c1-c9 (Craks), wN wE wS wW (Winds),
   red / green / soap (Dragons), f (Flower, drawn with the club's iris), j (Joker), back (face down). */
(function () {
  var cs = document.currentScript;
  var BASE = cs && cs.src ? cs.src.replace(/js\/tiles\.js(\?.*)?$/, '') : '';
  var C = {
    face: '#FBF8F0', faceShade: '#EFE9DB', back: '#46598A', backDeep: '#2C3F6B',
    navy: '#1E325A', blue: '#2F4A8A', red: '#B8323A', green: '#2E7D5B', gold: '#C9A86A', line: '#D9D1BF'
  };
  var CJK = "'Noto Serif SC','Songti SC','SimSun','Noto Serif CJK SC',serif";
  var NUM = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  var WIND = { N: '北', E: '東', S: '南', W: '西' };
  var uid = 0;

  function shell(inner, opts) {
    opts = opts || {};
    var id = 'tg' + (uid++);
    var label = opts.label ? ' role="img" aria-label="' + opts.label + '"' : ' aria-hidden="true"';
    return '<svg class="tile-svg" viewBox="0 0 60 82" xmlns="http://www.w3.org/2000/svg"' + label + '>' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + C.face + '"/><stop offset="1" stop-color="' + C.faceShade + '"/></linearGradient></defs>' +
      '<rect x="1" y="5" width="58" height="76" rx="8" fill="' + C.backDeep + '"/>' +
      '<rect x="1" y="3" width="58" height="74" rx="8" fill="' + C.back + '"/>' +
      '<rect x="1" y="1" width="58" height="72" rx="8" fill="url(#' + id + ')"/>' +
      '<rect x="4.5" y="4.5" width="51" height="65" rx="5" fill="none" stroke="' + C.line + '" stroke-width="1"/>' +
      inner + '</svg>';
  }

  function backTile() {
    return '<svg class="tile-svg" viewBox="0 0 60 82" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect x="1" y="5" width="58" height="76" rx="8" fill="' + C.backDeep + '"/>' +
      '<rect x="1" y="1" width="58" height="76" rx="8" fill="' + C.back + '"/>' +
      '<rect x="6" y="6" width="48" height="66" rx="5" fill="none" stroke="#8FA2D4" stroke-opacity=".55" stroke-width="1.2"/>' +
      '<path d="M30 25 L38 39 L30 53 L22 39 Z" fill="none" stroke="' + C.gold + '" stroke-width="1.4"/>' +
      '<circle cx="30" cy="39" r="2.4" fill="' + C.gold + '"/></svg>';
  }

  function corner(t) {
    return '<text x="9" y="14.5" font-family="Manrope,system-ui,sans-serif" font-weight="800" font-size="8" fill="' + C.navy + '">' + t + '</text>';
  }

  /* ---------- Dots ---------- */
  var DOTS = {
    1: [[30, 39, 14]],
    2: [[30, 24, 9], [30, 54, 9]],
    3: [[19, 21, 7.5], [30, 39, 7.5], [41, 57, 7.5]],
    4: [[20, 26, 8], [40, 26, 8], [20, 52, 8], [40, 52, 8]],
    5: [[19, 23, 7], [41, 23, 7], [30, 39, 7], [19, 55, 7], [41, 55, 7]],
    6: [[20, 21, 7], [40, 21, 7], [20, 39, 7], [40, 39, 7], [20, 57, 7], [40, 57, 7]],
    7: [[19, 18, 5.6], [30, 25, 5.6], [41, 32, 5.6], [20, 47, 5.6], [40, 47, 5.6], [20, 60, 5.6], [40, 60, 5.6]],
    8: [[20, 18, 5.8], [40, 18, 5.8], [20, 32, 5.8], [40, 32, 5.8], [20, 46, 5.8], [40, 46, 5.8], [20, 60, 5.8], [40, 60, 5.8]],
    9: [[17, 22, 6], [30, 22, 6], [43, 22, 6], [17, 39, 6], [30, 39, 6], [43, 39, 6], [17, 56, 6], [30, 56, 6], [43, 56, 6]]
  };
  function dotColor(n, i) {
    var pal = [C.blue, C.green, C.red];
    if (n === 1) return C.blue;
    if (n === 5 && i === 2) return C.red;
    if (n === 3) return [C.blue, C.red, C.green][i];
    if (n === 7) return i < 3 ? C.green : C.red;
    if (n === 9) return pal[Math.floor(i / 3)];
    return i % 2 ? C.green : C.blue;
  }
  function dot(x, y, r, col) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.64).toFixed(2) + '" fill="' + C.face + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.36).toFixed(2) + '" fill="' + col + '"/>' +
      (r > 10 ? '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.84).toFixed(2) + '" fill="none" stroke="' + C.face + '" stroke-width="1"/>' : '');
  }
  function dots(n) {
    var s = '';
    DOTS[n].forEach(function (p, i) { s += dot(p[0], p[1], p[2], dotColor(n, i)); });
    return s + corner(n);
  }

  /* ---------- Bams ---------- */
  function stick(x, y, h, col) {
    var w = 6, top = y - h / 2;
    return '<rect x="' + (x - w / 2) + '" y="' + top + '" width="' + w + '" height="' + h + '" rx="3" fill="' + col + '"/>' +
      '<rect x="' + (x - w / 2) + '" y="' + (y - 0.9) + '" width="' + w + '" height="1.8" fill="' + C.face + '" opacity=".85"/>' +
      '<rect x="' + (x - 1) + '" y="' + (top + 2) + '" width="2" height="' + (h - 4) + '" rx="1" fill="#fff" opacity=".18"/>';
  }
  var BAMS = {
    2: [[30, 24, 20], [30, 54, 20]],
    3: [[30, 24, 20], [21, 54, 20], [39, 54, 20]],
    4: [[21, 24, 20], [39, 24, 20], [21, 54, 20], [39, 54, 20]],
    5: [[19, 24, 20], [41, 24, 20], [30, 39, 20, 1], [19, 54, 20], [41, 54, 20]],
    6: [[17, 24, 20], [30, 24, 20], [43, 24, 20], [17, 54, 20], [30, 54, 20], [43, 54, 20]],
    7: [[30, 17, 13, 1], [17, 39, 15], [30, 39, 15], [43, 39, 15], [17, 59, 15], [30, 59, 15], [43, 59, 15]],
    8: [[15, 24, 20], [25, 24, 20], [35, 24, 20], [45, 24, 20], [15, 54, 20], [25, 54, 20], [35, 54, 20], [45, 54, 20]],
    9: [[17, 20, 15], [30, 20, 15, 1], [43, 20, 15], [17, 39, 15], [30, 39, 15, 1], [43, 39, 15], [17, 58, 15], [30, 58, 15, 1], [43, 58, 15]]
  };
  function bird() {
    return '<path d="M12 50 L22 44 L20 54 Z" fill="' + C.green + '"/>' +
      '<ellipse cx="30" cy="46" rx="12" ry="9" fill="' + C.green + '"/>' +
      '<path d="M24 44 Q31 35 38 45 Q30 42 24 44 Z" fill="#5FA37E"/>' +
      '<circle cx="39" cy="32" r="6.5" fill="' + C.green + '"/>' +
      '<path d="M37 25.5 Q39 21 42 24 Q40 24.5 39.5 26.5 Z" fill="' + C.red + '"/>' +
      '<path d="M45 31 L50 33 L45 34.5 Z" fill="' + C.gold + '"/>' +
      '<circle cx="40.5" cy="31" r="1.4" fill="' + C.face + '"/><circle cx="40.8" cy="31" r=".7" fill="' + C.navy + '"/>' +
      '<path d="M26 55 L25 62 M33 55 L34 62" stroke="' + C.red + '" stroke-width="1.6" stroke-linecap="round"/>';
  }
  function bams(n) {
    if (n === 1) return bird() + corner(1);
    var s = '';
    BAMS[n].forEach(function (p) { s += stick(p[0], p[1], p[2], p[3] ? C.red : C.green); });
    return s + corner(n);
  }

  /* ---------- Craks ---------- */
  function craks(n) {
    return '<text x="30" y="33" text-anchor="middle" font-family="' + CJK + '" font-weight="700" font-size="21" fill="' + C.navy + '">' + NUM[n] + '</text>' +
      '<text x="30" y="63" text-anchor="middle" font-family="' + CJK + '" font-weight="700" font-size="25" fill="' + C.red + '">萬</text>' + corner(n);
  }

  /* ---------- Honors ---------- */
  function wind(k) {
    return '<text x="30" y="50" text-anchor="middle" font-family="' + CJK + '" font-weight="700" font-size="32" fill="' + C.navy + '">' + WIND[k] + '</text>' + corner(k);
  }
  function dragon(kind) {
    if (kind === 'red') return '<text x="30" y="52" text-anchor="middle" font-family="' + CJK + '" font-weight="700" font-size="36" fill="' + C.red + '">中</text>';
    if (kind === 'green') return '<text x="30" y="51" text-anchor="middle" font-family="' + CJK + '" font-weight="700" font-size="32" fill="' + C.green + '">發</text>';
    return '<rect x="13" y="14" width="34" height="48" rx="2" fill="none" stroke="' + C.blue + '" stroke-width="3"/>' +
      '<rect x="18" y="19" width="24" height="38" rx="1" fill="none" stroke="' + C.blue + '" stroke-width="1.2" stroke-dasharray="3 2"/>';
  }
  function flower() {
    return '<image href="' + BASE + 'assets/img/iris.webp" x="9" y="9" width="42" height="57" preserveAspectRatio="xMidYMid meet"/>';
  }
  function joker() {
    var star = function (cx, cy, r, col) {
      var p = '';
      for (var i = 0; i < 10; i++) {
        var a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * 0.45 : r;
        p += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(2) + ' ' + (cy + rr * Math.sin(a)).toFixed(2);
      }
      return '<path d="' + p + 'Z" fill="' + col + '"/>';
    };
    return star(30, 27, 13, C.gold) + star(17, 15, 4, C.blue) + star(44, 15, 3.4, C.red) +
      '<text x="30" y="55" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-weight="600" font-size="10.5" letter-spacing="1.2" fill="' + C.navy + '">JOKER</text>' +
      '<rect x="14" y="59" width="32" height="1.6" rx=".8" fill="' + C.gold + '"/>';
  }

  var NAMES = {
    d: 'Dot', b: 'Bam', c: 'Crak'
  };
  var WIND_NAMES = { N: 'North Wind', E: 'East Wind', S: 'South Wind', W: 'West Wind' };

  function name(code) {
    if (code === 'back') return 'Face-down tile';
    if (code === 'red') return 'Red Dragon';
    if (code === 'green') return 'Green Dragon';
    if (code === 'soap') return 'White Dragon (Soap)';
    if (code === 'f') return 'Flower';
    if (code === 'j') return 'Joker';
    if (code[0] === 'w') return WIND_NAMES[code[1]];
    return code[1] + ' ' + NAMES[code[0]];
  }

  function svg(code, withLabel) {
    var o = withLabel ? { label: name(code) + ' tile' } : null, t = code[0], n = parseInt(code.slice(1), 10);
    if (code === 'back') return backTile();
    if (code === 'red' || code === 'green' || code === 'soap') return shell(dragon(code), o);
    if (code === 'f') return shell(flower(), o);
    if (code === 'j') return shell(joker(), o);
    if (t === 'w') return shell(wind(code[1]), o);
    if (t === 'd') return shell(dots(n), o);
    if (t === 'b') return shell(bams(n), o);
    if (t === 'c') return shell(craks(n), o);
    return backTile();
  }

  function renderAll(root) {
    (root || document).querySelectorAll('[data-tile]').forEach(function (el) {
      if (el.dataset.rendered) return;
      el.innerHTML = svg(el.dataset.tile, el.hasAttribute('data-tile-label'));
      el.dataset.rendered = '1';
    });
  }

  window.NoloTiles = { svg: svg, name: name, renderAll: renderAll };
})();
