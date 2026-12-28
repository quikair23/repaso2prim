/* =====================================================================
   MATEMÁTICAS · 2º · TEMA 5: El mar es nuestro hogar
   Números hasta el 399 · Restas con llevadas (dos formas) · ¿Cuál es la
   diferencia? · Tipos de líneas · Figuras simétricas · Cálculo mental
   El «¿Por qué está mal?» va en cada opción (4.º dato de T, N, o) o en «why».
   ===================================================================== */
const CONFIG = { logo:'🐠➖📏🐚' };   // el cálculo mental por niveles sale solo en todos los temas de Mates
const SIGNO = 'Escribe el signo (+ o −) y el resultado; pulsa ✔';
const SIMQ = '¿Es simétrica respecto a la línea roja?';

const UNITS = [
{
  id:'numeros', num:1, title:'Números hasta el 399', emoji:'🔢', color:'#3a86ff',
  questions:[
    {t:'num', q:'Hay 299 cubitos y añado 1. ¿Cuántos hay?', vis:BLK(2, 9, 9), lines:['299 + 1 = [300]', 'Son [3] centenas.'], info:'3 centenas son 300 unidades: trescientos.'},
    {t:'match', q:'Une cada número con su nombre.', pairs:[['347','trescientos cuarenta y siete'], ['315','trescientos quince'], ['370','trescientos setenta'], ['303','trescientos tres']],
      info:'Primero decimos «trescientos» y luego el resto.'},
    {t:'choice', q:'¿Qué número es «trescientos sesenta y dos»?', opts:[N(362, 1),
      N(326, 0, 'En 326 hay 2 decenas y 6 unidades. «Sesenta» son 6 decenas y «dos», 2 unidades.'),
      N(300602, 0, 'No se escribe cada palabra por separado: trescientos sesenta y dos tiene solo tres cifras.')], info:'3 C, 6 D y 2 U: 362.'},
    {t:'cdu', q:'Colorea las centenas de verde, las decenas de rojo y las unidades de azul, y completa.', nums:[352], info:'352 = 300 + 50 + 2.'},
    {t:'num', q:'Observa el ejemplo y descompón: 347 = 300 + 40 + 7', lines:['329 = [300] + [20] + [9]', '370 = [300] + [70] + [0]'], info:'En 370 hay 0 unidades.'},
    {t:'num', q:'¿Qué número forman los bloques?', vis:BLK(3, 4, 5), lines:['[3] C  [4] D  [5] U', 'Es el número [345].'], info:'3 placas, 4 barras y 5 cubitos.'},
    {t:'num', q:'Cuenta de 10 en 10 y completa la serie.', lines:['290, 300, [310], 320, [330], [340], 350'], info:'Cada vez, una decena más.'},
    {t:'num', q:'Averigua qué números son.', lines:['2 centenas más que 124 → [324]', '5 decenas menos que 381 → [331]', '7 unidades más que 203 → [210]'],
      info:'Centenas: cambia la primera cifra; decenas: la del medio; unidades: la última.'},
    {t:'cmp', q:'Compara estos números.', items:[[318, 381], [299, 301], [350, 305], [263, 326]], info:'Empieza por las centenas; si son iguales, mira las decenas.'},
    {t:'slide', q:'¿Qué número tiene 3 centenas, 5 decenas y 8 unidades? Desliza hasta él.', min:300, max:399, step:1, ans:358, info:'300 + 50 + 8 = 358.'},
    {t:'order', q:'Ordena de menor a mayor.', steps:[{e:'299',txt:''}, {e:'303',txt:''}, {e:'330',txt:''}, {e:'333',txt:''}, {e:'390',txt:''}], info:'¡Muy bien ordenados!'},
    {t:'num', q:'Escribe el número anterior y el posterior.', lines:['[339]  340  [341]', '[299]  300  [301]'], info:'Uno menos y uno más.'},
    {t:'choice', e:'🦈', q:'«Existen más de 375 tipos de tiburones». ¿Cómo se lee 375?', opts:[T('trescientos setenta y cinco', 1),
      T('trescientos cincuenta y siete', 0, 'Ese es el 357: las decenas y las unidades están al revés.'),
      T('tres setenta y cinco', 0, 'Así no se lee: el 3 está en las centenas y vale 300, «trescientos».')], info:'3 C, 7 D y 5 U.'},
    {t:'multi', q:'Toca los números mayores que 350.', opts:[N(362, 1), N(399, 1), N(351, 1),
      N(305, 0, '305 tiene 0 decenas y 350 tiene 5: es menor.'), N(349, 0, '349 es justo el anterior a 350: es menor.'), N(253, 0, '253 solo tiene 2 centenas: es menor que 350.')],
      info:'351 es justo el posterior a 350.'},
    {t:'tf', q:'En el número 384, la cifra 8 vale 80 unidades.', a:true, why:'Es verdad: el 8 está en el lugar de las decenas, y 8 decenas son 80.', info:'El 8 está en las decenas.'},
    {t:'tf', q:'3 centenas son 30 unidades.', a:false, why:'Cada centena son 100 unidades: 3 centenas son 300, no 30. 30 unidades son 3 decenas.', info:'3 centenas = 300 unidades.'},
    {t:'num', q:'Redondea a la decena más cercana.', lines:['52 → [50]', '37 → [40]', '86 → [90]'], info:'Mira las unidades: con 5 o más, sube a la decena siguiente; con menos de 5, baja.'},
    {t:'num', q:'Cuenta hacia atrás.', lines:['359, 358, [357], [356], 355, [354]'], info:'Hacia atrás quitamos uno cada vez.'},
    {t:'choice', q:'Adivina: tengo 3 centenas, 0 decenas y 8 unidades. ¿Quién soy?', opts:[N(308, 1),
      N(380, 0, 'En 380 hay 8 decenas y 0 unidades: está al revés.'), N(38, 0, '38 no tiene centenas: te falta el 3 de las centenas.')], info:'300 + 0 + 8 = 308.'}
  ]
},
{
  id:'restas', num:2, title:'Restas con llevadas', emoji:'➖', color:'#e5383b',
  questions:[
    {t:'op', q:'Resuelve las restas.', ops:[[46, 19, '−'], [35, 29, '−']], info:'A 6 no le puedo quitar 9: cambio 1 decena por 10 unidades. 16 − 9 = 7.'},
    {t:'op', q:'Resuelve las restas.', ops:[[61, 16, '−'], [55, 29, '−']], info:'¡Acuérdate de que en las decenas queda una menos!'},
    {t:'op', q:'Resuelve las restas.', ops:[[43, 34, '−'], [74, 57, '−']], info:'43 − 34 = 9 y 74 − 57 = 17.'},
    {t:'op', q:'Resuelve las restas.', ops:[[82, 48, '−'], [30, 17, '−']], info:'En 30 − 17, a 0 no le puedo quitar 7: 10 − 7 = 3.'},
    {t:'op', q:'Resuelve las restas.', ops:[[24, 18, '−'], [51, 48, '−']], info:'Si en las decenas queda 0, no se escribe.'},
    {t:'num', q:'Calcula.', lines:['46 − 19 = [27]', '95 − 37 = [58]'], info:'Si te ayuda, colócalas en vertical en una hoja.'},
    {t:'choice', q:'En 46 − 19, a 6 no le puedo quitar 9. ¿Qué hago?', opts:[T('Cambio 1 decena por 10 unidades: 16 − 9', 1),
      T('Hago 9 − 6', 0, 'No se puede dar la vuelta: siempre se quita el número de abajo al de arriba. Hay que cambiar 1 decena por 10 unidades.'),
      T('Escribo un 0', 0, 'No: hay que cambiar 1 decena por 10 unidades y hacer 16 − 9 = 7.')], info:'4 decenas y 6 unidades = 3 decenas y 16 unidades.'},
    {t:'num', q:'Cambia 1 decena por 10 unidades.', lines:['46 = [3] decenas y [16] unidades', '35 = [2] decenas y [15] unidades'], info:'Una decena menos y 10 unidades más.'},
    {t:'tf', q:'52 − 27 = 35', a:false, why:'A 2 no le puedes quitar 7: cambia 1 decena, 12 − 7 = 5, y en las decenas queda 4 − 2 = 2. Sale 25, no 35.', info:'52 − 27 = 25.'},
    {t:'tf', q:'63 − 28 = 35', a:true, why:'Es verdad: 13 − 8 = 5 y, en las decenas, 5 − 2 = 3. Sale 35.', info:'13 − 8 = 5 y 5 − 2 = 3.'},
    {t:'match', q:'Une cada resta con su resultado.', pairs:[['72 − 45','27'], ['50 − 28','22'], ['83 − 47','36'], ['94 − 59','35']], info:'Hazlas en una hoja si lo necesitas.'},
    {t:'num', q:'Otra forma de restar: 95 − 37', lines:['A 5 no le puedo quitar 7: del 7 al 15 van [8].', 'Me llevo 1: 3 + 1 = [4].', 'Del 4 al 9 van [5]. Resultado: [58].'],
      info:'Añado 10 unidades arriba y 1 decena abajo: el resultado no cambia.'},
    {t:'num', q:'Otra forma de restar: 63 − 15', lines:['Del 5 al 13 van [8].', 'Me llevo 1: 1 + 1 = [2].', 'Del 2 al 6 van [4]. Resultado: [48].'], info:'63 − 15 = 48.'},
    {t:'op', q:'Resuelve y toca el resultado menor.', pick:'min', ops:[[71, 63, '−'], [63, 45, '−'], [71, 45, '−']], info:'8, 18 y 26. El menor es 8.'},
    {t:'multi', q:'¿Qué restas son con llevadas? Toca todas.', opts:[T('46 − 19', 1), T('82 − 48', 1), T('30 − 17', 1),
      T('58 − 23', 0, '8 − 3 sí se puede: esta resta no lleva.'), T('77 − 45', 0, '7 − 5 sí se puede: esta resta no lleva.')],
      info:'Mira las unidades: si la de arriba es más pequeña que la de abajo, hay llevada.'},
    {t:'choice', q:'Sin hacer la operación, ¿cuál es el resultado de 95 − 36?', opts:[N(59, 1),
      N(70, 0, '70 es demasiado: 95 − 30 ya es 65, así que 95 − 36 es menos de 65.'), N(98, 0, '¡Al restar, el resultado no puede ser mayor que 95!')],
      info:'Compruébalo: 59 + 36 = 95.'},
    {t:'choice', q:'Sin hacer la operación, ¿cuál es el resultado de 50 − 28?', opts:[N(22, 1),
      N(52, 0, 'Al restar, el resultado no puede ser mayor que 50.'), N(20, 0, 'Mira las unidades: 10 − 8 no da 0. El resultado no acaba en 0.')],
      info:'Compruébalo: 22 + 28 = 50.'},
    {t:'num', q:'Resta y comprueba con una suma.', lines:['82 − 48 = [34]', '34 + 48 = [82]'], info:'El resultado más el número de abajo da el de arriba.'},
    {t:'num', e:'🐙', q:'Había 63 pulpos y se fueron 15. ¿Cuántos quedan?', lines:['63 [−] 15 = [48]'], hint:SIGNO, info:'Si se van, quedan menos: restamos.'},
    {t:'num', e:'🐋', q:'Había 50 ballenas y se fueron 19. ¿Cuántas quedan?', lines:['50 [−] 19 = [31]'], hint:SIGNO, info:'10 − 9 = 1 y 4 − 1 = 3.'},
    {t:'num', e:'🐧', q:'Había 35 pingüinos y se fueron 16. ¿Cuántos quedan?', lines:['35 [−] 16 = [19]'], hint:SIGNO, info:'15 − 6 = 9 y 2 − 1 = 1.'}
  ]
},
{
  id:'diferencia', num:3, title:'¿Cuál es la diferencia?', emoji:'⚖️', color:'#ff7b00',
  questions:[
    {t:'num', e:'🐠', q:'En un arrecife hay 358 peces payaso y 230 peces mandarín. ¿Cuántos peces mandarín hay menos que payaso?', lines:['358 [−] 230 = [128]'], hint:SIGNO,
      info:'Para saber cuántos hay de menos, calculamos la diferencia: restamos.'},
    {t:'num', e:'⚽', q:'El equipo azul tiene 92 puntos y el verde, 85. ¿Cuántos puntos menos tiene el verde?', lines:['92 [−] 85 = [7]'], hint:SIGNO, info:'La diferencia es 7 puntos.'},
    {t:'num', e:'🛼', q:'Unos patines cuestan 60 € y un casco, 19 €. ¿Cuánto cuesta el casco menos que los patines?', lines:['60 [−] 19 = [41]'], hint:SIGNO, info:'El casco cuesta 41 € menos.'},
    {t:'choice', q:'Para saber cuántos hay de más o de menos, ¿qué operación hacemos?', opts:[T('Una resta', 1),
      T('Una suma', 0, 'Sumando sabemos cuántos hay en total, no cuántos hay de más o de menos.'), T('Ninguna', 0, 'Sí hay que operar: le restamos el número pequeño al grande.')],
      info:'La diferencia se calcula restando.'},
    {t:'tf', q:'La diferencia entre 92 y 85 es mayor que 92.', a:false, why:'Al restar, el resultado es más pequeño: la diferencia siempre es menor que el número mayor.', info:'92 − 85 = 7.'},
    {t:'num', e:'🐢', q:'Hay 74 tortugas grandes y 48 pequeñas. ¿Cuántas tortugas grandes hay más que pequeñas?', lines:['74 [−] 48 = [26]'], hint:SIGNO, info:'14 − 8 = 6 y 6 − 4 = 2.'},
    {t:'num', e:'🐬', q:'Ana ha visto 135 delfines y Leo, 112. ¿Cuántos delfines más ha visto Ana?', lines:['135 [−] 112 = [23]'], hint:SIGNO, info:'Ana ha visto 23 delfines más.'},
    {t:'choice', e:'🐚', q:'Hay 45 conchas y 28 caracolas. ¿Qué pregunta se resuelve restando?', opts:[T('¿Cuántas caracolas hay menos que conchas?', 1),
      T('¿Cuántas hay en total?', 0, '«En total» es juntar: eso se hace sumando.'), T('¿Cuántas hay si las juntamos?', 0, 'Juntar es sumar, no restar.')],
      info:'«Cuántas menos» se resuelve con una resta.'},
    {t:'num', e:'🦀', q:'En la playa hay 87 cangrejos y 59 estrellas de mar. ¿Cuántos cangrejos hay más que estrellas?', lines:['87 [−] 59 = [28]'], hint:SIGNO, info:'17 − 9 = 8 y 7 − 5 = 2.'},
    {t:'num', e:'♻️', q:'Nuestra clase ha recogido 216 envases de la playa y la otra clase, 105. ¿Cuántos envases más hemos recogido?', lines:['216 [−] 105 = [111]'], hint:SIGNO,
      info:'¡111 envases más fuera del mar!'},
    {t:'choice', e:'🐳', q:'Hay 66 orcas y 28 tiburones. ¿Tiene sentido decir que hay 94 orcas más que tiburones?', opts:[T('No: la diferencia tiene que ser menor que 66', 1),
      T('Sí, porque 66 + 28 = 94', 0, '94 es el total. La diferencia se calcula restando y siempre es menor que el número mayor: 66 − 28 = 38.')],
      info:'66 − 28 = 38 orcas más.'},
    {t:'num', e:'🐟', q:'En una pecera hay 37 peces rojos y 26 amarillos. ¿Cuántos peces hay en total?', lines:['37 [+] 26 = [63]'], hint:SIGNO, info:'«En total»: sumamos.'},
    {t:'num', e:'🐟', q:'En una pecera hay 37 peces rojos y 26 amarillos. ¿Cuántos rojos hay más que amarillos?', lines:['37 [−] 26 = [11]'], hint:SIGNO, info:'«Cuántos más»: restamos.'}
  ]
},
{
  id:'lineas', num:4, title:'Clasifico las líneas', emoji:'📏', color:'#8338ec',
  questions:[
    {t:'choice', q:'¿Qué tipo de línea es?', vis:LIN('recta', 220), opts:[T('Recta', 1),
      T('Curva', 0, 'Una curva se dobla de forma redondeada. Esta va derecha, sin doblarse.'), T('Poligonal', 0, 'Una poligonal tiene varios trozos rectos y esquinas. Esta es un solo trozo derecho.')],
      info:'Va derecha, sin doblarse: es recta.'},
    {t:'choice', q:'¿Qué tipo de línea es?', vis:LIN('curva', 220), opts:[T('Curva', 1),
      T('Recta', 0, 'Una recta va siempre derecha. Esta se dobla de forma redondeada.'), T('Poligonal', 0, 'Una poligonal tiene esquinas. Esta no tiene ninguna: es redondeada.')],
      info:'Se dobla sin esquinas: es curva.'},
    {t:'choice', q:'¿Qué tipo de línea es?', vis:LIN('poli', 220), opts:[T('Poligonal', 1),
      T('Curva', 0, 'Esta tiene esquinas: no es curva. Las curvas son redondeadas.'), T('Recta', 0, 'Una recta es un solo trozo derecho. Esta tiene varios trozos.')],
      info:'Varios trozos rectos con esquinas: es poligonal.'},
    {t:'choice', q:'¿Qué tipo de línea es?', vis:LIN('mixta', 220), opts:[T('Mixta', 1),
      T('Curva', 0, 'Tiene un trozo recto y otro curvo: eso es una línea mixta.'), T('Poligonal', 0, 'Una poligonal solo tiene trozos rectos. Esta también tiene un trozo curvo.')],
      info:'Tiene un trozo recto y otro curvo: es mixta.'},
    {t:'classify', q:'¿Es una línea abierta o cerrada? Arrastra.', bins:[{e:'〰️', name:'Abierta'}, {e:'⭕', name:'Cerrada'}],
      items:[{e:LIN('curva', 90), txt:'Curva', bin:0, why:'Sus dos extremos no se juntan: es abierta.'}, {e:LIN('poli', 90), txt:'Poligonal', bin:0, why:'Empieza en un sitio y acaba en otro: es abierta.'},
        {e:LIN('mixta', 90), txt:'Mixta', bin:0, why:'Sus extremos no se juntan: es abierta.'}, {e:LIN('curvaC', 90), txt:'Curva', bin:1, why:'Empieza y termina en el mismo punto: es cerrada.'},
        {e:LIN('poliC', 90), txt:'Poligonal', bin:1, why:'No tiene principio ni final: es cerrada.'}, {e:LIN('mixtaC', 90), txt:'Mixta', bin:1, why:'Se junta por todos los lados: es cerrada.'}],
      info:'Cerrada: empieza y termina en el mismo punto.'},
    {t:'tf', q:'¡Existen líneas rectas cerradas!', a:false, why:'Una recta va siempre derecha y no puede cerrarse. Para cerrar una línea hacen falta curvas o varios trozos rectos (poligonal).',
      info:'¡No existen líneas rectas cerradas!'},
    {t:'choice', q:'¿Cómo son estas rectas?', vis:LIN('paralelas', 220), opts:[T('Paralelas', 1),
      T('Secantes', 0, 'Las secantes se cortan en un punto. Estas nunca se cortan.')], info:'Las rectas paralelas nunca se cortan.'},
    {t:'choice', q:'¿Cómo son estas rectas?', vis:LIN('secantes', 220), opts:[T('Secantes', 1),
      T('Paralelas', 0, 'Las paralelas nunca se cortan. Estas se cortan en un punto.')], info:'Las rectas secantes se cortan en un punto.'},
    {t:'match', q:'Une cada nombre con lo que significa.', pairs:[['Rectas paralelas','Nunca se cortan'], ['Rectas secantes','Se cortan en un punto'],
      ['Línea mixta','Tiene trozos rectos y curvos'], ['Línea poligonal','Tiene varios trozos rectos']], info:'¡Ya sabes clasificar las líneas!'},
    {t:'multi', q:'Toca las líneas cerradas.', opts:[o(LIN('curvaC', 110), '', 1), o(LIN('poliC', 110), '', 1), o(LIN('mixtaC', 110), '', 1),
      o(LIN('curva', 110), '', 0, 'Esta línea es abierta: sus dos extremos no se juntan.'), o(LIN('poli', 110), '', 0, 'Esta poligonal es abierta: empieza en un sitio y acaba en otro.')],
      info:'Las cerradas empiezan y terminan en el mismo punto.'},
    {t:'choice', e:'🚆', q:'Las dos vías del tren son como dos rectas…', opts:[T('paralelas', 1),
      T('secantes', 0, 'Si las vías se cortaran, ¡el tren no podría pasar! Van siempre a la misma distancia, sin cortarse.')], info:'Nunca se cortan: son paralelas.'},
    {t:'choice', q:'Las dos rayas de la letra X son…', opts:[T('secantes', 1),
      T('paralelas', 0, 'Las rayas de la X se cruzan en el centro: se cortan, así que no son paralelas.')], info:'Se cortan en un punto: son secantes.'},
    {t:'classify', q:'¿Recta, curva o poligonal? Arrastra.', bins:[{e:'📏', name:'Recta'}, {e:'🌈', name:'Curva'}, {e:'⚡', name:'Poligonal'}],
      items:[{e:'📏', txt:'El borde de una regla', bin:0}, {e:'✏️', txt:'Un lápiz', bin:0},
        {e:'🌈', txt:'Un arcoíris', bin:1}, {e:'⚽', txt:'El borde de una pelota', bin:1},
        {e:'⚡', txt:'Un rayo', bin:2, why:'El rayo tiene trozos rectos y esquinas: es como una línea poligonal.'}, {e:'🏠', txt:'El tejado de una casa', bin:2, why:'El tejado tiene dos trozos rectos que forman una esquina: es poligonal.'}],
      info:'Piensa en la forma de cada cosa.'},
    {t:'tf', q:'Una línea poligonal puede ser abierta o cerrada.', a:true, why:'Es verdad: si sus extremos no se juntan es abierta y, si se juntan, es cerrada.', info:'Igual que las curvas.'},
    {t:'choice', q:'¿Qué línea tiene esquinas?', opts:[T('La poligonal', 1),
      T('La curva', 0, 'La curva no tiene esquinas: es redondeada.'), T('La recta', 0, 'La recta no tiene esquinas: es un solo trozo derecho.')], info:'Las esquinas aparecen al unir trozos rectos.'},
    {t:'choice', q:'Mira la línea. ¿Es abierta o cerrada?', vis:LIN('poliC', 220), opts:[T('Cerrada', 1),
      T('Abierta', 0, 'Fíjate: empieza y termina en el mismo punto. Es cerrada.')], info:'Es una poligonal cerrada.'}
  ]
},
{
  id:'simetria', num:5, title:'Figuras simétricas', emoji:'🦋', color:'#0096c7',
  questions:[
    {t:'choice', q:SIMQ, vis:SIM('corazon', 'v', 190), opts:[T('Sí', 1),
      T('No', 0, 'Si doblas el corazón por la línea roja, las dos mitades coinciden: sí es simétrico.')], info:'Al doblarlo, las dos partes coinciden.'},
    {t:'choice', q:SIMQ, vis:SIM('bandera', 'v', 190), opts:[T('No', 1),
      T('Sí', 0, 'Si doblas por la línea roja, el palo queda a un lado y la tela al otro: las mitades no coinciden.')], info:'Las dos partes son distintas.'},
    {t:'choice', q:SIMQ, vis:SIM('estrella', 'v', 190), opts:[T('Sí', 1),
      T('No', 0, 'Mira bien: a cada lado de la línea roja hay las mismas puntas. Al doblarla, coinciden.')], info:'La estrella es simétrica.'},
    {t:'multi', q:'Toca las figuras simétricas respecto a la línea roja.', opts:[o(SIM('casa', 'v', 110), '', 1), o(SIM('mariposa', 'v', 110), '', 1), o(SIM('pez', 'v', 110), '', 1),
      o(SIM('triRect', 'v', 110), '', 0, 'Este triángulo tiene un lado de pie a la izquierda y otro inclinado: al doblar, no coinciden.'),
      o(SIM('ele', 'v', 110), '', 0, 'Al doblar la L por la línea roja, las dos partes son distintas.'),
      o(SIM('nube', 'v', 110), '', 0, 'La nube tiene bultos distintos a cada lado: no coinciden.')],
      info:'Si al doblar las dos partes coinciden, es simétrica.'},
    {t:'choice', q:'Una figura es simétrica cuando…', opts:[T('al doblarla, las dos partes coinciden', 1),
      T('tiene muchos colores', 0, 'Los colores no importan: importa que las dos mitades sean iguales al doblar.'),
      T('es muy grande', 0, 'El tamaño no importa: importa que las dos mitades coincidan al doblar.')], info:'La línea por donde se dobla es el eje de simetría.'},
    {t:'choice', q:'¿En qué dibujo la línea roja es el eje de simetría del corazón?', opts:[o(SIM('corazon', 'v', 105), '', 1),
      o(SIM('corazon', 'h', 105), '', 0, 'Si doblas por esa línea, la parte de arriba no coincide con la punta de abajo.'),
      o(SIM('corazon', 'd', 105), '', 0, 'Doblando en diagonal, las dos mitades no coinciden.')], info:'El eje del corazón va de arriba abajo, por el centro.'},
    {t:'choice', q:'¿En qué dibujo la línea roja es el eje de simetría de la flecha?', opts:[o(SIM('flecha', 'h', 105), '', 1),
      o(SIM('flecha', 'v', 105), '', 0, 'Si doblas por esa línea, la punta queda a un lado y el palo al otro: no coinciden.'),
      o(SIM('flecha', 'd', 105), '', 0, 'Doblando en diagonal, las dos mitades no coinciden.')], info:'El eje de la flecha la cruza de lado a lado, por el centro.'},
    {t:'choice', q:'Aquí tienes la mitad de una figura simétrica. ¿Cuál es la figura completa?', vis:SIM('casa', 'v', 170, true), opts:[o(SIM('casa', '', 105), '', 1),
      o(SIM('bandera', '', 105), '', 0, 'La bandera no tiene las dos mitades iguales, y su mitad no se parece a la que ves.'),
      o(SIM('ele', '', 105), '', 0, 'Mira el tejado de la mitad: la L no tiene tejado.')], info:'Es una casa: sus dos mitades son iguales.'},
    {t:'choice', q:'Aquí tienes la mitad de una figura simétrica. ¿Cuál es la figura completa?', vis:SIM('triangulo', 'v', 170, true), opts:[o(SIM('triangulo', '', 105), '', 1),
      o(SIM('triRect', '', 105), '', 0, 'Ese triángulo tiene un lado de pie: no es simétrico y su mitad no es como la que ves.'),
      o(SIM('flecha', '', 105), '', 0, 'La mitad que ves tiene una punta arriba, como un tejado: la flecha no.')], info:'Es un triángulo con los dos lados iguales.'},
    {t:'choice', q:'¿Cuántos ejes de simetría tiene el círculo?', opts:[T('Muchísimos: cualquier línea que pase por el centro', 1),
      T('Solo uno', 0, 'Prueba a doblar un círculo por cualquier línea que pase por el centro: ¡siempre coincide!'),
      T('Ninguno', 0, 'El círculo sí es simétrico: al doblarlo por la mitad, las partes coinciden.')], info:'Cualquier línea por su centro lo parte en dos mitades iguales.'},
    {t:'tf', e:'⭐', q:'La estrella de mar es simétrica.', a:true, why:'Es verdad: si la doblas por el centro de uno de sus brazos, las dos partes coinciden.', info:'Tiene varios ejes de simetría.'},
    {t:'classify', q:'¿Es simétrica respecto a la línea roja? Arrastra.', bins:[{e:'✅', name:'Simétrica'}, {e:'❌', name:'No simétrica'}],
      items:[{e:SIM('pez', 'v', 80), txt:'Pez', bin:0, why:'Al doblar el pez por la línea roja, sus dos mitades coinciden.'}, {e:SIM('triangulo', 'v', 80), txt:'Triángulo', bin:0, why:'Sus dos lados son iguales: al doblar, coinciden.'},
        {e:SIM('mariposa', 'v', 80), txt:'Mariposa', bin:0, why:'Las alas de un lado son iguales a las del otro.'},
        {e:SIM('bandera', 'v', 80), txt:'Bandera', bin:1, why:'El palo está a un lado y la tela al otro: no coinciden.'}, {e:SIM('nube', 'v', 80), txt:'Nube', bin:1, why:'La nube tiene bultos distintos a cada lado.'},
        {e:SIM('flecha', 'v', 80), txt:'Flecha', bin:1, why:'Con esta línea, la punta queda a un lado y el palo al otro.'}],
      info:'Dobla con la imaginación por la línea roja.'},
    {t:'tf', q:'La flecha es simétrica respecto a la línea roja.', vis:SIM('flecha', 'h', 170), a:true, why:'Es verdad: al doblarla por esa línea, la parte de arriba coincide con la de abajo.',
      info:'Una figura puede ser simétrica con un eje y no con otro.'},
    {t:'tf', q:'La L es simétrica respecto a la línea roja.', vis:SIM('ele', 'v', 170), a:false, why:'Al doblar por la línea roja, el palo alto queda solo a un lado: las mitades no coinciden.',
      info:'La L no es simétrica con este eje.'}
  ]
}
];

/* ---------- FICHAS (como las fichas de la Unidad 5 del cole: «ejemplos t5») ---------- */
const FICHAS_DATA = [
[ // FICHA 1 (como las fichas 1 y 4 del cole: números hasta el 399)
  {sec:'numeros', t:'match', q:'Une cada número con su nombre.', pairs:[['352','trescientos cincuenta y dos'], ['325','trescientos veinticinco'], ['360','trescientos sesenta'], ['306','trescientos seis']],
    info:'¡Fíjate en el orden de las cifras!'},
  {sec:'numeros', t:'multi', q:'Toca tres números mayores que 367.', opts:[N(390, 1), N(385, 1), N(399, 1),
    N(360, 0, '360 es menor que 367: tiene 6 decenas, igual, pero 0 unidades.'), N(321, 0, '321 tiene solo 2 decenas: es menor que 367.'), N(319, 0, '319 es menor que 367.')],
    info:'Mira las decenas: si son más de 6, es mayor.'},
  {sec:'numeros', t:'multi', q:'Toca los números comprendidos entre 318 y 322.', opts:[N(319, 1), N(320, 1), N(321, 1),
    N(322, 0, '322 es el final: «entre 318 y 322» son los que están en medio.'), N(318, 0, '318 es el principio: «entre» son los de en medio.'), N(360, 0, '360 está mucho más lejos.')],
    info:'Entre 318 y 322 están 319, 320 y 321.'},
  {sec:'numeros', t:'num', q:'Completa con los números que faltan.', lines:['351, 352, 353, [354], 355, [356], 357, [358], 359, 360'], info:'De uno en uno.'},
  {sec:'numeros', t:'num', q:'Cuenta de 10 en 10 y completa la recta numérica.', lines:['300, 310, 320, [330], 340, [350], 360, [370], 380, 390'], info:'De 10 en 10.'},
  {sec:'numeros', t:'cmp', q:'Compara estos números y escribe > o <.', items:[[328, 315], [398, 389], [345, 305], [173, 317], [105, 150], [123, 321]],
    info:'Primero las centenas, luego las decenas y luego las unidades.'}
],
[ // FICHA 2 (como las fichas 2 y 5 del cole: restas)
  {sec:'restas', t:'op', q:'Resuelve.', ops:[[95, 29, '−'], [42, 38, '−'], [76, 17, '−']], info:'66, 4 y 59.'},
  {sec:'restas', t:'op', q:'Resuelve.', ops:[[61, 25, '−'], [50, 33, '−'], [84, 36, '−']], info:'36, 17 y 48.'},
  {sec:'restas', t:'num', q:'Escribe dos restas con estos números: 25, 100 y 75. ¡El minuendo debe ser el número mayor!', lines:['100 − 25 = [75]', '100 − 75 = [25]'],
    info:'El número mayor va arriba (primero).'},
  {sec:'numeros', t:'num', q:'Resta 10 y completa la serie.', lines:['324, 314, [304], [294], [284], [274]'], info:'Cada vez, una decena menos.'}
],
[ // FICHA 3 (como las fichas 3 y 6 del cole: líneas y simetría)
  {sec:'lineas', t:'choice', q:'¿Qué tipo de línea es? Rodea.', vis:LIN('curvaC', 200), opts:[T('Cerrada', 1), T('Abierta', 0, 'Empieza y termina en el mismo punto: es cerrada.')], info:'Es una curva cerrada.'},
  {sec:'lineas', t:'choice', q:'¿Qué tipo de línea es? Rodea.', vis:LIN('poli', 200), opts:[T('Poligonal', 1), T('Mixta', 0, 'Una mixta tiene trozos rectos y curvos. Esta solo tiene trozos rectos.'),
    T('Curva', 0, 'Tiene esquinas: no es curva.'), T('Recta', 0, 'Tiene varios trozos, no uno solo.')], info:'Varios trozos rectos: poligonal.'},
  {sec:'lineas', t:'choice', q:'¿Qué tipo de línea es? Escribe.', vis:LIN('mixta', 200), opts:[T('Mixta', 1), T('Poligonal', 0, 'Tiene un trozo curvo: no es poligonal.'),
    T('Recta', 0, 'Solo una parte es recta.')], info:'Recta + curva = mixta.'},
  {sec:'simetria', t:'choice', q:'Completa para dibujar una casa simétrica. ¿Cuál es la casa completa?', vis:SIM('casa', 'v', 160, true), opts:[o(SIM('casa', '', 100), '', 1),
    o(SIM('bandera', '', 100), '', 0, 'Eso no es la otra mitad de la casa.'), o(SIM('ele', '', 100), '', 0, 'La casa tiene tejado: esa figura no.')], info:'Las dos mitades iguales.'},
  {sec:'lineas', t:'classify', q:'¿Paralelas o perpendiculares? Arrastra.', bins:[{e:'', name:'Paralelas'}, {e:'', name:'Perpendiculares'}],
    items:[{e:LIN('paralelas', 80), txt:'', bin:0, why:'Estas rectas nunca se cortan: son paralelas.'}, {e:'🚆', txt:'Las vías del tren', bin:0, why:'Las vías nunca se cortan: son paralelas.'},
      {e:LIN('perpendiculares', 80), txt:'', bin:1, why:'Se cortan formando esquinas rectas, como una cruz: son perpendiculares.'},
      {e:'➕', txt:'Las rayas del signo más', bin:1, why:'Las rayas del + se cortan formando esquinas rectas: son perpendiculares.'}],
    info:'Paralelas: nunca se cortan. Perpendiculares: se cortan formando esquinas rectas, como una cruz.'}
],
[ // FICHA 4 (como la ficha 7 del cole: ampliación)
  {sec:'numeros', t:'num', q:'Escribe cuál es el valor de la cifra 3 en estos números.', lines:['367 → [300] U', '134 → [30] U', '243 → [3] U', '394 → [300] U'],
    info:'En las centenas vale 300; en las decenas, 30; en las unidades, 3.'},
  {sec:'restas', t:'num', q:'Descubre el número que falta.', lines:['[9]5 − 29 = 66', '42 − 3[8] = 4', '61 − [2]5 = 36'], info:'Comprueba haciendo la resta.'},
  {sec:'lineas', t:'classify', q:'Completa el esquema: tipos de líneas abiertas y cerradas.', bins:[{e:'〰️', name:'Abiertas'}, {e:'⭕', name:'Cerradas'}],
    items:[{e:LIN('recta', 80), txt:'Recta', bin:0}, {e:LIN('curva', 80), txt:'Curva', bin:0}, {e:LIN('poli', 80), txt:'Poligonal', bin:0},
      {e:LIN('curvaC', 80), txt:'Curva', bin:1}, {e:LIN('poliC', 80), txt:'Poligonal', bin:1}],
    info:'¡Las rectas siempre son abiertas!'}
]
];

/* ---------- ENTRENAMIENTO: cuentas nuevas cada vez ---------- */
/* Resta con llevadas de dos cifras */
function genResta(){ for (;;){ const a = rnd(31, 98), b = rnd(12, a - 5); if (a % 10 < b % 10) return [a, b]; } }
/* Resta sin llevadas de tres cifras (minuendo hasta 399) */
function genResta3(){ const c = rnd(2, 3), d = rnd(1, 9), u = rnd(1, 9); return [c * 100 + d * 10 + u, rnd(1, c - 1) * 100 + rnd(0, d) * 10 + rnd(0, u)]; }
const serie10 = s => { const arr = Array.from({length:6}, (_, i) => s + i * 10), hide = new Set(sample([1, 2, 3, 4, 5], 2)); return arr.map((x, i) => hide.has(i) ? `[${x}]` : x).join(', '); };
const TRAIN_GEN = [
  () => ({ t:'op', q:'Resuelve las restas.', ops:[genResta(), genResta()].map(x => [...x, '−']), _u:U('restas') }),
  () => ({ t:'op', q:'Resuelve las restas.', ops:[genResta(), genResta()].map(x => [...x, '−']), _u:U('restas') }),
  () => ({ t:'op', q:'Resuelve las restas.', ops:[genResta3(), genResta()].map(x => [...x, '−']), _u:U('restas') }),
  () => { const [a, b] = genResta(); return { t:'num', q:'Calcula.', lines:[`${a} − ${b} = [${a - b}]`], _u:U('restas') }; },
  () => { const n = rnd(301, 399); return { t:'num', q:'Descompón el número.', lines:[`${n} = [300] + [${Math.floor(n % 100 / 10) * 10}] + [${n % 10}]`], _u:U('numeros') }; },
  () => ({ t:'num', q:'Cuenta de 10 en 10 y completa.', lines:[serie10(rnd(25, 34) * 10)], _u:U('numeros') }),
  () => ({ t:'cmp', q:'Compara estos números.', _u:U('numeros'), items:[0, 0, 0].map(() => {
      const a = rnd(300, 399), r = Math.random(); let b = r < .3 ? rnd(200, 299) : r < .7 ? Math.floor(a / 10) * 10 + rnd(0, 9) : rnd(300, 399);
      if (b === a) b = a - 1; return Math.random() < .5 ? [a, b] : [b, a]; }) }),
  () => { const a = rnd(40, 95), b = rnd(12, a - 8); return { t:'num', e:'🐟', q:`En un acuario hay ${a} peces y en otro, ${b}. ¿Cuántos peces más hay en el primero?`,
      lines:[`${a} [−] ${b} = [${a - b}]`], hint:SIGNO, _u:U('diferencia') }; },
];
