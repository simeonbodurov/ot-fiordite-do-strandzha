(function(){try{
var slug=document.body.dataset.page;
if(slug&&slug!=="index"){
 var h=document.querySelector("h1");
 localStorage.setItem("ofds-last",JSON.stringify({u:slug+".html",t:h?h.textContent:slug}));
}
var p=document.querySelector('link[rel="prev"]'),n=document.querySelector('link[rel="next"]');
document.addEventListener("keydown",function(e){
 if(e.target.tagName==="INPUT")return;
 if(e.key==="ArrowLeft"&&p)location.href=p.href;
 if(e.key==="ArrowRight"&&n)location.href=n.href;});
var c=document.getElementById("continue");
if(c){var d=localStorage.getItem("ofds-last");
 if(d){d=JSON.parse(d);c.style.display="block";
 c.querySelector("a").href=d.u;c.querySelector(".ttl").textContent=d.t;}}
}catch(e){}})();
document.querySelectorAll("[data-map-toggle]").forEach(function(cb){
 cb.addEventListener("change",function(){
  var m=document.getElementById("map");
  if(m)m.classList.toggle("h-"+cb.dataset.mapToggle,!cb.checked);});});
