function rupiah(n){return new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);}
document.addEventListener('DOMContentLoaded',function(){
  var btn=document.querySelector('.menu-btn');
  var nav=document.querySelector('.site-nav');
  if(btn&&nav){
    btn.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      btn.setAttribute('aria-expanded',String(open));
    });
  }
  var page=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.site-nav a').forEach(function(a){
    if(a.getAttribute('href')===page)a.setAttribute('aria-current','page');
  });
  var y=document.getElementById('year');
  if(y)y.textContent=new Date().getFullYear();
});
