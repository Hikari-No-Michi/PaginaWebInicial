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
  bar.innerHTML='🎄 <b>Felices fiestas</b> de parte de Benjamín y Diego 🎁';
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
 {k:['precio','cuesta','cuanto','valor','costo','tarifa','cotiz','presupuesto','barato'],a:'Tenemos 3 modalidades:<br>• <b>Catálogo y cotización</b>: desde $60.000<br>• <b>Agenda de horas online</b>: desde $150.000<br>• <b>Con panel propio</b>: desde $250.000<br>El precio final depende de lo que necesites y cotizamos sin compromiso. Mira el detalle en <a href="servicios.html">Servicios</a>.'},
 {k:['catalogo','productos','vender','tienda','vitrina'],a:'El plan <b>Catálogo y cotización</b> (desde $60.000) muestra tus productos con fotos y precios, y tus clientes piden cotización por WhatsApp o correo. Lo entregamos en 1 a 2 semanas y los cambios de contenido los hacemos nosotros.'},
 {k:['agenda','reserva','hora','horas','citas','turno','agendar','reservar'],a:'El plan <b>Agenda de horas online</b> (desde $150.000) deja que tus clientes reserven servicio, día y hora en 3 pasos. Las horas ocupadas se bloquean solas y se guardan las reservas y clientes en una base de datos. Entrega en 3 a 4 semanas.'},
 {k:['panel','administrar','administrador','editar','cambiar','modificar','actualizar','usuario','clave'],a:'Con el plan <b>Con panel propio</b> (desde $250.000) entras con tu usuario y clave y editas productos, precios, fotos y cotizaciones sin depender de nadie. Incluye capacitación. En los otros planes, los cambios los hacemos nosotros.'},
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
var btn=document.createElement('button');btn.className='cb-btn';btn.type='button';if(NAVIDAD){btn.classList.add('cb-xmas');btn.innerHTML='<span class="cb-santa" aria-hidden="true">🎅</span><span class="cb-lbl">¿Dudas?<small>Pregúntame aquí</small></span>';}else{btn.textContent='💬 ¿Dudas?';}btn.setAttribute('aria-expanded','false');
var panel=document.createElement('div');panel.className='cb-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Asistente de preguntas');
panel.innerHTML='<div class="cb-head"><div>'+(NAVIDAD?'🎅 ':'')+'Asistente de Benjamín y Diego<small>Respuestas sobre nuestras páginas web</small></div><button class="cb-x" type="button" aria-label="Cerrar">×</button></div><div class="cb-msgs"></div><div class="cb-q"></div><form class="cb-form"><input type="text" placeholder="Escribe tu duda…" aria-label="Tu duda" maxlength="200" autocomplete="off"><button type="submit">Enviar</button></form>';
document.body.appendChild(btn);document.body.appendChild(panel);
var msgs=panel.querySelector('.cb-msgs'),q=panel.querySelector('.cb-q'),form=panel.querySelector('form'),inp=panel.querySelector('input');
function add(cls,html,isText){var d=document.createElement('div');d.className='cb-m '+cls;if(isText)d.textContent=html;else d.innerHTML=html;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;}
function ask(t){t=t.trim();if(!t)return;add('me',t,true);setTimeout(function(){add('bot',reply(t));},250);}
SUG.forEach(function(s){var b=document.createElement('button');b.type='button';b.textContent=s;b.onclick=function(){ask(s);};q.appendChild(b);});
var opened=false;
function toggle(){var o=!panel.classList.contains('open');panel.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);
  if(o&&!opened){opened=true;add('bot',(NAVIDAD?'¡Jo, jo, jo! Felices fiestas 🎄 ':'')+'Hola, soy el asistente de Benjamín y Diego. Pregúntame sobre precios, plazos, pagos, dominio y hosting de nuestras páginas web.');}
  if(o)inp.focus();}
var bub=null;
if(NAVIDAD){setTimeout(function(){if(panel.classList.contains('open'))return;bub=document.createElement('div');bub.className='cb-bub';bub.textContent='¡Jo, jo, jo! ¿Tienes dudas? 🎄';document.body.appendChild(bub);setTimeout(function(){if(bub){bub.remove();bub=null;}},9000);},2500);}
function hideBub(){if(bub){bub.remove();bub=null;}}
btn.addEventListener('click',hideBub);
btn.onclick=toggle;panel.querySelector('.cb-x').onclick=toggle;
form.onsubmit=function(e){e.preventDefault();ask(inp.value);inp.value='';};
})();
