/* GasKita data layer: localStorage only (demo). */
const S=(()=>{
const P='gaskita.';
const rd=(k,d)=>{try{const v=localStorage.getItem(P+k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const wr=(k,v)=>{try{localStorage.setItem(P+k,JSON.stringify(v));return true}catch(e){return false}};
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rp=n=>'Rp'+Number(n||0).toLocaleString('id-ID');
const today=()=>new Date().toISOString().slice(0,10);
const D={
settings:{name:'GasKita',wa:'6281234567890',address:'Jl. Contoh No. 1, Jakarta (alamat demo)',area:'Jakarta dan sekitarnya (demo)',phone:'+62 812-3456-7890',email:'halo@gaskita.example'},
products:[
{id:'p1',name:'LPG 3 Kg',size:'3 Kg',image:'',desc:'Tabung kecil untuk dapur rumah tangga dan usaha mikro.',price:25000,stock:40,label:'Subsidi',available:true},
{id:'p2',name:'LPG 5,5 Kg',size:'5,5 Kg',image:'',desc:'Pilihan praktis untuk keluarga dan warung makan kecil.',price:95000,stock:25,label:'Populer',available:true},
{id:'p3',name:'LPG 12 Kg',size:'12 Kg',image:'',desc:'Kapasitas besar untuk restoran, katering, dan usaha kuliner.',price:200000,stock:15,label:'Usaha',available:true}],
posts:[
{id:'b1',title:'Selamat datang di GasKita',content:'Pesan LPG kini lebih mudah. Pilih ukuran, cek stok, lalu pesan lewat website atau WhatsApp. (Contoh postingan demo.)',date:'2026-12-01',image:'',published:true},
{id:'b2',title:'Jam layanan akhir tahun',content:'Pesanan dikonfirmasi oleh toko setiap hari pukul 08.00–20.00. Harap pesan lebih awal saat hari libur. (Contoh postingan demo.)',date:'2026-12-10',image:'',published:true}],
orders:[{id:'GK-DEMO1',date:'2026-12-12T09:30:00.000Z',customer:{name:'Contoh Pelanggan',wa:'081200000000',address:'Jl. Melati 5 (demo)',notes:''},method:'Antar',channel:'Website',items:[{id:'p2',name:'LPG 5,5 Kg',price:95000,qty:1}],subtotal:95000,status:'Pending'}]};
const init=()=>{for(const k in D)if(localStorage.getItem(P+k)==null)wr(k,D[k])};
try{init()}catch(e){}
const col=id=>['#356B45','#D87355','#8B865C','#0F1B36'][[...String(id)].reduce((a,c)=>a+c.charCodeAt(0),0)%4];
const cyl=(c,l)=>`<svg viewBox="0 0 100 140" role="img" aria-label="Ilustrasi tabung ${esc(l)}"><rect x="38" y="4" width="24" height="12" rx="4" fill="#0F1B36"/><rect x="30" y="14" width="40" height="10" rx="4" fill="#0F1B36" opacity=".8"/><rect x="16" y="22" width="68" height="108" rx="30" fill="${c}"/><rect x="26" y="40" width="10" height="76" rx="5" fill="#fff" opacity=".2"/><rect x="28" y="62" width="44" height="28" rx="6" fill="#F5F2E9"/><text x="50" y="81" text-anchor="middle" font-size="13" font-weight="700" fill="#0F1B36" font-family="sans-serif">${esc(l)}</text><rect x="26" y="130" width="48" height="6" rx="3" fill="#0F1B36" opacity=".7"/></svg>`;
const cart={get:()=>rd('cart',[]),set:v=>wr('cart',v)};
function placeOrder(cust,items,method,channel){
 const ps=rd('products',[]);
 for(const it of items){const p=ps.find(x=>x.id===it.id);
  if(!p||!p.available)return{ok:false,error:`${it.name} tidak tersedia.`};
  if(it.qty>p.stock)return{ok:false,error:`Stok ${p.name} tersisa ${p.stock}.`}}
 items.forEach(it=>{ps.find(x=>x.id===it.id).stock-=it.qty});
 const o={id:'GK-'+Date.now().toString(36).toUpperCase(),date:new Date().toISOString(),customer:cust,method,channel,items:items.map(i=>({id:i.id,name:i.name,price:i.price,qty:i.qty})),subtotal:items.reduce((a,i)=>a+i.price*i.qty,0),status:'Pending'};
 const os=rd('orders',[]);os.unshift(o);
 if(!wr('products',ps)||!wr('orders',os))return{ok:false,error:'Gagal menyimpan. Penyimpanan browser penuh atau dinonaktifkan.'};
 return{ok:true,order:o}}
function waLink(cust,items,method,id){
 const s=rd('settings',D.settings);
 const l=[`Halo ${s.name}, saya ingin memesan:`,'',...items.map(i=>`- ${i.name} x${i.qty} @ ${rp(i.price)} = ${rp(i.price*i.qty)}`),'',`Subtotal: ${rp(items.reduce((a,i)=>a+i.price*i.qty,0))}`,`Metode: ${method}`,`Alamat: ${method==='Antar'?cust.address:'Ambil di toko'}`,'',`Nama: ${cust.name}`,`WhatsApp: ${cust.wa}`];
 if(cust.notes)l.push(`Catatan: ${cust.notes}`);
 if(id)l.push(`No. pesanan: ${id}`);
 l.push('','Mohon konfirmasi ketersediaan, ongkir, dan pembayaran.');
 return`https://wa.me/${String(s.wa).replace(/\D/g,'')}?text=${encodeURIComponent(l.join('\n'))}`}
return{rd,wr,uid,esc,rp,today,col,cyl,cart,placeOrder,waLink,defaults:D}})();
