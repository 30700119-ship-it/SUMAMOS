/* SUMAMOS · contador anónimo de visitas y descargas (GoatCounter). 23-12-2026
   Envía solo: qué material se abre y qué archivo se descarga. Sin cookies.
   NUNCA envía datos escritos en formularios, nombres de archivos generados, ni la parte ? o # de la dirección. */
(function(){
"use strict";
var CUENTA="sumamos-eoep";                       /* nombre de la cuenta de GoatCounter; vacío = no cuenta nada */
try{
 if(!CUENTA||window.__sumamosContador)return;window.__sumamosContador=1;
 if(location.hostname!=="30700119-ship-it.github.io")return;   /* copias descargadas o en otras webs: nada */
 if(window.top!==window.self||navigator.webdriver)return;
 var q=location.search,ls=null;try{ls=window.localStorage}catch(e){}
 /* equipos del EOEP: abrir una vez el panel con ?nocontar=1 (y ?nocontar=0 para volver a contar) */
 if(ls){if(/[?&]nocontar=1/.test(q))ls.setItem("sumamos-nocontar","1");if(/[?&]nocontar=0/.test(q))ls.removeItem("sumamos-nocontar");
  if(ls.getItem("sumamos-nocontar"))return}
 var RAIZ="/SUMAMOS/";
 function corto(p){p=decodeURIComponent(p);if(p.indexOf(RAIZ)===0)p=p.slice(RAIZ.length);return p.replace(/(^|\/)index\.html$/,"$1").replace(/\.html$/,"")}
 var YO=corto(location.pathname),NOM=YO===""?"panel-centros":YO==="familias/"?"panel-familias":YO;
 var TIT=(document.title||NOM).slice(0,120);
 function envia(p,t,ev){try{var i=new Image();i.referrerPolicy="no-referrer";
  i.src="https://"+CUENTA+".goatcounter.com/count?p="+encodeURIComponent(p)+"&t="+encodeURIComponent(t)+(ev?"&e=true":"")+"&rnd="+Math.random().toString(36).slice(2,8)}catch(e){}}
 function visita(){envia("/"+NOM,TIT)}
 if(document.visibilityState==="hidden"&&document.prerendering)document.addEventListener("prerenderingchange",visita,{once:true});else visita();
 var EXT=/\.(pdf|docx?|xlsx?|pptx?|zip)$/i,ult="",cuando=0;
 function evento(p,t){var n=Date.now();if(p===ult&&n-cuando<1500)return;ult=p;cuando=n;envia(p,t,true)}
 function mira(href,nombre){
  var u;try{u=new URL(href,location.href)}catch(e){return}
  if(u.origin===location.origin&&u.protocol!=="blob:"&&EXT.test(u.pathname)){var c=corto(u.pathname);evento("descarga · "+c,"Descarga: "+c.split("/").pop());return}
  if(u.protocol==="blob:"||u.protocol==="data:"){var x=(EXT.exec(nombre||"")||[])[1];evento("generado · "+NOM+(x?" · "+x.toLowerCase():""),"Documento creado en: "+TIT)}
 }
 function clic(e){if(e.type==="auxclick"&&e.button!==1)return;var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(a)mira(a.href,a.getAttribute("download"))}
 document.addEventListener("click",clic,true);document.addEventListener("auxclick",clic,true);
 var K=HTMLAnchorElement.prototype.click;
 HTMLAnchorElement.prototype.click=function(){try{if(!this.isConnected&&this.href)mira(this.href,this.getAttribute("download"))}catch(e){}return K.apply(this,arguments)};
 var O=window.open;window.open=function(u){try{if(u)mira(String(u))}catch(e){}return O.apply(window,arguments)};
 window.addEventListener("beforeprint",function(){evento("impreso · "+NOM,"Impreso o guardado en PDF: "+TIT)});
}catch(e){}
})();
