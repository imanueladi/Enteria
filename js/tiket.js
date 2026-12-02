var TIERS=[
  {id:'reg',nama:'Regular',harga:350000,ket:'Area berdiri belakang dengan akses penuh ke venue.'},
  {id:'fest',nama:'Festival',harga:500000,ket:'Area berdiri depan, lebih dekat dengan panggung.'},
  {id:'vip',nama:'VIP',harga:750000,ket:'Kursi VIP dengan layanan lounge dan jalur masuk khusus.'}
];
var KEY='enteria_cart',MAX=10;
var cart={};
try{cart=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){cart={};}

function totalQty(){return Object.keys(cart).reduce(function(s,k){return s+cart[k];},0);}
function totalHarga(){return TIERS.reduce(function(s,t){return s+(cart[t.id]||0)*t.harga;},0);}

var list=document.getElementById('tier-list');

function render(){
  var full=totalQty()>=MAX;
  list.innerHTML=TIERS.map(function(t){
    var q=cart[t.id]||0;
    return '<article class="tier">'+
      '<div><h3>'+t.nama+'</h3><p>'+t.ket+'</p><strong class="price">'+rupiah(t.harga)+'</strong></div>'+
      '<div class="qty">'+
        '<button type="button" data-id="'+t.id+'" data-d="-1" aria-label="Kurangi tiket '+t.nama+'"'+(q===0?' disabled':'')+'>&minus;</button>'+
        '<output aria-live="polite">'+q+'</output>'+
        '<button type="button" data-id="'+t.id+'" data-d="1" aria-label="Tambah tiket '+t.nama+'"'+(full?' disabled':'')+'>+</button>'+
      '</div></article>';
  }).join('');
  document.getElementById('total-qty').textContent=totalQty();
  document.getElementById('total-harga').textContent=rupiah(totalHarga());
  var lines=TIERS.filter(function(t){return cart[t.id];}).map(function(t){
    return '<li><span>'+t.nama+' × '+cart[t.id]+'</span><span>'+rupiah(cart[t.id]*t.harga)+'</span></li>';
  }).join('');
  document.getElementById('summary-lines').innerHTML=lines||'<li class="muted">Belum ada tiket dipilih.</li>';
  document.getElementById('next-btn').disabled=totalQty()===0;
}

list.addEventListener('click',function(e){
  var b=e.target.closest('button[data-id]');
  if(!b)return;
  var id=b.dataset.id,d=Number(b.dataset.d);
  var next=(cart[id]||0)+d;
  if(next<0)return;
  if(d>0&&totalQty()>=MAX)return;
  if(next===0)delete cart[id];else cart[id]=next;
  localStorage.setItem(KEY,JSON.stringify(cart));
  render();
});

document.getElementById('next-btn').addEventListener('click',function(){
  if(totalQty()>0)location.href='checkout.html';
});

render();
