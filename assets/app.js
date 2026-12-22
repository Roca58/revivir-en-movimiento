(function(){
var d=document,r=d.documentElement;
// Recordar idioma: si eligio ingles y vuelve a entrar desde fuera del sitio, abrir en ingles.
var sw=d.querySelector('a.lang');
if(sw){sw.addEventListener('click',function(){localStorage.setItem('lang',r.lang==='en'?'es':'en');
// ir a la misma seccion que se esta viendo (p. ej. Acerca de)
var sec='',h=location.hash&&d.getElementById(location.hash.slice(1)),hb=h&&h.getBoundingClientRect();
if(hb&&hb.top<innerHeight&&hb.bottom>100){sec=location.hash}else{
var fin=scrollY+innerHeight>=r.scrollHeight-5;
d.querySelectorAll('section[id]').forEach(function(x){var b=x.getBoundingClientRect();if(b.top<(fin?innerHeight:innerHeight/2)&&b.bottom>100)sec='#'+x.id})}
sw.href=sw.href.split('#')[0]+sec});
var base=new URL(sw.getAttribute('href'),location.href),dentro=d.referrer.indexOf(base.origin+'/revivir-en-movimiento/')===0;
if(r.lang==='es'&&localStorage.getItem('lang')==='en'&&!dentro){location.replace(sw.href+location.hash);return}}
var t=localStorage.getItem('theme');if(t)r.dataset.theme=t;
var tb=d.getElementById('theme');if(tb)tb.onclick=function(){var n=r.dataset.theme==='dark'?'light':'dark';r.dataset.theme=n;localStorage.setItem('theme',n)};
var b=d.querySelector('.burger'),m=d.getElementById('menu');
if(b)b.onclick=function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)};
var cards=[].slice.call(d.querySelectorAll('.ex-grid .ex')),q=d.getElementById('q'),lv=d.getElementById('lv'),chips=d.querySelectorAll('.chip'),cnt=d.getElementById('count'),f='all';
function go(){var s=q?q.value.toLowerCase().trim():'',l=lv?lv.value:'',n=0;
cards.forEach(function(c){var ok=(f==='all'||c.dataset.zona===f)&&(!l||c.dataset.nivel===l)&&(!s||c.dataset.text.indexOf(s)>-1);c.style.display=ok?'':'none';if(ok)n++});
if(cnt)cnt.textContent=n+(r.lang==='en'?' exercises':' ejercicios')}
if(q){q.oninput=go;lv.onchange=go;chips.forEach(function(c){c.onclick=function(){chips.forEach(function(x){x.classList.remove('on')});c.classList.add('on');f=c.dataset.f;go()}});go()}
d.querySelectorAll('.vfacade').forEach(function(b){b.onclick=function(){var i=d.createElement('iframe');i.src=b.dataset.src;i.width=b.dataset.w;i.height=b.dataset.h;i.style.cssText='border:none;overflow:hidden;max-width:100%';i.setAttribute('allowfullscreen','true');i.setAttribute('allow','autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share');i.loading='lazy';b.replaceWith(i)}});
})();
