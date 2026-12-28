/* =====================================================================
   LENGUA · 2º · TEMA 5: ¡SOS, salvemos el mar!
   Programa de radio (animales en peligro) · Relato «La bota que cayó en
   la roca» (resumen propio) · Familia de palabras · za, zo, zu, ce, ci ·
   El adjetivo · Describo animales
   ===================================================================== */
const CONFIG = { logo:'🐢🌊📻✏️' };

/* z o c: ZC('ma_ana', 'z') → «ma ___ ana», al acertar «manzana» */
const OPT_ZC = ['z', 'c'];
const ZC = (p, l) => ({ txt:p.replace('_', ' ___ '), a: l === 'z' ? 0 : 1, show:p.replace('_', l) });
/* Concordancia: opciones en orden masculino singular, femenino singular, masculino plural, femenino plural */
const GN = ['masculino y singular', 'femenino y singular', 'masculino y plural', 'femenino y plural'];
const CON = (txt, a, show) => ({ txt, a, show });
function pickWhy(q, it, k){
  if (q.opts === OPT_ZC){
    const v = it.txt.split('___')[1].trim()[0];
    return it.a ? 'Delante de «' + v + '» se escribe «c»: ce, ci. Se escribe ' + it.show + '.'
                : 'Delante de «' + v + '» se escribe «z»: za, zo, zu. Se escribe ' + it.show + '.';
  }
  if (q.gn){
    const n = it.txt.replace(/\s*___.*/, '');
    return '«' + n + '» es ' + GN[it.a] + ', así que el adjetivo también: «' + q.opts[it.a] + '», no «' + q.opts[k] + '».';
  }
  return '';
}

const RADIO = LECTURA('📻 Programa de radio: animales del mar en peligro', `<p>Algunos animales del mar podrían desaparecer si no los protegemos: están <i>en peligro de extinción</i>.</p>
<p>Por ejemplo, la ballena azul, que es el animal más grande del mundo, el tiburón blanco, el delfín mular y la nutria marina. En España, la que más peligro corre es la foca monje: quedan muy pocas.</p>
<p>También están amenazadas muchas tortugas marinas, como la tortuga boba, la tortuga verde y la tortuga carey. Una de las cosas que más daño les hace es la contaminación, sobre todo el plástico.</p>`);
const BOTA = LECTURA('🦀 La bota que cayó en la roca (resumen)', `<p>En el fondo del mar había una roca llena de cuevecitas donde vivían muchos cangrejos. Un día, algo cayó encima. Los cangrejos se asustaron tanto que se escondieron en sus cuevas durante una semana entera: ¡creían que era el calamar gigante!</p>
<p>Cuando salieron, vieron un objeto muy raro. Entonces llegó el calamar y preguntó: «¿De quién es esta bota?». Así supieron que era una bota. El calamar dijo que en algún sitio habría una persona con un pie descalzo y que había que devolvérsela. Decidió ir a preguntar al mejillón más viejo del mar. Los cangrejos no querían ir, pero no supieron decir que no y lo siguieron.</p>
<p>Mientras tanto, un erizo se asustó muchísimo al oír «persona», un caballito de mar pasó por allí y la estrella de mar solo bostezaba, aburrida.</p>
<p style="font-size:.8em;color:var(--soft)">Basado en «Marabajo», de Pablo Albo.</p>`);
const TORTUGA = LECTURA('🐢 Las tortugas marinas', `<p><i>¿Cómo son?</i> Son reptiles acuáticos. Su cabeza es redonda y sus ojos, saltones. Tienen un cuello muy flexible que esconden dentro de su duro caparazón. También tienen cola y aletas.</p>
<p><i>¿Dónde viven?</i> En mares y océanos de aguas templadas.</p>
<p><i>¿Qué comen?</i> Plantas y animales: algas, peces, esponjas… ¡y les encantan las medusas!</p>
<p><i>¿Qué les amenaza?</i> Los plásticos que llegan al mar: las tortugas los confunden con medusas y se ahogan al intentar comérselos.</p>`);

const UNITS = [
{
  id:'radio', num:1, title:'Animales del mar en peligro', emoji:'📻', color:'#1d8fd6',
  questions:[
    {t:'choice', q:'Lee el texto. Si un animal está en peligro de extinción, quiere decir que…', vis:RADIO, opts:[T('está desapareciendo', 1),
      T('no puede moverse', 0, 'No tiene que ver con moverse: «extinción» quiere decir que el animal podría desaparecer para siempre.'),
      T('es muy peligroso', 0, 'No es que el animal sea peligroso: es que él está en peligro de desaparecer.')], info:'Extinguirse es desaparecer.'},
    {t:'multi', q:'¿Qué animales están en peligro de extinción, según el programa? Toca todos.', vis:RADIO, opts:[o('🐋', 'Ballena azul', 1), o('🦈', 'Tiburón blanco', 1), o('🐬', 'Delfín mular', 1),
      o('🐢', 'Tortuga carey', 1), o('🐧', 'Pingüino común', 0, 'El programa no dice que el pingüino común esté en peligro.'), o('🦀', 'Cangrejo', 0, 'El programa no habla de los cangrejos.')],
      info:'También la nutria marina y la foca monje.'},
    {t:'choice', q:'¿Cuál es el animal más grande del mundo?', vis:RADIO, opts:[o('🐋', 'La ballena azul', 1),
      o('🦈', 'El tiburón blanco', 0, 'El tiburón blanco es grande, pero el programa dice que la ballena azul es el animal más grande del mundo.'),
      o('🐢', 'La tortuga boba', 0, 'Las tortugas no son tan grandes: el animal más grande del mundo es la ballena azul.')], info:'¡La ballena azul!'},
    {t:'choice', q:'¿Qué animal en peligro vive, sobre todo, en España?', vis:RADIO, opts:[T('La foca monje', 1),
      T('La ballena azul', 0, 'El texto dice que «en España» la que más peligro corre es la foca monje.'), T('La nutria marina', 0, 'Relee el texto: «En España, la que más peligro corre es la foca monje».')],
      info:'Quedan muy pocas focas monje.'},
    {t:'match', q:'Une cada palabra con lo que significa.', pairs:[['Desechable','Que se usa y se tira'], ['Reutilizable','Que se usa más de una vez'], ['Extinguirse','Desaparecer'], ['Peligro','Posible mal o desgracia']],
      info:'¡Palabras nuevas!'},
    {t:'classify', q:'¿Es desechable o reutilizable? Arrastra.', bins:[{e:'🗑️', name:'Desechable'}, {e:'♻️', name:'Reutilizable'}],
      items:[{e:'🥤', txt:'Pajita de plástico', bin:0, why:'Una pajita de plástico se usa una vez y se tira: es desechable.'}, {e:'🛍️', txt:'Bolsa de plástico fina', bin:0, why:'Esas bolsas se suelen usar una vez y se tiran.'},
        {e:'🍽️', txt:'Plato de cartón de un cumpleaños', bin:0, why:'Se usa una vez y se tira: es desechable.'},
        {e:'🧺', txt:'Cesta de la compra', bin:1, why:'La cesta se usa muchas veces: es reutilizable.'}, {e:'🍶', txt:'Botella de cristal', bin:1, why:'Una botella de cristal se puede lavar y usar otra vez.'},
        {e:'🎒', txt:'Fiambrera para el almuerzo', bin:1, why:'La fiambrera se lava y se vuelve a usar: es reutilizable.'}],
      info:'Lo reutilizable ayuda a que llegue menos plástico al mar.'},
    {t:'choice', q:'¿Qué es lo que más daño hace a los animales del mar, según el programa?', vis:RADIO, opts:[T('La contaminación, sobre todo el plástico', 1),
      T('El frío del agua', 0, 'El programa no habla del frío: habla de la contaminación.'), T('Los otros peces', 0, 'El programa dice que el problema es la contaminación que causamos las personas.')],
      info:'Por eso hay que usar menos plástico.'},
    {t:'multi', q:'¿Qué podemos hacer para proteger el mar? Toca todas.', opts:[o('🧺', 'Llevar una bolsa reutilizable', 1), o('🚯', 'Recoger nuestra basura en la playa', 1),
      o('🍶', 'Usar una botella que se pueda rellenar', 1), o('🥤', 'Tirar las pajitas al mar', 0, '¡Al contrario! Lo que tiramos al mar daña a los animales.'),
      o('🛍️', 'Usar muchas bolsas de plástico', 0, 'Cuanto más plástico usamos, más puede acabar en el mar.')], info:'Con pequeñas acciones se consiguen grandes resultados.'},
    {t:'tf', q:'La tortuga verde está amenazada.', vis:RADIO, a:true, why:'Es verdad: el programa dice que están amenazadas la tortuga boba, la verde y la carey.', info:'Muchas tortugas marinas están amenazadas.'},
    {t:'tf', q:'Quedan muchísimas focas monje.', vis:RADIO, a:false, why:'Es falso: el programa dice que quedan muy pocas.', info:'Por eso hay que protegerlas.'},
    {t:'choice', q:'¿Qué es un programa de radio?', opts:[T('Algo que se escucha, donde hablan y dan noticias o información', 1),
      T('Un libro con dibujos', 0, 'En la radio no hay dibujos: el programa se escucha.'), T('Una película', 0, 'Las películas se ven. Un programa de radio solo se escucha.')], info:'¡La radio se escucha!'}
  ]
},
{
  id:'lectura', num:2, title:'La bota que cayó en la roca', emoji:'🦀', color:'#e4572e',
  questions:[
    {t:'choice', q:'Lee el resumen. ¿Dónde vivían los cangrejos?', vis:BOTA, opts:[T('En una roca llena de cuevecitas', 1),
      T('En una playa con arena', 0, 'Relee el principio: vivían en una roca del fondo del mar.'), T('Dentro de una bota', 0, 'La bota cayó después encima de la roca. Ellos vivían en las cuevecitas de la roca.')],
      info:'Una roca llena de cuevecitas, en el fondo del mar.'},
    {t:'choice', q:'¿Qué objeto extraño cayó en la roca?', vis:BOTA, opts:[o('👢', 'Una bota', 1), o('⚽', 'Una pelota', 0, 'El calamar preguntó «¿De quién es esta bota?»: era una bota.'),
      o('🎩', 'Un sombrero', 0, 'No era un sombrero: era una bota, algo que se pone en el pie.')], info:'¡Una bota!'},
    {t:'choice', q:'¿Por qué se escondieron los cangrejos?', vis:BOTA, opts:[T('Porque creían que era el calamar gigante', 1),
      T('Porque tenían sueño', 0, 'No era por sueño: se escondieron porque estaban asustados.'), T('Porque llovía', 0, 'En el fondo del mar no llueve. Se escondieron por miedo al calamar gigante.')],
      info:'¡Estaban asustados!'},
    {t:'tfgroup', q:'Escribe V (verdadero) o F (falso).', vis:BOTA, items:[
      {txt:'Los cangrejos se quedaron escondidos un mes.', a:false, why:'Fue una semana entera, no un mes.'},
      {txt:'El calamar quería ir a preguntar al mejillón más viejo del mar.', a:true, why:'Es verdad: decidió preguntarle al mejillón más viejo.'},
      {txt:'Los cangrejos no querían ir, pero no supieron decir que no.', a:true, why:'Es verdad: no querían, pero lo siguieron.'},
      {txt:'La estrella de mar ayudó a buscar al dueño de la bota.', a:false, why:'Es falso: la estrella de mar solo bostezaba, aburrida.'}], info:'¡Muy bien leído!'},
    {t:'choice', q:'¿Quién preguntó «¿De quién es esta bota?»?', vis:BOTA, opts:[o('🦑', 'El calamar', 1), o('🦀', 'Un cangrejo', 0, 'Los cangrejos no sabían qué era. Fue el calamar quien preguntó.'),
      o('⭐', 'La estrella de mar', 0, 'La estrella de mar solo bostezaba. Fue el calamar.')], info:'El calamar.'},
    {t:'order', q:'Ordena lo que pasó en la historia.', steps:[{e:'👢',txt:'Cae algo en la roca'}, {e:'🦀',txt:'Los cangrejos se esconden'}, {e:'🦑',txt:'Llega el calamar'},
      {e:'🚶',txt:'Van a buscar al mejillón'}], info:'Principio, desarrollo y final.'},
    {t:'match', q:'Une cada animal con lo que hizo.', pairs:[[{e:'🦔', txt:'El erizo'}, 'Se asustó al oír «persona»'], [{e:'⭐', txt:'La estrella de mar'}, 'Bostezó, aburrida'],
      [{e:'🐴', txt:'El caballito de mar'}, 'Pasó por allí'], [{e:'🦑', txt:'El calamar'}, 'Quería devolver la bota']], info:'¡Cada uno hizo una cosa!'},
    {t:'choice', q:'¿Cómo se sentían los cangrejos cuando cayó la bota?', vis:BOTA, opts:[T('Asustados', 1),
      T('Contentos', 0, 'Si estuvieran contentos no se habrían escondido una semana. Estaban asustados.'), T('Aburridos', 0, 'La que estaba aburrida era la estrella de mar. Los cangrejos tenían miedo.')],
      info:'Se escondieron porque tenían miedo.'},
    {t:'choice', q:'¿De quién pensaba el calamar que era la bota?', vis:BOTA, opts:[T('De una persona con un pie descalzo', 1),
      T('Del mejillón más viejo', 0, 'Al mejillón le iban a preguntar, pero la bota era de una persona.'), T('Del calamar gigante', 0, 'El calamar gigante no lleva botas. Dijo que era de una persona.')],
      info:'¡Alguien se había quedado con un pie descalzo!'},
    {t:'choice', q:'¿A qué nos referimos cuando hablamos de vida submarina?', opts:[T('A los animales y las plantas que viven en el fondo del mar', 1),
      T('A los animales de los ríos y los estanques', 0, '«Submarina» quiere decir «debajo del mar». Los ríos y los estanques no son el mar.'),
      T('A los barcos', 0, 'Los barcos van por encima del agua. La vida submarina son los seres vivos de debajo del mar.')], info:'Submarina: que está debajo de la superficie del mar.'},
    {t:'tf', q:'La bota de la historia es un objeto que alguien tiró o perdió en el mar.', a:true, why:'Es verdad: era de una persona. Las cosas que caen al mar molestan a los animales.',
      info:'¡No hay que tirar nada al mar!'},
    {t:'choice', q:'¿Quién escribió «Marabajo», el libro del que sale este relato?', opts:[T('Pablo Albo', 1), T('El calamar', 0, 'El calamar es un personaje del cuento, no quien lo escribió.'),
      T('Los cangrejos', 0, 'Los cangrejos son personajes. El autor es Pablo Albo.')], info:'El autor es Pablo Albo.'}
  ]
},
{
  id:'familia', num:3, title:'Familia de palabras', emoji:'👨‍👩‍👧', color:'#38b000',
  questions:[
    {t:'choice', q:'Mar, marinero, submarino y submarinista son…', opts:[T('palabras de la misma familia', 1),
      T('palabras que riman', 0, 'No riman: lo que tienen en común es la parte «mar». Son de la misma familia.'),
      T('nombres de animales', 0, 'No son animales: son palabras de la familia de «mar».')], info:'Todas tienen «mar».'},
    {t:'tap', q:'Toca la parte que se escribe igual en cada palabra.', text:'{flor}ero · {flor}istería · {flor}ista · {flor}', info:'Todas tienen «flor».'},
    {t:'pairrow', q:'Tacha la palabra que no es de la familia.', cross:true, items:[{w:['nube', 'nublado', 'nuevo', 'nuboso'], a:[2]}, {w:['pan', 'panadera', 'pantalón', 'panecillo'], a:[2]},
      {w:['mar', 'marinero', 'mariposa', 'submarino'], a:[2]}], info:'Empiezan igual, pero no tienen que ver con la palabra.'},
    {t:'classify', q:'Agrupa las palabras de la misma familia.', bins:[{e:'🍞', name:'pan'}, {e:'🎣', name:'pescar'}, {e:'🍎', name:'fruta'}],
      items:[{e:'', txt:'panadería', bin:0}, {e:'', txt:'panecillo', bin:0}, {e:'', txt:'pescador', bin:1}, {e:'', txt:'pescadería', bin:1}, {e:'', txt:'frutero', bin:2}, {e:'', txt:'frutería', bin:2}],
      info:'Busca la parte que se repite.'},
    {t:'fill', q:'Completa con una palabra de la misma familia.', lines:['El que vende pescado es el [pescadero].', 'Los papeles se tiran a la [papelera].', 'El que trabaja en un barco es un [marinero].'],
      extra:['pescadilla', 'papelería'], info:'pescado → pescadero; papel → papelera; mar → marinero.'},
    {t:'choice', q:'¿Qué palabra es de la familia de «agua»?', opts:[T('paraguas', 1), T('aguja', 0, '«Aguja» se parece, pero no tiene que ver con el agua: sirve para coser.'),
      T('águila', 0, 'El águila es un pájaro: no tiene que ver con el agua.')], info:'El paraguas nos protege del agua de la lluvia.'},
    {t:'match', q:'Une cada palabra con la de su familia.', pairs:[['flor','florista'], ['zapato','zapatería'], ['libro','librería'], ['leche','lechero']], info:'¡Familias de palabras!'},
    {t:'multi', q:'¿Cuáles son de la familia de «mar»? Toca todas.', opts:[T('marino', 1), T('submarinista', 1), T('marinero', 1),
      T('marrón', 0, '«Marrón» es un color: no tiene que ver con el mar.'), T('martes', 0, '«Martes» es un día de la semana: no tiene que ver con el mar.')], info:'Hablan del mar.'},
    {t:'tf', q:'«Nudo» es de la familia de «nube».', a:false, why:'Empiezan igual, pero «nudo» no tiene nada que ver con las nubes. La familia de «nube» es nublado, nuboso, nubarrón…',
      info:'No basta con que empiecen igual: tienen que tener que ver.'},
    {t:'sylls', q:'Ordena las sílabas y forma palabras de la familia de «mar».', items:[['ma', 'ri', 'ne', 'ro'], ['sub', 'ma', 'ri', 'no']], info:'marinero y submarino.'},
    {t:'fill', q:'Completa.', lines:['Las palabras que tienen una parte igual y que tienen que ver entre sí forman una [familia] de palabras.'], extra:['oración', 'rima'],
      info:'Por ejemplo: flor, florero, florista.'},
    {t:'choice', q:'¿Dónde se compra el pan?', opts:[T('En la panadería', 1), T('En la frutería', 0, 'En la frutería se compra fruta.'), T('En la pescadería', 0, 'En la pescadería se compra pescado.')],
      info:'pan → panadería.'}
  ]
},
{
  id:'zc', num:4, title:'za, zo, zu, ce, ci', emoji:'🦓', color:'#8338ec',
  questions:[
    {t:'pickrow', q:'¿Se escribe con z o con c?', opts:OPT_ZC, items:[ZC('man_ana', 'z'), ZC('_ereza', 'c'), ZC('_umo', 'z'), ZC('_iruela', 'c'), ZC('po_o', 'z')],
      info:'za, zo, zu con z; ce, ci con c.'},
    {t:'pickrow', q:'¿Se escribe con z o con c?', opts:OPT_ZC, items:[ZC('_apato', 'z'), ZC('a_eite', 'c'), ZC('la_o', 'z'), ZC('_ielo', 'c'), ZC('bu_o', 'z')],
      info:'Fíjate en la vocal que va detrás.'},
    {t:'pickrow', q:'¿Se escribe con z o con c?', opts:OPT_ZC, items:[ZC('_ebra', 'c'), ZC('a_ul', 'z'), ZC('_ine', 'c'), ZC('tren_a', 'z'), ZC('_orro', 'z')],
      info:'cebra, azul, cine, trenza, zorro.'},
    {t:'tap', q:'Colorea las palabras según el código.', pens:[{name:'con z', c:'#3a86ff'}, {name:'con c', c:'#e5383b'}],
      text:'{azul|0} · {cielo|1} · {zumo|0} · {noticia|1} · {zapato|0} · {Cecilia|1} · {lazo|0} · {aceite|1} · {buzo|0} · {aceituna|1}', info:'z: za, zo, zu. c: ce, ci.'},
    {t:'tap', q:'Lee el texto y toca las palabras con za, zo, zu, ce o ci.', text:'En mi huerto hay coles y {zanahorias}. También hay árboles con ricas {cerezas} y {ciruelas}. Los abejorros {zumban} alrededor y beben agua del {pozo}.',
      info:'zanahorias, cerezas, ciruelas, zumban, pozo.'},
    {t:'classify', q:'¿Con z o con c? Arrastra.', bins:[{e:'', name:'za, zo, zu'}, {e:'', name:'ce, ci'}],
      items:[{e:'🦊', txt:'zorro', bin:0}, {e:'🥕', txt:'zanahoria', bin:0}, {e:'🧃', txt:'zumo', bin:0}, {e:'🦓', txt:'cebra', bin:1}, {e:'🍒', txt:'cereza', bin:1}, {e:'☁️', txt:'cielo', bin:1}],
      info:'Mira la vocal que va detrás.'},
    {t:'spell', e:'👞', q:'Escribe la palabra.', word:'ZAPATO', info:'za-pa-to, con z.'},
    {t:'spell', e:'🦓', q:'Escribe la palabra.', word:'CEBRA', info:'ce-bra, con c.'},
    {t:'spell', e:'🧃', q:'Escribe la palabra.', word:'ZUMO', info:'zu-mo, con z.'},
    {t:'spell', e:'🍒', q:'Escribe la palabra.', word:'CEREZA', info:'ce-re-za: empieza con c y acaba con za.'},
    {t:'choice', q:'¿Cuál está bien escrita?', opts:[T('cereza', 1), T('zereza', 0, 'Delante de «e» se escribe «c»: ce. Es cereza.'), T('cereca', 0, 'Al final suena «za», y «za» se escribe con z: cereza.')],
      info:'ce con c, za con z.'},
    {t:'choice', q:'¿Cuál está bien escrita?', opts:[T('cocina', 1), T('cozina', 0, 'Delante de «i» se escribe «c»: ci. Es cocina.'), T('cosina', 0, 'Suena como «zi», y se escribe con c: cocina.')],
      info:'ci con c.'},
    {t:'choice', q:'¿Cuál está bien escrita?', opts:[T('zorro', 1), T('corro', 0, 'Con c delante de «o» suena «co». Para que suene «zo», se escribe con z: zorro.'),
      T('sorro', 0, 'Suena «zo», y «zo» se escribe con z: zorro.')], info:'zo con z.'},
    {t:'fill', q:'Completa las oraciones.', lines:['Si miras al [cielo] verás la luna.', 'Mi madre no le pone [azúcar] al café.', 'Cuando corro, me late fuerte el [corazón].'],
      extra:['zielo', 'azúzar'], info:'cielo, azúcar y corazón.'},
    {t:'tf', q:'«Ce» y «ci» se escriben con z.', a:false, why:'Es al revés: ce y ci se escriben con c. Con z van za, zo y zu.', info:'za, zo, zu con z; ce, ci con c.'},
    {t:'multi', q:'¿Qué animales se escriben con z? Toca todos.', opts:[o('🦊', 'zorro', 1), o('🦔', 'erizo', 1), o('🐦', 'gorrión', 0, '«Gorrión» no tiene z: tiene g y rr.'),
      o('🦓', 'cebra', 0, '«Cebra» empieza por ce, y «ce» se escribe con c.'), o('🐒', 'chimpancé', 0, '«Chimpancé» acaba en «cé», con c: delante de e va c.')],
      info:'zorro y erizo.'},
    {t:'tap', q:'Lee el dictado y toca las palabras con z o con c (ce, ci).', text:'La {cigarra}, el {erizo} y el {chimpancé} querían salvar a sus amigos en peligro, el {lince} y el {zorro} {azul}. Se reunieron en la {cima} del {cerro}.',
      info:'cigarra, erizo, chimpancé, lince, zorro, azul, cima y cerro.'}
  ]
},
{
  id:'adjetivo', num:5, title:'El adjetivo', emoji:'🎨', color:'#ff5d8f',
  questions:[
    {t:'choice', q:'¿Qué es un adjetivo?', opts:[T('Una palabra que acompaña al nombre y dice cómo es', 1),
      T('Una palabra que dice lo que hacemos', 0, 'Las palabras que dicen lo que hacemos (correr, saltar) no son adjetivos. El adjetivo dice cómo es algo.'),
      T('El nombre de una cosa', 0, 'Eso es un nombre. El adjetivo acompaña al nombre y dice cómo es.')], info:'«cuerpo largo»: largo es un adjetivo.'},
    {t:'tap', q:'Toca los adjetivos.', text:'El pulpo es {curioso} y tiene unos brazos {largos}. Vive en una cueva {oscura} del fondo del mar. Por la noche busca cangrejos {pequeños}.',
      info:'curioso, largos, oscura y pequeños dicen cómo son las cosas.'},
    {t:'tap', q:'Toca los adjetivos.', text:'El tiburón blanco tiene el pecho {blanco} y el resto del cuerpo, {gris}. Sus ojos son {negros}, y sus dientes, {afilados}.',
      info:'blanco, gris, negros y afilados.'},
    {t:'classify', q:'¿Es una cualidad positiva o negativa? Arrastra.', bins:[{e:'😊', name:'Positiva'}, {e:'😠', name:'Negativa'}],
      items:[{e:'', txt:'bonita', bin:0}, {e:'', txt:'amable', bin:0}, {e:'', txt:'cuidadoso', bin:0}, {e:'', txt:'antipático', bin:1}, {e:'', txt:'horrible', bin:1}, {e:'', txt:'desagradable', bin:1}],
      info:'Las positivas son cosas buenas; las negativas, cosas que no gustan.'},
    {t:'pickrow', q:'Elige el adjetivo que va con cada nombre.', gn:true, opts:['blanco', 'blanca', 'blancos', 'blancas'],
      items:[CON('El tiburón ___', 0, 'El tiburón blanco'), CON('La concha ___', 1, 'La concha blanca'), CON('Los dientes ___', 2, 'Los dientes blancos'), CON('Las nubes ___', 3, 'Las nubes blancas')],
      info:'El adjetivo va en masculino o femenino y en singular o plural, igual que el nombre.'},
    {t:'pickrow', q:'Elige el adjetivo que va con cada nombre.', gn:true, opts:['pequeño', 'pequeña', 'pequeños', 'pequeñas'],
      items:[CON('Un pez ___', 0, 'Un pez pequeño'), CON('Unas aletas ___', 3, 'Unas aletas pequeñas'), CON('Una tortuga ___', 1, 'Una tortuga pequeña'), CON('Unos cangrejos ___', 2, 'Unos cangrejos pequeños')],
      info:'Mira si el nombre es masculino o femenino, y si es uno o son varios.'},
    {t:'choice', q:'¿Cuál está bien dicho?', opts:[T('la cola ancha', 1), T('la cola ancho', 0, '«Cola» es femenino: va con «ancha», no con «ancho».'),
      T('la cola anchas', 0, 'Solo hay una cola: va en singular, «ancha».')], info:'El adjetivo concuerda con el nombre.'},
    {t:'choice', q:'¿Cuál está bien dicho?', opts:[T('las patas cortas', 1), T('las patas corta', 0, 'Son varias patas: el adjetivo va en plural, «cortas».'),
      T('las patas cortos', 0, '«Patas» es femenino: va con «cortas», no con «cortos».')], info:'patas cortas.'},
    {t:'fill', q:'Completa las oraciones con los adjetivos.', lines:['La ballena [azul] es enorme.', 'El delfín salta en las aguas [cálidas].', 'Los animales que viven en el mar son animales [marinos].'],
      extra:['marina', 'cálido'], info:'azul, cálidas y marinos.'},
    {t:'multi', q:'¿Qué palabras son adjetivos? Toca todas.', opts:[T('veloz', 1), T('valiente', 1), T('cariñoso', 1), T('tiburón', 0, '«Tiburón» es un nombre de animal, no dice cómo es.'),
      T('nadar', 0, '«Nadar» dice lo que se hace: no es un adjetivo.')], info:'Los adjetivos dicen cómo es algo.'},
    {t:'tf', q:'En «el pez rojo», la palabra «rojo» es un adjetivo.', a:true, why:'Es verdad: «rojo» acompaña al nombre «pez» y dice cómo es.', info:'rojo dice cómo es el pez.'},
    {t:'tf', q:'En «la ballena salta», la palabra «salta» es un adjetivo.', a:false, why:'«Salta» dice lo que hace la ballena, no cómo es. No es un adjetivo.', info:'El adjetivo dice cómo es.'},
    {t:'choice', q:'Tiene aletas y cola, su boca es alargada y es muy juguetón. ¿Qué animal es?', opts:[o('🐬', 'El delfín', 1),
      o('🦀', 'El cangrejo', 0, 'El cangrejo tiene pinzas y patas, no aletas ni una boca alargada.'), o('🐢', 'La tortuga', 0, 'La tortuga tiene caparazón y no es famosa por ser juguetona. El delfín sí.')],
      info:'Los adjetivos nos ayudan a adivinar el animal.'},
    {t:'build', q:'Ordena las palabras y forma oraciones.', items:['La tortuga es lenta.', 'El mar es azul.'], info:'Los adjetivos dicen cómo son la tortuga y el mar.'}
  ]
},
{
  id:'describo', num:6, title:'Describo animales', emoji:'🐢', color:'#0f8b8d',
  questions:[
    {t:'tfgroup', q:'Lee el texto y marca V (verdadero) o F (falso).', vis:TORTUGA, items:[
      {txt:'Tienen cola y aletas.', a:true, why:'Es verdad: el texto dice que tienen cola y aletas.'},
      {txt:'Viven en aguas muy frías.', a:false, why:'Es falso: viven en aguas templadas, ni muy frías ni muy calientes.'},
      {txt:'Comen plantas y animales.', a:true, why:'Es verdad: comen algas, peces, esponjas y medusas.'},
      {txt:'Los plásticos que llegan al mar son sus peores enemigos.', a:true, why:'Es verdad: los confunden con medusas.'}], info:'¡Ya sabes mucho de las tortugas marinas!'},
    {t:'choice', q:'¿Por qué los plásticos son peligrosos para las tortugas?', vis:TORTUGA, opts:[T('Porque los confunden con medusas e intentan comérselos', 1),
      T('Porque les dan frío', 0, 'El texto no habla de frío: dice que confunden el plástico con medusas.'), T('Porque les rompen el caparazón', 0, 'Relee el final: el problema es que se los intentan comer.')],
      info:'Por eso no hay que tirar plásticos al mar.'},
    {t:'order', q:'Ordena las preguntas para describir un animal, como en el texto.', steps:[{e:'👀',txt:'¿Cómo es?'}, {e:'🌊',txt:'¿Dónde vive?'}, {e:'🍽️',txt:'¿Qué come?'}, {e:'⚠️',txt:'¿Qué le amenaza?'}],
      info:'Primero cómo es, luego dónde vive, qué come y qué le amenaza.'},
    {t:'match', q:'Une cada palabra con lo que significa.', pairs:[['Proteger','Defender de un peligro'], ['Amenazar','Causar peligro'], ['Acuático','Del agua'], ['Marino','Del mar']],
      info:'Palabras de la descripción.'},
    {t:'classify', q:'¿A qué pregunta responde cada frase? Arrastra.', bins:[{e:'👀', name:'¿Cómo es?'}, {e:'🍽️', name:'¿Qué come?'}],
      items:[{e:'', txt:'Su cabeza es redonda', bin:0}, {e:'', txt:'Tiene un caparazón duro', bin:0}, {e:'', txt:'Tiene los ojos saltones', bin:0},
        {e:'', txt:'Le encantan las medusas', bin:1}, {e:'', txt:'Come algas y peces', bin:1}], info:'Las frases con adjetivos dicen cómo es.'},
    {t:'choice', q:'¿Dónde viven las tortugas marinas?', vis:TORTUGA, opts:[T('En mares y océanos de aguas templadas', 1),
      T('En los ríos', 0, 'Son tortugas marinas: viven en el mar.'), T('En el desierto', 0, 'En el desierto no hay agua. Viven en mares y océanos.')], info:'Por eso son marinas.'},
    {t:'multi', q:'¿Qué palabras describen a la tortuga marina? Toca todas.', vis:TORTUGA, opts:[T('cabeza redonda', 1), T('ojos saltones', 1), T('caparazón duro', 1),
      T('pelo largo', 0, 'Las tortugas no tienen pelo.'), T('alas grandes', 0, 'Las tortugas tienen aletas, no alas.')], info:'¡Bien descrita!'},
    {t:'choice', q:'Las tortugas marinas son…', vis:TORTUGA, opts:[T('reptiles', 1), T('peces', 0, 'Aunque vivan en el agua, el texto dice que son reptiles.'),
      T('aves', 0, 'Las aves tienen plumas y alas. Las tortugas son reptiles.')], info:'Son reptiles acuáticos.'},
    {t:'fill', q:'Completa la descripción del delfín.', lines:['El delfín es un animal [marino]. Tiene la piel [gris] y suave, y la boca [alargada]. Es muy [juguetón].'],
      extra:['terrestre', 'peludo'], info:'Una descripción usa muchos adjetivos.'},
    {t:'tf', q:'Para describir un animal, decimos cómo es, dónde vive y qué come.', a:true, why:'Es verdad: así sabemos muchas cosas de él.', info:'¡Y qué le amenaza!'},
    {t:'choice', q:'¿Qué puedes hacer tú para proteger a las tortugas marinas?', opts:[T('No tirar plásticos y recoger la basura en la playa', 1),
      T('Llevármelas a casa', 0, 'El mar es su hogar: hay que dejarlas vivir allí.'), T('Darles bolsas para jugar', 0, '¡No! Las bolsas de plástico les hacen daño: las confunden con medusas.')],
      info:'Pequeñas acciones, grandes resultados.'}
  ]
}
];

/* ---------- FICHAS (como las fichas 1, 2 y 3 de la Unidad 5 del cole: «ejemplos t5») ---------- */
const FICHAS_DATA = [
[ // FICHA 1
  {sec:'describo', t:'choice', q:'Lee y adivina: «Zumba que te zumbarás, van y vienen sin descanso, de flor en flor trajinando y nuestra vida endulzando». ¿Qué animales son?',
    opts:[o('🐝', 'Las abejas', 1), o('🦋', 'Las mariposas', 0, 'Las mariposas van de flor en flor, pero no zumban ni hacen miel para endulzar.'),
      o('🐞', 'Las mariquitas', 0, 'Las mariquitas no zumban ni hacen miel.')], info:'Zumban y hacen miel: ¡las abejas!'},
  {sec:'familia', t:'multi', q:'Toca las palabras de la familia de «pan».', opts:[T('panadería', 1), T('panecillo', 1), T('panadero', 1), T('panadera', 1),
    T('pantalón', 0, '«Pantalón» empieza igual, pero no tiene que ver con el pan.')], info:'Todas tienen «pan» y hablan del pan.'},
  {sec:'zc', t:'tap', q:'Lee y subraya de azul las palabras con za, zo, zu, y de naranja las palabras con ce, ci.', pens:[{name:'za, zo, zu (azul)', c:'#3a86ff', u:true}, {name:'ce, ci (naranja)', c:'#ff7b00', u:true}],
    text:'En un bosque lleno de {zarzas|0} nació un {zorro|0} muy especial; era de color {celeste|1}. Por eso, todos le llamaban {Azul|0}.',
    info:'zarzas, zorro y Azul con z; celeste con c.'},
  {sec:'adjetivo', t:'match', q:'Relaciona.', pairs:[['Los gatos son','mimosos y juguetones'], ['La lechuza es','lista y rápida'], ['Las ardillas son','inquietas y traviesas']],
    info:'El adjetivo va igual que el nombre: masculino o femenino, uno o varios.'},
  {sec:'adjetivo', t:'choice', q:'Elige y completa: «Los elefantes son…»', opts:[T('grandes y pesados', 1),
    T('grande y pesado', 0, '«Los elefantes» son varios: los adjetivos van en plural, «grandes y pesados».'),
    T('grandes y pesadas', 0, '«Elefantes» es masculino: «pesados», no «pesadas».')], info:'Plural y masculino, como «los elefantes».'},
  {sec:'adjetivo', t:'choice', q:'Elige y completa: «El zorro es…»', opts:[T('astuto y silencioso', 1),
    T('astuta y silenciosa', 0, '«El zorro» es masculino: «astuto y silencioso».'), T('astutos y silenciosos', 0, 'Es un solo zorro: en singular.')], info:'Masculino y singular.'}
],
[ // FICHA 2
  {sec:'familia', t:'multi', q:'Rodea las palabras de la familia de «mar».', opts:[T('mar', 1), T('marinero', 1), T('marino', 1), T('marea', 1),
    T('marciano', 0, '«Marciano» viene de Marte, no del mar.'), T('martillo', 0, 'Un martillo no tiene que ver con el mar.'), T('marmota', 0, 'La marmota es un animal de la montaña: no es de la familia de «mar».'),
    T('marco', 0, 'Un marco no tiene que ver con el mar.')], info:'Empezar igual no basta: tienen que tener que ver con el mar.'},
  {sec:'familia', t:'match', q:'Observa y completa la tabla: ¿qué venden, dónde y quién?', pairs:[[{e:'🍞', txt:'Pan'}, 'En la panadería, el panadero'], [{e:'🍎', txt:'Fruta'}, 'En la frutería, el frutero'],
    [{e:'🐟', txt:'Pescado'}, 'En la pescadería, el pescadero']], info:'Palabras de la misma familia.'},
  {sec:'zc', t:'sylls', q:'Forma las palabras con las sílabas: bebida de exprimir fruta, frutas rojas con rabito, ave elegante del estanque y animal con púas.',
    items:[['zu', 'mo'], ['ce', 're', 'zas'], ['cis', 'ne'], ['e', 'ri', 'zo']], info:'zumo, cerezas, cisne y erizo.'},
  {sec:'adjetivo', t:'fill', q:'Completa cada oración con dos adjetivos.', lines:['El elefante es [grande] y [gris].', 'La tortuga es [lenta] y [verde].', 'La fresa es [roja] y [dulce].'],
    extra:['rápido', 'salada'], info:'Los adjetivos dicen cómo es cada cosa.'},
  {sec:'adjetivo', t:'pairrow', q:'Tacha, en cada fila, la palabra que no es un adjetivo.', cross:true, items:[{w:['grande', 'cocodrilo', 'verde', 'feroz'], a:[1]}, {w:['pequeño', 'suave', 'ratón', 'gris'], a:[2]}],
    info:'«Cocodrilo» y «ratón» son nombres, no adjetivos.'}
],
[ // FICHA 3
  {sec:'familia', t:'match', q:'Completa con palabras de la misma familia.', pairs:[['floristería','flor'], ['frutero','fruta'], ['gallo','gallina']], info:'¡Familias de palabras!'},
  {sec:'familia', t:'pairrow', q:'Tacha, en cada fila, la palabra que no pertenece a la misma familia.', cross:true,
    items:[{w:['pelo', 'peludo', 'peluca', 'pelear', 'peluquero'], a:[3]}, {w:['sol', 'solar', 'soleado', 'salero', 'solana'], a:[3]}, {w:['diente', 'dentista', 'dental', 'delantal', 'dentadura'], a:[3]}],
    info:'pelear, salero y delantal se parecen, pero no son de la familia.'},
  {sec:'adjetivo', t:'multi', q:'Colorea los adjetivos.', opts:[T('graciosos', 1), T('traviesa', 1), T('verde', 1), T('valientes', 1), T('inquieto', 1), T('silenciosa', 1),
    T('cerdito', 0, '«Cerdito» es un nombre de animal.'), T('zambullir', 0, '«Zambullir» es una acción, no dice cómo es algo.'), T('cenar', 0, '«Cenar» es una acción.'),
    T('gacela', 0, '«Gacela» es un nombre de animal.')], info:'Los adjetivos dicen cómo son las cosas.'},
  {sec:'zc', t:'pickrow', q:'Completa las palabras con za, zo, zu, ce o ci.', opts:OPT_ZC, items:[ZC('man_anilla', 'z'), ZC('_iruela', 'c'), ZC('almuer_o', 'z'), ZC('Gon_alo', 'z'),
    ZC('a_eituna', 'c'), ZC('mor_illa', 'c')], info:'Mira la vocal que va detrás.'},
  {sec:'zc', t:'pickrow', q:'Escribe c o z, según corresponda.', opts:OPT_ZC, items:[ZC('El unicornio a_ul', 'z'), ZC('volaba a toda velo_idad', 'c'), ZC('La _igüeña', 'c'), ZC('y el _orrillo son amigos', 'z')],
    info:'azul, velocidad, cigüeña y zorrillo.'}
]
];
