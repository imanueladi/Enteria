var order=null;
try{order=JSON.parse(localStorage.getItem('enteria_order'));}catch(e){order=null;}
var box=document.getElementById('order-box');
if(!order){
  box.innerHTML='<p>Belum ada pesanan. <a class="link" href="tiket.html">Beli tiket</a>.</p>';
}else{
  box.innerHTML=
    '<p class="muted">Kode pesanan</p>'+
    '<p class="big-code">'+order.kode+'</p>'+
    '<ul class="lines">'+order.items.map(function(i){
      return '<li><span>'+i.nama+' × '+i.qty+'</span><span>'+rupiah(i.harga*i.qty)+'</span></li>';
    }).join('')+'</ul>'+
    '<div class="total-row"><span>Total dibayar</span><strong>'+rupiah(order.total)+'</strong></div>'+
    '<p class="muted">Atas nama '+order.nama+'. Simpan kode ini dan tunjukkan saat masuk venue.</p>';
}
