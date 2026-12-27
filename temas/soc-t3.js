/* =====================================================================
   CIENCIAS SOCIALES · 2º · TEMA 3: ¿Dónde estás?
   Planos · Puntos cardinales, brújula y mapas · El planeta azul ·
   El sistema solar · La Tierra se mueve · La Luna
   Fichas según «ejemplos tema» (t03, t03_2, t03_3).
   ===================================================================== */
const CONFIG = { logo:'🧭🗺️🌍🌙' };

/* Cuadrícula con dibujos y la rosa de los vientos (el norte, arriba).
   CUAD([[col, fila, '🏠'], …]) · columnas 0-4, filas 0-3 */
function CUAD(cosas, w = 470){
  const C = 5, F = 4, L = 56, x0 = 8, y0 = 8;
  let s = `<svg width="${w}" style="max-width:100%;height:auto" viewBox="0 0 ${C * L + 135} ${F * L + 30}" role="img">`;
  for (let f = 0; f < F; f++) for (let c = 0; c < C; c++) s += `<rect x="${x0 + c * L}" y="${y0 + f * L}" width="${L}" height="${L}" fill="${(c + f) % 2 ? '#e8f4ff' : '#fff'}" stroke="#9cc3e6" stroke-width="2"/>`;
  cosas.forEach(([c, f, e]) => { s += `<text x="${x0 + c * L + L / 2}" y="${y0 + f * L + L / 2 + 12}" text-anchor="middle" font-size="32">${e}</text>`; });
  const cx = x0 + C * L + 55, cy = y0 + F * L / 2;
  s += `<g font-family="Trebuchet MS,Segoe UI,sans-serif" font-weight="bold" font-size="20" text-anchor="middle" fill="#1468a8">
    <polygon points="${cx},${cy - 40} ${cx + 8},${cy} ${cx},${cy + 40} ${cx - 8},${cy}" fill="#e5383b"/><polygon points="${cx - 40},${cy} ${cx},${cy - 8} ${cx + 40},${cy} ${cx},${cy + 8}" fill="#1d8fd6"/>
    <text x="${cx}" y="${cy - 46}">N</text><text x="${cx}" y="${cy + 62}">S</text><text x="${cx + 50}" y="${cy + 7}">E</text><text x="${cx - 50}" y="${cy + 7}">O</text></g>`;
  return s + '</svg>';
}
/* Fases de la Luna: 'nueva' | 'creciente' (forma de D) | 'llena' | 'menguante' (forma de C) */
function LUNA(f, w = 100){
  const luz = '#ffe066', som = '#3d405b';
  let s = `<svg width="${w}" height="${w}" viewBox="0 0 100 100" role="img"><rect width="100" height="100" rx="14" fill="#14213d"/><circle cx="50" cy="50" r="38" fill="${f === 'llena' ? luz : som}"/>`;
  if (f === 'creciente') s += `<path d="M50 12 A38 38 0 0 1 50 88 Z" fill="${luz}"/>`;
  if (f === 'menguante') s += `<path d="M50 12 A38 38 0 0 0 50 88 Z" fill="${luz}"/>`;
  return s + '</svg>';
}
/* El planeta con el ecuador y los hemisferios */
const TIERRA = `<svg width="220" height="220" viewBox="0 0 200 200" role="img"><circle cx="100" cy="100" r="88" fill="#5ab8f5" stroke="#1468a8" stroke-width="4"/>
  <path d="M60 50 C80 30 110 40 112 60 C114 80 90 82 84 100 C78 116 56 108 52 90 C48 74 48 62 60 50 Z" fill="#5fbf1a"/><path d="M120 110 C140 100 166 112 164 132 C160 156 132 164 122 148 C114 136 110 118 120 110 Z" fill="#5fbf1a"/>
  <line x1="12" y1="100" x2="188" y2="100" stroke="#e5383b" stroke-width="4" stroke-dasharray="10 6"/>
  <text x="100" y="40" text-anchor="middle" font-size="15" font-weight="bold" fill="#14213d" font-family="Trebuchet MS,sans-serif">hemisferio norte</text>
  <text x="100" y="172" text-anchor="middle" font-size="15" font-weight="bold" fill="#14213d" font-family="Trebuchet MS,sans-serif">hemisferio sur</text></svg>`;
const PLANETAS = ['Mercurio', 'Venus', 'Tierra', 'Marte', 'Júpiter', 'Saturno', 'Urano', 'Neptuno'];

const UNITS = [
{
  id:'planos', num:1, title:'Los planos', emoji:'🗺️', color:'#ff7b00',
  questions:[
    {t:'choice', q:'¿Qué es un plano?', opts:[T('Un dibujo de un lugar pequeño visto desde arriba', 1),
      T('Una foto de una persona', 0, 'Un plano no es una foto de personas: es un dibujo de un lugar visto desde arriba.'),
      T('Un dibujo de toda la Tierra', 0, 'Eso sería un mapamundi o un globo terráqueo. El plano es de lugares pequeños: una casa, un barrio, el cole…')],
      info:'Los planos representan lugares pequeños vistos desde arriba.'},
    {t:'choice', q:'¿Para qué sirve un plano?', opts:[T('Para orientarnos y no perdernos en el barrio o en la localidad', 1),
      T('Para saber la hora', 0, 'Para la hora usamos el reloj. El plano sirve para orientarnos.'), T('Para dibujar animales', 0, 'El plano sirve para saber dónde están los lugares y cómo llegar.')],
      info:'Saber usar un plano te ayuda a moverte mejor donde vives.'},
    {t:'multi', q:'¿Qué lugares se pueden representar en un plano? Toca todos.', opts:[o('🏠', 'Una casa', 1), o('🏫', 'El colegio', 1), o('🏘️', 'Un barrio', 1),
      o('🌍', 'Todo el planeta', 0, 'Para todo el planeta usamos el globo terráqueo o el mapamundi, no un plano.')], info:'Lugares pequeños.'},
    {t:'choice', q:'Mira la cuadrícula. ¿Qué hay justo a la derecha de la casa?', vis:CUAD([[1, 2, '🏠'], [2, 2, '🌳'], [0, 2, '🚗'], [1, 1, '⛲']]), opts:[o('🌳', 'El árbol', 1),
      o('🚗', 'El coche', 0, 'El coche está a la izquierda de la casa.'), o('⛲', 'La fuente', 0, 'La fuente está encima de la casa, no a la derecha.')], info:'La derecha es el lado de la mano con la que escribe la mayoría.'},
    {t:'choice', q:'Sal de la casa: 2 cuadritos hacia la derecha y 1 hacia arriba. ¿Adónde llegas?', vis:CUAD([[0, 3, '🏠'], [2, 2, '🏫'], [1, 2, '🏥'], [2, 3, '🛒']]),
      opts:[o('🏫', 'Al colegio', 1), o('🏥', 'Al hospital', 0, 'Al hospital llegarías con 1 hacia la derecha y 1 hacia arriba. Vuelve a contar.'),
        o('🛒', 'Al súper', 0, 'Al súper llegas solo con 2 a la derecha. Te falta subir 1.')], info:'Cuenta los cuadritos con el dedo.'},
    {t:'choice', q:'En el plano de una casa, ¿dónde suele estar el inodoro?', opts:[T('En el baño', 1), T('En el salón', 0, 'En el salón está el sofá. El inodoro está en el baño.'),
      T('En la cocina', 0, 'En la cocina se cocina. El inodoro está en el baño.')], info:'Los planos también muestran el interior de las casas.'},
    {t:'match', q:'Une cada objeto con la habitación donde está.', pairs:[[{e:'🛏️', txt:'Cama'}, 'Habitación'], [{e:'🛋️', txt:'Sofá'}, 'Salón'], [{e:'🚽', txt:'Inodoro'}, 'Baño'], [{e:'🍳', txt:'Sartén'}, 'Cocina']],
      info:'¡Así se lee el plano de una casa!'},
    {t:'tf', q:'En un plano vemos los lugares como si estuviéramos volando por encima.', a:true, why:'Es verdad: los planos representan los lugares vistos desde arriba.', info:'Vistos desde arriba.'},
    {t:'choice', q:'Si giras a la izquierda, ¿hacia qué lado vas?', opts:[T('Hacia el lado contrario a la derecha', 1), T('Hacia atrás', 0, 'Hacia atrás es dar la vuelta. Izquierda es el lado contrario a la derecha.'),
      T('Hacia arriba', 0, 'Izquierda y derecha son los dos lados, no arriba y abajo.')], info:'Izquierda y derecha nos ayudan a seguir un recorrido.'}
  ]
},
{
  id:'mapas', num:2, title:'Brújula, mapas y globo', emoji:'🧭', color:'#e5383b',
  questions:[
    {t:'choice', q:'¿Qué señala la brújula?', opts:[T('Los puntos cardinales: norte, sur, este y oeste', 1),
      T('La hora', 0, 'La hora la marca el reloj. La brújula señala los puntos cardinales.'), T('La temperatura', 0, 'La temperatura la mide el termómetro.')],
      info:'El norte siempre queda arriba.'},
    {t:'choice', q:'En los mapas y en la rosa de los vientos, ¿qué punto cardinal está arriba?', vis:CUAD([]), opts:[T('El norte', 1),
      T('El sur', 0, 'El sur está abajo, justo al contrario que el norte.'), T('El este', 0, 'El este está a la derecha.')], info:'N arriba, S abajo, E a la derecha y O a la izquierda.'},
    {t:'match', q:'Une cada letra con su punto cardinal.', pairs:[['N','Norte'], ['S','Sur'], ['E','Este'], ['O','Oeste']], info:'¡Los cuatro puntos cardinales!'},
    {t:'choice', q:'Mira el mapa del tesoro. ¿En qué lado está el pulpo?', vis:CUAD([[2, 0, '🐙'], [2, 3, '🦈'], [4, 2, '⛵'], [0, 1, '💎']]),
      opts:[T('En el norte', 1), T('En el sur', 0, 'El sur está abajo. El pulpo está arriba del todo.'), T('En el oeste', 0, 'El oeste está a la izquierda. El pulpo está arriba, en el norte.')],
      info:'Arriba es el norte.'},
    {t:'choice', q:'Y el tiburón, ¿en qué lado está?', vis:CUAD([[2, 0, '🐙'], [2, 3, '🦈'], [4, 2, '⛵'], [0, 1, '💎']]),
      opts:[T('En el sur', 1), T('En el norte', 0, 'El norte está arriba, donde está el pulpo. El tiburón está abajo.'), T('En el este', 0, 'El este está a la derecha, donde está el barco.')],
      info:'Abajo es el sur.'},
    {t:'choice', q:'¿Qué representa la Tierra con su forma esférica, como una pelota?', opts:[o('🌐', 'El globo terráqueo', 1),
      o('🗺️', 'El mapa', 0, 'El mapa representa la Tierra como si fuera plana.'), o('🏘️', 'El plano', 0, 'El plano es de lugares pequeños, no de toda la Tierra.')], info:'El globo terráqueo es redondo, como la Tierra.'},
    {t:'choice', q:'¿Qué mapa muestra océanos, mares, montañas y ríos?', opts:[T('El mapa físico', 1),
      T('El mapa político', 0, 'El mapa político muestra los continentes y los países.'), T('El plano de la casa', 0, 'El plano de una casa muestra sus habitaciones.')],
      info:'Físico: elementos del paisaje.'},
    {t:'choice', q:'¿Qué mapa muestra los continentes y los países?', opts:[T('El mapa político', 1),
      T('El mapa físico', 0, 'El mapa físico muestra montañas, ríos y mares.'), T('La brújula', 0, 'La brújula no es un mapa: señala los puntos cardinales.')], info:'Político: países.'},
    {t:'match', q:'¿Qué utilizarías para…?', pairs:[['Estudiar la Tierra con su forma real','Globo terráqueo'], ['Averiguar cuántos países hay en Europa','Mapa político'],
      ['Aprender los ríos y montañas de España','Mapa físico'], ['Encontrar el museo de una ciudad','Plano']], info:'Cada uno sirve para algo.'},
    {t:'spell', e:'🗺️', q:'Ordena las letras: ¿cómo se llama el mapa de todo el mundo? (U A M P N A D I M)', word:'MAPAMUNDI', info:'Mapamundi: el mundo representado en plano.'},
    {t:'choice', q:'Desde la estrella, ve 2 cuadritos hacia el este. ¿Adónde llegas?', vis:CUAD([[1, 1, '⭐'], [3, 1, '🎁'], [1, 3, '🍦'], [0, 1, '🎈']]), opts:[o('🎁', 'Al regalo', 1),
      o('🎈', 'Al globo', 0, 'El globo está al oeste (izquierda) de la estrella. El este es a la derecha.'), o('🍦', 'Al helado', 0, 'El helado está al sur (abajo).')], info:'Este = derecha.'},
    {t:'tf', q:'Un mapa representa la Tierra, o un trozo grande de ella, como si fuera plana.', a:true, why:'Es verdad: los mapas son planos, aunque la Tierra sea redonda.', info:'¡Por eso se pueden doblar!'}
  ]
},
{
  id:'tierra', num:3, title:'El planeta azul', emoji:'🌍', color:'#1d8fd6',
  questions:[
    {t:'choice', q:'¿Qué forma tiene la Tierra?', opts:[T('Esférica, como una pelota', 1), T('Plana, como una mesa', 0, 'La Tierra es redonda: tiene forma esférica.'),
      T('Cuadrada', 0, 'La Tierra es redonda, como una pelota.')], info:'La Tierra es esférica.'},
    {t:'match', q:'Une cada capa de la Tierra con lo que es.', pairs:[['Atmósfera','Capa de aire que la rodea'], ['Hidrosfera','Zonas de agua'], ['Geosfera','Zonas de tierra']],
      info:'Aire, agua y tierra.'},
    {t:'choice', q:'¿Por qué llamamos a la Tierra «el planeta azul»?', opts:[T('Porque el agua cubre la mayor parte del planeta', 1),
      T('Porque está pintada de azul', 0, 'Nadie la ha pintado: se ve azul por el agua de los océanos y los mares.'), T('Porque hace frío', 0, 'No es por el frío: es por el agua, que cubre la mayor parte.')],
      info:'¡Hay más agua que tierra!'},
    {t:'choice', q:'¿Qué es el ecuador?', vis:TIERRA, opts:[T('Una línea imaginaria que divide la Tierra en dos partes iguales', 1),
      T('Un río muy largo', 0, 'El ecuador no es un río: es una línea que nos imaginamos.'), T('Una raya pintada en el suelo', 0, 'El ecuador no se puede ver: es imaginario.')],
      info:'Divide la Tierra en dos hemisferios.'},
    {t:'choice', q:'¿Cómo se llama la mitad de la Tierra que queda por encima del ecuador?', vis:TIERRA, opts:[T('Hemisferio norte', 1),
      T('Hemisferio sur', 0, 'El hemisferio sur es la mitad de abajo.'), T('Atmósfera', 0, 'La atmósfera es la capa de aire.')], info:'Norte arriba, sur abajo.'},
    {t:'tfgroup', q:'¿Verdadero o falso?', items:[{txt:'La Tierra tiene dos hemisferios.', a:true, why:'Es verdad: el norte y el sur.'},
      {txt:'La línea del ecuador se puede ver marcada en la Tierra.', a:false, why:'Es falso: el ecuador es imaginario, no se ve.'},
      {txt:'La atmósfera es una capa de aire.', a:true, why:'Es verdad: rodea a toda la Tierra.'}], info:'¡Bien!'},
    {t:'fill', q:'Completa.', lines:['La capa de aire que rodea la Tierra se llama [atmósfera].', 'La línea imaginaria que divide en dos la Tierra se llama [ecuador].'],
      extra:['brújula', 'planeta'], info:'atmósfera y ecuador.'},
    {t:'classify', q:'¿Es parte de la hidrosfera o de la geosfera? Arrastra.', bins:[{e:'💧', name:'Hidrosfera (agua)'}, {e:'⛰️', name:'Geosfera (tierra)'}],
      items:[{e:'🌊', txt:'océano', bin:0}, {e:'', txt:'río', bin:0}, {e:'', txt:'mar', bin:0}, {e:'⛰️', txt:'montaña', bin:1}, {e:'🏜️', txt:'desierto', bin:1}, {e:'', txt:'llanura', bin:1}],
      info:'Agua o tierra.'},
    {t:'choice', q:'Adivina: «No soy tierra ni soy agua, a la Tierra envuelvo y sin mí no respiras». ¿Qué soy?', opts:[T('La atmósfera', 1),
      T('La hidrosfera', 0, 'La hidrosfera es el agua.'), T('La geosfera', 0, 'La geosfera es la tierra.')], info:'La capa de aire.'}
  ]
},
{
  id:'sistema', num:4, title:'El sistema solar', emoji:'☀️', color:'#f4a100',
  questions:[
    {t:'choice', q:'¿Qué es el Sol?', opts:[T('Una estrella', 1), T('Un planeta', 0, 'El Sol no es un planeta: es una estrella, y los planetas giran a su alrededor.'),
      T('Un satélite', 0, 'El satélite de la Tierra es la Luna. El Sol es una estrella.')], info:'El Sol es una estrella.'},
    {t:'choice', q:'¿Dónde está el Sol?', opts:[T('En el centro del sistema solar', 1), T('Girando alrededor de la Tierra', 0, 'Es al revés: la Tierra gira alrededor del Sol.'),
      T('Al final del sistema solar', 0, 'El Sol está en el centro; los planetas giran a su alrededor.')], info:'Los planetas giran alrededor del Sol.'},
    {t:'choice', q:'¿Cuántos planetas forman el sistema solar?', opts:[N(8, 1), N(3, 0, 'Son más: ocho planetas.'), N(100, 0, '¡Muchos menos! Son ocho.')], info:'Ocho planetas.'},
    {t:'order', q:'Ordena los planetas desde el Sol.', steps:PLANETAS.slice(0, 5).map(p => ({e:'', txt:p})), info:'Mercurio, Venus, Tierra, Marte, Júpiter…'},
    {t:'choice', q:'¿Qué posición ocupa la Tierra si cuentas desde el Sol?', opts:[T('La tercera', 1), T('La primera', 0, 'El primero es Mercurio, el más cercano al Sol.'),
      T('La última', 0, 'El último es Neptuno.')], info:'Mercurio, Venus… ¡y la Tierra!'},
    {t:'match', q:'Une cada planeta con cómo es.', pairs:[['Marte','Es de color rojo'], ['Saturno','Tiene anillos a su alrededor'], ['Júpiter','Es el más grande'], ['Tierra','Tiene agua para los seres vivos']],
      info:'¡Cada planeta es distinto!'},
    {t:'choice', q:'¿Por qué es tan importante el Sol para nosotros?', opts:[T('Porque su luz y su calor hacen posible la vida en la Tierra', 1),
      T('Porque es de color amarillo', 0, 'El color no importa: lo importante es su luz y su calor.'), T('Porque gira alrededor de la Tierra', 0, 'El Sol no gira alrededor de la Tierra: es al revés.')],
      info:'Gracias al Sol hay vida en la Tierra.'},
    {t:'tf', q:'La Tierra es uno de los planetas del sistema solar.', a:true, why:'Es verdad: es el tercero desde el Sol.', info:'¡Nuestro planeta!'},
    {t:'tf', q:'El Sol es un planeta.', a:false, why:'Es falso: el Sol es una estrella.', info:'El Sol es una estrella.'},
    {t:'fill', q:'Completa.', lines:['El [Sol] está en el centro del [sistema] solar.', 'Los [planetas] giran a su alrededor.'], extra:['satélites', 'Luna'], info:'¡Muy bien!'},
    {t:'multi', q:'¿Cuáles son planetas? Toca todos.', opts:[T('Venus', 1), T('Neptuno', 1), T('Mercurio', 1), T('Luna', 0, 'La Luna no es un planeta: es el satélite de la Tierra.'),
      T('Sol', 0, 'El Sol es una estrella.')], info:'Los ocho planetas giran alrededor del Sol.'}
  ]
},
{
  id:'movimientos', num:5, title:'La Tierra se mueve', emoji:'🔄', color:'#8338ec',
  questions:[
    {t:'match', q:'Relaciona como corresponda.', pairs:[['Movimiento de rotación','La Tierra gira sobre sí misma'], ['Movimiento de traslación','La Tierra gira alrededor del Sol']],
      info:'La Tierra hace dos movimientos.'},
    {t:'match', q:'¿Cuánto tarda cada movimiento?', pairs:[['Rotación','Un día'], ['Traslación','Un año']], info:'Rotación: un día. Traslación: un año.'},
    {t:'choice', q:'¿Qué produce el movimiento de rotación?', opts:[T('El día y la noche', 1), T('Las estaciones del año', 0, 'Las estaciones las produce la traslación. La rotación produce el día y la noche.'),
      T('La lluvia', 0, 'La lluvia no tiene que ver con los movimientos de la Tierra.')], info:'Por la rotación tenemos días y noches.'},
    {t:'choice', q:'¿Qué produce el movimiento de traslación?', opts:[T('Las estaciones del año', 1), T('El día y la noche', 0, 'El día y la noche los produce la rotación.'),
      T('Los terremotos', 0, 'No: la traslación produce las estaciones.')], info:'Invierno, primavera, verano y otoño.'},
    {t:'tf', q:'La Tierra tarda un día en hacer el movimiento de traslación.', a:false, why:'Es falso: en la traslación tarda un año. Un día es lo que tarda en la rotación.', info:'Traslación: un año.'},
    {t:'tf', q:'El movimiento de rotación da lugar a las estaciones del año.', a:false, why:'Es falso: la rotación da lugar al día y la noche. Las estaciones las da la traslación.', info:'Rotación: día y noche.'},
    {t:'order', q:'Ordena las estaciones empezando por el invierno.', steps:[{e:'❄️',txt:'Invierno'}, {e:'🌷',txt:'Primavera'}, {e:'☀️',txt:'Verano'}, {e:'🍂',txt:'Otoño'}],
      info:'¡Y vuelta a empezar!'},
    {t:'choice', q:'Sara vive en Europa y allí es de día. ¿Puede ser de noche en otro lugar de la Tierra a la vez?', opts:[T('Sí: mientras en una parte es de día, en la otra es de noche', 1),
      T('No: es de día en toda la Tierra a la vez', 0, 'El Sol solo ilumina la parte de la Tierra que mira hacia él. En el otro lado es de noche.')], info:'¡Por eso cambia la hora en otros países!'},
    {t:'choice', q:'En el movimiento de traslación…', opts:[T('la Tierra gira alrededor del Sol', 1), T('el Sol gira alrededor de la Tierra', 0, 'Es al revés: la Tierra gira alrededor del Sol.')],
      info:'El Sol está quieto en el centro.'},
    {t:'fill', q:'Completa.', lines:['Debido al movimiento de [rotación], tenemos días y noches.', 'Debido al movimiento de [traslación], tenemos estaciones.'], info:'¡Muy bien!'}
  ]
},
{
  id:'luna', num:6, title:'La Luna', emoji:'🌙', color:'#3d405b',
  questions:[
    {t:'choice', q:'¿Qué es la Luna?', opts:[T('El satélite de la Tierra', 1), T('Una estrella', 0, 'La estrella es el Sol. La Luna es un satélite: gira alrededor de la Tierra.'),
      T('Un planeta', 0, 'La Luna no es un planeta: gira alrededor de la Tierra, por eso es un satélite.')], info:'Gira alrededor de la Tierra.'},
    {t:'choice', q:'¿Cuántos días tarda la Luna en dar la vuelta a la Tierra?', opts:[N(28, 1), N(1, 0, 'En un día la Tierra gira sobre sí misma. La Luna tarda 28 días.'),
      N(365, 0, 'Eso es un año, lo que tarda la Tierra en dar la vuelta al Sol.')], info:'28 días.'},
    {t:'choice', q:'¿Qué fase es?', vis:LUNA('llena', 160), opts:[T('Luna llena', 1), T('Luna nueva', 0, 'En luna nueva no se ve nada. Aquí se ve toda redonda.'),
      T('Cuarto creciente', 0, 'En cuarto creciente solo se ve la mitad.')], info:'Se ve redonda y entera.'},
    {t:'choice', q:'¿Qué fase es?', vis:LUNA('nueva', 160), opts:[T('Luna nueva', 1), T('Luna llena', 0, 'En luna llena se ve toda redonda. Aquí no se ve.'),
      T('Cuarto menguante', 0, 'En cuarto menguante se ve la mitad, con forma de C.')], info:'En luna nueva casi no se ve.'},
    {t:'choice', q:'¿Qué fase es?', vis:LUNA('creciente', 160), opts:[T('Cuarto creciente', 1), T('Cuarto menguante', 0, 'El menguante tiene forma de C. Esta tiene forma de D: es creciente.'),
      T('Luna llena', 0, 'En luna llena se ve entera. Aquí solo la mitad.')], info:'Forma de D: creciente.'},
    {t:'choice', q:'¿Qué fase es?', vis:LUNA('menguante', 160), opts:[T('Cuarto menguante', 1), T('Cuarto creciente', 0, 'El creciente tiene forma de D. Esta tiene forma de C: es menguante.'),
      T('Luna nueva', 0, 'En luna nueva no se ve. Aquí se ve la mitad.')], info:'Forma de C: menguante.'},
    {t:'order', q:'Ordena las fases de la Luna empezando por la luna nueva.', steps:[{e:LUNA('nueva', 70), txt:'Luna nueva'}, {e:LUNA('creciente', 70), txt:'Cuarto creciente'},
      {e:LUNA('llena', 70), txt:'Luna llena'}, {e:LUNA('menguante', 70), txt:'Cuarto menguante'}], info:'En 28 días pasa por las cuatro fases.'},
    {t:'tf', q:'La Luna siempre tiene la misma forma.', a:false, why:'Es falso: según la fase la vemos entera, por la mitad o casi no la vemos.', info:'Cambia en sus fases.'},
    {t:'choice', q:'¿En qué año viajaron las primeras personas a la Luna?', opts:[N(1969, 1), N(2020, 0, '¡Fue mucho antes! En 1969.'), N(1492, 0, 'En 1492 Colón llegó a América. A la Luna se llegó en 1969.')],
      info:'En 1969.'},
    {t:'fill', q:'Completa.', lines:['La Luna es un [satélite] que gira alrededor de la [Tierra].'], extra:['planeta', 'estrella'], info:'¡Muy bien!'}
  ]
}
];

/* ---------- FICHAS (como «ejemplos tema» t03) ---------- */
const FICHAS_DATA = [
[ // FICHA 1 (ejemplo t03)
  {sec:'planos', t:'choice', q:'Colorea la imagen que representa un plano.', opts:[T('Un dibujo de la casa vista desde arriba', 1),
    T('Una foto de la fachada de la casa', 0, 'La fachada se ve de frente. El plano se ve desde arriba.'), T('Un dibujo de la Tierra', 0, 'Eso es un globo terráqueo.')], info:'¡Muy bien!'},
  {sec:'mapas', t:'match', q:'Completa: Norte – Sur – Este – Oeste.', pairs:[['Arriba','Norte'], ['Abajo','Sur'], ['Derecha','Este'], ['Izquierda','Oeste']], info:'¡Bien!'},
  {sec:'sistema', t:'match', q:'Colorea el Sol de amarillo, la Tierra de azul y la Luna de gris.', pairs:[['Sol','Amarillo'], ['Tierra','Azul'], ['Luna','Gris']], info:'¡Muy bien!'},
  {sec:'tierra', t:'match', q:'Une.', pairs:[['Tierra','Geosfera'], ['Agua','Hidrosfera'], ['Aire','Atmósfera']], info:'¡Bien!'},
  {sec:'movimientos', t:'choice', q:'¿Qué estación es la de más calor?', opts:[o('☀️', 'Verano', 1), o('❄️', 'Invierno', 0, 'El invierno es la estación más fría.'), o('🍂', 'Otoño', 0, 'En otoño empieza a refrescar.')],
    info:'¡El verano!'}
],
[ // FICHA 2 (ejemplo t03_2)
  {sec:'planos', t:'choice', q:'Sigue las pistas: 2 hacia el sur y 1 hacia el este. ¿Dónde están los prismáticos?', vis:CUAD([[1, 0, '🧒'], [2, 2, '🔭'], [0, 2, '🎒'], [3, 0, '🧸']]),
    opts:[o('🔭', 'Aquí', 1), o('🎒', 'En la mochila', 0, 'La mochila está al oeste. Después de bajar 2, hay que ir 1 hacia el este (derecha).'),
      o('🧸', 'En el osito', 0, 'El osito está en el norte, arriba. Hay que bajar hacia el sur.')], info:'¡Encontrados!'},
  {sec:'tierra', t:'fill', q:'Subraya la palabra correcta en cada frase.', lines:['La capa de aire que rodea la Tierra se llama [atmósfera].', 'La línea imaginaria que divide en dos la Tierra se llama [ecuador].'],
    extra:['planeta', 'brújula'], info:'¡Muy bien!'},
  {sec:'sistema', t:'classify', q:'Une: ¿es del Sol o de la Luna?', bins:[{e:'☀️', name:'Sol'}, {e:'🌙', name:'Luna'}],
    items:[{e:'', txt:'Es una estrella', bin:0}, {e:'', txt:'Está en el centro del sistema solar', bin:0}, {e:'', txt:'Su luz y calor hacen posible la vida', bin:0},
      {e:'', txt:'Satélite que gira alrededor de la Tierra', bin:1}, {e:'', txt:'Tarda 28 días en dar la vuelta a nuestro planeta', bin:1}], info:'¡Bien!'},
  {sec:'movimientos', t:'fill', q:'Lee y completa con rotación, traslación, un año, un día.', lines:['Debido al movimiento de [traslación], la Tierra gira alrededor del Sol y tenemos cuatro estaciones. La Tierra tarda [un año].',
    'En el movimiento de [rotación], la Tierra gira sobre sí misma. La Tierra tarda [un día].'], info:'¡Muy bien!'}
],
[ // FICHA 3 (ejemplo t03_3)
  {sec:'sistema', t:'choice', q:'El sistema solar está formado por una estrella que es el Sol y ocho…', opts:[T('planetas', 1), T('satélites', 0, 'Satélites hay muchos, pero el sistema solar tiene ocho planetas.')], info:'¡Bien!'},
  {sec:'luna', t:'choice', q:'El satélite de nuestro planeta es…', opts:[T('la Luna', 1), T('el Sol', 0, 'El Sol es una estrella.')], info:'¡Bien!'},
  {sec:'sistema', t:'match', q:'Adivina cuáles son.', pairs:[['Tiene agua para los seres vivos','Tierra'], ['Es el planeta más grande','Júpiter'], ['Tiene anillos a su alrededor','Saturno']], info:'¡Muy bien!'},
  {sec:'movimientos', t:'choice', q:'Subraya la frase correcta. En el movimiento de traslación…', opts:[T('… la Tierra gira alrededor del Sol.', 1),
    T('… el Sol gira alrededor de la Tierra.', 0, 'Es al revés: es la Tierra la que gira alrededor del Sol.')], info:'¡Bien!'},
  {sec:'mapas', t:'match', q:'¿Qué utilizarías para…?', pairs:[['… estudiar la Tierra con su forma real?','Globo terráqueo'], ['… averiguar cuántos países hay en Europa?','Mapa político'],
    ['… aprender los ríos y montañas de España?','Mapa físico'], ['… localizar el museo de una ciudad?','Plano']], info:'¡Muy bien!'},
  {sec:'mapas', t:'spell', q:'Ordena las letras y escribe cómo se llama un mapa del mundo.', word:'MAPAMUNDI', info:'¡Mapamundi!'}
]
];
