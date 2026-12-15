(()=>{
const $=s=>document.querySelector(s),E=S.esc,R=S.rp,V=$('#view');
const ST=['Pending','Confirmed','Processing','Completed','Cancelled'];
let tab='ov',saveFn=null,fields=[];
const toast=m=>{const t=$('#toast');t.textContent=m;t.className='show';clearTimeout(toast.t);toast.t=setTimeout(()=>t.className='',2400)};
const authed=()=>sessionStorage.getItem('gk.admin')==='1';
function show(){$('#loginView').hidden=authed();$('#app').hidden=!authed();if(authed())draw()}
$('#loginForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
 if(f.get('u')==='admin'&&f.get('p')==='gaskita2026'){sessionStorage.setItem('gk.admin','1');$('#loginErr').textContent='';show()}else $('#loginErr').textContent='Username atau password salah.'};
$('#out').onclick=()=>{sessionStorage.removeItem('gk.admin');show()};
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('on',x===b));draw()});
const tbl=(h,rows,empty)=>rows.length?`<div class="tw"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`:`<p class="state">${empty}</p>`;
const btn=(a,id,l,c='')=>`<button class="btn sm ${c}" data-a="${a}" data-id="${E(id)}">${l}</button>`;
function draw(){({ov,pr,or,po,se}[tab])()}
function ov(){
 const p=S.rd('products',[]),o=S.rd('orders',[]);
 const st=[['Total produk',p.length],['Total stok',p.filter(x=>x.available).reduce((a,x)=>a+x.stock,0)],['Total pesanan',o.length],['Pesanan pending',o.filter(x=>x.status==='Pending').length]];
 V.innerHTML=`<h2>Ringkasan</h2><div class="stats">${st.map(s=>`<div class="card"><span>${s[0]}</span><strong>${s[1]}</strong></div>`).join('')}</div><h3>Pesanan terbaru</h3>`+
 tbl(['No.','Pelanggan','Total','Status'],o.slice(0,5).map(x=>`<tr><td>${E(x.id)}</td><td>${E(x.customer.name)}</td><td>${R(x.subtotal)}</td><td>${E(x.status)}</td></tr>`),'Belum ada pesanan. Pesanan dari toko akan muncul di sini.')}
function pr(){
 const p=S.rd('products',[]);
 V.innerHTML=`<div class="bar2"><h2>Produk</h2><button class="btn" data-a="padd">+ Produk baru</button></div>`+
 tbl(['Produk','Ukuran','Harga','Stok','Label','Status',''],p.map(x=>`<tr><td>${E(x.name)}<br><small>${E(x.desc)}</small></td><td>${E(x.size)}</td><td>${R(x.price)}</td><td>${x.stock}</td><td>${E(x.label)}</td><td>${x.available?'Tersedia':'Nonaktif'}</td><td>${btn('pedit',x.id,'Edit')} ${btn('pdel',x.id,'Hapus','d')}</td></tr>`),'Belum ada produk. Klik “Produk baru” untuk menambahkan.')}
function or(){
 const o=S.rd('orders',[]);
 V.innerHTML=`<h2>Pesanan</h2><p class="note">Pesanan harus dikonfirmasi toko; pembayaran dan pengiriman tidak otomatis.</p>`+
 tbl(['No./Tanggal','Pelanggan','Item','Total','Alamat','Status'],o.map(x=>`<tr><td>${E(x.id)}<br><small>${new Date(x.date).toLocaleString('id-ID')}<br>${E(x.channel)}</small></td><td>${E(x.customer.name)}<br><small>${E(x.customer.wa)}</small></td><td>${x.items.map(i=>`${E(i.name)} ×${i.qty}`).join('<br>')}</td><td>${R(x.subtotal)}</td><td>${E(x.method)}${x.method==='Antar'?': '+E(x.customer.address):''}<br><small>${E(x.customer.notes)}</small></td><td><select data-os="${E(x.id)}" aria-label="Status ${E(x.id)}">${ST.map(s=>`<option ${s===x.status?'selected':''}>${s}</option>`).join('')}</select></td></tr>`),'Belum ada pesanan.')}
function po(){
 const p=S.rd('posts',[]);
 V.innerHTML=`<div class="bar2"><h2>Microblog</h2><button class="btn" data-a="badd">+ Postingan baru</button></div>`+
 tbl(['Judul','Tanggal','Status',''],p.map(x=>`<tr><td>${E(x.title)}</td><td>${E(x.date)}</td><td>${x.published?'Terbit':'Draft'}</td><td>${btn('bedit',x.id,'Edit')} ${btn('bdel',x.id,'Hapus','d')}</td></tr>`),'Belum ada postingan.')}
function se(){
 const s=S.rd('settings',S.defaults.settings);
 const L={name:'Nama toko',wa:'Nomor WhatsApp (format 628xxx)',address:'Alamat toko',area:'Area layanan pengantaran',phone:'Telepon kontak',email:'Email kontak'};
 V.innerHTML=`<h2>Pengaturan toko</h2><form id="sf" class="card" style="max-width:560px">${Object.keys(L).map(k=>`<label>${L[k]}<input name="${k}" value="${E(s[k])}" required></label>`).join('')}<p class="err" id="serr" role="alert"></p><button class="btn">Simpan pengaturan</button></form>`;
 $('#sf').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
  if(!/^\d{9,15}$/.test(d.wa.replace(/\D/g,'')))return $('#serr').textContent='Nomor WhatsApp tidak valid.';
  S.wr('settings',d);toast('Pengaturan disimpan')}}
function form(title,fs,vals,fn){
 fields=fs;saveFn=fn;$('#dtitle').textContent=title;$('#derr').textContent='';
 $('#dfields').innerHTML=fs.map(f=>{const v=vals[f.k]??'';
  if(f.t==='checkbox')return`<label><input type="checkbox" name="${f.k}" ${v?'checked':''}> ${f.l}</label>`;
  if(f.t==='textarea')return`<label>${f.l}<textarea name="${f.k}" rows="3" ${f.r?'required':''}>${E(v)}</textarea></label>`;
  return`<label>${f.l}<input name="${f.k}" type="${f.t||'text'}" value="${E(v)}" ${f.r?'required':''} ${f.t==='number'?'min="0"':''}></label>`}).join('');
 $('#dlg').showModal()}
$('#dx').onclick=()=>$('#dlg').close();
$('#dform').onsubmit=e=>{e.preventDefault();const fd=new FormData(e.target),d={};
 for(const f of fields){const v=fd.get(f.k);d[f.k]=f.t==='checkbox'?v==='on':f.t==='number'?Number(v):(v||'').trim();
  if(f.r&&(d[f.k]===''||Number.isNaN(d[f.k])))return $('#derr').textContent=`${f.l} wajib diisi.`}
 saveFn(d);$('#dlg').close();draw();toast('Tersimpan')};
const PF=[{k:'name',l:'Nama produk',r:1},{k:'size',l:'Ukuran',r:1},{k:'image',l:'URL gambar (opsional)'},{k:'desc',l:'Deskripsi',t:'textarea',r:1},{k:'price',l:'Harga (Rp)',t:'number',r:1},{k:'stock',l:'Stok',t:'number',r:1},{k:'label',l:'Label / kategori'},{k:'available',l:'Tersedia untuk dijual',t:'checkbox'}];
const BF=[{k:'title',l:'Judul',r:1},{k:'content',l:'Isi',t:'textarea',r:1},{k:'date',l:'Tanggal terbit',t:'date',r:1},{k:'image',l:'URL gambar (opsional)'},{k:'published',l:'Terbitkan',t:'checkbox'}];
const upsert=(key,id,d,pre)=>{const a=S.rd(key,[]),i=a.findIndex(x=>x.id===id);if(i>-1)a[i]={...a[i],...d};else a.unshift({id:S.uid(pre),...d});S.wr(key,a)};
V.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id;
 const p=S.rd('products',[]).find(x=>x.id===id),q=S.rd('posts',[]).find(x=>x.id===id);
 if(a==='padd')form('Produk baru',PF,{available:true,stock:0,price:0},d=>upsert('products',null,d,'p'));
 if(a==='pedit')form('Edit produk',PF,p,d=>upsert('products',id,d,'p'));
 if(a==='pdel'&&confirm('Hapus produk ini?')){S.wr('products',S.rd('products',[]).filter(x=>x.id!==id));draw()}
 if(a==='badd')form('Postingan baru',BF,{date:S.today(),published:true},d=>upsert('posts',null,d,'b'));
 if(a==='bedit')form('Edit postingan',BF,q,d=>upsert('posts',id,d,'b'));
 if(a==='bdel'&&confirm('Hapus postingan ini?')){S.wr('posts',S.rd('posts',[]).filter(x=>x.id!==id));draw()}});
V.addEventListener('change',e=>{const s=e.target.dataset.os;if(!s)return;
 const o=S.rd('orders',[]),x=o.find(y=>y.id===s);const was=x.status;x.status=e.target.value;
 if(x.status==='Cancelled'&&was!=='Cancelled'&&confirm('Kembalikan stok produk dari pesanan ini?')){const ps=S.rd('products',[]);x.items.forEach(i=>{const p=ps.find(y=>y.id===i.id);if(p)p.stock+=i.qty});S.wr('products',ps)}
 S.wr('orders',o);toast('Status diperbarui')});
show();
})();
