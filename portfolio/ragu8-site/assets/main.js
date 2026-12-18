/* Edit CONFIG before launch. */
var CONFIG={
 email:"ragu@gmail.com",            /* VERIFY: your document listed "https.ragu@gmail.com" */
 phone:"+91 63855 54100",phoneHref:"+916385554100",
 formEndpoint:"",                    /* Formspree URL, e.g. https://formspree.io/f/xxxxxxx. Empty = falls back to the visitor's email app */
 gaId:""                             /* e.g. G-XXXXXXXXXX. Empty = no analytics */
};
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
$$("[data-email]").forEach(function(e){e.textContent=CONFIG.email;e.href="mailto:"+CONFIG.email});
$$("[data-phone]").forEach(function(e){e.textContent=CONFIG.phone;e.href="tel:"+CONFIG.phoneHref});
var y=$("#yr");if(y)y.textContent=new Date().getFullYear();
if(CONFIG.gaId){var s=document.createElement("script");s.async=1;s.src="https://www.googletagmanager.com/gtag/js?id="+CONFIG.gaId;document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",CONFIG.gaId,{anonymize_ip:true})}
/* mobile menu */
var b=$(".burger"),nav=$("#menu");
if(b){var close=function(){nav.classList.remove("open");b.setAttribute("aria-expanded","false")};
 b.addEventListener("click",function(){var o=nav.classList.toggle("open");b.setAttribute("aria-expanded",o)});
 $$("#menu a").forEach(function(a){a.addEventListener("click",close)});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"){close()}})}
/* "Request a partnership" scrolls to the form and preselects the topic */
$$("[data-interest]").forEach(function(e){e.addEventListener("click",function(){var s=$("#enquiry [name=interest]");if(s)s.value=e.dataset.interest})});
/* content renderers */
var D=window.SITE||{};
var P=$("#proj");if(P)P.innerHTML=(D.projects||[]).map(function(p){
 var f=[["Problem",p.problem],["Solution",p.solution],["Technologies",p.tech],["My contribution",p.contribution],["Result",p.result]].filter(function(r){return r[1]});
 return'<article class="rw"><div class="rn"><div class="mono">'+esc(p.mono||"")+'</div><div><h3>'+esc(p.client)+'</h3><span>'+esc(p.sector||"")+'</span></div></div>'+
 '<div class="rd"><p>'+esc(p.summary)+'</p>'+(f.length?'<dl>'+f.map(function(r){return'<div><dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd></div>'}).join("")+'</dl>':"")+
 ((p.tags||[]).length?'<div class="tags">'+p.tags.map(function(t){return'<span>'+esc(t)+'</span>'}).join("")+'</div>':"")+'</div>'+
 (p.url?'<a class="rl" href="'+esc(p.url)+'" target="_blank" rel="noopener" aria-label="Visit '+esc(p.client)+' website (opens in a new tab)">Visit website</a>':"")+'</article>'}).join("");
var T=D.testimonials||[];if(T.length){$("#tq").innerHTML=T.map(function(t){return'<blockquote>“'+esc(t.quote)+'”<cite>'+esc(t.name)+', '+esc(t.title)+', '+esc(t.org)+'</cite></blockquote>'}).join("");$$("[data-tq]").forEach(function(e){e.hidden=false})}
function list(id,arr,fn){var e=$(id);if(e&&arr&&arr.length){e.innerHTML=arr.map(fn).join("");e.parentNode.hidden=false}}
list("#pubs",D.publications,function(p){return'<li>'+(p.url?'<a href="'+esc(p.url)+'" target="_blank" rel="noopener">'+esc(p.title)+'</a>':esc(p.title))+'<em>'+esc(p.venue)+', '+esc(p.year)+'</em></li>'});
list("#ach",D.achievements,function(a){return'<li>'+esc(a.title)+'<em>'+esc(a.detail||"")+'</em></li>'});
list("#cert",D.certifications,function(c){return'<li>'+esc(c.title)+'<em>'+esc(c.issuer)+', '+esc(c.year)+'</em></li>'});
/* enquiry form */
var re=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function wire(f){if(!f)return;f._t=Date.now();var st=$(".msg",f),isB=false;
 var bad=function(el,m){el.setAttribute("aria-invalid","true");el.closest("label").querySelector(".err").textContent=m;return 1};
 f.addEventListener("submit",function(e){e.preventDefault();var n=0;
  $$("input,textarea,select",f).forEach(function(el){el.removeAttribute("aria-invalid");var l=el.closest("label"),er=l&&l.querySelector(".err");if(er)er.textContent=""});
  var d=new FormData(f);if(d.get("_gotcha"))return;
  if(String(d.get("name")).trim().length<2)n+=bad(f.name,"Please enter your name.");
  if(!re.test(d.get("email")))n+=bad(f.email,"Please enter a valid email address.");
  if(f.challenge&&String(d.get("challenge")).trim().length<20)n+=bad(f.challenge,"Please write a sentence or two (at least 20 characters).");
  if(f.site&&f.site.value.trim()&&!/^https?:\/\/\S+\.\S+/.test(f.site.value.trim()))n+=bad(f.site,"Start with https://");
    if(n){var fe=$("[aria-invalid]",f);if(fe)fe.focus();return}
  if(Date.now()-f._t<3000){st.textContent="Please take a moment to review, then send again.";return}
  var btn=$("button[type=submit]",f);btn.disabled=true;st.textContent="Sending…";
  var done=function(){f.outerHTML='<div class="ok" role="status" tabindex="-1" id="okbox"><h3>'+(isB?"Request received":"Thank you, your message is sent")+'</h3><p>'+(isB?"I’ll confirm a time by email, usually within one business day.":"I’ll reply to the email you gave, usually within two business days.")+'</p>'+(isB?'<button class="btn" type="button" data-close style="margin-top:22px">Close</button>':"")+'</div>';$("#okbox").focus();if(window.gtag)gtag("event","generate_lead")};
  if(CONFIG.formEndpoint){d.append("_subject",isB?"Consultation request":"Website enquiry");fetch(CONFIG.formEndpoint,{method:"POST",body:d,headers:{Accept:"application/json"}}).then(function(r){if(r.ok)done();else throw 0}).catch(function(){btn.disabled=false;st.textContent="Sorry, sending failed. Please email "+CONFIG.email+" or try again."})}
  else{var body=[];d.forEach(function(v,k){if(k!=="_gotcha"&&v)body.push(k+": "+v)});
   location.href="mailto:"+CONFIG.email+"?subject="+encodeURIComponent(isB?"Consultation request":"Website enquiry")+"&body="+encodeURIComponent(body.join("\n"));btn.disabled=false;st.textContent="Opening your email app. If nothing opens, write to "+CONFIG.email+"."}})}
wire($("#enquiry"));
})();
