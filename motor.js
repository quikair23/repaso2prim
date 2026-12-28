/* =====================================================================
   MOTOR COMÚN · Juegos de 2º de Primaria
   Lo usan todos los temas. Antes de este archivo, juego.html carga:
     ayudas.js       dibujos y atajos (o, T, N, CLK, BLK, LECTURA…)
     temas.js        lista de asignaturas y temas (window.TEMA = el tema abierto)
     temas/<id>.js   datos del tema:
       UNITS        apartados con sus preguntas              (obligatorio)
       FICHAS_DATA  fichas de clase                           (opcional)
       WHY          ¿Por qué está mal? escrito a mano         (opcional)
       pickWhy      explicaciones de las filas «pickrow»      (opcional)
       TRAIN_GEN    generadores del Entrenamiento (mates)     (opcional)
       CONFIG       {ronda, repaso, lema, logo}               (opcional)
   ===================================================================== */
const CFG = Object.assign({ ronda:5, repaso:10 }, typeof CONFIG !== 'undefined' ? CONFIG : {});
const ROUND = CFG.ronda, REPASO_N = CFG.repaso;

/* =========================================================
   TIPOS DE EJERCICIO DE MATES (se añaden a los de siempre)
   ========================================================= */
const SIGNS = ['+', '−'];
/* Teclado de números. mode: 'digits' (solo cifras), 'basic' (cifras, ⌫, ✔) o 'signs' (además + y −) */
function keypad(onKey, mode = 'basic'){
  const keys = ['1','2','3','4','5','6','7','8','9','0'];
  if (mode === 'signs') keys.push(...SIGNS);
  if (mode !== 'digits') keys.push('⌫', '✔');
  const k = el('div', 'kp');
  k.style.setProperty('--kc', mode === 'digits' ? 5 : mode === 'signs' ? 7 : 6);
  keys.forEach(x => {
    const b = el('button', 'key' + (x === '✔' ? ' ok' : x === '⌫' ? ' del' : SIGNS.includes(x) ? ' sg' : ''));
    b.textContent = x;
    b.addEventListener('click', () => onKey(x));
    k.appendChild(b);
  });
  S.kp = key => { const x = ({Backspace:'⌫', Enter:'✔', '-':'−'})[key] || key; if (!keys.includes(x)) return false; onKey(x); return true; };
  return k;
}
/* Huecos dentro de frases: «90 + [10] = 100». Toca un hueco, escribe y pulsa ✔. */
function numLines(box, lines, onDone){
  const blanks = [];
  let cur = null;
  const paint = b => { b.s.textContent = b.v || ' '; };
  const setCur = b => {
    if (cur) cur.s.classList.remove('cur');
    cur = b; if (!b) return;
    b.s.classList.add('cur');
    if (b.s.isConnected) b.s.scrollIntoView({ block:'nearest', behavior:'smooth' });   // que el teclado no lo tape
  };
  lines.forEach(line => {
    const p = el('p', 'fline');
    String(line).split(/\[(.+?)\]/).forEach((part, i) => {
      if (i % 2){
        const s = el('span', 'nbox'), b = { ans:part, s, v:'', ok:false, line:String(line) };
        paint(b); blanks.push(b);
        s.addEventListener('click', () => { if (!b.ok && !S.locked) setCur(b); });
        p.appendChild(s);
      } else if (part) p.appendChild(document.createTextNode(part));
    });
    box.appendChild(p);
  });
  const next = () => setCur(blanks.find(b => !b.ok) || null);
  const check = () => {
    if (!cur || !cur.v) return;
    const b = cur;
    if (b.v === b.ans){ b.ok = true; b.s.classList.remove('cur'); b.s.classList.add('ok'); next(); if (!cur) onDone(); }
    else { b.s.classList.add('no'); ctx.miss(b.s, numWhy(b)); setTimeout(() => { b.v = ''; paint(b); b.s.classList.remove('no'); }, 500); }
  };
  const kp = keypad(x => {
    if (S.locked || !cur) return;
    if (x === '⌫'){ cur.v = cur.v.slice(0, -1); paint(cur); }
    else if (x === '✔') check();
    else if (SIGNS.includes(x)){ cur.v = x; paint(cur); check(); }
    else { if (SIGNS.includes(cur.v)) cur.v = ''; if (cur.v.length < 3){ cur.v += x; paint(cur); } }
  }, blanks.some(b => SIGNS.includes(b.ans)) ? 'signs' : 'basic');
  next();
  return { kp, count:blanks.length };
}

/* ---------- ¿Por qué está mal? (ejercicios de mates) ---------- */
const PL = ['unidades', 'decenas', 'centenas'];
const dig = (n, p) => Math.floor(n / 10 ** p) % 10;
/* En una resta, ¿la columna p ha prestado 1 a la de su derecha? (1 o 0) */
function prestado(a, b, p){ let br = 0; for (let k = 0; k < p; k++) br = dig(a, k) - br < dig(b, k) ? 1 : 0; return br; }
function cduTxt(n){
  const c = Math.floor(n / 100), d = dig(n, 1), u = n % 10, x = [];
  if (c) x.push(c + (c === 1 ? ' centena es ' : ' centenas son ') + c * 100);
  x.push(d + (d === 1 ? ' decena es ' : ' decenas son ') + d * 10);
  x.push(u + (u === 1 ? ' unidad es ' : ' unidades son ') + u);
  return x.slice(0, -1).join(', ') + ' y ' + x[x.length - 1];
}
/* Una operación escrita en horizontal: 136 + 27 = [163] */
function opWhy(a, b, sub, v){
  if (!sub && v === a - b) return '¡Cuidado con el signo! Es una SUMA (+) y has restado.';
  if (sub && v === a + b) return '¡Cuidado con el signo! Es una RESTA (−) y has sumado.';
  if (!sub){
    let nc = 0; for (let p = 0; p < 3; p++) nc += ((dig(a, p) + dig(b, p)) % 10) * 10 ** p;
    if (v === nc && nc !== a + b) return 'Te has olvidado de la llevada. Cuando una columna suma 10 o más, escribes las unidades y te llevas 1 a la columna de la izquierda.';
  }
  const ua = a % 10, ub = b % 10;
  if (sub && ua < ub){
    let alReves = 0; for (let p = 0; p < 3; p++) alReves += Math.abs(dig(a, p) - dig(b, p)) * 10 ** p;
    if (v === alReves) return 'Has restado al revés en las unidades (' + ub + ' − ' + ua + '). Arriba hay ' + ua + ' y no le puedes quitar ' + ub + ': cambia 1 decena por 10 unidades.';
    if (v === a - b + 10) return 'Casi: te has olvidado de que cambiaste 1 decena por 10 unidades. En las decenas, arriba queda una menos.';
    return v + ' no es el resultado de ' + a + ' − ' + b + '. A ' + ua + ' no le puedes quitar ' + ub + ': cambia 1 decena por 10 unidades y haz ' + (ua + 10) + ' − ' + ub + ' = ' + (ua + 10 - ub) + '.';
  }
  return v + ' no es el resultado de ' + a + (sub ? ' − ' : ' + ') + b + '. Hazlo paso a paso, empezando por las unidades: '
    + ua + (sub ? ' − ' : ' + ') + ub + ' = ' + (sub ? ua - ub : ua + ub) + (!sub && ua + ub >= 10 ? ': escribes ' + (ua + ub) % 10 + ' y te llevas 1.' : '.');
}
/* Huecos de números */
function numWhy(b){
  const q = S.qs[S.i], v = b.v, a = b.ans;
  const hand = whyOf(q, b.line);
  if (hand) return hand;
  if (SIGNS.includes(a)) return a === '+' ? 'Aquí no se resta. Si juntamos cosas o llegan más, SUMAMOS (+).' : 'Aquí no se suma. Si quitamos, regalamos o se van, RESTAMOS (−).';
  if (SIGNS.includes(v)) return 'En este hueco va un número, no un signo.';
  if (String(q.id || '').startsWith('calc-')) return v + ' no es. ' + tip(q);   // cálculo mental: el truco para hacerlo de cabeza
  const L = String(b.line).replace(/\[([+−])\]/g, '$1');
  let m = L.match(/(\d+)\s*([+−])\s*(\d+)\s*=\s*\[(\d+)\]/);
  if (m && m[4] === a) return opWhy(+m[1], +m[3], m[2] === '−', +v);
  m = L.match(/(\d+)\s*([+−])\s*\[(\d+)\]\s*=\s*(\d+)/);       // número que falta: 90 + [10] = 100
  if (m && m[3] === a){ const r = m[2] === '+' ? +m[1] + +v : m[1] - v;
    return v + ' no es: ' + m[1] + ' ' + m[2] + ' ' + v + ' = ' + r + ', y tiene que dar ' + m[4] + '. ' + (r < +m[4] ? 'Te has quedado corto.' : 'Te has pasado.'); }
  const nums = L.replace(/[\[\]]/g, '').split(/,\s*/).map(x => x.trim());
  if (nums.length >= 4 && nums.every(x => /^\d+$/.test(x))){
    const st = nums[1] - nums[0];
    if (st && nums.every((x, i) => !i || x - nums[i - 1] === st))
      return v + ' no va aquí. En esta serie, cada número es ' + (Math.abs(st) === 1 ? 'uno' : Math.abs(st)) + (st > 0 ? ' más' : ' menos') + ' que el anterior.';
  }
  m = L.match(/^\s*(\d{2,3}) = \[/);
  if (m) return v + ' no es. Fíjate en el ' + m[1] + ': ' + cduTxt(+m[1]) + '.';
  return withTip(v + ' no es correcto.', q);
}
/* Una cifra de una operación en vertical */
function colWhy(op){
  const p = op.pos, P10 = 10 ** p, da = dig(op.a, p), db = dig(op.b, p), col = PL[p];
  const ta = op.a >= P10, tb = op.b >= P10;
  const carry = !op.sub && p > 0 && (op.a % P10) + (op.b % P10) >= P10 ? 1 : 0;
  if (op.sub){
    const ent = prestado(op.a, op.b, p), arriba = da - ent;          // si las de la derecha pidieron prestado, aquí hay una menos
    const sale = arriba < db;                                        // ¿hay que cambiar 1 de la columna de la izquierda?
    const ojo = ent ? 'Recuerda que cambiaste 1 de las ' + col + ': ahora arriba hay ' + arriba + '. ' : '';
    if (sale) return ojo + 'A ' + arriba + ' no le puedes quitar ' + db + '. Cambia 1 de las ' + PL[p + 1] + ' por 10 ' + col + ': ' + (arriba + 10) + ' − ' + db + ' = ' + (arriba + 10 - db) + '.';
    if (!tb) return ojo + 'En las ' + col + ' solo está el ' + arriba + ' de arriba: bájalo tal cual.';
    return ojo + 'Mira la columna de las ' + col + ': ' + arriba + ' − ' + db + ' = ' + (arriba - db) + '.';
  }
  const terms = []; if (ta) terms.push(da); if (tb) terms.push(db);
  if (!terms.length) return 'En las ' + col + ' solo tienes el 1 que te llevas: escribe 1.';
  if (terms.length === 1 && !carry) return 'En las ' + col + ' solo está el ' + terms[0] + ': bájalo tal cual.';
  const s = terms.reduce((x, y) => x + y, 0) + carry;
  return 'Mira la columna de las ' + col + ': ' + terms.join(' + ') + (carry ? ' + 1 que te llevas' : '') + ' = ' + s
    + (s >= 10 && p < 2 ? '. Escribe el ' + s % 10 + ' y llévate 1 a las ' + PL[p + 1] + '.' : '.');
}
/* Comparar */
function cmpWhy(a, b, ta, tb){
  if (a === b) return ta + ' y ' + tb + ' valen lo mismo: el signo es =.';
  const w = a < b ? 'menor' : 'mayor', sg = a < b ? '<' : '>';
  let s = ta + ' es ' + w + ' que ' + tb;
  if (String(ta) !== String(a) || String(tb) !== String(b)) s += ': ' + ta + ' vale ' + a + ' y ' + tb + ' vale ' + b;
  else {
    const A = String(a), B = String(b);
    if (A.length !== B.length) s += ': ' + Math.max(a, b) + ' tiene más cifras';
    else {
      let i = 0; while (A[i] === B[i]) i++;
      const same = []; for (let j = 0; j < i; j++) same.push('las ' + PL[A.length - 1 - j]);
      s += ': ' + (same.length ? same.join(' y ') + (same.length > 1 ? ' son iguales' : ' son iguales') + ', así que miramos las ' : 'mira las ') + PL[A.length - 1 - i] + ', y ' + A[i] + ' es ' + w + ' que ' + B[i];
    }
  }
  return s + '. Por eso va «' + sg + '» (la parte abierta mira al número mayor).';
}
/* Reloj de agujas */
function clockWhy(h, m, q){
  const POS = {0:12, 15:3, 30:6, 45:9}, NM = {0:'en punto', 15:'y cuarto', 30:'y media', 45:'menos cuarto'}, out = [];
  if (m !== q.m) out.push('La aguja larga (azul) no está bien: para «' + NM[q.m] + '» tiene que señalar el ' + POS[q.m] + '.');
  if (h !== q.h) out.push(q.m === 45
    ? 'La aguja corta (roja) no está bien: en «menos cuarto» todavía no ha llegado esa hora, así que se queda un poco antes del ' + (q.h % 12 + 1) + '.'
    : 'La aguja corta (roja) marca la hora: tiene que estar ' + (q.m === 0 ? 'justo en el ' : 'un poco después del ') + q.h + '.');
  return out.join(' ');
}

/* ---------- ¿Por qué está mal? (ejercicios de Lengua) ---------- */
const sinSignos = w => String(w).replace(/[.,;:!?¡¿…«»—()]/g, '');
function buildWhy(t, want, done){
  const nx = want[done.length];
  if (/^[¿¡]$/.test(nx)) return '«' + t + '» no va ahora. ' + (nx === '¿' ? 'Las preguntas empiezan con el signo «¿».' : 'Las exclamaciones empiezan con el signo «¡».');
  if (/^[?!.]$/.test(t)) return 'El signo «' + t + '» va al final de la oración. Todavía faltan palabras.';
  if (!done.length) return '«' + t + '» no es la primera palabra. Piensa cómo empieza la oración: la primera palabra va con mayúscula.';
  if (/^[?!.]$/.test(nx)) return 'Ya has puesto todas las palabras. Ahora toca cerrar la oración con su signo.';
  return '«' + t + '» no va ahora. Lee lo que llevas, «' + done.filter(x => !/^[¿¡]$/.test(x)).join(' ') + '…»: ¿qué palabra va después?';
}
const R2 = {
  num(q, area){
    $('#qhint').textContent = q.hint || 'Toca un hueco, escribe el número y pulsa ✔';
    const box = el('div', 'fillbox');
    const r = numLines(box, q.lines, () => ctx.win());
    S.items = r.count;
    area.appendChild(box); area.appendChild(r.kp);
    requestAnimationFrame(() => { const c = box.querySelector('.nbox.cur'); if (c) c.scrollIntoView({ block:'nearest' }); });   // que el teclado no tape la primera casilla
  },

  /* Operaciones en vertical: se escribe el resultado cifra a cifra, desde las unidades */
  op(q, area){
    $('#qhint').textContent = 'Escribe el resultado empezando por las unidades (U)';
    const wrap = el('div', 'ops');
    const cell = d => `<span>${d === ' ' ? '' : d}</span>`;
    const ops = q.ops.map(([a, b, s]) => {
      const sub = s !== '+', res = sub ? a - b : a + b;
      const c = el('button', 'vop');
      c.innerHTML = '<span></span><span class="hc">C</span><span class="hd">D</span><span class="hu">U</span>'
        + '<span></span><span class="cy"></span><span class="cy"></span><span class="cy"></span>'
        + '<span></span>' + String(a).padStart(3, ' ').split('').map(cell).join('')
        + `<span class="sgn">${sub ? '−' : '+'}</span>` + String(b).padStart(3, ' ').split('').map(cell).join('')
        + '<span class="ln"></span><span></span>';
      const rb = [0, 1, 2].map(() => { const x = el('span', 'rb'); c.appendChild(x); return x; });
      const op = { c, rb, ans:String(res), res, pos:0, done:false, a, b, sub, cy:[...c.querySelectorAll('.cy')] };
      c.addEventListener('click', () => { if (S.locked) return; if (picking) choose(op); else if (!op.done) act(op); });
      wrap.appendChild(c);
      return op;
    });
    let cur = null, picking = false;
    function act(op){
      if (cur){ cur.c.classList.remove('act'); cur.rb.forEach(x => x.classList.remove('cur')); }
      cur = op; if (!op) return;
      op.c.classList.add('act'); op.rb[2 - op.pos].classList.add('cur');
    }
    function choose(op){
      const vals = ops.map(x => x.res), best = q.pick === 'max' ? Math.max(...vals) : Math.min(...vals);
      if (op.res === best){ op.c.classList.add('win'); picking = false; ctx.win(); }
      else ctx.miss(op.c, q.pick === 'max' ? 'Esa no es la del resultado mayor: ' + op.res + ' es menor que ' + best + '.' : 'Esa no es la del resultado menor: ' + op.res + ' es mayor que ' + best + '.');
    }
    S.items = ops.length + (q.pick ? 1 : 0);
    const kp = keypad(x => {
      if (S.locked || !cur || picking) return;
      const box = cur.rb[2 - cur.pos], want = cur.ans[cur.ans.length - 1 - cur.pos];
      if (x === want){
        box.textContent = x; box.classList.remove('cur'); box.classList.add('ok'); cur.pos++;
        if (!cur.sub && cur.pos < 3){ const p = 10 ** cur.pos; if ((cur.a % p) + (cur.b % p) >= p) cur.cy[2 - cur.pos].textContent = '1'; }   // me llevo una
        if (cur.sub && cur.pos < 3 && prestado(cur.a, cur.b, cur.pos)) cur.cy[2 - cur.pos].textContent = String(dig(cur.a, cur.pos) - prestado(cur.a, cur.b, cur.pos));   // la decena que se cambió: queda una menos
        if (cur.pos < cur.ans.length) { cur.rb[2 - cur.pos].classList.add('cur'); return; }
        cur.done = true; cur.c.classList.remove('act'); cur.c.classList.add('done');
        const n = ops.find(o => !o.done);
        if (n) return act(n);
        cur = null; kp.remove();
        if (!q.pick) return ctx.win();
        picking = true;
        $('#qhint').textContent = q.pick === 'max' ? '¡Ahora toca la operación con el resultado MAYOR!' : '¡Ahora toca la operación con el resultado MENOR!';
      } else {
        box.textContent = x; box.classList.add('no'); ctx.miss(box, colWhy(cur));
        setTimeout(() => { if (!box.classList.contains('ok')){ box.textContent = ''; box.classList.remove('no'); } }, 450);
      }
    }, 'digits');
    area.appendChild(wrap); area.appendChild(kp);
    act(ops[0]);
  },

  /* Colorear centenas (verde), decenas (rojo) y unidades (azul); después, descomponer */
  cdu(q, area){
    $('#qhint').textContent = 'Elige un color y toca cada cifra para colorearla';
    const P = [{name:'Centenas', c:'#38b000'}, {name:'Decenas', c:'#e5383b'}, {name:'Unidades', c:'#3a86ff'}];
    let pen = 0, left = 0;
    const pens = el('div', 'pens');
    const pb = P.map((p, i) => {
      const b = el('button', 'pen' + (i ? '' : ' on'), `<span class="dot fill"></span>${p.name}`);
      b.style.setProperty('--pc', p.c);
      b.addEventListener('click', () => { pen = i; pb.forEach(x => x.classList.remove('on')); b.classList.add('on'); });
      pens.appendChild(b); return b;
    });
    const box = el('div', 'cdubox');
    q.nums.forEach(n => {
      const row = el('div', 'cdurow'), ds = String(n).split('');
      ds.forEach((d, i) => {
        const pos = 3 - ds.length + i, t = el('button', 'dg', d);
        left++;
        t.addEventListener('click', () => {
          if (S.locked || t.classList.contains('ok')) return;
          if (pen === pos){ t.style.setProperty('--pc', P[pos].c); t.classList.add('ok'); if (--left === 0) step2(); }
          else ctx.miss(t, 'El ' + d + ' está en el lugar de las ' + P[pos].name.toLowerCase() + ': píntalo con el color de las ' + P[pos].name.toLowerCase() + '.');
        });
        row.appendChild(t);
      });
      box.appendChild(row);
    });
    S.items = left + q.nums.length * 3;
    area.appendChild(pens); area.appendChild(box);
    function step2(){
      $('#qhint').textContent = '¡Muy bien! Ahora completa: centenas + decenas + unidades';
      pens.remove();
      const fb = el('div', 'fillbox');
      const r = numLines(fb, q.nums.map(n => `${n} = [${Math.floor(n / 100) * 100}] + [${Math.floor(n % 100 / 10) * 10}] + [${n % 10}]`), () => ctx.win());
      area.appendChild(fb); area.appendChild(r.kp);
    }
  },

  /* Comparar números con < y > */
  cmp(q, area){
    const val = x => typeof x === 'number' ? x : x.v, txt = x => typeof x === 'number' ? x : x.t;
    const signs = q.items.some(([a, b]) => val(a) === val(b)) ? ['<', '=', '>'] : ['<', '>'];
    $('#qhint').textContent = 'Toca el signo correcto:  <  (es menor que)   >  (es mayor que)';
    S.items = q.items.length;
    let left = q.items.length;
    const list = el('div', 'tflist');
    q.items.forEach(([a, b]) => {
      const want = val(a) < val(b) ? '<' : val(a) > val(b) ? '>' : '=';
      const row = el('div', 'tfrow cmprow'), bs = el('div', 'tfbtns');
      row.appendChild(el('div', 'cmpn', String(txt(a))));
      signs.forEach(sg => {
        const btn = el('button', 'tfb', sg);
        btn.addEventListener('click', () => {
          if (S.locked || btn.disabled || row.classList.contains('ok')) return;
          if (sg === want){
            btn.classList.add('good'); row.classList.add('ok');
            bs.querySelectorAll('button').forEach(x => { x.disabled = true; if (x !== btn) x.style.display = 'none'; });
            if (--left === 0) ctx.win();
          } else { btn.classList.add('bad'); btn.disabled = true; ctx.miss(btn, cmpWhy(val(a), val(b), txt(a), txt(b))); }
        });
        bs.appendChild(btn);
      });
      row.appendChild(bs); row.appendChild(el('div', 'cmpn', String(txt(b))));
      list.appendChild(row);
    });
    area.appendChild(list);
  },

  /* Deslizar hasta el número correcto */
  slide(q, area){
    $('#qhint').textContent = q.hint || 'Desliza el botón (o usa − y +) y pulsa ✔';
    const {min, max, step = 1} = q, lab = q.lab || (step === 1 ? 10 : step);
    let v = q.start != null ? q.start : min;
    const wrap = el('div', 'sld'), track = el('div', 'strack'), ticks = el('div', 'sticks');
    const inp = document.createElement('input');
    Object.assign(inp, { type:'range', min, max, step, value:v });
    for (let x = min; x <= max; x += lab){ const t = el('span', 'stk', String(x)); t.style.left = ((x - min) / (max - min) * 100) + '%'; ticks.appendChild(t); }
    track.appendChild(inp); track.appendChild(ticks);
    const disp = el('div', 'sval', String(v));
    const set = x => { if (S.locked) return; v = Math.max(min, Math.min(max, x)); inp.value = v; disp.textContent = v; };
    inp.addEventListener('input', () => set(+inp.value));
    const ctr = el('div', 'sctr'), minus = el('button', 'key', '−'), plus = el('button', 'key', '+'), ok = el('button', 'key ok', '✔ Comprobar');
    minus.addEventListener('click', () => set(v - step));
    plus.addEventListener('click', () => set(v + step));
    ok.addEventListener('click', () => {
      if (S.locked) return;
      if (v === q.ans){ disp.classList.add('good'); inp.disabled = true; ctx.win(); }
      else ctx.miss(disp, whyOf(q, v) || 'Has puesto ' + v + ', y es ' + (v < q.ans ? 'demasiado pequeño: tienes que ir más a la derecha (+).' : 'demasiado grande: tienes que ir más a la izquierda (−).'));
    });
    ctr.append(minus, disp, plus);
    wrap.append(track, ctr, ok);
    area.appendChild(wrap);
    S.kp = key => {
      if (key === 'ArrowLeft' || key === '-'){ set(v - step); return true; }
      if (key === 'ArrowRight' || key === '+'){ set(v + step); return true; }
      if (key === 'Enter'){ ok.click(); return true; }
      return false;
    };
  },

  /* Mover las agujas del reloj */
  clockset(q, area){
    $('#qhint').textContent = 'Mueve las agujas con los botones y pulsa ✔';
    let h = q.h === 12 && q.m === 0 ? 3 : 12, m = 0;
    const face = el('div', 'clkbig');
    const draw = () => { face.innerHTML = CLK(h, m, 260); };
    draw();
    const btns = el('div', 'csbtns');
    const mk = (txt, fn, cls = '') => { const b = el('button', 'key ' + cls, txt); b.addEventListener('click', () => { if (S.locked) return; fn(); draw(); }); btns.appendChild(b); return b; };
    mk('🔴 Aguja corta ⟲', () => { h = h === 1 ? 12 : h - 1; }, 'hr');
    mk('🔴 Aguja corta ⟳', () => { h = h === 12 ? 1 : h + 1; }, 'hr');
    mk('🔵 Aguja larga al 12', () => { m = 0; }, 'mn');
    mk('🔵 Aguja larga al 3', () => { m = 15; }, 'mn');
    mk('🔵 Aguja larga al 6', () => { m = 30; }, 'mn');
    mk('🔵 Aguja larga al 9', () => { m = 45; }, 'mn');
    const ok = el('button', 'key ok', '✔ Comprobar');
    ok.addEventListener('click', () => {
      if (S.locked) return;
      if (h === q.h && m === q.m){ face.classList.add('good'); ctx.win(); } else ctx.miss(face, clockWhy(h, m, q));
    });
    area.append(face, btns, ok);
  }
  ,
  /* Tocar palabras u oraciones de un texto */
  tap(q, area){
    const pens = q.pens;
    $('#qhint').textContent = pens ? 'Elige un color y toca cada palabra u oración' : 'Toca las palabras correctas';
    let pen = 0, left = 0;
    if (pens){
      const pw = el('div', 'pens');
      const pb = pens.map((p, i) => {
        const b = el('button', 'pen' + (i ? '' : ' on'), `<span class="dot${p.u ? ' line' : ''}"></span>${p.name}`);
        b.style.setProperty('--pc', p.c);
        b.addEventListener('click', () => { pen = i; pb.forEach(x => x.classList.remove('on')); b.classList.add('on'); });
        pw.appendChild(b); return b;
      });
      area.appendChild(pw);
    }
    const box = el('div', 'tapbox');
    q.text.split(/(\{[^}]+\})/).forEach(part => {
      const m = part.match(/^\{([^|}]+)(?:\|(\d))?\}$/);
      if (m){
        const want = +(m[2] || 0), b = el('button', 'tw');
        b.textContent = m[1]; left++;
        b.addEventListener('click', () => {
          if (S.locked || b.classList.contains('ringed')) return;
          if (!pens || pen === want){
            b.style.setProperty('--pc', pens ? pens[want].c : '#38b000');
            b.classList.add('ringed'); if (pens && pens[want].u) b.classList.add('under');
            if (--left === 0) ctx.win();
          } else ctx.miss(b, whyOf(q, m[1]) || withTip(qm(m[1]) + ' es «' + pens[want].name + '», no «' + pens[pen].name + '».', q));
        });
        box.appendChild(b);
      } else part.split(/(\s+)/).forEach(w => {
        if (!w) return;
        if (!w.trim()){ if (w.includes('\n')) box.appendChild(document.createElement('br')); else box.appendChild(document.createTextNode(' ')); return; }
        if (/^[.,;:!?…»]+$/.test(w)){ box.appendChild(document.createTextNode(w)); return; }   // signos pegados a la palabra
        const b = el('button', 'tw');
        b.textContent = w;
        b.addEventListener('click', () => { if (S.locked) return; const ww = sinSignos(w), M = ((typeof WHY !== 'undefined' && WHY[q.q]) || {});
          ctx.miss(b, (M[ww] || (M['-'] || '').replace(/\{w\}/g, ww)) || withTip(qm(ww) + ' no es una de las que buscas.', q)); });
        box.appendChild(b);
      });
    });
    S.items = left;
    area.appendChild(box);
  },

  /* Una elección por fila (¿?/¡!, C/P…) */
  pickrow(q, area){
    $('#qhint').textContent = 'Elige la respuesta de cada fila';
    S.items = q.items.length;
    let left = q.items.length;
    const list = el('div', 'tflist');
    q.items.forEach(it => {
      const row = el('div', 'tfrow'), tx = el('div', 'tftxt'), bs = el('div', 'tfbtns');
      tx.textContent = it.txt; row.appendChild(tx);
      q.opts.forEach((lab, k) => {
        const b = el('button', 'tfb', lab);
        b.addEventListener('click', () => {
          if (S.locked || b.disabled || row.classList.contains('ok')) return;
          if (k === it.a){
            b.classList.add('good'); row.classList.add('ok'); bs.querySelectorAll('button').forEach(x => x.disabled = true);
            if (it.show) tx.textContent = it.show;
            if (--left === 0) ctx.win();
          } else { b.classList.add('bad'); b.disabled = true; ctx.miss(b, whyOf(q, it.txt) || it.why || (typeof pickWhy === 'function' && pickWhy(q, it, k)) || withTip('En esta fila no va «' + lab + '».', q)); }
        });
        bs.appendChild(b);
      });
      row.appendChild(bs); list.appendChild(row);
    });
    area.appendChild(list);
  },

  /* Filas de palabras: tocar las dos contrarias (colorear) o la que sobra (tachar, cross:true) */
  pairrow(q, area){
    $('#qhint').textContent = q.cross ? 'Toca en cada fila la palabra que hay que tachar' : 'Toca en cada fila las dos palabras';
    const cols = ['#38b000', '#3a86ff', '#ff5d8f', '#f4a100', '#8338ec'];
    let left = 0;
    const list = el('div', 'tflist');
    q.items.forEach((it, r) => {
      const row = el('div', 'tfrow prow');
      let need = it.a.length; left += need;
      it.w.forEach((w, k) => {
        const b = el('button', 'pw', w);
        b.addEventListener('click', () => {
          if (S.locked || b.disabled) return;
          if (it.a.includes(k)){
            b.disabled = true; b.classList.add(q.cross ? 'crossed' : 'paired'); b.style.setProperty('--pc', cols[r % cols.length]);
            if (--need === 0) row.classList.add('ok');
            if (--left === 0) ctx.win();
          } else ctx.miss(b, whyOf(q, w) || withTip(qm(w) + (q.cross ? ' no es la palabra que hay que tachar en esta fila.' : ' no es una de las dos palabras contrarias de esta fila.'), q));
        });
        row.appendChild(b);
      });
      list.appendChild(row);
    });
    S.items = left;
    area.appendChild(list);
  },

  /* Ordenar palabras y signos para formar oraciones */
  build(q, area){
    $('#qhint').textContent = 'Toca las palabras y los signos en orden';
    const tok = s => s.match(/[¿¡?!.,]|[^\s¿¡?!.,]+/g);
    const join = ts => ts.reduce((s, t) => (!s || /[?!.,]/.test(t) || /[¿¡]$/.test(s)) ? s + t : s + ' ' + t, '');
    S.items = q.items.length;
    let n = 0;
    const box = el('div', 'fillbox');
    const lines = q.items.map(() => { const p = el('p', 'fline bline'); p.innerHTML = '&nbsp;'; box.appendChild(p); return p; });
    const bank = el('div', 'bank');
    area.appendChild(box); area.appendChild(bank);
    function next(){
      if (n === q.items.length) return ctx.win();
      const want = tok(q.items[n]), done = [];
      lines[n].classList.add('cur');
      bank.innerHTML = '';
      let tries = 0, order;
      do { order = shuffle(want); tries++; } while (tries < 20 && order.join(' ') === want.join(' '));
      order.forEach(t => {
        const b = el('button', 'wtile' + (/^[¿¡?!.,]$/.test(t) ? ' sgn' : ''));
        b.textContent = t;
        b.addEventListener('click', () => {
          if (S.locked || b.classList.contains('used')) return;
          if (t === want[done.length]){
            done.push(t); b.classList.add('used'); lines[n].textContent = join(done);
            if (done.length === want.length){ lines[n].classList.remove('cur'); lines[n].classList.add('done'); n++; setTimeout(next, 350); }
          } else ctx.miss(b, buildWhy(t, want, done));
        });
        bank.appendChild(b);
      });
    }
    next();
  },

  /* Ordenar sílabas para formar palabras */
  sylls(q, area){
    $('#qhint').textContent = 'Toca las sílabas en orden para formar cada palabra';
    S.items = q.items.length;
    let n = 0;
    const box = el('div', 'fillbox'), bank = el('div', 'bank');
    const lines = q.items.map(() => { const p = el('p', 'fline bline'); p.innerHTML = '&nbsp;'; box.appendChild(p); return p; });
    area.appendChild(box); area.appendChild(bank);
    function next(){
      if (n === q.items.length) return ctx.win();
      const want = q.items[n], done = [];
      lines[n].classList.add('cur'); bank.innerHTML = '';
      let order, tries = 0;
      do { order = shuffle(want); tries++; } while (tries < 20 && order.join('') === want.join(''));
      order.forEach(s => {
        const b = el('button', 'wtile'); b.textContent = s;
        b.addEventListener('click', () => {
          if (S.locked || b.classList.contains('used')) return;
          if (s === want[done.length]){
            done.push(s); b.classList.add('used');
            lines[n].textContent = done.length === want.length ? want.join('') : done.join(' - ');
            if (done.length === want.length){ lines[n].classList.remove('cur'); lines[n].classList.add('done'); n++; setTimeout(next, 350); }
          } else ctx.miss(b, done.length ? '«' + s + '» no va ahora. Ya tienes «' + done.join('') + '»: ¿qué sílaba suena después?' : '«' + s + '» no es la primera sílaba. ¿Cómo empieza la palabra?');
        });
        bank.appendChild(b);
      });
    }
    next();
  }
};

/* =========================================================
   UTILIDADES
   ========================================================= */
const $ = s => document.querySelector(s);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const cardHTML = x => typeof x === 'string' ? `<span>${x}</span>` : `<span class="ce">${x.e}</span>${x.txt ? `<span>${x.txt}</span>` : ''}`;
function shake(e){ e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake'); }
function flash(e, kind){ e.classList.add('flash-' + kind); setTimeout(() => e.classList.remove('flash-' + kind), 450); }
function store(k, v){ try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch(e){ return null; } }

/* Aviso con dos botones. Devuelve true (sí), false (no) o null (tocar fuera). */
function ask({emoji, text, sub = '', yes, no, danger = false}){
  return new Promise(res => {
    const m = $('#modal');
    $('#mEmoji').textContent = emoji; $('#mText').textContent = text; $('#mSub').textContent = sub;
    $('#mYes').textContent = yes; $('#mNo').textContent = no;
    $('#mYes').classList.toggle('danger', danger);
    const done = v => { m.hidden = true; m.onclick = $('#mYes').onclick = $('#mNo').onclick = null; res(v); };
    $('#mYes').onclick = e => { e.stopPropagation(); done(true); };
    $('#mNo').onclick = e => { e.stopPropagation(); done(false); };
    m.onclick = e => { if (e.target === m) done(null); };
    m.hidden = false;
  });
}

/* =========================================================
   ¿POR QUÉ ESTÁ MAL?  Al fallar, se explica al alumno por qué.
   - WHY['texto de la pregunta']['lo que ha tocado'] → explicación escrita a mano
     ('*' vale para cualquier cosa que toque; {w} se cambia por lo que ha tocado).
   - Si no hay, se genera una explicación según el tipo de ejercicio.
   ========================================================= */
const plain = s => String(s == null ? '' : s).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const qm = s => '«' + plain(s) + '»';
function whyOf(q, key){
  const m = (typeof WHY !== 'undefined') && q && WHY[q.q];
  if (!m) return '';
  const k = plain(key);
  if (typeof m === 'function') return m(q, k) || '';      // explicación calculada (p. ej., relojes)
  const t = m[k] != null ? m[k] : m['*'];
  return t ? t.replace(/\{w\}/g, k) : '';
}
/* Pista sacada de la explicación final (sin el «¡Muy bien!» del principio) */
const tip = q => plain(q && q.info).replace(/^(¡[^!]*!|Sí\.|No\.)\s*/, '');
const withTip = (s, q) => { const t = tip(q); return t ? s + ' ' + t : s; };
const labOf = x => x == null ? '' : typeof x !== 'object' ? plain(x) : (x.txt ? plain(x.txt) : /<svg/.test(x.e || '') ? '' : plain(x.e));
function whyShow(txt){
  if (!txt) return;
  const w = $('#why');
  $('#whyTxt').textContent = txt;
  w.classList.remove('show'); void w.offsetWidth; w.classList.add('show');
}
function whyHide(){ $('#why').classList.remove('show'); }
// Se quita al tocar cualquier sitio (y ese toque sigue funcionando con normalidad)
document.addEventListener('pointerdown', whyHide, true);

/* ---------- PARTIDAS GUARDADAS (en este dispositivo) ----------
   Cada partida: {id, name, unitId, qs:[ids], i, stars, done, start, updated} */
const GKEY = 'app_' + TEMA.id + '_partidas';     // cada tema guarda sus partidas aparte
const loadGames = () => { const g = store(GKEY); return Array.isArray(g) ? g : []; };
const saveGames = g => store(GKEY, g);
const pausedGame = (name, uid) => loadGames().find(g => !g.done && g.name === name && g.unitId === uid);
function bestOf(uid){
  const s = loadGames().filter(g => g.done && g.name === S.name && g.unitId === uid).map(g => g.stars);
  return s.length ? Math.max(...s) : undefined;
}
function persist(extra = {}){
  if (!S.gameId || (S.unit.train && !extra.done)) return;   // lo inventado (cálculo mental, entrenamiento) solo se guarda al terminar
  if (S.unit.train) extra.gen = S.qs.map(({_u, ...q}) => q);  // se guardan las cuentas para poder ver las respuestas
  const games = loadGames();
  const now = new Date().toISOString();
  let g = games.find(x => x.id === S.gameId);
  if (!g){
    if (S.i === 0 && !extra.done) return; // no se guarda hasta responder la primera pregunta
    g = { id:S.gameId, start:now }; games.push(g);
  }
  Object.assign(g, { name:S.name, unitId:S.unit.id, qs:S.qs.map(q => q.id), i:S.i, stars:S.stars, pts:S.pts || 0, res:S.res || [], err:S.err || [], done:false, updated:now }, extra);
  saveGames(games);
}

function show(id){
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
}

/* =========================================================
   ESTADO
   ========================================================= */
const S = { name:'', unit:null, qs:[], i:0, stars:0, miss:0, locked:false };

/* ---------- INICIO ----------
   El nombre se escribe en la portada (index.html) y llega guardado en «app_ultimo». */
S.name = String(store('app_ultimo') || '').toLocaleUpperCase('es-ES');
const ASIG = (window.ASIGNATURAS || []).find(a => a.id === TEMA.asig) || {};
const aPortada = (hash = '') => location.href = 'index.html' + hash;
$('#btnChangeName').addEventListener('click', () => aPortada('#nombre'));
$('#btnTemas').addEventListener('click', () => aPortada('#' + TEMA.asig));
$('#btnBack').addEventListener('click', () => showUnits());

/* ---------- TEMAS ---------- */
// Cada pregunta recibe un código fijo (apartado-número) para poder guardar y recuperar partidas
const QBYID = {};
UNITS.forEach(u => u.questions.forEach((q, i) => { q.id = u.id + '-' + i; QBYID[q.id] = {...q, _u:u}; }));

const REPASO = { id:'todo', num:'★', title:'Repaso de todo', emoji:'🎲', color:'#ff7b00',
  get questions(){ return UNITS.flatMap(u => u.questions.map(q => ({...q, _u:u}))); } };
/* ---------- ENTRENAMIENTO (solo si el tema trae TRAIN_GEN): preguntas nuevas cada vez, no se guardan ---------- */
const TRAIN = typeof TRAIN_GEN !== 'undefined' && TRAIN_GEN.length
  ? { id:'entreno', num:'🧮', title:'Entrenamiento', emoji:'🧮', color:'#0096c7', train:true, questions:[] } : null;
const trainQs = () => sample(TRAIN_GEN, Math.min(REPASO_N, TRAIN_GEN.length)).map((g, i) => ({ ...g(), id:'train-' + i }));
/* ---------- CÁLCULO MENTAL (2º de Primaria), POR NIVELES ----------
   10 cuentas nuevas cada vez, de cabeza: 8 del nivel del alumno y 2 de niveles anteriores.
   Con 8 o más bien a la primera sube de nivel; con menos de 5, baja (como en 6º).
   El nivel es de cada alumno y es el mismo en todos los temas de Matemáticas («app_mental_niveles»).
   Sale en todos los temas de Matemáticas; CONFIG.mental = false lo quita y true lo pone en otra asignatura. */
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const sinLlevar = (a, b) => a % 10 + b % 10 < 10 && Math.floor(a / 10) % 10 + Math.floor(b / 10) % 10 < 10;
const sinPrestar = (a, b) => a % 10 >= b % 10 && Math.floor(a / 10) % 10 >= Math.floor(b / 10) % 10;
const S_ = (a, b, info) => ({ line:`${a} + ${b} = [${a + b}]`, info });
const R_ = (a, b, info) => ({ line:`${a} − ${b} = [${a - b}]`, info });
function genSuma(minA, maxA, minB, maxB, ok){ for (let k = 0; k < 200; k++){ const a = ri(minA, maxA), b = ri(minB, maxB); if (ok(a, b)) return [a, b]; } return [minA, minB]; }
const MENTAL_NIVELES = [
  { nombre:'Sumas y restas hasta el 10', gen:[
    () => { const a = ri(1, 9), b = ri(1, 10 - a); return S_(a, b, `Cuenta hacia delante desde ${Math.max(a, b)}.`); },
    () => { const a = ri(2, 10), b = ri(1, a); return R_(a, b, `Cuenta hacia atrás desde ${a}.`); } ]},
  { nombre:'Hasta el 20 y amigos del 10', gen:[
    () => { const a = ri(11, 18), b = ri(1, 9 - a % 10); return S_(a, b, `Suma solo las unidades: ${a % 10} + ${b} = ${a % 10 + b}. La decena no cambia.`); },
    () => { const a = ri(12, 19), b = ri(1, a % 10); return R_(a, b, `Resta solo las unidades: ${a % 10} − ${b} = ${a % 10 - b}. La decena no cambia.`); },
    () => { const a = ri(1, 9); return { line:`${a} + [${10 - a}] = 10`, info:`${a} y ${10 - a} son amigos del 10.` }; } ]},
  { nombre:'Decenas completas', gen:[
    () => { const a = ri(1, 8), b = ri(1, 9 - a); return S_(a * 10, b * 10, `${a} decenas + ${b} decenas = ${a + b} decenas.`); },
    () => { const a = ri(2, 9), b = ri(1, a - 1); return R_(a * 10, b * 10, `${a} decenas − ${b} decenas = ${a - b} decenas.`); },
    () => { const n = ri(11, 89); return S_(n, 10, 'Sumar 10 es añadir una decena: la cifra de las decenas sube 1.'); },
    () => { const n = ri(21, 99); return R_(n, 10, 'Restar 10 es quitar una decena: la cifra de las decenas baja 1.'); } ]},
  { nombre:'Sumar y restar decenas o unidades', gen:[
    () => { const [a, b] = genSuma(11, 69, 1, 3, sinLlevar); return S_(a, b * 10, 'Sumamos solo las decenas: las unidades no cambian.'); },
    () => { const a = ri(31, 99), b = ri(1, Math.floor(a / 10) - 1); return R_(a, b * 10, 'Restamos solo las decenas: las unidades no cambian.'); },
    () => { const [a, b] = genSuma(21, 88, 1, 8, sinLlevar); return S_(a, b, 'Sumamos solo las unidades: las decenas no cambian.'); },
    () => { let a, b; do { a = ri(21, 99); b = ri(1, 9); } while (!sinPrestar(a, b)); return R_(a, b, 'Restamos solo las unidades: las decenas no cambian.'); } ]},
  { nombre:'Dos cifras sin llevadas y centenas', gen:[
    () => { const [a, b] = genSuma(11, 77, 11, 77, (x, y) => sinLlevar(x, y)); return S_(a, b, 'Primero las decenas y luego las unidades.'); },
    () => { let a, b; do { a = ri(25, 99); b = ri(11, a - 10); } while (!sinPrestar(a, b)); return R_(a, b, 'Primero quita las decenas y luego las unidades.'); },
    () => { const a = ri(1, 7), b = ri(1, 9 - a); return S_(a * 100, b * 100, `${a} centenas + ${b} centenas = ${a + b} centenas.`); },
    () => { const a = ri(2, 9), b = ri(1, a - 1); return R_(a * 100, b * 100, `${a} centenas − ${b} centenas = ${a - b} centenas.`); },
    () => { const n = ri(12, 299); return S_(n, 100, 'Sumar 100 es añadir una centena: solo cambia la cifra de las centenas.'); } ]},
  { nombre:'Llevadas con una cifra', gen:[
    () => { const [a, b] = genSuma(11, 88, 2, 9, (x, y) => x % 10 + y >= 10 && x + y < 100); return S_(a, b, `Completa la decena: ${a} + ${10 - a % 10} = ${a + 10 - a % 10}, y luego suma lo que falta.`); },
    () => { let a, b; do { a = ri(21, 95); b = ri(2, 9); } while (a % 10 >= b); return R_(a, b, `Baja hasta la decena: ${a} − ${a % 10} = ${a - a % 10}, y luego quita lo que falta.`); },
    () => { const n = ri(11, 80); return S_(n, 9, `Truco: suma 10 y quita 1. ${n} + 10 = ${n + 10}, y uno menos, ${n + 9}.`); } ]},
  { nombre:'Llevadas con dos cifras', gen:[
    () => { const [a, b] = genSuma(12, 39, 11, 29, (x, y) => x % 10 + y % 10 >= 10 && x + y < 70); return S_(a, b, `Primero las decenas: ${a} + ${b - b % 10} = ${a + b - b % 10}. Luego suma ${b % 10}.`); },
    () => { let a, b; do { a = ri(31, 59); b = ri(12, Math.min(29, a - 10)); } while (a % 10 >= b % 10); return R_(a, b, `Primero quita las decenas: ${a} − ${b - b % 10} = ${a - b + b % 10}. Luego quita ${b % 10}.`); } ]},
];
const MKEY = 'app_mental_niveles';
const nivelMental = () => Math.min(MENTAL_NIVELES.length, Math.max(1, (store(MKEY) || {})[S.name] || 1));
const guardaNivel = n => { const all = store(MKEY) || {}; all[S.name] = n; store(MKEY, all); };
const siguienteNivel = (n, aciertos) => aciertos >= 8 ? Math.min(MENTAL_NIVELES.length, n + 1) : aciertos < 5 ? Math.max(1, n - 1) : n;
const MENTAL = (CFG.soloMental || CFG.mental === true) ? { id:'calculo', num:'🧠', title:'Cálculo mental', emoji:'🧠', color:'#ff5d8f', train:true, mental:true, questions:[] } : null;
function genMental(){
  const stamp = Date.now().toString(36), nv = nivelMental();
  const plan = Array(nv > 1 ? 8 : REPASO_N).fill(nv).concat(nv > 1 ? [ri(1, nv - 1), ri(1, nv - 1)] : []);
  return shuffle(plan).map((lv, k) => {
    const g = pick(MENTAL_NIVELES[lv - 1].gen)();
    return { t:'num', q:'Calcula de cabeza.', lines:[g.line], info:g.info, hint:'¡Sin papel! Piensa, escribe el resultado y pulsa ✔', lv, id:`calc-${stamp}-${k}`, _u:MENTAL };
  });
}
const findUnit = id => [...UNITS, REPASO, TRAIN, MENTAL, ...EXAMS, ...FICHAS].find(u => u && u.id === id);
/* ---------- FICHAS ---------- */
const FICHAS = (typeof FICHAS_DATA !== 'undefined' ? FICHAS_DATA : []).map((qs, fi) => {
  const f = { id:'ficha' + (fi + 1), num:fi + 1, title:'Ficha ' + (fi + 1), emoji:'🗒️', color:'#2a9d8f', ficha:true, questions:[] };
  qs.forEach((q, i) => {
    const x = { ...q, id:f.id + '-' + i, _u:UNITS.find(u => u.id === q.sec) || UNITS[0] };
    f.questions.push(x); QBYID[x.id] = x;
  });
  return f;
});
const fmtN = n => String(Math.round(n * 10) / 10).replace('.', ',');
function bestNota(uid){
  const s = loadGames().filter(g => g.done && g.name === S.name && g.unitId === uid && g.nota != null).map(g => g.nota);
  return s.length ? Math.max(...s) : undefined;
}
/* ---------- EXÁMENES ----------
   Se reparten todas las preguntas en exámenes fijos de 15, sin repetir ninguna.
   Cada examen lleva 2 o 3 preguntas de cada apartado. El reparto usa una
   semilla fija, así cada examen tiene siempre las mismas preguntas en todas las tablets. */
const EXAM_SIZE = 15;
function seeded(seed){ return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const EXAMS = (() => {
  const rnd = seeded(2026);
  const sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const all = UNITS.flatMap(u => sh(u.questions).map(q => ({...q, _u:u})));
  const n = Math.floor(all.length / EXAM_SIZE);
  const ex = Array.from({length:n}, (_, i) => ({ id:'examen' + (i + 1), num:i + 1, title:'Examen ' + (i + 1),
    emoji:'📝', color:'#e76f51', exam:true, questions:[] }));
  all.slice(0, n * EXAM_SIZE).forEach((q, k) => ex[k % n].questions.push(q));
  return ex;
})();

const roundLen = u => (u.exam || u.ficha) ? u.questions.length : (u === REPASO || u.train) ? REPASO_N : Math.min(ROUND, u.questions.length);
function card(u, label, onClick){
  const b = u.ficha ? bestNota(u.id) : bestOf(u.id), tot = roundLen(u);
  const c = el('button', 'unit');
  c.style.setProperty('--uc', u.color);
  const p = onClick ? null : pausedGame(S.name, u.id);
  c.innerHTML = `<div class="ue">${u.emoji}</div><div class="un">${label}</div>
    <div class="ut">${u.title}</div><div class="ub${p ? ' paused' : ''}">${
      p ? `⏸ A medias: ${p.i} de ${p.qs.length}` : b == null ? '' : u.ficha ? `Tu mejor nota: ${fmtN(b)}` : `Tu récord: ⭐ ${b}/${tot}`}</div>`;
  c.addEventListener('click', onClick || (() => openUnit(u)));
  return c;
}
async function openUnit(u){
  const p = pausedGame(S.name, u.id);
  if (!p) return startUnit(u);
  const r = await ask({ emoji:'⏸️', text:`Tienes «${u.title}» a medias.`,
    sub:`Llevas ${p.i} de ${p.qs.length} preguntas y ⭐ ${p.stars}. ¿Qué quieres hacer?`,
    yes:'▶ Continuar', no:'🔄 Empezar de nuevo' });
  if (r === true) resumeGame(p);
  else if (r === false) startUnit(u);
}
/* Cálculo mental como apartado propio (CONFIG.soloMental): botón de jugar + camino de niveles */
function showMental(g){
  const nv = nivelMental(), N = MENTAL_NIVELES.length;
  $('#hello').textContent = `¡Hola, ${S.name}! Vas por el nivel ${nv} de ${N} 👇`;
  g.appendChild(card(MENTAL, `▶ Jugar · Nivel ${nv}: ${MENTAL_NIVELES[nv - 1].nombre}`));
  MENTAL_NIVELES.forEach((lv, i) => {
    const n = i + 1, est = n < nv ? 'hecho' : n === nv ? 'ahora' : 'futuro';
    const c = el('div', 'unit nivel ' + est);
    c.style.setProperty('--uc', est === 'hecho' ? '#38b000' : est === 'ahora' ? '#ff5d8f' : '#b8b0a8');
    const ej = plain(lv.gen[0]().line.replace(/\[(.+?)\]/g, '$1'));
    c.innerHTML = `<div class="ue">${est === 'hecho' ? '✅' : est === 'ahora' ? '⭐' : '🔒'}</div><div class="un">Nivel ${n}</div><div class="ut"></div><div class="ub"></div>`;
    c.querySelector('.ut').textContent = lv.nombre; c.querySelector('.ub').textContent = 'Ejemplo: ' + ej;
    g.appendChild(c);
  });
  show('#s-units');
}
function showUnits(){
  S.view = 'units';
  $('#hello').textContent = `¡Hola, ${S.name}! Elige un apartado 👇`;
  $('#btnBack').hidden = true; $('#btnChangeName').hidden = $('#btnTemas').hidden = $('#topicHead').hidden = false;
  const g = $('#unitsGrid'); g.innerHTML = '';
  if (CFG.soloMental) return showMental(g);
  UNITS.forEach(u => g.appendChild(card(u, 'Apartado ' + u.num)));
  g.appendChild(card(REPASO, '¡Todo el tema!'));
  if (MENTAL){ const nv = nivelMental(); g.appendChild(card(MENTAL, `Nivel ${nv} de ${MENTAL_NIVELES.length} · ${MENTAL_NIVELES[nv - 1].nombre}`)); }
  if (TRAIN) g.appendChild(card(TRAIN, 'Números nuevos cada vez'));
  if (EXAMS.length){
    const done = EXAMS.filter(e => bestOf(e.id) != null).length;
    const ec = card({ id:'_exams', title:'Exámenes', emoji:'📝', color:'#e76f51', exam:true, questions:[] },
      `${EXAMS.length} ${EXAMS.length === 1 ? 'examen' : 'exámenes'} · ${EXAM_SIZE} preguntas`, showExams);
    ec.querySelector('.ub').textContent = done ? `Hechos: ${done} de ${EXAMS.length}` : '';
    g.appendChild(ec);
  }
  if (FICHAS.length){
    const fdone = FICHAS.filter(f => bestNota(f.id) != null).length;
    const fc = card({ id:'_fichas', title:'Fichas de clase', emoji:'🗒️', color:'#2a9d8f', ficha:true, questions:[] },
      `${FICHAS.length} ${FICHAS.length === 1 ? 'ficha' : 'fichas'} · ejercicios variados`, showFichas);
    fc.querySelector('.ub').textContent = fdone ? `Hechas: ${fdone} de ${FICHAS.length}` : '';
    g.appendChild(fc);
  }
  show('#s-units');
}
function showFichas(){
  S.view = 'fichas';
  $('#hello').textContent = `🗒️ Elige una ficha, ${S.name}`;
  $('#btnBack').hidden = false; $('#btnChangeName').hidden = $('#btnTemas').hidden = $('#topicHead').hidden = true;
  const g = $('#unitsGrid'); g.innerHTML = '';
  FICHAS.forEach(f => g.appendChild(card(f, bestNota(f.id) != null ? '✅ Hecha' : `${f.questions.length} ejercicios`)));
  show('#s-units');
}
function showExams(){
  S.view = 'exams';
  $('#hello').textContent = `📝 Elige un examen, ${S.name}`;
  $('#btnBack').hidden = false; $('#btnChangeName').hidden = $('#btnTemas').hidden = $('#topicHead').hidden = true;
  const g = $('#unitsGrid'); g.innerHTML = '';
  EXAMS.forEach(e => {
    const b = bestOf(e.id);
    const c = card(e, b != null ? '✅ Hecho' : `${EXAM_SIZE} preguntas`);
    g.appendChild(c);
  });
  show('#s-units');
}

/* ---------- PARTIDA ---------- */
function startUnit(u){
  // Si había una partida a medias de este tema, la nueva la sustituye
  saveGames(loadGames().filter(g => g.done || g.name !== S.name || g.unitId !== u.id));
  S.unit = u; S.qs = u.mental ? genMental() : u.train ? trainQs() : u.ficha ? u.questions.slice() : u.exam ? shuffle(u.questions) : sample(u.questions, roundLen(u)); S.i = 0; S.stars = 0; S.pts = 0; S.res = []; S.err = [];
  S.gameId = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  $('#starCount').textContent = '⭐ 0';
  show('#s-game');
  renderQ();
}
function resumeGame(g){
  const u = findUnit(g.unitId);
  const qs = g.qs.map(id => QBYID[id]).filter(Boolean);
  if (!u || qs.length !== g.qs.length || g.i >= qs.length){ S.name = g.name; return startUnit(u || UNITS[0]); }
  S.name = g.name; S.unit = u; S.qs = qs; S.i = g.i; S.stars = g.stars; S.pts = g.pts || 0; S.res = (g.res || []).slice(); S.err = (g.err || []).slice(); S.gameId = g.id;
  $('#starCount').textContent = '⭐ ' + S.stars;
  show('#s-game');
  renderQ();
}
$('#btnHome').addEventListener('click', async () => {
  const r = await ask({ emoji:'🏠', text:'¿Quieres salir de la partida?',
    sub:'Se queda guardada y podrás seguirla en otro momento.', yes:'Seguir jugando', no:'Salir' });
  if (r === false){ hideFb(); backToMenu(); }
});
function backToMenu(){ if (S.unit && S.unit.exam) showExams(); else if (S.unit && S.unit.ficha) showFichas(); else showUnits(); }

function renderQ(){
  const q = S.qs[S.i], u = q._u || S.unit;
  S.miss = 0; S.locked = false; S.kp = null;
  persist();
  hideFb(); whyHide();
  $('#bar').style.width = (S.i / S.qs.length * 100) + '%';
  const tag = $('#unitTag');
  const fic = !!S.unit.ficha;
  tag.textContent = fic
    ? `${S.unit.emoji} ${S.unit.title} · Ejercicio ${S.i + 1} de ${S.qs.length}`
    : S.unit.exam
    ? `${S.unit.emoji} ${S.unit.title} · Pregunta ${S.i + 1} de ${S.qs.length} · ${u.title}`
    : `${u.emoji} ${u.title} · ${S.i + 1} de ${S.qs.length}`;
  tag.style.setProperty('--uc', (S.unit.exam || fic) ? S.unit.color : u.color);
  $('#s-game').classList.toggle('paper', fic);
  $('#fhead').hidden = $('#fsec').hidden = !fic;
  $('#qemoji').textContent = q.e || '';
  const h = $('#qtext');
  if (fic){
    $('#fhNum').textContent = 'FICHA ' + S.unit.num;
    $('#fhName').textContent = S.name;
    $('#fhDate').textContent = new Date().toLocaleDateString('es-ES');
    $('#fsecTxt').textContent = u.title; $('#fsec').style.setProperty('--uc', u.color);
    h.innerHTML = `<span class="qnum">${S.i + 1}</span>`; h.appendChild(document.createTextNode(q.q));
    h.style.setProperty('--uc', u.color);
  } else h.textContent = q.q;
  $('#qhint').textContent = '';
  const area = $('#qarea'); area.innerHTML = '';
  $('#qwrap').scrollTop = 0;
  S.items = 1;
  if (q.vis) area.appendChild(el('div', 'vis', q.vis));
  R[q.t](q, area);
}

const ctx = {
  miss(e, why){ S.miss++; if (e) shake(e); whyShow(why); noteMiss(e, why); },
  win(){
    if (S.locked) return; S.locked = true;
    whyHide();
    const q = S.qs[S.i];
    const perfect = S.miss === 0;
    // En las fichas cada ejercicio vale 1 punto; cada fallo resta una parte
    if (S.unit.ficha) S.pts += Math.max(0, (S.items - S.miss) / S.items);
    (S.res = S.res || [])[S.i] = [S.miss, S.items];   // se guarda qué tal le fue en cada pregunta
    persist();
    if (perfect){ S.stars++; const sc = $('#starCount'); sc.textContent = '⭐ ' + S.stars; sc.classList.remove('pop'); void sc.offsetWidth; sc.classList.add('pop'); }
    $('#bar').style.width = ((S.i + 1) / S.qs.length * 100) + '%';
    const titles = perfect ? ['¡Genial! ⭐', '¡Muy bien! ⭐', '¡Perfecto! ⭐', '¡Eres un crack! ⭐'] : ['¡Conseguido! 👍', '¡Bien hecho! 👍', '¡Lo lograste! 👍'];
    $('#fbtitle').textContent = titles[Math.random() * titles.length | 0];
    $('#fbinfo').textContent = q.info || '';
    $('#btnNext').textContent = S.i + 1 < S.qs.length ? 'Siguiente ➜' : 'Ver mi diploma 🏆';
    setTimeout(() => $('#fb').classList.add('show'), 350);
  }
};
function hideFb(){ $('#fb').classList.remove('show'); }
$('#btnNext').addEventListener('click', () => {
  S.i++;
  if (S.i < S.qs.length) renderQ(); else showDiploma();
});

/* =========================================================
   TIPOS DE EJERCICIO
   ========================================================= */
const R = { ...R2,
  choice(q, area){
    $('#qhint').textContent = 'Toca la respuesta correcta';
    const g = el('div', 'opts');
    shuffle(q.opts).forEach(op => {
      const b = el('button', 'opt', `<span class="oe">${op.e}</span><span>${op.txt}</span>`);
      b.addEventListener('click', () => {
        if (S.locked || b.disabled) return;
        if (op.ok){ b.classList.add('good'); g.querySelectorAll('.opt').forEach(x => x.disabled = true); ctx.win(); }
        else { b.classList.add('bad'); b.disabled = true; ctx.miss(b, whyOf(q, op.txt || op.e) || op.why || withTip(qm(op.txt || op.e) + ' no es la respuesta correcta.', q)); }
      });
      g.appendChild(b);
    });
    area.appendChild(g);
  },

  tf(q, area){
    $('#qhint').textContent = '¿Es verdad o es mentira?';
    const g = el('div', 'opts tf');
    [[true, '👍', 'Verdadero'], [false, '👎', 'Falso']].forEach(([v, e, t]) => {
      const b = el('button', 'opt', `<span class="oe">${e}</span><span>${t}</span>`);
      b.addEventListener('click', () => {
        if (S.locked || b.disabled) return;
        if (v === q.a){ b.classList.add('good'); g.querySelectorAll('.opt').forEach(x => x.disabled = true); ctx.win(); }
        else { b.classList.add('bad'); b.disabled = true; ctx.miss(b, whyOf(q, t) || q.why || withTip('Has tocado «' + t + '», pero esta frase es ' + (q.a ? 'VERDADERA.' : 'FALSA.'), q)); }
      });
      g.appendChild(b);
    });
    area.appendChild(g);
  },

  multi(q, area){
    let left = q.opts.filter(x => x.ok).length;
    S.items = left;
    const hint = () => $('#qhint').textContent = `Toca todas las correctas · Te ${left === 1 ? 'queda' : 'quedan'} ${left}`;
    hint();
    const g = el('div', q.pics ? 'opts pics' : 'opts');
    (q.pics ? q.opts : shuffle(q.opts)).forEach(op => {
      const b = el('button', 'opt', `<span class="oe">${op.e}</span><span>${op.txt}</span>`);
      b.addEventListener('click', () => {
        if (S.locked || b.disabled) return;
        b.disabled = true;
        if (op.ok){ b.classList.add('good'); left--; hint(); if (!left){ g.querySelectorAll('.opt').forEach(x => x.disabled = true); ctx.win(); } }
        else { b.classList.add('bad'); ctx.miss(b, whyOf(q, op.txt || op.e) || op.why || withTip(qm(op.txt || op.e) + ' no es una de las respuestas correctas.', q)); }
      });
      g.appendChild(b);
    });
    area.appendChild(g);
  },

  classify(q, area){
    $('#qhint').textContent = 'Arrastra cada tarjeta a su caja (o tócala y luego toca la caja)';
    let items = q.items;
    if (q.per) items = q.bins.flatMap((_, bi) => sample(q.items.filter(x => x.bin === bi), q.per));
    items = shuffle(items);
    S.items = items.length;
    const tray = el('div', 'tray'), bins = el('div', 'bins');
    let selected = null, left = items.length;

    const select = c => {
      if (selected) selected.classList.remove('sel');
      selected = (selected === c) ? null : c;
      if (selected) selected.classList.add('sel');
      bins.classList.toggle('ready', !!selected);
    };
    const tryDrop = (c, b) => {
      if (S.locked || c.classList.contains('placed')) return;
      if (c.dataset.bin === b.dataset.bin){
        c.classList.remove('sel'); c.classList.add('placed');
        b.querySelector('.bincontent').appendChild(c);
        selected = null; bins.classList.remove('ready');
        flash(b, 'good');
        if (--left === 0) ctx.win();
      } else {
        flash(b, 'bad');
        const itx = c.lastElementChild.textContent;
        ctx.miss(c, whyOf(q, itx) || c._why || withTip(qm(itx) + ' no va en «' + q.bins[+b.dataset.bin].name + '».', q));
      }
    };

    q.bins.forEach((bn, bi) => {
      const b = el('div', 'bin', `<div class="binhead"><span class="be">${bn.e}</span>${bn.name}</div><div class="bincontent"></div>`);
      b.dataset.bin = bi;
      b.addEventListener('click', () => { if (selected) tryDrop(selected, b); });
      bins.appendChild(b);
    });
    items.forEach(it => {
      const c = el('div', 'chip', `<span class="ce">${it.e}</span><span>${it.txt}</span>`);
      c.dataset.bin = it.bin; c._why = it.why;
      enableDrag(c, {
        onTap: () => select(c),
        onDrop: (x, y) => { const t = document.elementFromPoint(x, y); const b = t && t.closest('.bin'); if (b) tryDrop(c, b); }
      });
      tray.appendChild(c);
    });
    area.appendChild(tray); area.appendChild(bins);
  },

  match(q, area){
    $('#qhint').textContent = 'Toca una tarjeta y después su pareja';
    const pairs = q.n ? sample(q.pairs, q.n) : q.pairs;
    S.items = pairs.length;
    const wrap = el('div', 'match'), L = el('div', 'mcol'), Rc = el('div', 'mcol');
    let sel = null, left = pairs.length, color = 0;
    const make = (x, k, side) => {
      const c = el('button', 'mcard', cardHTML(x)); c.dataset.k = k; c.dataset.side = side; c.dataset.lab = labOf(x);
      c.addEventListener('click', () => {
        if (S.locked || c.classList.contains('done-item')) return;
        if (!sel || sel === c || sel.dataset.side === side){
          if (sel) sel.classList.remove('sel');
          sel = (sel === c) ? null : c; if (sel) sel.classList.add('sel'); return;
        }
        if (sel.dataset.k === c.dataset.k){
          const cls = 'p' + (color++ % 5);
          [sel, c].forEach(x => { x.classList.remove('sel'); x.classList.add(cls, 'done-item'); });
          sel = null;
          if (--left === 0) ctx.win();
        } else {
          const A = sel.dataset.lab, B = c.dataset.lab, P = labOf(pairs[sel.dataset.k][sel.dataset.side === 'L' ? 1 : 0]);
          ctx.miss(c, whyOf(q, A) || (A && B ? qm(A) + ' no va con ' + qm(B) + '.' + (P ? ' Su pareja es ' + qm(P) + '.' : '') : withTip('Esas dos tarjetas no son pareja.', q)));
          shake(sel); sel.classList.remove('sel'); sel = null;
        }
      });
      return c;
    };
    const lo = shuffle(pairs.map((p, k) => [p[0], k]));
    let ro, tries = 0;
    do { ro = shuffle(pairs.map((p, k) => [p[1], k])); tries++; }
    while (tries < 30 && ro.some(([, k], i) => lo[i][1] === k)); // ninguna pareja en la misma fila
    lo.forEach(([x, k]) => L.appendChild(make(x, k, 'L')));
    ro.forEach(([x, k]) => Rc.appendChild(make(x, k, 'R')));
    wrap.appendChild(L); wrap.appendChild(Rc); area.appendChild(wrap);
  },

  order(q, area){
    $('#qhint').textContent = 'Toca las tarjetas en orden: ¿qué va primero?';
    S.items = q.steps.length;
    const slots = el('div', 'slots'), pool = el('div', 'pool');
    const sl = q.steps.map((_, i) => { const s = el('div', 'slot', `<span class="num">${i + 1}</span>`); slots.appendChild(s); return s; });
    let next = 0;
    shuffle(q.steps.map((s, i) => [s, i])).forEach(([s, i]) => {
      const b = el('button', 'opt', `<span class="oe">${s.e}</span><span>${s.txt}</span>`);
      b.addEventListener('click', () => {
        if (S.locked || b.classList.contains('used')) return;
        if (i === next){
          sl[next].classList.add('filled');
          sl[next].appendChild(el('div', 'scard', `<span class="ce">${s.e}</span><span>${s.txt}</span>`));
          b.classList.add('used'); next++;
          if (next === q.steps.length) ctx.win();
        } else {
          const A = labOf(s), B = labOf(q.steps[next]);
          ctx.miss(b, whyOf(q, A) || (A && B ? qm(A) + ' no va ahora. Antes va ' + qm(B) + '.' : withTip('Esa tarjeta no va ahora: piensa cuál va antes.', q)));
        }
      });
      pool.appendChild(b);
    });
    area.appendChild(slots); area.appendChild(pool);
  },

  spell(q, area){
    $('#qhint').textContent = 'Toca las letras en orden para escribir la palabra';
    const word = [...q.word];
    S.items = word.length;
    const w = el('div', 'word'), tiles = el('div', 'tiles');
    const slots = word.map(() => { const s = el('div', 'lslot'); w.appendChild(s); return s; });
    const plain = q.word.normalize('NFD').replace(/[̀-ͯ]/g, '');
    const extra = sample([...'BCDFGLMPRST'].filter(l => !plain.includes(l)), 2);
    let next = 0;
    shuffle([...word, ...extra]).forEach(l => {
      const t = el('button', 'tile', l);
      t.addEventListener('click', () => {
        if (S.locked || t.classList.contains('used')) return;
        if (l === word[next]){
          slots[next].textContent = l; slots[next].classList.add('filled');
          t.classList.add('used'); next++;
          if (next === word.length) ctx.win();
        } else {
          const rest = word.slice(next);
          ctx.miss(t, !word.includes(l) ? 'La «' + l + '» no está en esta palabra: ¡sobra!'
            : !rest.includes(l) ? 'La «' + l + '» ya la has puesto. Ahora va otra letra.'
            : next === 0 ? 'La «' + l + '» no es la primera letra. ¿Con qué sonido empieza la palabra?'
            : 'La «' + l + '» va más adelante. Ya tienes «' + word.slice(0, next).join('') + '»: ¿qué letra suena después?');
        }
      });
      tiles.appendChild(t);
    });
    area.appendChild(w); area.appendChild(tiles);
  },

  /* Varias frases: V o F en cada una */
  tfgroup(q, area){
    $('#qhint').textContent = 'Toca V si es verdadero o F si es falso';
    S.items = q.items.length;
    let left = q.items.length;
    const list = el('div', 'tflist');
    q.items.forEach(it => {
      const row = el('div', 'tfrow'), tx = el('div', 'tftxt'), bs = el('div', 'tfbtns');
      tx.textContent = it.txt; row.appendChild(tx);
      [[true, 'V'], [false, 'F']].forEach(([v, l]) => {
        const b = el('button', 'tfb', l);
        b.addEventListener('click', () => {
          if (S.locked || b.disabled || row.classList.contains('ok')) return;
          if (v === it.a){ b.classList.add('good'); row.classList.add('ok'); bs.querySelectorAll('button').forEach(x => x.disabled = true); if (--left === 0) ctx.win(); }
          else { b.classList.add('bad'); b.disabled = true; ctx.miss(b, whyOf(q, it.txt) || it.why || withTip(qm(it.txt) + ' es ' + (it.a ? 'VERDADERO.' : 'FALSO.'), q)); }
        });
        bs.appendChild(b);
      });
      row.appendChild(bs); list.appendChild(row);
    });
    area.appendChild(list);
  },

  /* Completar huecos con palabras: «texto [palabra] texto» */
  fill(q, area){
    $('#qhint').textContent = 'Toca las palabras en orden para completar los huecos';
    const blanks = [], box = el('div', 'fillbox');
    q.lines.forEach(line => {
      const p = el('p', 'fline');
      line.split(/\[(.+?)\]/).forEach((part, i) => {
        if (i % 2){ const s = el('span', 'blank'); s.textContent = ' '; blanks.push({ w:part, s }); p.appendChild(s); }
        else p.appendChild(document.createTextNode(part));
      });
      box.appendChild(p);
    });
    S.items = blanks.length;
    let next = 0; blanks[0].s.classList.add('cur');
    const bank = el('div', 'bank');
    shuffle([...blanks.map(b => b.w), ...(q.extra || [])]).forEach(w => {
      const t = el('button', 'wtile'); t.textContent = w;
      t.addEventListener('click', () => {
        if (S.locked || t.classList.contains('used')) return;
        if (w === blanks[next].w){
          const s = blanks[next].s; s.textContent = w; s.classList.remove('cur'); s.classList.add('filled');
          t.classList.add('used'); next++;
          if (next < blanks.length) blanks[next].s.classList.add('cur'); else ctx.win();
        } else ctx.miss(t, whyOf(q, w) || (blanks.slice(next + 1).some(x => x.w === w)
          ? qm(w) + ' va en otro hueco, más adelante.'
          : qm(w) + ' no tiene sentido en este hueco. Lee la frase entera y piensa qué palabra encaja.'));
      });
      bank.appendChild(t);
    });
    area.appendChild(box); area.appendChild(bank);
  },

  /* Rodear con colores: elegir un color y tocar cada elemento */
  mark(q, area){
    $('#qhint').textContent = 'Elige un color y toca cada cosa para rodearla';
    S.items = q.items.length;
    let pen = 0, left = q.items.length;
    const pens = el('div', 'pens');
    const pb = q.pens.map((p, i) => {
      const b = el('button', 'pen' + (i ? '' : ' on'), `<span class="dot"></span>${p.name}`);
      b.style.setProperty('--pc', p.c);
      b.addEventListener('click', () => { pen = i; pb.forEach(x => x.classList.remove('on')); b.classList.add('on'); });
      pens.appendChild(b); return b;
    });
    const box = el('div', 'mbox');
    if (q.card) box.appendChild(el('div', 'mtitle', q.card));
    const grid = el('div', 'mgrid');
    shuffle(q.items).forEach(it => {
      const b = el('button', 'mitem', `<span class="ce">${it.e}</span><span>${it.txt}</span>`);
      b.addEventListener('click', () => {
        if (S.locked || b.classList.contains('ringed')) return;
        if (it.pen === pen){ b.style.setProperty('--pc', q.pens[pen].c); b.classList.add('ringed'); if (--left === 0) ctx.win(); }
        else ctx.miss(b, whyOf(q, it.txt) || withTip(qm(it.txt) + ' no va con el color «' + q.pens[pen].name + '».', q));
      });
      grid.appendChild(b);
    });
    box.appendChild(grid);
    area.appendChild(pens); area.appendChild(box);
  }
};

/* Arrastrar con el dedo (Pointer Events) */
function enableDrag(c, h){
  let sx = 0, sy = 0, id = null, dragging = false;
  c.addEventListener('pointerdown', e => {
    if (S.locked || c.classList.contains('placed')) return;
    id = e.pointerId; sx = e.clientX; sy = e.clientY; dragging = false;
    try { c.setPointerCapture(id); } catch(_){}
  });
  c.addEventListener('pointermove', e => {
    if (e.pointerId !== id) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!dragging && Math.hypot(dx, dy) > 10){ dragging = true; c.classList.add('dragging'); }
    if (dragging) c.style.transform = `translate(${dx}px,${dy}px) scale(1.08)`;
  });
  const end = e => {
    if (e.pointerId !== id) return;
    id = null;
    if (dragging){
      c.style.transform = ''; c.classList.remove('dragging');
      c.style.pointerEvents = 'none';
      h.onDrop(e.clientX, e.clientY);
      c.style.pointerEvents = '';
    } else if (e.type === 'pointerup') h.onTap();
  };
  c.addEventListener('pointerup', end);
  c.addEventListener('pointercancel', end);
}

/* ---------- DIPLOMA ---------- */
function showDiploma(){
  hideFb();
  const n = S.stars, tot = S.qs.length, fic = !!S.unit.ficha;
  const ratio = fic ? S.pts / tot : n / tot;
  persist(fic ? { i:tot, done:true, nota:Math.round(ratio * 100) / 10 } : { i:tot, done:true });
  S.lastGame = S.gameId; S.gameId = null; $('#btnMine').hidden = false;
  let medal, msg;
  if (ratio >= 0.9){ medal = '🏆'; msg = CFG.lema || ASIG.lema || '¡Eres una superestrella!'; }
  else if (ratio >= 0.6){ medal = '🥇'; msg = '¡Lo has hecho muy bien!'; }
  else { medal = '🌱'; msg = '¡Buen trabajo! Si practicas, ¡serás un crack!'; }
  $('#dipMedal').textContent = medal;
  $('#dipName').textContent = S.name;
  if (S.unit.mental){   // cálculo mental: se sube o se baja de nivel según los aciertos a la primera
    const antes = nivelMental(), ahora = siguienteNivel(antes, n);
    guardaNivel(ahora);
    const ultimo = MENTAL_NIVELES.length;
    msg = antes === ultimo && n >= 8 ? '¡Has superado el último nivel! Díselo a tu profe 🏆'
      : ahora > antes ? `¡Subes al nivel ${ahora}: ${MENTAL_NIVELES[ahora - 1].nombre}! 🚀`
      : ahora < antes ? `Vuelves al nivel ${ahora} para practicar un poco más. ¡Tú puedes! 💪`
      : `Sigues en el nivel ${ahora}. Con 8 bien a la primera, ¡subes! 🎯`;
  }
  $('#dipMsg').textContent = msg;
  const tag = $('#dipUnit'); tag.textContent = `${S.unit.emoji} ${S.unit.title}`; tag.style.setProperty('--uc', S.unit.color);
  $('#dipStars').textContent = '⭐'.repeat(n) + '☆'.repeat(tot - n);
  if (fic){
    $('#dipScore').textContent = `${n} de ${tot} ejercicios perfectos · ${notaFmt(ratio * 10)}`;
    $('#btnOther').textContent = '🗒️ Otra ficha';
  } else if (S.unit.exam){
    $('#dipScore').textContent = `${n} de ${tot} a la primera · ${notaTxt(n, tot)}`;
    $('#btnOther').textContent = '📝 Otro examen';
  } else {
    $('#dipScore').textContent = `${n} estrellas de ${tot}`;
    $('#btnOther').textContent = '📚 Otro apartado';
  }
  renderReview($('#dipReview'), S.qs, S.res || [], S.err || []);
  show('#s-diploma');
}
$('#btnAgain').addEventListener('click', () => startUnit(S.unit));
$('#btnOther').addEventListener('click', backToMenu);
function notaTxt(n, tot){ return notaFmt(n / tot * 10); }
function notaFmt(nota){
  nota = Math.round(nota * 10) / 10;
  const cal = nota >= 9 ? 'Sobresaliente' : nota >= 7 ? 'Notable' : nota >= 6 ? 'Bien' : nota >= 5 ? 'Suficiente' : 'Insuficiente';
  return `Nota: ${String(nota).replace('.', ',')} (${cal})`;
}

/* ---------- PANTALLA DE PARTIDAS ---------- */
let histFilter = S.name || 'Todos', histFrom = 'units';   // primero se ven las partidas de quien juega
function showHistory(from){
  if (from) histFrom = from;
  const games = loadGames().sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
  const names = [...new Set(games.map(g => g.name))].sort((a, b) => a.localeCompare(b, 'es'));
  if (histFilter !== 'Todos' && !names.includes(histFilter)) histFilter = 'Todos';
  const f = $('#histFilters'); f.innerHTML = '';
  if (names.length > 1) ['Todos', ...names].forEach(n => {
    const b = el('button', 'fchip' + (n === histFilter ? ' on' : ''));
    b.textContent = n === 'Todos' ? '👥 Todos' : n;
    b.addEventListener('click', () => { histFilter = n; showHistory(); });
    f.appendChild(b);
  });
  const list = $('#histList'); list.innerHTML = '';
  const shown = games.filter(g => histFilter === 'Todos' || g.name === histFilter);
  $('#btnDelAll').hidden = !shown.length;
  $('#btnDelAll').textContent = histFilter === 'Todos' ? '🗑️ Borrar todas' : `🗑️ Borrar las de ${histFilter}`;
  if (!shown.length){
    list.appendChild(el('div', 'empty', 'Todavía no hay partidas guardadas.<br>Cuando alguien juegue, aparecerán aquí.'));
  }
  shown.forEach(g => {
    const u = findUnit(g.unitId) || { title:g.unitId, emoji:'❓', color:'#999' };
    const tot = g.qs.length;
    const fecha = new Date(g.updated).toLocaleString('es-ES', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' });
    const row = el('div', 'hrow');
    row.style.setProperty('--uc', u.color);
    row.innerHTML = `<div class="he">${u.emoji}</div>
      <div class="hmain"><div class="hname"></div><div class="hdate">${g.done ? 'Terminada' : 'Última vez'}: ${fecha}</div></div>
      <div class="hres${g.done ? '' : ' paused'}">${g.done
        ? `⭐ ${g.stars}/${tot}${u.exam ? ' · ' + notaTxt(g.stars, tot) : u.ficha && g.nota != null ? ' · ' + notaFmt(g.nota) : ''}`
        : `⏸ A medias: ${g.i} de ${tot} · ⭐ ${g.stars}`}</div>
      <div class="hbtns"></div>`;
    row.querySelector('.hname').textContent = `${g.name} · ${u.title}`;
    const btns = row.querySelector('.hbtns');
    row.querySelector('.hmain').addEventListener('click', () => showDetail(g, 'history'));
    const v = el('button', 'small-btn', '🔍 Respuestas');
    v.addEventListener('click', () => showDetail(g, 'history'));
    btns.appendChild(v);
    if (!g.done){
      const c = el('button', 'small-btn', '▶ Continuar');
      c.addEventListener('click', () => resumeGame(g));
      btns.appendChild(c);
    }
    const d = el('button', 'small-btn del-btn', '🗑️');
    d.setAttribute('aria-label', 'Borrar partida');
    d.addEventListener('click', async () => {
      const ok = await ask({ emoji:'🗑️', text:'¿Borrar esta partida?', sub:`${g.name} · ${u.title}`, yes:'Sí, borrar', no:'Cancelar', danger:true });
      if (ok){ saveGames(loadGames().filter(x => x.id !== g.id)); showHistory(); }
    });
    btns.appendChild(d);
    list.appendChild(row);
  });
  show('#s-history');
}
$('#btnHist').addEventListener('click', () => showHistory('units'));
$('#btnHistBack').addEventListener('click', () => showUnits());
$('#btnDelAll').addEventListener('click', async () => {
  const who = histFilter;
  const ok = await ask({ emoji:'⚠️', text: who === 'Todos' ? '¿Borrar TODAS las partidas?' : `¿Borrar todas las partidas de ${who}?`,
    sub:'Se borran también los récords y los exámenes hechos. No se puede deshacer.', yes:'Sí, borrar', no:'Cancelar', danger:true });
  if (ok){ saveGames(who === 'Todos' ? [] : loadGames().filter(g => g.name !== who)); showHistory(); }
});

/* ---------- RESPUESTAS DE UNA PARTIDA ----------
   g.res[k] = [fallos, partes] de la pregunta k (solo partidas jugadas desde este cambio) */
let detFrom = 'history';
function answerOf(q){
  if (q.t === 'choice'){ const o = q.opts.find(x => x.ok); return o ? (o.txt || o.e) : ''; }
  if (q.t === 'num') return q.lines.map(l => String(l).replace(/\[(.+?)\]/g, '$1')).join(' · ');
  if (q.t === 'op') return q.ops.map(([a, b, s]) => s === '+' ? `${a} + ${b} = ${a + b}` : `${a} − ${b} = ${a - b}`).join(' · ');
  if (q.t === 'cdu') return q.nums.map(n => `${n} = ${Math.floor(n / 100) * 100} + ${Math.floor(n % 100 / 10) * 10} + ${n % 10}`).join(' · ');
  if (q.t === 'slide') return String(q.ans);
  if (q.t === 'clockset') return HORA(q.h, q.m);
  if (q.t === 'tf') return q.a ? 'Verdadero' : 'Falso';
  if (q.t === 'spell') return q.word;
  return '';
}
/* ---------- REPASO DE FALLOS ----------
   Cada fallo se apunta (S.err[k] = explicaciones de lo que pasó) y, al terminar,
   debajo del diploma salen las preguntas falladas con la respuesta buena. */
function noteMiss(e, why){
  let t = plain(why);
  if (!t && e){ const x = plain(e.textContent); if (x && x.length < 40) t = 'Pusiste ' + qm(x) + ', y no era eso.'; }
  if (!t) t = 'Aquí te equivocaste.';
  S.err = S.err || [];
  const a = S.err[S.i] || (S.err[S.i] = []);
  if (!a.includes(t) && a.length < 4) a.push(t);
}
/* Lo que había que poner, en frases cortas (texto, o {html} si es un dibujo) */
function rightLines(q){
  const L = x => labOf(x);
  const y = a => { a = a.filter(Boolean).map(x => '«' + x + '»'); return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1]; };
  const out = [];
  switch (q.t){
    case 'choice': { const o = q.opts.find(x => x.ok); if (!o) break;
      const t = L(o); out.push(t ? 'La respuesta buena era ' + qm(t) + '.' : { html:o.e }); break; }
    case 'tf': out.push(q.a ? 'Esta frase es VERDADERA 👍' : 'Esta frase es FALSA 👎'); break;
    case 'multi': { const ok = q.opts.filter(x => x.ok), t = ok.map(L);
      if (t.every(Boolean)) out.push((ok.length === 1 ? 'La buena era ' : 'Las buenas eran ') + y(t) + '.');
      else ok.forEach(o => out.push(L(o) || { html:o.e })); break; }
    case 'classify': q.bins.forEach((b, bi) => { const it = q.items.filter(x => x.bin === bi).map(L); if (it.length) out.push('En ' + qm(b.name) + ' van ' + y(it) + '.'); }); break;
    case 'match': { const pic = x => typeof x === 'string' ? plain(x) : (x.e || '') + (x.txt ? ' ' + x.txt : '');
      q.pairs.forEach(p => { const a = L(p[0]), b = L(p[1]); out.push(a && b ? qm(a) + ' va con ' + qm(b) + '.' : { html:pic(p[0]) + ' <b>➜</b> ' + pic(p[1]) }); }); break; }
    case 'order': q.steps.forEach((s, i) => out.push((i + 1) + '.º ' + L(s))); break;
    case 'spell': out.push('Se escribe ' + q.word + '.'); break;
    case 'tfgroup': q.items.forEach(it => out.push(qm(it.txt) + (it.a ? ' es VERDADERO (V).' : ' es FALSO (F).'))); break;
    case 'fill': q.lines.forEach(l => out.push(plain(String(l).replace(/\[(.+?)\]/g, '«$1»')))); break;
    case 'mark': q.pens.forEach((p, pi) => { const it = q.items.filter(x => x.pen === pi).map(L); if (it.length) out.push('Con el color ' + qm(p.name) + ': ' + y(it) + '.'); }); break;
    case 'tap': { const w = (q.text.match(/\{[^}]+\}/g) || []).map(x => { const s = x.slice(1, -1).split('|'); return [s[0], +(s[1] || 0)]; });
      if (q.pens) q.pens.forEach((p, pi) => { const it = w.filter(x => x[1] === pi).map(x => x[0]); if (it.length) out.push(p.name + ': ' + y(it) + '.'); });
      else out.push('Había que tocar ' + y(w.map(x => x[0])) + '.'); break; }
    case 'pickrow': q.items.forEach(it => out.push(it.show ? plain(it.show) : qm(it.txt) + ' → ' + q.opts[it.a])); break;
    case 'pairrow': q.items.forEach((it, r) => out.push('Fila ' + (r + 1) + ': ' + (q.cross ? 'había que tachar ' : '') + y(it.a.map(k => it.w[k])) + '.')); break;
    case 'build': q.items.forEach(s => out.push(s)); break;
    case 'sylls': out.push('Las palabras eran ' + y(q.items.map(s => s.join(''))) + '.'); break;
    case 'num': q.lines.forEach(l => out.push(plain(String(l).replace(/\[(.+?)\]/g, '$1')))); break;
    case 'op': { const r = q.ops.map(([a, b, s]) => s === '+' ? a + b : a - b);
      q.ops.forEach(([a, b, s], i) => out.push(a + (s === '+' ? ' + ' : ' − ') + b + ' = ' + r[i]));
      if (q.pick) out.push('La del resultado ' + (q.pick === 'max' ? 'MAYOR' : 'MENOR') + ' era la que da ' + (q.pick === 'max' ? Math.max(...r) : Math.min(...r)) + '.');
      break; }
    case 'cdu': q.nums.forEach(n => out.push(n + ' = ' + Math.floor(n / 100) * 100 + ' + ' + Math.floor(n % 100 / 10) * 10 + ' + ' + n % 10)); break;
    case 'cmp': { const v = x => typeof x === 'number' ? x : x.v, t = x => typeof x === 'number' ? x : x.t;
      q.items.forEach(([a, b]) => out.push(t(a) + (v(a) < v(b) ? ' < ' : v(a) > v(b) ? ' > ' : ' = ') + t(b))); break; }
    case 'slide': out.push('El número era ' + q.ans + '.'); break;
    case 'clockset': out.push('Las agujas tenían que marcar: ' + (typeof HORA === 'function' ? HORA(q.h, q.m) : q.h + ':' + String(q.m).padStart(2, '0')) + '.'); break;
  }
  return out;
}
function rvBox(cls, title, lines){
  const b = el('div', 'rv-box ' + cls), ul = el('ul'), tt = el('b');
  tt.textContent = title; b.appendChild(tt);
  lines.forEach(x => { const li = el('li'); if (x && x.html) li.innerHTML = x.html; else li.textContent = x; ul.appendChild(li); });
  b.appendChild(ul); return b;
}
function renderReview(box, qs, res, err){
  box.innerHTML = '';
  const bad = [];
  qs.forEach((q, k) => { const r = res[k]; if (q && r != null && (Array.isArray(r) ? r[0] : r) > 0) bad.push([q, k]); });
  const head = el('div', 'rv-head'), h2 = el('h2'), p = el('p');
  if (!bad.length){
    h2.textContent = '🎉 ¡No has fallado ninguna!'; p.textContent = 'Todo bien a la primera. ¡Fenomenal!';
  } else {
    h2.textContent = '📖 Vamos a repasar';
    p.textContent = (bad.length === 1 ? 'Te equivocaste en 1 pregunta.' : 'Te equivocaste en ' + bad.length + ' preguntas.') + ' Mira qué pasó y qué había que poner 👇';
  }
  head.append(h2, p); box.appendChild(head);
  bad.forEach(([q, k]) => {
    const c = el('div', 'rv-card'), h = el('div', 'rv-q'), qt = el('span');
    h.appendChild(el('span', 'rv-n', String(k + 1)));
    qt.textContent = plain(q.q); h.appendChild(qt); c.appendChild(h);
    if (q.vis) c.appendChild(el('div', 'vis rv-vis', q.vis));
    const errs = (err[k] || []).filter(Boolean);
    if (errs.length) c.appendChild(rvBox('rv-bad', '❌ Lo que pasó', errs));
    const ok = rightLines(q);
    if (ok.length) c.appendChild(rvBox('rv-good', '✅ Lo que había que poner', ok));
    const t = tip(q);
    if (t && !errs.some(x => x.includes(t))) c.appendChild(rvBox('rv-tip', '💡 Recuerda', [t]));
    box.appendChild(c);
  });
}
/* En «Ver respuestas»: qué pasó y qué había que poner, en las preguntas con fallos */
function detailFix(dq, q, errs){
  (errs || []).filter(Boolean).forEach(t => { const s = el('small', 'derr'); s.textContent = '❌ ' + t; dq.appendChild(s); });
  const ok = rightLines(q).filter(x => typeof x === 'string');
  if (ok.length){ const s = el('small', 'dok'); s.textContent = '✅ ' + ok.join(' · '); dq.appendChild(s); }
}

function showDetail(g, from){
  detFrom = from;
  const u = findUnit(g.unitId) || { title:g.unitId, emoji:'❓', color:'#999' };
  $('#detTitle').textContent = `🔍 ${g.name} · ${u.emoji} ${u.title}`;
  const res = g.res || [], list = $('#detList'); list.innerHTML = '';
  let ok = 0, ko = 0, pend = 0, old = 0;
  g.qs.forEach((id, k) => {
    const q = QBYID[id] || (g.gen && g.gen[k]), r = res[k];   // g.gen: preguntas inventadas (cálculo mental)
    const row = el('div', 'drow'), dq = el('div', 'dq'), dr = el('div', 'dr');
    row.appendChild(el('div', 'dn', String(k + 1)));
    dq.textContent = q ? q.q : '(pregunta que ya no existe)';
    const extra = [];
    if (q && q._u && q._u.title && q._u !== u) extra.push(q._u.title);
    const a = q ? answerOf(q) : '';
    if (a && !(r && (Array.isArray(r) ? r[0] : r))) extra.push('Respuesta: ' + a);
    if (extra.length){ const s = el('small'); s.textContent = extra.join(' · '); dq.appendChild(s); }
    if (r != null){
      const m = Array.isArray(r) ? r[0] : r, n = Array.isArray(r) ? r[1] : 1;
      if (m === 0){ ok++; row.classList.add('ok'); dr.textContent = '✅ Bien a la primera'; }
      else {
        ko++; row.classList.add('ko'); if (q) detailFix(dq, q, (g.err || [])[k]);
        dr.textContent = `❌ ${m} ${m === 1 ? 'fallo' : 'fallos'}` + (u.ficha ? ` · ${fmtN(Math.max(0, (n - m) / n))} de 1 punto` : '');
      }
    } else if (!g.done && k >= g.i){ pend++; row.classList.add('pend'); dr.textContent = '⏳ Sin hacer'; }
    else { old++; row.classList.add('pend'); dr.textContent = '— Sin datos'; }
    row.appendChild(dq); row.appendChild(dr); list.appendChild(row);
  });
  const parts = [`✅ ${ok} bien`, `❌ ${ko} con fallos`];
  if (pend) parts.push(`⏳ ${pend} sin hacer`);
  $('#detSum').textContent = parts.join('   ·   ') + (old ? '   ·   (partida antigua: no se guardó el detalle)' : '');
  show('#s-detail');
}
$('#btnDetBack').addEventListener('click', () => { if (detFrom === 'diploma') show('#s-diploma'); else showHistory(); });
$('#btnMine').addEventListener('click', () => { const g = loadGames().find(x => x.id === S.lastGame); if (g) showDetail(g, 'diploma'); });

/* Teclado físico (ordenador o panel con teclado) para los ejercicios con números */
document.addEventListener('keydown', e => {
  if (S.kp && !S.locked && $('#s-game').classList.contains('active') && !$('#fb').classList.contains('show') && S.kp(e.key)) e.preventDefault();
});

/* Evitar el menú del dedo largo y el zoom con doble toque */
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('gesturestart', e => e.preventDefault());

/* ---------- ARRANQUE ---------- */
$('#topicLogo').textContent = CFG.logo || TEMA.emoji || ASIG.emoji || '📚';
$('#topicTitle').textContent = TEMA.titulo;
$('#topicSub').textContent = `${ASIG.nombre || ''} · ${TEMA.tema ? 'Tema ' + TEMA.tema : 'Para practicar siempre'}`;
document.title = TEMA.titulo + ' · Juegos de 2º';
if (!S.name) aPortada('#nombre'); else showUnits();
