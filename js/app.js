const CATS = [
  {id:'tecnologia', name:'Tecnología', color:'#DCEBF7'},
  {id:'electro', name:'Electrohogar', color:'#E5E1F5'},
  {id:'hogar', name:'Hogar y muebles', color:'#F6E7D8'},
  {id:'moda', name:'Moda', color:'#F7DDE3'},
  {id:'deportes', name:'Deportes', color:'#DCF1E3'},
  {id:'belleza', name:'Belleza', color:'#F9E6F0'},
  {id:'juguetes', name:'Juguetes', color:'#FFF0C9'},
  {id:'super', name:'Supermercado', color:'#E3F0D2'},
];
const ICONS = {
  tecnologia:'<rect x="18" y="6" width="28" height="52" rx="5"/><path d="M28 51h8"/>',
  electro:'<rect x="12" y="6" width="40" height="52" rx="4"/><circle cx="32" cy="36" r="12"/><path d="M18 14h6M40 14h4"/>',
  hogar:'<path d="M8 40V28a6 6 0 0 1 12 0v4h24v-4a6 6 0 0 1 12 0v12z"/><path d="M8 40v8h48v-8M14 48v6M50 48v6"/>',
  moda:'<path d="M22 8l-14 8 5 10 6-3v33h26V23l6 3 5-10-14-8c-2 5-6 7-10 7s-8-2-10-7z"/>',
  deportes:'<circle cx="32" cy="32" r="24"/><path d="M32 8v48M8 32h48M15 15c10 8 24 8 34 0M15 49c10-8 24-8 34 0"/>',
  belleza:'<rect x="20" y="22" width="24" height="36" rx="5"/><path d="M26 22v-8h12v8M28 6h8v8h-8z"/>',
  juguetes:'<rect x="8" y="34" width="20" height="20" rx="2"/><rect x="36" y="34" width="20" height="20" rx="2"/><rect x="22" y="12" width="20" height="20" rx="2"/>',
  super:'<path d="M12 22h40l-4 34H16z"/><path d="M22 22v-6a10 10 0 0 1 20 0v6"/>',
};
const icon = (cat, stroke) => `<svg viewBox="0 0 64 64" fill="none" stroke="${stroke||'#18231F'}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[cat]}</svg>`;

const P = [
 ['Smartphone Nova X5 128 GB 6.5"', 'tecnologia', 1199, 1499, 4.7, 2381, true, 'TecnoAndes', {'Pantalla':'6.5" AMOLED','Memoria':'128 GB','Cámara':'50 MP','Batería':'5000 mAh'}],
 ['Laptop Orbis 14" Ryzen 5 16 GB RAM', 'tecnologia', 2899, 3499, 4.6, 812, true, 'CompuPlaza', {'Procesador':'Ryzen 5 7530U','RAM':'16 GB','Disco':'512 GB SSD','Peso':'1.4 kg'}],
 ['Audífonos inalámbricos Pulso Buds con cancelación de ruido', 'tecnologia', 189, 259, 4.4, 5120, true, 'SonidoPe', {'Autonomía':'30 h con estuche','Bluetooth':'5.3','Resistencia':'IPX4'}],
 ['Smartwatch Ritmo Fit pantalla AMOLED', 'tecnologia', 239, null, 4.3, 1450, false, 'TecnoAndes', {'Pantalla':'1.43" AMOLED','Sensores':'Ritmo cardiaco, SpO2','Batería':'10 días'}],
 ['Tablet Lumo 10.4" 64 GB', 'tecnologia', 699, 849, 4.5, 640, true, 'CompuPlaza', {'Pantalla':'10.4" 2K','Memoria':'64 GB','Batería':'7040 mAh'}],
 ['Refrigeradora Frío Andino 320 L No Frost', 'electro', 1849, 2199, 4.6, 402, true, 'ElectroSur', {'Capacidad':'320 L','Tecnología':'No Frost','Eficiencia':'Clase A'}],
 ['Lavadora carga superior 15 kg', 'electro', 1399, null, 4.5, 318, true, 'ElectroSur', {'Capacidad':'15 kg','Programas':'12','Garantía':'2 años'}],
 ['Licuadora de alta potencia 1.5 L', 'electro', 149, 199, 4.4, 2210, false, 'CocinaMás', {'Potencia':'1000 W','Vaso':'Vidrio 1.5 L','Velocidades':'5 + pulso'}],
 ['Freidora de aire 5.5 L digital', 'electro', 259, 349, 4.7, 3890, true, 'CocinaMás', {'Capacidad':'5.5 L','Potencia':'1700 W','Programas':'8'}],
 ['Sofá 3 cuerpos tela gris', 'hogar', 1290, 1590, 4.3, 154, true, 'MueblesCasa', {'Medidas':'200 × 85 × 80 cm','Material':'Tela antimanchas','Armado':'Incluido'}],
 ['Juego de sábanas 2 plazas algodón 180 hilos', 'hogar', 89, 119, 4.5, 980, false, 'TextilHogar', {'Tamaño':'2 plazas','Material':'100% algodón','Piezas':'4'}],
 ['Lámpara de pie nórdica', 'hogar', 129, null, 4.2, 220, false, 'DecoLuz', {'Altura':'150 cm','Casquillo':'E27','Material':'Madera y tela'}],
 ['Set de ollas acero inoxidable 7 piezas', 'hogar', 249, 329, 4.6, 1105, true, 'CocinaMás', {'Piezas':'7','Material':'Acero 18/10','Apto':'Inducción'}],
 ['Polo algodón pima hombre', 'moda', 49, 69, 4.6, 3320, false, 'PimaStyle', {'Material':'Algodón pima','Tallas':'S a XL','Corte':'Regular'}],
 ['Casaca cortavientos mujer', 'moda', 139, 189, 4.4, 512, false, 'UrbanaWear', {'Material':'Poliéster','Impermeable':'Sí','Tallas':'XS a L'}],
 ['Zapatillas urbanas unisex', 'moda', 199, null, 4.5, 2045, true, 'PasoFirme', {'Tallas':'36 a 44','Suela':'Caucho','Color':'Blanco'}],
 ['Bicicleta montañera aro 29 21 cambios', 'deportes', 899, 1099, 4.5, 288, true, 'RutaBike', {'Aro':'29','Cambios':'21','Frenos':'Disco mecánico'}],
 ['Mancuernas ajustables 20 kg par', 'deportes', 219, 279, 4.6, 760, true, 'FitZona', {'Peso total':'20 kg','Discos':'Hierro fundido','Incluye':'Maletín'}],
 ['Mat de yoga antideslizante 6 mm', 'deportes', 59, 79, 4.7, 1890, false, 'FitZona', {'Grosor':'6 mm','Medidas':'183 × 61 cm','Material':'TPE'}],
 ['Protector solar facial FPS 50', 'belleza', 54, null, 4.8, 4210, false, 'DermaPlus', {'FPS':'50+','Contenido':'50 ml','Tipo de piel':'Todo tipo'}],
 ['Secadora de cabello iónica 2200 W', 'belleza', 129, 179, 4.4, 690, false, 'BellaPro', {'Potencia':'2200 W','Velocidades':'3','Tecnología':'Iónica'}],
 ['Bloques de construcción 500 piezas', 'juguetes', 99, 139, 4.7, 1340, false, 'JugueLandia', {'Piezas':'500','Edad':'6+ años','Material':'Plástico ABS'}],
 ['Carro a control remoto 4x4', 'juguetes', 169, 219, 4.3, 410, true, 'JugueLandia', {'Escala':'1:16','Batería':'Recargable','Alcance':'50 m'}],
 ['Café tostado en grano 1 kg', 'super', 59, 72, 4.8, 2630, false, 'CafetalPe', {'Origen':'Selva central','Tueste':'Medio','Peso':'1 kg'}],
 ['Aceite de oliva extra virgen 1 L', 'super', 42, null, 4.6, 980, false, 'Despensa', {'Contenido':'1 L','Tipo':'Extra virgen'}],
 ['Pack de agua mineral 6 × 2.5 L', 'super', 24, 29, 4.5, 3105, false, 'Despensa', {'Contenido':'6 × 2.5 L','Tipo':'Sin gas'}],
];
const initialProducts = P.map((p,i)=>({id:i+1,name:p[0],cat:p[1],price:p[2],old:p[3],rating:p[4],reviews:p[5],free:p[6]||p[2]>=99,seller:p[7],specs:p[8]}));
const savedProducts = load('kanasta-products', null);
let PRODUCTS = Array.isArray(savedProducts) && savedProducts.every(isValidProduct) ? savedProducts : initialProducts;

const $ = s => document.querySelector(s);
const fmt = n => 'S/ ' + n.toLocaleString('es-PE',{minimumFractionDigits:0,maximumFractionDigits:2});
const catOf = id => CATS.find(c=>c.id===id);
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const stars = r => '★★★★★'.slice(0,Math.round(r)) + '☆☆☆☆☆'.slice(0,5-Math.round(r));
const pct = p => p.old ? Math.round((1-p.price/p.old)*100) : 0;
function isValidProduct(product){
  return product && Number.isInteger(product.id) && typeof product.name==='string' &&
    CATS.some(category=>category.id===product.cat) && Number.isFinite(product.price) &&
    (product.old===null || Number.isFinite(product.old)) && Number.isFinite(product.rating) &&
    Number.isInteger(product.reviews) && typeof product.free==='boolean' &&
    typeof product.seller==='string' && product.specs && typeof product.specs==='object';
}

function load(k, d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } }
function save(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }

const state = {
  cart: load('kanasta-cart', {}),
  favs: new Set(load('kanasta-favs', [])),
  cat: null, q:'', maxPrice:5000, free:false, deal:false, onlyFav:false, sort:'rel'
};

/* Fotos propias: guarda el archivo en img/ y agrégalo aquí, ej. { 1: 'img/celular.jpg' } */
const FOTOS = {};
const foto = p => p.id>P.length
  ? `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[p.cat]}</svg>`
  : `<img src="${FOTOS[p.id] || `img/${p.id}.jpg`}" onerror="this.onerror=null;this.src='img/${p.id}.svg'" alt="">`;

function cardHTML(p){
  const c = catOf(p.cat), off = pct(p);
  return `<article class="card" data-id="${p.id}" tabindex="0" role="button" aria-label="${escapeHTML(p.name)}">
    ${off>=20?'<span class="tag">Oferta</span>':''}
    <button class="fav" data-fav="${p.id}" aria-pressed="${state.favs.has(p.id)}" aria-label="Agregar a favoritos"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>
    <div class="img" style="background:${c.color}">${foto(p)}</div>
    <div class="body">
      ${p.old?`<span class="old num">${fmt(p.old)}</span>`:'<span class="old" style="visibility:hidden">.</span>'}
      <div class="price-row"><span class="price num">${fmt(p.price)}</span>${off?`<span class="off">${off}% OFF</span>`:''}</div>
      ${p.price>=300?`<span class="installments num">12 cuotas de ${fmt(Math.round(p.price/12*100)/100)} sin interés</span>`:''}
      ${p.free?'<span class="ship">Envío gratis</span>':''}
      <span class="name">${escapeHTML(p.name)}</span>
      <span class="rating"><span class="stars">${stars(p.rating)}</span><span class="num">${p.rating} (${p.reviews.toLocaleString('es-PE')})</span></span>
    </div>
  </article>`;
}

function renderNav(){
  $('#catsNav').innerHTML = `<button data-cat="" aria-pressed="${!state.cat}">Todas</button>` + CATS.map(c=>`<button data-cat="${c.id}" aria-pressed="${state.cat===c.id}">${c.name}</button>`).join('');
  $('#fCats').innerHTML = `<button class="chip" data-cat="" aria-pressed="${!state.cat}">Todas</button>` + CATS.map(c=>`<button class="chip" data-cat="${c.id}" aria-pressed="${state.cat===c.id}">${c.name}</button>`).join('');
}
function renderCats(){
  $('#catGrid').innerHTML = CATS.map(c=>`<button class="cat-card" data-cat="${c.id}"><span class="ic" style="background:${c.color}">${icon(c.id).replace('<svg','<svg width="28" height="28"')}</span>${c.name}</button>`).join('');
}
function renderRail(){
  const deals = PRODUCTS.filter(p=>p.old).sort((a,b)=>pct(b)-pct(a)).slice(0,10);
  $('#rail').innerHTML = deals.map(cardHTML).join('');
}
function filtered(){
  const q = state.q.trim().toLowerCase();
  let list = PRODUCTS.filter(p =>
    (!state.cat || p.cat===state.cat) &&
    (!q || p.name.toLowerCase().includes(q) || catOf(p.cat).name.toLowerCase().includes(q) || p.seller.toLowerCase().includes(q)) &&
    p.price <= state.maxPrice && (!state.free || p.free) && (!state.deal || p.old) && (!state.onlyFav || state.favs.has(p.id)));
  if(state.sort==='asc') list.sort((a,b)=>a.price-b.price);
  if(state.sort==='desc') list.sort((a,b)=>b.price-a.price);
  if(state.sort==='rating') list.sort((a,b)=>b.rating-a.rating||b.reviews-a.reviews);
  return list;
}
function renderGrid(){
  const list = filtered();
  $('#grid').innerHTML = list.length ? list.map(cardHTML).join('') :
    `<div class="empty"><b>No encontramos productos con esos filtros.</b><br>Prueba con otra palabra o limpia los filtros.</div>`;
  $('#resultsCount').textContent = `${list.length} resultado${list.length===1?'':'s'}`;
  let title = state.cat ? catOf(state.cat).name : 'Todos los productos';
  if(state.q) title = `Resultados para “${state.q}”`;
  if(state.onlyFav) title = 'Mis favoritos';
  $('#catalogTitle').textContent = title;
}
function renderAll(){ renderNav(); renderCats(); renderRail(); renderGrid(); updateBadges(); }

function updateBadges(){
  const n = Object.values(state.cart).reduce((a,b)=>a+b,0);
  $('#cartCount').textContent = n; $('#cartCount').dataset.n = n;
  $('#favCount').textContent = state.favs.size; $('#favCount').dataset.n = state.favs.size;
}
let toastT;
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.hidden=false; clearTimeout(toastT); toastT=setTimeout(()=>t.hidden=true,2200); }

function setCat(cat){ state.cat = cat || null; state.q=''; $('#q').value=''; state.onlyFav=false; $('#fFav').checked=false; renderAll(); $('#catalogSec').scrollIntoView({behavior:'smooth'}); }

function toggleFav(id){
  state.favs.has(id) ? state.favs.delete(id) : state.favs.add(id);
  save('kanasta-favs',[...state.favs]);
  document.querySelectorAll(`[data-fav="${id}"]`).forEach(b=>b.setAttribute('aria-pressed',state.favs.has(id)));
  updateBadges(); if(state.onlyFav) renderGrid();
  toast(state.favs.has(id)?'Agregado a favoritos':'Quitado de favoritos');
}
function addToCart(id, qty){
  state.cart[id] = (state.cart[id]||0) + qty; save('kanasta-cart',state.cart); updateBadges();
  toast(`Agregado al carrito (${qty})`);
}

/* Modal */
let modalQty = 1;
function openProduct(id){
  const p = PRODUCTS.find(x=>x.id===id), c = catOf(p.cat), off=pct(p);
  modalQty = 1;
  const ov = $('#overlay');
  ov.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-label="${escapeHTML(p.name)}">
    <button class="close" data-close aria-label="Cerrar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <div class="m-img" style="background:${c.color}">${foto(p)}</div>
    <div class="m-info">
      <span class="seller">Nuevo · ${p.reviews.toLocaleString('es-PE')} vendidos · ${c.name}</span>
      <h2>${escapeHTML(p.name)}</h2>
      <span class="rating"><span class="stars">${stars(p.rating)}</span><span class="num">${p.rating} de 5</span></span>
      ${p.old?`<span class="old num">${fmt(p.old)}</span>`:''}
      <div class="price-row"><span class="price num" style="font-size:32px">${fmt(p.price)}</span>${off?`<span class="off">${off}% OFF</span>`:''}</div>
      ${p.price>=300?`<span class="installments num">en 12 cuotas de ${fmt(Math.round(p.price/12*100)/100)} sin interés</span>`:''}
      <span class="ship">${p.free?'Envío gratis · Llega en 2 a 4 días hábiles':'Envío desde S/ 9.90 · Gratis desde S/ 99'}</span>
      <div style="display:flex;align-items:center;gap:12px">Cantidad:
        <div class="qty"><button data-q="-1" aria-label="Menos">−</button><span id="mq" class="num">1</span><button data-q="1" aria-label="Más">+</button></div>
      </div>
      <button class="btn btn-primary" data-buy="${p.id}">Comprar ahora</button>
      <button class="btn btn-secondary" data-add="${p.id}">Agregar al carrito</button>
      <span class="seller">Vendido por <b>${escapeHTML(p.seller)}</b> · Compra protegida</span>
      <ul class="specs">${Object.entries(p.specs).map(([k,v])=>`<li><span>${escapeHTML(k)}</span><span>${escapeHTML(v)}</span></li>`).join('')}</ul>
    </div></div>`;
  ov.hidden = false; ov.querySelector('[data-close]').focus();
}
function closeOverlay(){ $('#overlay').hidden = true; $('#overlay').innerHTML=''; }

/* Carrito */
function renderCart(){
  const body=$('#cartBody'), foot=$('#cartFoot');
  const ids = Object.keys(state.cart).filter(id=>state.cart[id]>0);
  if(!ids.length){
    body.innerHTML = `<div class="done"><svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linecap="round"><path d="M3 4h2l2.4 11h10.8L21 7H6.2"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg><h4>Tu carrito está vacío</h4><p>Agrega productos desde el catálogo para verlos aquí.</p></div>`;
    foot.innerHTML = ''; return;
  }
  let sub=0, saved=0, allFree=true;
  body.innerHTML = ids.map(id=>{
    const p=PRODUCTS.find(x=>x.id==id), q=state.cart[id]; sub+=p.price*q; if(p.old) saved+=(p.old-p.price)*q;
    return `<div class="line"><div class="thumb" style="background:${catOf(p.cat).color}">${foto(p)}</div>
      <div class="t"><div>${escapeHTML(p.name)}</div><div class="qty" style="margin-top:6px"><button data-cq="${id}" data-d="-1" aria-label="Menos">−</button><span class="num">${q}</span><button data-cq="${id}" data-d="1" aria-label="Más">+</button></div><br><button class="rm" data-rm="${id}">Eliminar</button></div>
      <b class="num">${fmt(p.price*q)}</b></div>`;
  }).join('');
  const ship = sub>=99 ? 0 : 9.9;
  foot.innerHTML = `
    <div class="sum"><span>Subtotal</span><span class="num">${fmt(sub)}</span></div>
    ${saved?`<div class="sum" style="color:var(--good)"><span>Ahorras</span><span class="num">−${fmt(saved)}</span></div>`:''}
    <div class="sum"><span>Envío</span><span class="num">${ship?fmt(ship):'<b style="color:var(--good)">Gratis</b>'}</span></div>
    <div class="sum total"><span>Total</span><span class="num">${fmt(Math.round((sub+ship)*100)/100)}</span></div>
    <button class="btn btn-primary" id="checkout">Elegir método de pago</button>`;
}
function openCart(){ renderCart(); $('#drawer').hidden=false; $('#overlay').hidden=false; $('#overlay').innerHTML=''; $('#closeCart').focus(); }
function closeCart(){ $('#drawer').hidden=true; $('#overlay').hidden=true; }

/* Eventos */
document.addEventListener('click', e=>{
  const t = e.target;
  const fav = t.closest('[data-fav]'); if(fav){ e.stopPropagation(); toggleFav(+fav.dataset.fav); return; }
  const cat = t.closest('[data-cat]'); if(cat){ setCat(cat.dataset.cat); return; }
  const card = t.closest('.card'); if(card){ openProduct(+card.dataset.id); return; }
  if(t.closest('[data-close]') || t.id==='overlay'){ closeOverlay(); closeCart(); return; }
  const q = t.closest('[data-q]'); if(q){ modalQty=Math.max(1,modalQty+ +q.dataset.q); $('#mq').textContent=modalQty; return; }
  const add = t.closest('[data-add]'); if(add){ addToCart(+add.dataset.add, modalQty); closeOverlay(); return; }
  const buy = t.closest('[data-buy]'); if(buy){ addToCart(+buy.dataset.buy, modalQty); closeOverlay(); openCart(); return; }
  const cq = t.closest('[data-cq]'); if(cq){ const id=cq.dataset.cq; state.cart[id]=Math.max(0,state.cart[id]+ +cq.dataset.d); if(!state.cart[id]) delete state.cart[id]; save('kanasta-cart',state.cart); updateBadges(); renderCart(); return; }
  const rm = t.closest('[data-rm]'); if(rm){ delete state.cart[rm.dataset.rm]; save('kanasta-cart',state.cart); updateBadges(); renderCart(); return; }
  if(t.closest('#checkout')){ openCheckout(); return; }
  if(t.closest('#keepShopping')){ closeCart(); return; }
});
document.addEventListener('keydown', e=>{
  if(e.key==='Escape'){ closeOverlay(); closeCart(); }
  if((e.key==='Enter'||e.key===' ') && e.target.classList?.contains('card')){ e.preventDefault(); openProduct(+e.target.dataset.id); }
});
$('#cartBtn').onclick = openCart;
$('#closeCart').onclick = closeCart;
$('#home').onclick = ()=>{ state.cat=null; state.q=''; $('#q').value=''; renderAll(); window.scrollTo({top:0,behavior:'smooth'}); };
$('#favBtn').onclick = ()=>{ state.onlyFav=true; $('#fFav').checked=true; state.cat=null; renderAll(); $('#catalogSec').scrollIntoView({behavior:'smooth'}); };
$('#searchForm').addEventListener('submit', e=>{ e.preventDefault(); state.q=$('#q').value; state.cat=null; renderAll(); $('#catalogSec').scrollIntoView({behavior:'smooth'}); });
$('#fPrice').oninput = e=>{ state.maxPrice=+e.target.value; $('#fPriceLbl').textContent='Hasta '+fmt(state.maxPrice); renderGrid(); };
$('#fShip').onchange = e=>{ state.free=e.target.checked; renderGrid(); };
$('#fDeal').onchange = e=>{ state.deal=e.target.checked; renderGrid(); };
$('#fFav').onchange = e=>{ state.onlyFav=e.target.checked; renderGrid(); };
$('#fSort').onchange = e=>{ state.sort=e.target.value; renderGrid(); };
$('#toggleFilters').onclick = ()=> $('#filters').classList.toggle('open');
$('#clearFilters').onclick = ()=>{ Object.assign(state,{cat:null,q:'',maxPrice:5000,free:false,deal:false,onlyFav:false,sort:'rel'}); $('#q').value=''; $('#fPrice').value=5000; $('#fPriceLbl').textContent='Hasta S/ 5,000'; ['#fShip','#fDeal','#fFav'].forEach(s=>$(s).checked=false); $('#fSort').value='rel'; renderAll(); };

/* Admin local de demostración: los cambios se guardan solo en este navegador. */
let editingProductId = null;
function persistProducts(nextProducts){
  try{
    localStorage.setItem('kanasta-products', JSON.stringify(nextProducts));
  }catch(error){
    console.error('No se pudo guardar el catálogo local.', error);
    toast('No se pudo guardar el producto en este navegador');
    return false;
  }
  PRODUCTS = nextProducts;
  return true;
}
function resetAdminForm(){
  editingProductId = null;
  $('#adminForm').reset();
  $('#adminSave').textContent = 'Agregar producto';
  $('#adminCancel').hidden = true;
}
function renderAdmin(){
  $('#adminList').innerHTML = PRODUCTS.map(product=>`
    <article class="admin-item">
      <div><b>${escapeHTML(product.name)}</b><small>${catOf(product.cat).name} · ${fmt(product.price)} · ${escapeHTML(product.seller)}</small></div>
      <div class="admin-item-actions">
        <button class="link" type="button" data-admin-edit="${product.id}">Editar</button>
        <button class="link admin-delete" type="button" data-admin-delete="${product.id}">Quitar</button>
      </div>
    </article>
  `).join('');
}
function openAdmin(){
  $('#adminCategory').innerHTML = CATS.map(category=>`<option value="${category.id}">${category.name}</option>`).join('');
  $('#adminPanel').hidden = false;
  renderAdmin();
  $('#adminPanel').scrollIntoView({behavior:'smooth'});
}
$('#adminToggle').addEventListener('click', openAdmin);
$('#closeAdmin').addEventListener('click', ()=>{ resetAdminForm(); $('#adminPanel').hidden = true; });
$('#adminCancel').addEventListener('click', resetAdminForm);
$('#adminForm').addEventListener('submit', event=>{
  event.preventDefault();
  const name = $('#adminName').value.trim();
  const price = Number($('#adminPrice').value);
  const oldPriceInput = $('#adminOldPrice').value;
  const old = oldPriceInput ? Number(oldPriceInput) : null;
  const category = $('#adminCategory').value;
  const seller = $('#adminSeller').value.trim();
  if(!name || !seller || !CATS.some(item=>item.id===category) || !Number.isFinite(price) || price<=0 ||
      (old!==null && (!Number.isFinite(old) || old<=price))){
    toast('Revisa los datos: el precio anterior debe superar el precio actual');
    return;
  }
  const current = editingProductId===null ? null : PRODUCTS.find(product=>product.id===editingProductId);
  const product = {
    id: current?.id ?? Math.max(0,...PRODUCTS.map(item=>item.id))+1,
    name, cat:category, price, old, rating:current?.rating ?? 4.5,
    reviews:current?.reviews ?? 0, free:$('#adminFree').checked,
    seller, specs:current?.specs ?? {}
  };
  const next = current
    ? PRODUCTS.map(item=>item.id===editingProductId ? product : item)
    : [...PRODUCTS, product];
  if(!persistProducts(next)) return;
  resetAdminForm();
  renderAll();
  renderAdmin();
  toast(current ? 'Producto actualizado en este navegador' : 'Producto agregado en este navegador');
});
$('#adminList').addEventListener('click', event=>{
  const editButton = event.target.closest('[data-admin-edit]');
  if(editButton){
    const product = PRODUCTS.find(item=>item.id===Number(editButton.dataset.adminEdit));
    if(!product) return;
    editingProductId = product.id;
    $('#adminName').value = product.name;
    $('#adminCategory').value = product.cat;
    $('#adminPrice').value = product.price;
    $('#adminOldPrice').value = product.old ?? '';
    $('#adminSeller').value = product.seller;
    $('#adminFree').checked = product.free;
    $('#adminSave').textContent = 'Guardar cambios';
    $('#adminCancel').hidden = false;
    $('#adminName').focus();
    return;
  }
  const deleteButton = event.target.closest('[data-admin-delete]');
  if(!deleteButton) return;
  const id = Number(deleteButton.dataset.adminDelete);
  const next = PRODUCTS.filter(product=>product.id!==id);
  if(next.length===PRODUCTS.length) return;
  if(!persistProducts(next)) return;
  delete state.cart[id];
  state.favs.delete(id);
  save('kanasta-cart',state.cart);
  save('kanasta-favs',[...state.favs]);
  resetAdminForm();
  renderAll();
  renderAdmin();
  toast('Producto quitado de este navegador');
});

/* Carrusel */
const slides=$('#slides'); let cur=0;
function go(i){ cur=(i+3)%3; slides.scrollTo({left:slides.clientWidth*cur,behavior:'smooth'}); }
$('#prevSlide').onclick=()=>go(cur-1); $('#nextSlide').onclick=()=>go(cur+1);
slides.addEventListener('scroll',()=>{ cur=Math.round(slides.scrollLeft/slides.clientWidth); document.querySelectorAll('#dots span').forEach((d,i)=>d.classList.toggle('on',i===cur)); },{passive:true});
slides.tabIndex=0; slides.addEventListener('keydown',e=>{ if(e.key==='ArrowRight')go(cur+1); if(e.key==='ArrowLeft')go(cur-1); });
let auto = setInterval(()=>go(cur+1), 6000);
slides.addEventListener('pointerdown',()=>clearInterval(auto));
if(matchMedia('(prefers-reduced-motion: reduce)').matches) clearInterval(auto);
const rail=$('#rail');
$('#railPrev').onclick=()=>rail.scrollBy({left:-rail.clientWidth*.8,behavior:'smooth'});
$('#railNext').onclick=()=>rail.scrollBy({left:rail.clientWidth*.8,behavior:'smooth'});

renderCats(); renderRail(); renderAll();
