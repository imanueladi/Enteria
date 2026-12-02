var TIERS=[
  {id:'reg',nama:'Regular',harga:350000},
  {id:'fest',nama:'Festival',harga:500000},
  {id:'vip',nama:'VIP',harga:750000}
];
var KEY='enteria_cart',ORDER='enteria_order';
var cart={};
try{cart=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){cart={};}

var items=TIERS.filter(function(t){return cart[t.id];});
var sub=items.reduce(function(s,t){return s+cart[t.id]*t.harga;},0);
var biaya=Math.round(sub*0.05);
var total=sub+biaya;

var box=document.getElementById('order-summary');
var form=document.getElementById('checkout-form');
var submitBtn=form.querySelector('button[type="submit"]');

if(!items.length){
  box.innerHTML='<p>Keranjang kosong. <a class="link" href="tiket.html">Pilih tiket dulu</a>.</p>';
  submitBtn.disabled=true;
}else{
  box.innerHTML=
    '<ul class="lines">'+items.map(function(t){
      return '<li><span>'+t.nama+' × '+cart[t.id]+'</span><span>'+rupiah(cart[t.id]*t.harga)+'</span></li>';
    }).join('')+'</ul>'+
    '<ul class="lines"><li><span>Subtotal</span><span>'+rupiah(sub)+'</span></li>'+
    '<li><span>Biaya layanan (5%)</span><span>'+rupiah(biaya)+'</span></li></ul>'+
    '<div class="total-row"><span>Total</span><strong>'+rupiah(total)+'</strong></div>';
}

var rules={
  nama:function(v){return v.trim().length>=3||'Isi nama lengkap minimal 3 huruf.';},
  email:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())||'Format email belum benar.';},
  telp:function(v){return /^(\+62|0)[0-9]{8,13}$/.test(v.replace(/[\s-]/g,''))||'Nomor HP belum valid, contoh 081234567890.';}
};

form.addEventListener('submit',function(e){
  e.preventDefault();
  var ok=true;
  Object.keys(rules).forEach(function(name){
    var el=form.elements[name];
    var res=rules[name](el.value);
    var err=form.querySelector('[data-err="'+name+'"]');
    if(res!==true){
      ok=false;
      err.textContent=res;
      el.setAttribute('aria-invalid','true');
    }else{
      err.textContent='';
      el.removeAttribute('aria-invalid');
    }
  });
  if(!ok){
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }
  var code='ENT-'+Date.now().toString(36).toUpperCase().slice(-6);
  var order={
    kode:code,
    nama:form.elements.nama.value.trim(),
    total:total,
    bayar:'qris',
    items:items.map(function(t){return {nama:t.nama,qty:cart[t.id],harga:t.harga};})
  };
  localStorage.setItem(ORDER,JSON.stringify(order));
  localStorage.removeItem(KEY);
  location.href='konfirmasi.html';
});