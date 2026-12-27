/* SUMI+ en el panel de SUMAMOS (EOEP General Cehegín) · capa añadida 26-12-2026.
   1) Salta por el camino de parada en parada, con el objeto de cada bloque.
   2) Espera al final del camino con Mi tutoría: Suma y sigue.
   3) Botón «¿Dudas? Pregúntame» con preguntas frecuentes en español y árabe.
   4) En móvil y tableta, saludo bajo el camino.
   No usa IA, no guarda datos personales: solo recuerda en este navegador si ya saludó. */
(function(){
"use strict";
var me=document.currentScript, BASE=new URL(".", me && me.src || location.href).href, VER=(me&&me.src.split("?")[1])?"?"+me.src.split("?")[1]:"";
var SOLO=document.documentElement.getAttribute("data-solo");
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var img=function(n){return BASE+n+".webp"+VER};
var CUAD=(SOLO?"../":"")+"CUADERNO/cuaderno-tutor.html";
var MAIL="30700119@murciaeduca.es";
var TXT=[
 {t:"Acogida",d:"Período de adaptación, Jornadas de Puertas Abiertas y llegada de alumnado durante el curso."},
 {t:"Cada día cuenta",d:"Asistencia y prevención del absentismo, de la mano de las familias."},
 {t:"DETECTA",d:"Detección precoz de dificultades en lenguaje, lectura y matemáticas, y su seguimiento."},
 {t:"Raíces del desarrollo",d:"Programas de lenguaje oral, psicomotricidad, emociones y autonomía."},
 {t:"Cambio de etapa",d:"Paso de Infantil a Primaria: traspaso de información, entrevistas y acogida."},
 {t:"Camino a la inclusión",d:"Aula accesible, DUA y respuesta al alumnado con necesidades."}
];
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function hablar(texto,lang){if(!("speechSynthesis" in window))return;speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(texto);u.lang=lang||"es-ES";u.rate=.95;speechSynthesis.speak(u)}
var VOZ=true,AU=null,AUB=null;
/* voz de SUMI+ (Brisa: Supertonic F3, tono 1,27) grabada en sumi/voz/; en árabe, voz del dispositivo */
function para(){if(AU){AU.pause();AU=null}if("speechSynthesis" in window)speechSynthesis.cancel();if(AUB){AUB.textContent=AUB.getAttribute("data-l")||"Escuchar";AUB.setAttribute("aria-pressed","false");AUB=null}if(Y)Y.classList.remove("habla")}
function suena(clave,btn,texto,lang){var mismo=AUB===btn;para();if(mismo)return;
  AUB=btn;btn.setAttribute("data-l",btn.textContent);btn.textContent=lang==="ar-SA"?"إيقاف":"Parar";btn.setAttribute("aria-pressed","true");if(Y&&!lang)Y.classList.add("habla");
  var fin=function(){if(AUB===btn)para()};
  if(lang||!clave){if(!("speechSynthesis" in window)){fin();return}var u=new SpeechSynthesisUtterance(texto);u.lang=lang||"es-ES";u.rate=.95;u.onend=fin;speechSynthesis.speak(u);return}
  AU=new Audio(BASE+"voz/"+clave+".mp3"+VER);AU.onended=fin;AU.play().catch(function(){AU=null;var u=("speechSynthesis" in window)&&new SpeechSynthesisUtterance(texto);if(u){u.lang="es-ES";u.onend=fin;speechSynthesis.speak(u)}else fin()});}
function css(){if(document.getElementById("smi-css"))return;var l=el("link");l.id="smi-css";l.rel="stylesheet";l.href=BASE+"sumi.css"+VER;document.head.appendChild(l)}
css();
/* precarga discreta de las poses */
function precarga(){["salta","saluda","cuaderno","b1","b2","b3","b4","b5","b6","cara"].forEach(function(n){var i=new Image();i.src=img(n)})}
if("requestIdleCallback" in window)requestIdleCallback(precarga,{timeout:3000});else setTimeout(precarga,1500);

/* =============== 1 y 2 · SUMI+ en el camino (ordenador) =============== */
var GRANDE=window.matchMedia("(min-width: 900px) and (hover: hover)");
var road,stopsBox,L,X,Y,IM,SH,B,pos=-1,cola=[],andando=false,ocultaT=0,obs;
function paradas(){return stopsBox?[].slice.call(stopsBox.children):[]}
function esInicio(){return !!(stopsBox&&stopsBox.querySelector("[data-pick]"))}
function cx(i){var s=paradas()[i];if(!s||!road)return 0;var c=s.querySelector(".c")||s,r=c.getBoundingClientRect(),q=road.getBoundingClientRect();return r.left-q.left+r.width/2}
function topC(i){var s=paradas()[i];if(!s)return 0;var c=s.querySelector(".c")||s;return c.getBoundingClientRect().top-road.getBoundingClientRect().top}
function tam(){var c=road&&road.querySelector(".v8-st .c");var w=c?c.getBoundingClientRect().width:60;return Math.round(Math.max(96,Math.min(160,w*2.35)))}
function montar(){
  road=document.querySelector(".v8-road");stopsBox=document.getElementById("v8Stops");
  if(!road||!stopsBox||SOLO)return false;
  L=el("div","smi-l");L.setAttribute("aria-hidden","true");
  X=el("div","smi-x");SH=el("div","smi-sh");Y=el("div","smi-y bota");IM=el("img");IM.alt="";IM.decoding="async";IM.src=img("cuaderno");
  Y.appendChild(IM);X.appendChild(SH);X.appendChild(Y);L.appendChild(X);road.appendChild(L);
  B=el("div","smi-b");B.hidden=true;B.setAttribute("role","status");B.setAttribute("aria-live","polite");road.appendChild(B);
  B.addEventListener("mouseenter",function(){clearTimeout(ocultaT)});
  B.addEventListener("mouseleave",programaOculta);
  B.addEventListener("click",clicBocadillo);
  road.addEventListener("mouseover",function(e){var s=e.target.closest&&e.target.closest(".v8-st");if(s&&stopsBox.contains(s))ir(paradas().indexOf(s))});
  road.addEventListener("mouseleave",programaOculta);
  stopsBox.addEventListener("focusin",function(e){var s=e.target.closest(".v8-st");if(s)ir(paradas().indexOf(s))});
  window.addEventListener("resize",function(){if(pos>=0)colocar(pos,true)});
  obs=new MutationObserver(estado);obs.observe(stopsBox,{childList:true});
  estado();return true;
}
function estado(){
  var ok=GRANDE.matches&&esInicio();
  L.style.display=ok?"":"none";if(!ok){B.hidden=true;return}
  var n=paradas().length-1;pos=-1;cola=[];andando=false;
  Y.style.setProperty("--smi-w",tam()+"px");
  colocar(n,true);pos=n;pose(n);
  if(!store.get("smi-hola")){setTimeout(function(){if(pos===n&&B.hidden)hola()},700)}
}
function colocar(i,ya){
  var w=tam();Y.style.setProperty("--smi-w",w+"px");
  var x=cx(i),y=topC(i)-Math.round(w*.03);
  X.style.transition=ya||RM?"none":"transform var(--smi-t,280ms) linear";
  X.style.transform="translate("+x+"px,"+y+"px)";
  Y.style.bottom=Math.round(-w*.14)+"px";
}
function pose(i){var n=paradas().length-1;IM.src=img(i===n?"cuaderno":(i>=1&&i<=6?"b"+i:"saluda"));
  paradas().forEach(function(s,k){s.classList.toggle("smi-on",k===i&&i>0)})}
function ir(i){
  if(i<0||!esInicio()||!GRANDE.matches)return;clearTimeout(ocultaT);
  if(i===pos&&!andando){if(!(AUB&&B.contains(AUB)))bocadillo(i);return}
  if(AUB&&B.contains(AUB))para();
  cola=[];var desde=pos<0?i:pos;
  var paso=i>desde?1:-1;for(var k=desde+paso;paso>0?k<=i:k>=i;k+=paso)cola.push(k);
  if(!cola.length){bocadillo(i);return}
  B.hidden=true;if(!andando)siguiente();
}
function siguiente(){
  if(!cola.length){andando=false;Y.classList.add("bota");pose(pos);bocadillo(pos);return}
  andando=true;var k=cola.shift(),t=cola.length>2?170:260;
  if(RM){if(cola.length)k=cola.pop();cola=[];colocar(k,true);pos=k;siguiente();return}
  Y.classList.remove("bota");Y.style.setProperty("--smi-t",t+"ms");X.style.setProperty("--smi-t",t+"ms");
  IM.src=img("salta");Y.classList.remove("salto");void Y.offsetWidth;Y.classList.add("salto");
  colocar(k,false);pos=k;setTimeout(function(){Y.classList.remove("salto");siguiente()},t);
}
function anclar(i){
  var w=tam(),x=cx(i),rw=road.getBoundingClientRect().width,bw=Math.min(400,window.innerWidth*.44);
  var der=x+w*.45+bw<rw+40;
  B.className="smi-b "+(der?"der":"izq");
  B.style.left=(der?x+w*.42:x-w*.42-bw)+"px";
  B.style.bottom=(road.getBoundingClientRect().height-topC(i)+16)+"px";
}
function bocadillo(i){
  var ps=paradas(),n=ps.length-1,s=ps[i],h="";
  if(i===n){h='<p class="smi-t">¡Final del camino: Mi tutoría · Suma y sigue!</p><p class="smi-p">Tu clase, el PAP y los exámenes adaptados, trimestre a trimestre.</p><div class="smi-bt"><a class="pri" href="'+CUAD+'">Abrir el cuaderno ›</a>'+(VOZ?'<button type="button" data-smi-voz="tutoria" aria-pressed="false">Escuchar</button>':'')+'</div>'}
  else if(i===0){h='<p class="smi-t">Escuela, familia y EOEP</p><p class="smi-p">Aquí empieza el camino de SUMAMOS: juntos para prevenir, acompañar y crecer.</p><div class="smi-bt"><button type="button" class="pri" data-v8qx>¿Qué es SUMAMOS?</button>'+(VOZ?'<button type="button" data-smi-voz="inicio" aria-pressed="false">Escuchar</button>':'')+'</div>'}
  else{var id=s&&s.getAttribute("data-pick"),x=TXT[i-1]||{t:"",d:""};
    h='<p class="smi-t">'+i+' · '+x.t+'</p><p class="smi-p">'+x.d+'</p><div class="smi-bt">'+(id?'<button type="button" class="pri" data-go="docentes/'+id+'">Docentes ›</button><button type="button" data-go="familias/'+id+'">Familias ›</button>':'')+(VOZ?'<button type="button" data-smi-voz="b'+i+'" aria-pressed="false">Escuchar</button>':'')+'</div>'}
  B.innerHTML='<button type="button" class="smi-x0" data-smi-cerrar aria-label="Cerrar">×</button>'+h;
  anclar(i);B.hidden=false;encaja();
}
function hola(){
  var n=paradas().length-1;
  B.innerHTML='<button type="button" class="smi-x0" data-smi-cerrar aria-label="Cerrar">×</button><p class="smi-t">¡Hola! Soy SUMI+</p><p class="smi-p">Pasa por el camino y salto contigo de bloque en bloque.</p><div class="smi-bt"><button type="button" class="pri" data-v8qx>¿Qué es SUMAMOS?</button>'+(VOZ?'<button type="button" data-smi-voz="hola" aria-pressed="false">Escuchar</button>':'')+'</div>';
  anclar(n);B.hidden=false;encaja();IM.src=img("saluda");
}
function encaja(){var h=document.querySelector(".v8-hero");if(!h)return;var t=B.getBoundingClientRect().top-h.getBoundingClientRect().top-6;if(t<0)B.style.bottom=(parseFloat(B.style.bottom)+t)+"px"}
function programaOculta(){clearTimeout(ocultaT);ocultaT=setTimeout(function(){if(B.contains(document.activeElement)||(AUB&&B.contains(AUB)))return;B.hidden=true},2600)}
function clicBocadillo(e){
  if(e.target.closest("[data-smi-cerrar]")){para();B.hidden=true;store.set("smi-hola","1");pose(pos);return}
  var vb=e.target.closest("[data-smi-voz]");if(vb){var t=[].slice.call(B.querySelectorAll(".smi-t,.smi-p")).map(function(p){return p.textContent}).join(". ");suena(vb.getAttribute("data-smi-voz"),vb,t);return}
  if(e.target.closest("[data-v8qx],[data-go],a"))store.set("smi-hola","1");
}

/* =============== 4 · móvil y tableta: saludo bajo el camino =============== */
function tarjeta(){
  var old=document.querySelector(".smi-card");
  if(old&&(GRANDE.matches||(!SOLO&&!esInicio())))old.remove();
  if(GRANDE.matches||store.get("smi-hola")||document.querySelector(".smi-card"))return;
  if(!SOLO&&!esInicio())return;
  var c=el("div","smi-card");c.setAttribute("role","status");
  c.innerHTML='<p class="smi-t">¡Hola! Soy SUMI+</p><p class="smi-p">'+(SOLO?"Si tienes dudas, pulsa mi botón. También en árabe.":"Toca un bloque del camino para elegir docentes o familias. Si tienes dudas, pulsa mi botón.")+'</p><button type="button" class="smi-x0" aria-label="Cerrar">×</button>';
  var fuera=function(){store.set("smi-hola","1");c.remove()};
  c.querySelector(".smi-x0").onclick=fuera;
  document.body.appendChild(c);
  if(FAB)FAB.addEventListener("click",fuera,{once:true});
  setTimeout(function(){if(c.isConnected)fuera()},9000);
}

/* =============== 3 · ¿Dudas? Pregúntame =============== */
var Q=[
 {c:"#48C5C7",q:"¿Qué es SUMAMOS?",qa:"ما هو مشروع سوماموس؟",
  a:"Es un proyecto del EOEP General Cehegín con los centros del Noroeste de Murcia. Escuela, familia y equipo de orientación trabajamos juntos en Infantil y Primaria para prevenir, acompañar y crecer.",
  aa:"هو مشروع من فريق التوجيه العام في سيهيخين مع مدارس شمال غرب مورسيا. المدرسة والأسرة وفريق التوجيه يعملون معًا في مرحلتي الروضة والابتدائي للوقاية والمرافقة والنمو.",
  b:'<button type="button" class="pri" data-v8qx>Ver más</button>'},
 {c:"#F4BE1A",q:"Soy docente: ¿por dónde empiezo?",doc:1,
  a:"Entra en DOCENTES y elige un bloque del camino. Cada bloque tiene guías, protocolos, programas y registros listos para usar. Si eres tutor o tutora, abre Mi tutoría: Suma y sigue.",
  b:'<button type="button" class="pri" data-go="docentes">Entrar en Docentes ›</button><a href="'+CUAD+'">Mi tutoría ›</a>'},
 {c:"#D9822B",q:"Soy familia: ¿qué puedo encontrar?",qa:"أنا من الأسرة: ماذا أجد هنا؟",
  a:"En FAMILIAS tienes guías fáciles, hojas para casa e infografías. Muchas están también en árabe.",
  aa:"في قسم الأسر تجدون أدلة سهلة وأوراقًا للبيت ورسومًا توضيحية، وكثير منها باللغة العربية أيضًا.",
  b:SOLO?'':'<button type="button" class="pri" data-go="familias">Entrar en Familias ›</button>'},
 {c:"#3D7CC9",q:"¿Cómo uso Mi tutoría?",doc:1,
  a:"Es el cuaderno del tutor y la tutora. Organiza el curso mes a mes con los seis bloques: tu clase, el PAP y las pruebas y exámenes adaptados. Funciona en tu navegador y los datos del alumnado se quedan en tu equipo.",
  b:'<a class="pri" href="'+CUAD+'">Abrir el cuaderno ›</a>'},
 {c:"#7563B0",q:"Busco un material concreto",qa:"أبحث عن مادة معينة",
  a:"Usa el buscador: escribe una palabra como entrevista, faltas, PAP o lectura.",
  aa:"استعملوا محرك البحث واكتبوا كلمة مثل: مقابلة، غياب، قراءة.",
  b:'<button type="button" class="pri" data-smi-busca>Abrir el buscador</button>'},
 {c:"#C24A5E",q:"Contactar con el EOEP",qa:"التواصل مع فريق التوجيه",
  a:"Escríbenos a "+MAIL+". Si eres familia, también puedes hablar con el tutor o la tutora de tu hijo o hija.",
  aa:"اكتبوا لنا على "+MAIL+". ويمكن للأسر أيضًا التحدث مع معلم أو معلمة القسم.",
  b:'<a class="pri" href="mailto:'+MAIL+'">Escribir un correo</a>'}
];
var FAB,PAN,AR=false;
/* el árabe solo en la zona de familias: nunca en docentes */
function zonaDoc(){return !SOLO&&/^#docentes/.test(location.hash)}
function arPanel(){try{return localStorage.getItem("sumamos-panel-ar")==="1"}catch(e){return false}}
function ayuda(){
  if(document.querySelector(".smi-fab"))return;
  FAB=el("button","smi-fab");FAB.type="button";FAB.setAttribute("aria-expanded","false");FAB.setAttribute("aria-controls","smi-pan");
  FAB.innerHTML='<span class="smi-fb"><img src="'+img("reposo")+'" alt=""></span><span class="smi-fl">¿Dudas? Pregúntame<small>Soy SUMI+, te ayudo</small></span>';
  /* SUMI+ de cuerpo entero: se balancea y saluda cada pocos segundos */
  var fi=FAB.querySelector(".smi-fb img");
  if(!RM)setInterval(function(){if(document.hidden||!PAN.hidden)return;fi.src=img("saluda");setTimeout(function(){fi.src=img("reposo")},1600)},7000);
  PAN=el("div","smi-pan");PAN.id="smi-pan";PAN.hidden=true;PAN.setAttribute("role","dialog");PAN.setAttribute("aria-labelledby","smi-pt");
  document.body.appendChild(PAN);document.body.appendChild(FAB);
  pintar();
  window.addEventListener("hashchange",function(){var antes=AR;if(zonaDoc())AR=false;else if(/^#familias/.test(location.hash)&&arPanel())AR=true;pintar();if(antes!==AR)para()});
  FAB.onclick=function(){abre(PAN.hidden)};
  PAN.addEventListener("click",function(e){
    var q=e.target.closest(".smi-q");
    if(q){var a=document.getElementById(q.getAttribute("aria-controls")),ab=q.getAttribute("aria-expanded")!=="true";q.setAttribute("aria-expanded",ab?"true":"false");a.hidden=!ab;return}
    if(e.target.closest("[data-smi-cierra]")){abre(false);return}
    if(e.target.closest("[data-smi-ar]")){para();AR=!AR;pintar();var f=PAN.querySelector("[data-smi-ar]");if(f)f.focus();return}
    var v=e.target.closest("[data-smi-voz]");if(v){var qi=+v.getAttribute("data-smi-voz"),x=Q[qi];suena(AR?null:"q"+qi,v,AR?x.aa:x.a,AR?"ar-SA":null);return}
    if(e.target.closest("[data-smi-busca]")){abre(false);var s=document.querySelector("[data-smq]");if(s)s.click();return}
    if(e.target.closest("[data-v8qx],[data-go],a"))abre(false);
  });
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&PAN&&!PAN.hidden){abre(false);FAB.focus()}});
}
function abre(si){para();PAN.hidden=!si;FAB.setAttribute("aria-expanded",si?"true":"false");if(si){var b=PAN.querySelector(".smi-q");if(b)b.focus()}else if("speechSynthesis" in window)speechSynthesis.cancel()}
function pintar(){
  if(zonaDoc())AR=false;
  /* el árabe es solo para familias: en árabe no salen las preguntas de docentes */
  var lista=Q.filter(function(x){return !((SOLO||AR)&&x.doc)});
  var busca=!!document.querySelector("[data-smq]");
  PAN.setAttribute("dir",AR?"rtl":"ltr");PAN.setAttribute("lang",AR?"ar":"es");
  PAN.innerHTML='<div class="smi-ph"><img src="'+img("saluda")+'" alt=""><div class="smi-tx"><h2 id="smi-pt">'+(AR?"مرحبًا، أنا سومي+":"Hola, soy SUMI+")+'</h2><p>'+(AR?"للأسر · كيف أساعدكم؟":"¿En qué te ayudo?")+'</p></div>'+(zonaDoc()?'':'<button type="button" data-smi-ar lang="'+(AR?"es":"ar")+'">'+(AR?"Español":"العربية")+'</button>')+'<button type="button" data-smi-cierra aria-label="'+(AR?"إغلاق":"Cerrar")+'">×</button></div><ul>'+
   lista.map(function(x){var i=Q.indexOf(x);var bt=(x.b&&!(x.b.indexOf("data-smi-busca")>0&&!busca))?x.b:"";if(i===4&&!busca)return "";
     return '<li style="--c:'+x.c+'"><button type="button" class="smi-q" aria-expanded="false" aria-controls="smi-a'+i+'">'+(AR?x.qa:x.q)+'</button><div class="smi-a" id="smi-a'+i+'" hidden><p>'+(AR?x.aa:x.a)+'</p><div class="smi-bt" dir="ltr" lang="es">'+bt+((!AR||"speechSynthesis" in window)?'<button type="button" data-smi-voz="'+i+'" aria-pressed="false">'+(AR?"استمع":"Escuchar")+'</button>':'')+'</div></div></li>'}).join("")+
   '</ul><p class="smi-pf">'+(AR?"إجابات قصيرة. لا يحفظ أي بيانات.":"Respuestas cortas. SUMI+ no guarda ningún dato.")+'</p>';
}

function arranque(){
  ayuda();
  var ok=montar();
  tarjeta();
  if(GRANDE.addEventListener)GRANDE.addEventListener("change",function(){if(ok)estado();tarjeta()});
  if(stopsBox)new MutationObserver(tarjeta).observe(stopsBox,{childList:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(arranque,0)});else setTimeout(arranque,0);
})();
