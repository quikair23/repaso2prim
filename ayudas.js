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

const o = (e, txt, ok) => ({e, txt, ok: !!ok});
const N = (n, ok) => o(String(n), '', ok);          // opción que es un número grande
const T = (txt, ok) => o('', txt, ok);              // opción solo con texto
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
