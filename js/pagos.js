/* Métodos de pago (SIMULACIÓN): no se envía ni se guarda ningún dato. */
const METODOS = {
  tarjeta: ['Tarjeta de crédito o débito', 'Pago aprobado'],
  yape: ['Yape', 'Pago aprobado'],
  plin: ['Plin', 'Pago aprobado'],
  transferencia: ['Transferencia bancaria', 'Pago en verificación'],
  efectivo: ['PagoEfectivo', 'Pendiente de pago'],
  entrega: ['Pago contra entrega', 'Pedido registrado'],
};

function totals(){
  const sub = Object.entries(state.cart).reduce((s,[id,q]) => s + PRODUCTS.find(p=>p.id==id).price*q, 0);
  const ship = sub >= 99 ? 0 : 9.9;
  return Math.round((sub+ship)*100)/100;
}

const campo = (label, attrs) => `<label>${label}<input ${attrs} required autocomplete="off"></label>`;
const celular = campo('Celular', 'inputmode="numeric" pattern="9[0-9]{8}" maxlength="9" placeholder="9XXXXXXXX" title="9 dígitos que empiecen en 9"');
const codigo = campo('Código de aprobación', 'inputmode="numeric" pattern="[0-9]{6}" maxlength="6" placeholder="6 dígitos"');

function camposDe(m, total){
  const cuotas = (total>=300 ? [1,3,6,12] : [1]).map(n =>
    `<option value="${n}">${n===1 ? 'Sin cuotas' : `${n} cuotas de ${fmt(Math.round(total/n*100)/100)}`}</option>`).join('');
  return {
    tarjeta: `<p>Tarjeta de prueba: 4111 1111 1111 1111. No ingreses datos reales.</p>
      ${campo('Número de tarjeta', 'id="num" inputmode="numeric" maxlength="23"')}
      ${campo('Nombre del titular', '')}
      <div class="dos">${campo('Vence (MM/AA)', 'id="vence" placeholder="12/28" maxlength="5"')}
      ${campo('CVV', 'type="password" inputmode="numeric" pattern="[0-9]{3,4}" maxlength="4"')}</div>
      <label>Cuotas (solo crédito)<select>${cuotas}</select></label>`,
    yape: `<p>Genera tu código de aprobación en la app de Yape.</p>${celular}${codigo}`,
    plin: `<p>Confirma el pago desde la app de tu banco con Plin.</p>${celular}${codigo}`,
    transferencia: `<p>Cuenta ficticia de ejemplo: 000-0000000-0-00. No transfieras dinero.</p>
      <label>Banco<select><option>BCP</option><option>Interbank</option><option>BBVA</option><option>Scotiabank</option></select></label>
      ${campo('Número de operación', 'inputmode="numeric" pattern="[0-9]{6,12}" maxlength="12"')}`,
    efectivo: `<p>Te daremos un código CIP para pagar en agentes, bodegas o banca por internet.</p>${campo('Correo', 'type="email"')}`,
    entrega: `<p>Pagas en efectivo cuando recibas tu pedido.</p>${campo('Dirección de entrega', 'minlength="8"')}${celular}`,
  }[m];
}

function openCheckout(){
  const total = totals(), ov = $('#overlay');
  $('#drawer').hidden = true;
  ov.innerHTML = `<div class="pay" role="dialog" aria-modal="true" aria-label="Método de pago">
    <button type="button" class="close" data-close aria-label="Cerrar">✕</button>
    <h2>¿Cómo quieres pagar?</h2>
    <form id="payForm">
      <div class="metodos">${Object.entries(METODOS).map(([k,[n]],i) =>
        `<label><input type="radio" name="m" value="${k}" ${i?'':'checked'}> ${n}</label>`).join('')}</div>
      ${Object.keys(METODOS).map((k,i) => `<fieldset data-m="${k}" ${i?'hidden disabled':''}>${camposDe(k,total)}</fieldset>`).join('')}
      <button class="btn btn-primary">Confirmar ${fmt(total)}</button>
    </form></div>`;
  ov.hidden = false;
  ov.querySelector('input').focus();
}

/* Algoritmo de Luhn para el número de tarjeta */
function luhn(v){
  const d = v.replace(/\s/g,'');
  if(!/^\d{13,19}$/.test(d)) return false;
  return [...d].reverse().reduce((s,c,i) => { let n = +c; if(i%2){ n*=2; if(n>9) n-=9; } return s+n; }, 0) % 10 === 0;
}
function vigente(v){
  const m = v.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
  return !!m && new Date(2000 + +m[2], +m[1]) > new Date();
}

document.addEventListener('input', e => {
  const t = e.target;
  if(t.id==='num') t.setCustomValidity(luhn(t.value) ? '' : 'Número de tarjeta no válido');
  if(t.id==='vence') t.setCustomValidity(vigente(t.value) ? '' : 'Usa MM/AA con una fecha vigente');
});
document.addEventListener('change', e => {
  if(e.target.name!=='m') return;
  document.querySelectorAll('#payForm fieldset').forEach(f => f.hidden = f.disabled = f.dataset.m !== e.target.value);
});
document.addEventListener('submit', e => {
  if(e.target.id!=='payForm') return;
  e.preventDefault();
  const m = new FormData(e.target).get('m'), [nombre, estado] = METODOS[m], total = totals();
  const pedido = 'KN-' + Date.now().toString().slice(-8);
  const cip = m==='efectivo' ? `<p>Código CIP (ficticio): <b>${Math.floor(1e7 + Math.random()*9e7)}</b></p>` : '';
  state.cart = {}; save('kanasta-cart', state.cart); updateBadges();
  $('#overlay').innerHTML = `<div class="pay done" role="dialog" aria-modal="true">
    <h2>${estado}</h2><p>Pedido <b>${pedido}</b><br>${nombre}: ${fmt(total)}</p>${cip}
    <p>Esto es una simulación: no se realizó ningún cobro.</p>
    <button class="btn btn-primary" id="keepShopping">Seguir comprando</button></div>`;
});
