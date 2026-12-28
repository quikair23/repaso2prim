/* =====================================================================
   LISTA DE TEMAS DE LA APP
   Para añadir un tema nuevo:
     1) Crear temas/<id>.js con sus preguntas.
     2) Añadir aquí una línea en TEMAS, por ejemplo:
        {id:'mat-t5', asig:'mat', tema:5, titulo:'Sumamos y restamos', emoji:'🔢', v:1},
        (si cambias las preguntas de un tema ya subido, sube «v» en 1)
     3) Subir los dos archivos a GitHub.
   asig: 'mat' Matemáticas · 'len' Lengua · 'nat' Ciencias Naturales · 'soc' Ciencias Sociales
   ===================================================================== */
window.ASIGNATURAS = [
  {id:'mat', nombre:'Matemáticas',        emoji:'🔢', color:'#7b2cbf', oscuro:'#5a189a', fondo:'#f5f0fb', tinta:'#2a1f3a', suave:'#6b5b78',
   lema:'¡Eres una superestrella de las mates!'},
  {id:'len', nombre:'Lengua',             emoji:'📖', color:'#e4572e', oscuro:'#b23a1b', fondo:'#fdf3ef', tinta:'#3a2420', suave:'#7a5f58',
   lema:'¡Eres una superestrella de la Lengua!'},
  {id:'nat', nombre:'Ciencias Naturales', emoji:'🌱', color:'#5a9e12', oscuro:'#3f7a06', fondo:'#f4f9e9', tinta:'#2b3a1e', suave:'#6b7a5e',
   lema:'¡Eres una superestrella de las Ciencias!'},
  {id:'soc', nombre:'Ciencias Sociales',  emoji:'🌍', color:'#1d8fd6', oscuro:'#1468a8', fondo:'#eef5fb', tinta:'#1f2d3a', suave:'#5b6b78',
   lema:'¡Eres una superestrella de las Sociales!'},
];

window.TEMAS = [
  {id:'mat-calculo', asig:'mat', titulo:'Cálculo mental', emoji:'🧠', mental:true, v:1},   // sin número de tema: para practicar siempre
  {id:'mat-t5', asig:'mat', tema:5, titulo:'El mar es nuestro hogar', emoji:'🐠', v:3},
  {id:'len-t5', asig:'len', tema:5, titulo:'¡SOS, salvemos el mar!', emoji:'🐢', v:2},
  {id:'nat-t3', asig:'nat', tema:3, titulo:'Me importan los animales', emoji:'🐘', v:2},
  {id:'soc-t3', asig:'soc', tema:3, titulo:'¿Dónde estás?', emoji:'🧭', v:1},
];
