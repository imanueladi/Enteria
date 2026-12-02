(function(){
  var slides=document.querySelectorAll('.hero-slides img');
  if(slides.length<2)return;
  var i=0;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce)return;
  setInterval(function(){
    slides[i].classList.remove('active');
    i=(i+1)%slides.length;
    slides[i].classList.add('active');
  },3000);
})();
