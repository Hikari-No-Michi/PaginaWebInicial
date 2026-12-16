/* Asistente de preguntas (sin IA, respuestas preprogramadas) + detalles navideños.
   Para quitar la Navidad: pon NAVIDAD = false (o borra el bloque de Navidad). */
(function(){
var NAVIDAD = true;
var WB='56985818925', WD='56971037149';
function wa(n,nom){return 'https://wa.me/'+n+'?text='+encodeURIComponent('Hola '+nom+', tengo una duda sobre las páginas web');}
var WAHTML='<div class="cb-wa"><a href="'+wa(WB,'Benjamín')+'" target="_blank" rel="noopener">WhatsApp Benjamín</a><a href="'+wa(WD,'Diego')+'" target="_blank" rel="noopener">WhatsApp Diego</a></div>';

/* ---------- Navidad ---------- */
if(NAVIDAD){
  document.body.classList.add('xmas');
  var bar=document.createElement('div');bar.className='xmas-bar';
  bar.innerHTML='🎄 <b>Felices fiestas</b> de parte de Benjamín y Diego · 🎁 Oferta navideña en todos los planes hasta el 31 de diciembre';
  document.body.insertBefore(bar,document.body.firstChild);
  var hdr=document.querySelector('body > nav');
  var lights=document.createElement('div');lights.className='xmas-lights';lights.setAttribute('aria-hidden','true');
  if(hdr&&hdr.parentNode){hdr.parentNode.insertBefore(lights,hdr.nextSibling);}
  var snow=document.createElement('div');snow.className='xmas-snow';snow.setAttribute('aria-hidden','true');
  for(var i=0;i<22;i++){var f=document.createElement('i');f.textContent=i%4?'❄':'❅';
    f.style.left=(Math.random()*100)+'%';f.style.fontSize=(10+Math.random()*14)+'px';
    f.style.animationDuration=(9+Math.random()*10)+'s';f.style.animationDelay=(-Math.random()*18)+'s';
    f.style.opacity=(.55+Math.random()*.4);snow.appendChild(f);}
  document.body.appendChild(snow);
  var ft=document.querySelector('footer .wrap');
  if(ft){var p=document.createElement('div');p.className='xmas-foot';p.textContent='🎄 ¡Felices fiestas y un próspero 2027! 🎄';ft.appendChild(p);}
}

/* ---------- Asistente ---------- */
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');}
var T=[
 {k:['hola','buenas','buenos dias','buenas tardes','buenas noches','holi','saludos'],a:'¡Hola! 👋 Soy el asistente de Benjamín y Diego. Puedo resolver dudas sobre nuestras páginas web: precios, plazos, pagos, dominio y hosting. ¿Qué quieres saber?'},
 {k:['precio','cuesta','cuanto','valor','costo','tarifa','cotiz','presupuesto','barato'],a:'🎄 <b>Oferta navideña hasta el 31 de diciembre</b>. Tenemos 3 modalidades:<br>• <b>Catálogo y cotización</b>: desde $60.000 (normal $70.000)<br>• <b>Agenda de horas online</b>: desde $150.000 (normal $160.000)<br>• <b>Con panel propio</b>: desde $250.000 (normal $260.000)<br>Desde el 1 de enero rigen los precios normales. El precio final depende de lo que necesites y cotizamos sin compromiso. Mira el detalle en <a href="servicios.html">Servicios</a>.'},
 {k:['catalogo','productos','vender','tienda','vitrina'],a:'El plan <b>Catálogo y cotización</b> (oferta navideña desde $60.000, precio normal $70.000) muestra tus productos con fotos y precios, y tus clientes piden cotización por WhatsApp o correo. Lo entregamos en 1 a 2 semanas y los cambios de contenido los hacemos nosotros.'},
 {k:['agenda','reserva','hora','horas','citas','turno','agendar','reservar'],a:'El plan <b>Agenda de horas online</b> (oferta navideña desde $150.000, precio normal $160.000) deja que tus clientes reserven servicio, día y hora en 3 pasos. Las horas ocupadas se bloquean solas y se guardan las reservas y clientes en una base de datos. Entrega en 3 a 4 semanas.'},
 {k:['panel','administrar','administrador','editar','cambiar','modificar','actualizar','usuario','clave'],a:'Con el plan <b>Con panel propio</b> (oferta navideña desde $250.000, precio normal $260.000) entras con tu usuario y clave y editas productos, precios, fotos y cotizaciones sin depender de nadie. Incluye capacitación. En los otros planes, los cambios los hacemos nosotros.'},
 {k:['excel','masiva','masivo','planilla','importar'],a:'La <b>carga masiva desde Excel</b> es un adicional del panel propio ($50.000): subes un archivo con todos tus productos y precios de una vez, en vez de ingresarlos uno por uno.'},
 {k:['adicional','extra','agregar','opcional'],a:'Algunos adicionales:<br>• Catálogo: productos extra $1.500 c/u · actualización por solicitud $15.000 · mantención mensual $20.000<br>• Agenda: recordatorios $60.000 · agenda o sucursal extra $60.000 · mantención y respaldo $25.000/mes<br>• Panel: administrador extra $20.000 · carga masiva desde Excel $50.000 · exportar a PDF o Excel $40.000 · soporte y respaldo $25.000/mes'},
 {k:['cobro','cobrar','pago online','abono','transbank','webpay','pasarela','pagar online'],a:'Sí, el <b>cobro online o abono</b> se puede agregar como adicional, desde $120.000. Así tus clientes pagan o dejan un abono al reservar.'},
 {k:['anticipo','como se paga','forma de pago','pago','pagar','20%','saldo','cuotas'],a:'Partimos con solo un <b>20% de anticipo</b>. El 80% restante se paga contra entrega, cuando tu sitio ya está listo y lo viste funcionando.'},
 {k:['demora','demoran','plazo','tiempo','semanas','cuando','entrega','entregan','rapido'],a:'Un catálogo toma 1 a 2 semanas. La agenda de horas y el panel propio, entre 3 y 4 semanas, según lo rápido que nos envíes logo, fotos y textos.'},
 {k:['dominio','hosting','.cl','alojamiento','servidor','direccion','mensual','anual'],a:'El dominio y el hosting son costos de terceros, aparte del sitio:<br>• Dominio .cl: cerca de $12.000 al año (va a tu nombre)<br>• Hosting: cerca de $2.000 a $5.000 al mes<br>En total, unos $3.000 a $6.000 al mes. Te ayudamos a elegir y contratar ambos. Más en <a href="costos.html">Costos</a>.'},
 {k:['proceso','pasos','como trabajan','como funciona','etapas','empezar','comenzar'],a:'Trabajamos en 4 pasos: 1) conversamos y cotizamos sin compromiso, 2) con el 20% de anticipo partimos y nos envías logo, fotos y textos, 3) lo construimos y te mostramos avances, 4) publicamos, te enseñamos a usarlo y pagas el saldo.'},
 {k:['celular','movil','responsive','telefono'],a:'Todas nuestras páginas se adaptan al celular, que es desde donde entra la mayoría de tus clientes.'},
 {k:['app','android','aplicacion'],a:'Además de páginas web, también desarrollamos apps solo para Android. Para cotizar una app escríbenos por WhatsApp y te contamos.'},
 {k:['quienes','quien','benjamin','diego','equipo','duoc','estudiante','experiencia'],a:'Somos Benjamín Tapia y Diego Muñoz, estudiantes de Ingeniería en Informática en Duoc UC. Hablas directo con quienes construyen tu sitio. Conócenos en <a href="nosotros.html">Nosotros</a>.'},
 {k:['contacto','whatsapp','telefono','numero','llamar','escribir','hablar','correo','email'],a:'Puedes escribirnos directo por WhatsApp. Te respondemos con una propuesta clara.'+WAHTML},
 {k:['gracias','genial','perfecto','excelente','ok','listo'],a:'¡De nada! 😊 Si quieres avanzar, escríbenos por WhatsApp y te cotizamos sin compromiso.'+WAHTML}
];
var SUG=['¿Cuánto cuesta?','¿Cómo se paga?','¿Cuánto demoran?','Dominio y hosting','Hablar con una persona'];
var FALL='Solo puedo ayudarte con dudas sobre nuestras páginas web (precios, plazos, pagos, dominio y hosting). Para otra consulta, escríbenos directamente:'+WAHTML;
function reply(txt){
  var n=norm(txt),best=-1,bs=0;
  for(var i=0;i<T.length;i++){var sc=0;for(var j=0;j<T[i].k.length;j++){if(n.indexOf(norm(T[i].k[j]))>-1)sc+= T[i].k[j].length>3?2:1;}
    if(sc>bs){bs=sc;best=i;}}
  if(/persona|humano|asesor/.test(n)){return T[15].a;}
  return best>-1?T[best].a:FALL;
}
var btn=document.createElement('button');btn.className='cb-btn';btn.type='button';var HAT=NAVIDAD?'<g class="cb-hat" transform="rotate(-9 62 44)"><path d="M36 46C38 18 62 8 86 12C77 22 81 36 86 46Z" fill="#D62828" stroke="#16213E" stroke-width="3" stroke-linejoin="round"/><rect x="31" y="41" width="60" height="14" rx="7" fill="#fff" stroke="#16213E" stroke-width="3"/><circle cx="88" cy="13" r="8" fill="#fff" stroke="#16213E" stroke-width="3" class="cb-pom"/></g>':'';
var CATSVG='<svg class="cb-svg" viewBox="0 0 120 136" width="120" height="136" aria-hidden="true">'
+'<g class="cb-ant"><path d="M30 46 L20 20" stroke="#16213E" stroke-width="3.5" stroke-linecap="round"/><circle cx="19" cy="17" r="5.5" fill="#FF4D6D" stroke="#16213E" stroke-width="3" class="cb-glow"/></g>'
+'<path d="M18 58 L14 22 L50 46 Z" fill="#DDE4F2" stroke="#16213E" stroke-width="3" stroke-linejoin="round"/><path d="M23 48 L21 31 L40 44 Z" fill="#F4A6B8"/>'
+'<path d="M102 58 L106 22 L70 46 Z" fill="#DDE4F2" stroke="#16213E" stroke-width="3" stroke-linejoin="round"/><path d="M97 48 L99 31 L80 44 Z" fill="#F4A6B8"/>'
+'<rect x="12" y="42" width="96" height="74" rx="30" fill="#DDE4F2" stroke="#16213E" stroke-width="3.5"/>'
+'<rect x="24" y="58" width="72" height="38" rx="17" fill="#16213E"/>'
+'<g class="cb-eyes"><ellipse cx="45" cy="77" rx="8" ry="10" fill="#5EEAD4"/><ellipse cx="75" cy="77" rx="8" ry="10" fill="#5EEAD4"/><circle cx="42" cy="73" r="2.6" fill="#fff"/><circle cx="72" cy="73" r="2.6" fill="#fff"/></g>'
+'<path d="M55 101 L65 101 L60 107 Z" fill="#F4A6B8" stroke="#16213E" stroke-width="2" stroke-linejoin="round"/>'
+'<path d="M50 111 Q55 115 60 109 Q65 115 70 111" fill="none" stroke="#16213E" stroke-width="2.6" stroke-linecap="round"/>'
+'<g stroke="#16213E" stroke-width="2.6" stroke-linecap="round"><path d="M26 104 L7 99"/><path d="M26 110 L7 113"/><path d="M94 104 L113 99"/><path d="M94 110 L113 113"/></g>'
+'<circle cx="19" cy="68" r="3" fill="#9AA6C4" stroke="#16213E" stroke-width="1.5"/><circle cx="101" cy="68" r="3" fill="#9AA6C4" stroke="#16213E" stroke-width="1.5"/>'
+'<rect x="38" y="117" width="44" height="9" rx="4.5" fill="'+(NAVIDAD?'#D62828':'#E85D04')+'" stroke="#16213E" stroke-width="2.5"/><circle cx="60" cy="130" r="5.5" fill="#FFC857" stroke="#16213E" stroke-width="2.5"/>'
+HAT+'</svg>';
btn.classList.add('cb-cat');btn.innerHTML=CATSVG+'<span class="cb-pill">¿Dudas?</span>';btn.setAttribute('aria-label','Abrir el asistente de preguntas');
btn.setAttribute('aria-expanded','false');
var panel=document.createElement('div');panel.className='cb-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Asistente de preguntas');
panel.innerHTML='<div class="cb-head"><div>'+'🐱 Asistente de Benjamín y Diego<small>Respuestas sobre nuestras páginas web</small></div><button class="cb-x" type="button" aria-label="Cerrar">×</button></div><div class="cb-msgs"></div><div class="cb-q"></div><form class="cb-form"><input type="text" placeholder="Escribe tu duda…" aria-label="Tu duda" maxlength="200" autocomplete="off"><button type="submit">Enviar</button></form>';
document.body.appendChild(btn);document.body.appendChild(panel);
var msgs=panel.querySelector('.cb-msgs'),q=panel.querySelector('.cb-q'),form=panel.querySelector('form'),inp=panel.querySelector('input');
function add(cls,html,isText){var d=document.createElement('div');d.className='cb-m '+cls;if(isText)d.textContent=html;else d.innerHTML=html;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;}
function ask(t){t=t.trim();if(!t)return;add('me',t,true);setTimeout(function(){add('bot',reply(t));},250);}
SUG.forEach(function(s){var b=document.createElement('button');b.type='button';b.textContent=s;b.onclick=function(){ask(s);};q.appendChild(b);});
var opened=false;
function toggle(){var o=!panel.classList.contains('open');panel.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);
  if(o&&!opened){opened=true;add('bot',(NAVIDAD?'¡Miau! Felices fiestas 🎄 ':'')+'Hola, soy el asistente de Benjamín y Diego. Pregúntame sobre precios, plazos, pagos, dominio y hosting de nuestras páginas web.');}
  if(o)inp.focus();}
var bub=null;
if(NAVIDAD){setTimeout(function(){if(panel.classList.contains('open'))return;bub=document.createElement('div');bub.className='cb-bub';bub.textContent='¡Miau! ¿Tienes dudas? 🎄';document.body.appendChild(bub);setTimeout(function(){if(bub){bub.remove();bub=null;}},9000);},2500);}
function hideBub(){if(bub){bub.remove();bub=null;}}
btn.addEventListener('click',hideBub);
btn.onclick=toggle;panel.querySelector('.cb-x').onclick=toggle;
form.onsubmit=function(e){e.preventDefault();ask(inp.value);inp.value='';};
})();
