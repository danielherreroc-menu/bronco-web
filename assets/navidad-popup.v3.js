/* Aviso de temporada: "Arma tu mesa de Navidad". Lo carga functions/_middleware.js en lugar del pop-up del club hasta el 7 de enero de 2027.
   Sale al entrar (1.5 s), centrado, en todas las paginas menos /navidad/, el cotizador y las paginas de resenas.
   Si lo cierran no vuelve en 24 h; si tocan el boton, no vuelve en 7 dias. Hasta el 31 de diciembre invita al cotizador; despues, a /navidad/.
   Para verlo sin esperar: #ghn-preview */
(function(){var C={"id": "br", "accent": "#c4161c", "hdr": "#d7282f", "ink": "#fffaf0", "font": "https://fonts.googleapis.com/css2?family=Rye&family=Barlow+Condensed:wght@700&display=swap", "fs": "system-ui,-apple-system,'Segoe UI',sans-serif", "sf": "700 30px 'Barlow Condensed','Arial Narrow',sans-serif", "tf": "400 40px Rye,Georgia,serif", "skip": ["/navidad", "/arma-tu-navidad", "/opina"], "arma": {"label": "Arma tu mesa de Navidad", "s": "ARMA TU", "t": "mesa de Navidad", "p": "Dinos cuántos son, escoge tus combos y extras, y te armamos la cotización al instante. Después la mandas a Bronco por WhatsApp.", "k": ["Combos para 4", "Menús de los Reyes Magos", "Extras para la mesa"], "cta": "Armar mi mesa", "href": "/arma-tu-navidad/", "alt": "Ver combos y precios", "altHref": "/navidad/#navidad", "f": "Para retirar en Bronco · Hasta el 31 de diciembre"}, "after": {"label": "Temporada en Bronco", "s": "TEMPORADA EN", "t": "Bronco", "p": "La Bandeja de Verano y todo lo de la temporada, en un solo lugar.", "cta": "Ver todo", "href": "/navidad/", "f": "Encarga por WhatsApp o al 221-3444"}};
var P=location.pathname||"/";
for(var i=0;i<C.skip.length;i++){if(P.indexOf(C.skip[i])===0)return}
var KEY="ghnav2_"+C.id,force=location.hash==="#ghn-preview";
try{var v=JSON.parse(localStorage.getItem(KEY)||"null");if(!force&&v&&Date.now()<v)return}catch(e){}
var arma=Date.now()<Date.UTC(2027,0,1,5),shown=false;
function hold(ms){try{localStorage.setItem(KEY,JSON.stringify(Date.now()+ms))}catch(e){}}
function ev(n){try{if(window.gtag)gtag("event",n,{site:C.id});if(window.fbq&&n==="navidad_popup_click")fbq("trackCustom","ArmaTuMesaClick")}catch(e){}}
function show(){if(shown||!document.body)return;shown=true;
if(C.font){var l=document.createElement("link");l.rel="stylesheet";l.href=C.font;document.head.appendChild(l)}
var A=C.accent,H=C.hdr,I=C.ink;
var css=".ghm,.ghm :where(:not(svg,path,circle)){all:unset;box-sizing:border-box}"+
".ghm{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:max(16px,env(safe-area-inset-top,0px)) max(16px,env(safe-area-inset-right,0px)) max(16px,env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));background:rgba(8,14,20,.62);font:16px/1.45 "+C.fs+";color:#1d2328;-webkit-font-smoothing:antialiased;animation:ghmF .25s ease-out}"+
".ghm .c{display:block;position:relative;outline:none;width:100%;max-width:440px;max-height:100%;overflow:auto;background:#fffdf8;border-radius:22px;box-shadow:0 30px 70px -20px rgba(0,0,0,.6);animation:ghmU .35s cubic-bezier(.2,.8,.2,1)}"+
".ghm .h{display:block;position:relative;background:"+H+";color:"+I+";padding:44px 26px 24px;overflow:hidden}"+
".ghm svg{display:block;position:absolute;left:0;right:0;top:0;width:100%;height:30px}"+
".ghm .s{display:block;font:"+C.sf+";line-height:1;margin:0 0 2px}"+
".ghm .t{display:block;font:"+C.tf+";line-height:.98;letter-spacing:.01em}"+
".ghm .b{display:block;padding:20px 26px 24px}"+
".ghm .p{display:block;font-size:16px;line-height:1.5;color:#2c343a;margin:0 0 14px}"+
".ghm .k{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 18px}"+
".ghm .k span{display:inline-block;background:#f3eee4;border-radius:999px;padding:5px 11px;font-size:13px;font-weight:700;color:#3a434a}"+
".ghm a{display:flex;align-items:center;justify-content:center;min-height:52px;border-radius:14px;font-weight:800;font-size:17px;text-align:center;cursor:pointer;padding:8px 16px}"+
".ghm a.go{background:"+A+";color:#fff}"+
".ghm a.go:hover{filter:brightness(1.08)}"+
".ghm a.alt{margin-top:10px;min-height:44px;font-weight:700;font-size:15px;color:"+A+";text-decoration:underline;text-underline-offset:3px}"+
".ghm .f{display:block;margin-top:12px;font-size:13px;color:#6a7177;text-align:center}"+
".ghm button{display:grid;place-items:center;position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:50%;background:rgba(0,0,0,.28);color:#fff;font:400 26px/1 system-ui,sans-serif;cursor:pointer;z-index:2}"+
".ghm button:focus-visible,.ghm a:focus-visible{outline:3px solid "+A+";outline-offset:2px}"+
"@media (max-width:480px){.ghm{align-items:flex-end;padding-bottom:max(12px,env(safe-area-inset-bottom,0px))}.ghm .h{padding:40px 22px 20px}.ghm .b{padding:18px 22px 20px}}"+
"@media (max-height:640px){.ghm{align-items:center}.ghm .h{padding:34px 20px 14px}.ghm .s{font-size:24px}.ghm .t{font-size:32px}.ghm .b{padding:14px 20px 16px}.ghm .p{font-size:15px;margin-bottom:12px}.ghm .k{display:none}.ghm a.alt{margin-top:4px}.ghm .f{margin-top:6px}}"+
"@keyframes ghmF{from{opacity:0}}@keyframes ghmU{from{transform:translateY(28px);opacity:0}}"+
"@media (prefers-reduced-motion:reduce){.ghm,.ghm .c{animation:none}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var dots="",cols=["#f2c14e","#ffffff","#7fd1b9","#f28c6f","#ffe8a3"];for(var j=0;j<14;j++){var x=18+j*(1164/13);dots+="<circle cx=\""+x.toFixed(0)+"\" cy=\""+(j%2?17:12)+"\" r=\"6\" fill=\""+cols[j%5]+"\"/>"}
var T=arma?C.arma:C.after;
var el=document.createElement("div");el.className="ghm";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label",T.label);
el.innerHTML="<div class=\"c\" tabindex=\"-1\"><div class=\"h\"><svg viewBox=\"0 0 1200 30\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path d=\"M0 4 Q75 26 150 4 T300 4 T450 4 T600 4 T750 4 T900 4 T1050 4 T1200 4\" fill=\"none\" stroke=\"rgba(0,0,0,.35)\" stroke-width=\"2\"/>"+dots+"</svg><span class=\"s\">"+T.s+"</span><span class=\"t\">"+T.t+"</span></div>"+
"<div class=\"b\"><span class=\"p\">"+T.p+"</span>"+(T.k?"<span class=\"k\">"+T.k.map(function(x){return"<span>"+x+"</span>"}).join("")+"</span>":"")+
"<a class=\"go\" href=\""+T.href+"\">"+T.cta+"</a>"+(T.alt?"<a class=\"alt\" href=\""+T.altHref+"\">"+T.alt+"</a>":"")+"<span class=\"f\">"+T.f+"</span></div>"+
"<button type=\"button\" aria-label=\"Cerrar\">\u00d7</button></div>";
function close(){if(!el.parentNode)return;el.remove();removeEventListener("keydown",esc);hold(864e5);ev("navidad_popup_close")}
function esc(e){if(e.key==="Escape")close()}
el.querySelector("button").onclick=close;
el.addEventListener("click",function(e){if(e.target===el)close()});
addEventListener("keydown",esc);
var as=el.querySelectorAll("a");for(var k=0;k<as.length;k++)as[k].addEventListener("click",function(){hold(6048e5);ev("navidad_popup_click")});
document.body.appendChild(el);try{el.querySelector(".c").focus({preventScroll:true})}catch(e){}
ev("navidad_popup_view")}
function go(){setTimeout(show,force?0:1500)}
if(document.readyState==="loading")addEventListener("DOMContentLoaded",go);else go();
})();
