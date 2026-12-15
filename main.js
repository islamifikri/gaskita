(()=>{
const $=s=>document.querySelector(s),E=S.esc,R=S.rp;
let method='Antar',pending=null;
const prods=()=>S.rd('products',[]);
const toast=(m)=>{const t=$('#toast');t.textContent=m;t.className='show';clearTimeout(toast.t);toast.t=setTimeout(()=>t.className='',2600)};
function art(p){return p.image?`<img src="${E(p.image)}" alt="${E(p.name)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{innerHTML:S.cyl(S.col('${E(p.id)}'),'${E(p.size)}')}).firstChild)">`:S.cyl(S.col(p.id),p.size)}
function renderProducts(){
 const g=$('#productGrid'),ps=prods();
 if(!ps.length){g.innerHTML='<p class="state">Belum ada produk. Admin dapat menambahkannya di dashboard.</p>';return}
 g.innerHTML=ps.map(p=>{const ok=p.available&&p.stock>0;return`<article class="card prod"><div class="pimg">${art(p)}</div>
 ${p.label?`<span class="tag">${E(p.label)}</span>`:''}<h3>${E(p.name)}</h3><p>${E(p.desc)}</p>
 <p class="price">${R(p.price)} <small>harga demo</small></p>
 <p class="stock ${ok?'':'out'}">${!p.available?'Tidak tersedia':p.stock>0?'Stok: '+p.stock:'Stok habis'}</p>
 <div class="two"><button class="btn ghost" data-add="${E(p.id)}" ${ok?'':'disabled'}>Add to Cart</button><button class="btn" data-now="${E(p.id)}" ${ok?'':'disabled'}>Order Now</button></div></article>`}).join('')}
function renderPosts(){
 const ps=S.rd('posts',[]).filter(p=>p.published).sort((a,b)=>b.date.localeCompare(a.date)),g=$('#postGrid');
 g.innerHTML=ps.length?ps.map(p=>`<article class="card">${p.image?`<img class="pimgx" src="${E(p.image)}" alt="" loading="lazy" onerror="this.remove()">`:''}<time>${E(p.date)}</time><h3>${E(p.title)}</h3><p>${E(p.content)}</p></article>`).join(''):'<p class="state">Belum ada kabar terbaru.</p>'}
function renderStore(){
 const s=S.rd('settings',S.defaults.settings);
 document.querySelectorAll('.logo').forEach(l=>{if(l.id==='logo')l.textContent=s.name});
 $('#fAddr').textContent=s.address;
 $('#aboutInfo').innerHTML=`<h3>${E(s.name)}</h3><p>${E(s.address)}</p><p><strong>Area layanan:</strong> ${E(s.area)}</p><p>${E(s.phone)} · ${E(s.email)}</p>`;
 $('#fContact').textContent=`${s.phone} · ${s.email} · Area: ${s.area}`;
 $('#fWA').href='https://wa.me/'+String(s.wa).replace(/\D/g,'');
 $('#yr').textContent=new Date().getFullYear()}
function cartItems(){const ps=prods();return S.cart.get().map(c=>{const p=ps.find(x=>x.id===c.id);return p?{id:p.id,name:p.name,price:p.price,qty:Math.min(c.qty,p.stock),stock:p.stock}:null}).filter(i=>i&&i.qty>0)}
function renderCart(){
 const it=cartItems();S.cart.set(it.map(i=>({id:i.id,qty:i.qty})));
 $('#cartCount').textContent=it.reduce((a,i)=>a+i.qty,0);
 $('#cartItems').innerHTML=it.length?it.map(i=>`<div class="ci"><div><strong>${E(i.name)}</strong><br><small>${R(i.price)}</small></div>
 <div class="qty"><button data-dec="${E(i.id)}" aria-label="Kurangi">−</button><span>${i.qty}</span><button data-inc="${E(i.id)}" aria-label="Tambah">+</button></div>
 <button class="x" data-rm="${E(i.id)}" aria-label="Hapus ${E(i.name)}">🗑</button></div>`).join(''):'<p class="state">Keranjang masih kosong. Pilih produk untuk memulai.</p>';
 $('#cartTotal').textContent=R(it.reduce((a,i)=>a+i.price*i.qty,0));
 $('#toCheckout').disabled=!it.length}
function add(id,d=1){
 const p=prods().find(x=>x.id===id);if(!p)return;
 const c=S.cart.get(),e=c.find(x=>x.id===id),q=(e?e.qty:0)+d;
 if(q>p.stock){toast('Stok tidak cukup.');return}
 if(e){e.qty=q;if(q<=0)c.splice(c.indexOf(e),1)}else if(q>0)c.push({id,qty:q});
 S.cart.set(c);renderCart()}
const openCart=o=>{$('#cartPanel').hidden=!o;$('#scrim').hidden=!o;if(o)$('#cartPanel .x').focus()};
function openCheckout(){
 const it=cartItems();if(!it.length)return;
 openCart(false);
 $('#coSummary').innerHTML=it.map(i=>`<div><span>${E(i.name)} × ${i.qty}</span><span>${R(i.price*i.qty)}</span></div>`).join('')+`<div class="tot"><span>Subtotal</span><span>${R(it.reduce((a,i)=>a+i.price*i.qty,0))}</span></div>`;
 $('#coErr').textContent='';$('#coDlg').showModal()}
function submit(e){
 e.preventDefault();
 const f=e.target,fd=new FormData(f),ch=e.submitter?.value||'web',m=fd.get('method'),er=$('#coErr');
 const c={name:fd.get('name').trim(),wa:fd.get('wa').trim(),address:fd.get('address').trim(),notes:fd.get('notes').trim()};
 if(c.name.length<2)return er.textContent='Nama wajib diisi.';
 if(!/^(\+?62|0)8\d{7,12}$/.test(c.wa.replace(/[\s-]/g,'')))return er.textContent='Nomor WhatsApp tidak valid. Contoh: 0812xxxxxxxx.';
 if(m==='Antar'&&c.address.length<5)return er.textContent='Alamat pengantaran wajib diisi.';
 const it=cartItems();if(!it.length)return er.textContent='Keranjang kosong.';
 const r=S.placeOrder(c,it,m,ch==='wa'?'WhatsApp':'Website');
 if(!r.ok){er.textContent=r.error;renderProducts();renderCart();return}
 S.cart.set([]);f.reset();renderCart();renderProducts();$('#coDlg').close();
 if(ch==='wa'){window.open(S.waLink(c,it,m,r.order.id),'_blank','noopener')}
 $('#okMsg').textContent=`Nomor pesanan ${r.order.id}. Status: Pending. Toko akan menghubungi Anda via WhatsApp untuk konfirmasi stok, ongkir, dan pembayaran.`;
 $('#okDlg').showModal()}
document.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;
 if(t.dataset.add){add(t.dataset.add);toast('Ditambahkan ke keranjang')}
 else if(t.dataset.now){add(t.dataset.now);openCheckout()}
 else if(t.dataset.inc)add(t.dataset.inc,1);
 else if(t.dataset.dec)add(t.dataset.dec,-1);
 else if(t.dataset.rm){S.cart.set(S.cart.get().filter(c=>c.id!==t.dataset.rm));renderCart()}
 else if('close' in t.dataset){const d=t.closest('dialog');d?d.close():openCart(false)}
});
$('#openCart').onclick=()=>openCart(true);$('#scrim').onclick=()=>openCart(false);
$('#toCheckout').onclick=openCheckout;$('#coForm').addEventListener('submit',submit);
document.querySelectorAll('[name=method]').forEach(r=>r.onchange=()=>{$('#addrWrap').hidden=r.value==='Ambil'&&r.checked});
document.addEventListener('keydown',e=>{if(e.key==='Escape')openCart(false)});
window.addEventListener('storage',()=>{renderProducts();renderPosts();renderStore();renderCart()});
$('#heroArt').innerHTML=['#356B45','#D87355','#8B865C'].map((c,i)=>`<div class="hc c${i}">${S.cyl(c,['3 Kg','5,5 Kg','12 Kg'][i])}</div>`).join('');
renderStore();renderProducts();renderPosts();renderCart();
})();
