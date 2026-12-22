// Pages secondaires : bouton FR/EN (même réglage mémorisé que l'accueil) et année.
{
  document.getElementById('y').textContent=new Date().getFullYear();
  const html=document.documentElement,btn=document.getElementById('lang');
  const els=[...document.querySelectorAll('[data-en]')];
  els.forEach(e=>e.dataset.fr=e.innerHTML);
  function setLang(l){
    html.lang=l;
    els.forEach(e=>e.innerHTML=l==='en'?e.dataset.en:e.dataset.fr);
    btn.textContent=l==='en'?'FR':'EN';
    btn.setAttribute('aria-label',l==='en'?'Passer en français':'Switch to English');
    try{localStorage.setItem('ng-lang',l)}catch(e){}
  }
  btn.addEventListener('click',()=>setLang(html.lang==='fr'?'en':'fr'));
  try{if(localStorage.getItem('ng-lang')==='en')setLang('en')}catch(e){}
}
