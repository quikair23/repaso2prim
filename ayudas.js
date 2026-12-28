/* =====================================================================
   AYUDAS PARA ESCRIBIR LOS TEMAS (se cargan antes de temas/<id>.js)
   Opciones:  o('🍎','Manzana',1)   T('texto',1)   N(245,1)   (1 = correcta)
   Relojes:   HORA(4,15) → «Las 4 y cuarto»   CLK(h,m,tamaño)   DIG(h,m)   CLK2   CLKS
   Bloques:   BLK(c,d,u)   BLKS(...)    Diagramas: PT(total,a,b)   CF(a,'+38')
   Textos:    LECTURA('título', '<p>…</p>')
   Entrenamiento: U('idApartado') y rnd(a,b) para los generadores TRAIN_GEN
   ===================================================================== */
const U = id => UNITS.find(u => u.id === id);
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const LECTURA = (titulo, html) => `<div class="lect"><b>${titulo}</b>${html}</div>`;

/* El 4.º dato (why) es el «¿Por qué está mal?» de esa opción: T('Las 5', 0, 'Mira la aguja corta…') */
const o = (e, txt, ok, why) => ({e, txt, ok: !!ok, why});
const N = (n, ok, why) => o(String(n), '', ok, why);   // opción que es un número grande
const T = (txt, ok, why) => o('', txt, ok, why);       // opción solo con texto

/* ---------- Geometría ----------
   LIN('recta' | 'curva' | 'curvaC' | 'poli' | 'poliC' | 'mixta' | 'mixtaC' | 'paralelas' | 'secantes' | 'perpendiculares', tamaño)
   SIM('corazon' | 'casa' | 'triangulo' | 'mariposa' | 'estrella' | 'pez' | 'bandera' | 'triRect' | 'ele' | 'nube' | 'flecha',
       eje: 'v' | 'h' | 'd' | '' (sin eje), tamaño, mitad: true = solo la mitad izquierda) */
const LIN = (k, w = 130) => {
  const P = {
    recta:'<line x1="12" y1="72" x2="118" y2="18"/>',
    curva:'<path d="M10 62 C 36 0, 72 96, 120 26"/>',
    curvaC:'<path d="M28 46 C 22 10, 92 4, 108 34 C 122 62, 70 86, 46 76 C 34 70, 30 60, 28 46 Z"/>',
    poli:'<polyline points="10,70 36,20 62,62 88,18 120,56"/>',
    poliC:'<polygon points="22,72 30,18 84,12 112,52 64,82"/>',
    mixta:'<path d="M10 70 L 56 70 C 82 70, 84 18, 120 18"/>',
    mixtaC:'<path d="M20 76 L 20 30 C 20 4, 110 4, 110 30 L 110 76 Z"/>',
    paralelas:'<line x1="10" y1="26" x2="120" y2="26"/><line x1="10" y1="64" x2="120" y2="64"/>',
    secantes:'<line x1="12" y1="12" x2="118" y2="78"/><line x1="12" y1="76" x2="118" y2="14"/>',
    perpendiculares:'<line x1="14" y1="46" x2="116" y2="46"/><line x1="65" y1="6" x2="65" y2="86"/><polyline points="65,34 77,34 77,46" stroke-width="3"/>',
  };
  return `<svg width="${w}" height="${Math.round(w * 90 / 130)}" viewBox="0 0 130 90" role="img"><g fill="none" stroke="#3a86ff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${P[k] || ''}</g></svg>`;
};
const SIM = (k, eje = 'v', w = 120, mitad = false) => {
  const F = {
    corazon:'<path d="M50 86 C 18 62, 6 42, 14 26 C 22 10, 44 12, 50 28 C 56 12, 78 10, 86 26 C 94 42, 82 62, 50 86 Z" fill="#ff5d8f"/>',
    casa:'<polygon points="50,10 88,42 80,42 80,88 20,88 20,42 12,42" fill="#ffb703"/><rect x="42" y="60" width="16" height="28" fill="#8b5a2b"/>',
    triangulo:'<polygon points="50,12 88,86 12,86" fill="#38b000"/>',
    mariposa:'<ellipse cx="30" cy="38" rx="22" ry="18" fill="#8338ec"/><ellipse cx="70" cy="38" rx="22" ry="18" fill="#8338ec"/><ellipse cx="34" cy="70" rx="14" ry="14" fill="#c77dff"/><ellipse cx="66" cy="70" rx="14" ry="14" fill="#c77dff"/><rect x="46" y="22" width="8" height="64" rx="4" fill="#3a2a1f"/>',
    estrella:'<polygon points="50,8 61,38 92,38 67,57 76,88 50,70 24,88 33,57 8,38 39,38" fill="#ffd23f"/>',
    pez:'<ellipse cx="50" cy="40" rx="22" ry="30" fill="#3a86ff"/><polygon points="50,62 30,90 70,90" fill="#3a86ff"/><circle cx="42" cy="30" r="4" fill="#fff"/><circle cx="58" cy="30" r="4" fill="#fff"/>',
    bandera:'<rect x="18" y="10" width="6" height="80" fill="#8b5a2b"/><polygon points="24,12 86,26 24,42" fill="#e5383b"/>',
    triRect:'<polygon points="14,14 14,86 86,86" fill="#38b000"/>',
    ele:'<polygon points="18,12 40,12 40,66 86,66 86,88 18,88" fill="#0096c7"/>',
    nube:'<path d="M16 70 C 4 66, 8 46, 24 48 C 22 30, 46 26, 52 40 C 60 22, 90 30, 82 52 C 96 58, 90 78, 72 74 Z" fill="#90e0ef"/>',
    flecha:'<polygon points="10,38 58,38 58,20 90,50 58,80 58,62 10,62" fill="#e76f51"/>',
  };
  const ax = { v:'<line x1="50" y1="2" x2="50" y2="98"/>', h:'<line x1="2" y1="50" x2="98" y2="50"/>', d:'<line x1="4" y1="4" x2="96" y2="96"/>' }[eje] || '';
  const id = 'm' + Math.random().toString(36).slice(2, 7);
  const clip = mitad ? `<defs><clipPath id="${id}"><rect x="0" y="0" width="50" height="100"/></clipPath></defs>` : '';
  return `<svg width="${w}" height="${w}" viewBox="0 0 100 100" role="img">${clip}<g${mitad ? ` clip-path="url(#${id})"` : ''}>${F[k] || ''}</g>`
    + (ax ? `<g stroke="#e5383b" stroke-width="3" stroke-dasharray="7 5">${ax}</g>` : '') + '</svg>';
};
const H0 = h => h === 1 ? 'La 1' : 'Las ' + h;
const HORA = (h, m) => m === 45 ? H0(h % 12 + 1) + ' menos cuarto' : H0(h) + ({0:' en punto', 15:' y cuarto', 30:' y media'})[m];
/* Reloj digital */
const DIG = (h, m) => `<span class="dig">${h}:${String(m).padStart(2, '0')}</span>`;

/* Reloj de agujas: aguja corta (horas) roja, aguja larga (minutos) azul */
function CLK(h, m, size = 170){
  const pt = (deg, r) => [(Math.sin(deg * Math.PI / 180) * r).toFixed(1), (-Math.cos(deg * Math.PI / 180) * r).toFixed(1)];
  let s = `<svg class="clk" width="${size}" height="${size}" viewBox="-100 -100 200 200" role="img">`;
  s += '<circle r="96" fill="#5a189a"/><circle r="87" fill="#fff"/>';
  for (let i = 1; i <= 12; i++){
    const [x, y] = pt(i * 30, 65), [a, b] = pt(i * 30, 81), [c, d] = pt(i * 30, 87);
    s += `<text x="${x}" y="${(+y + 8).toFixed(1)}" text-anchor="middle" font-size="22" font-weight="bold" fill="#2a1f3a" font-family="Trebuchet MS,Segoe UI,sans-serif">${i}</text>`;
    s += `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#2a1f3a" stroke-width="3"/>`;
  }
  const [hx, hy] = pt(((h % 12) + m / 60) * 30, 42), [mx, my] = pt(m * 6, 70);
  s += `<line x1="0" y1="0" x2="${mx}" y2="${my}" stroke="#3a86ff" stroke-width="6" stroke-linecap="round"/>`;
  s += `<line x1="0" y1="0" x2="${hx}" y2="${hy}" stroke="#e5383b" stroke-width="10" stroke-linecap="round"/>`;
  return s + '<circle r="7" fill="#2a1f3a"/></svg>';
}
const CLK2 = (h1, m1, h2, m2) => `<div class="clk2"><div><div class="clab">Empieza</div>${CLK(h1, m1, 150)}</div><div class="arr">➜</div><div><div class="clab">Termina</div>${CLK(h2, m2, 150)}</div></div>`;
const CLKS = list => `<div class="clkrow">${list.map(([h, m, l]) => `<div class="clkc">${CLK(h, m, 130)}${l ? `<div>${l}</div>` : ''}</div>`).join('')}</div>`;
/* Bloques base 10: placas (centenas), barras (decenas) y cubitos (unidades) */
const BLK = (c, d, u) => `<div class="blk">${'<span class="pl"></span>'.repeat(c)}${'<span class="br"></span>'.repeat(d)}${u ? `<span class="cus">${'<i class="cu"></i>'.repeat(u)}</span>` : ''}</div>`;
const BLKS = (...p) => `<div class="blkrow">${p.join('')}</div>`;
/* Diagrama partes-todo y cantidad inicial → final */
const PT = (t, a, b) => `<div class="pt"><div class="ptt">${t}</div><div class="ptp"><span>${a}</span><span>${b}</span></div></div>`;
const CF = (a, ch) => `<div class="cf"><span class="cfb">${a}</span><span class="cfa">${ch} ➜</span><span class="cfb">?</span></div>`;
