// Tiny Invoice: synthetic demo app for a testing tutorial (no real data).
const items = []; let discountRate = 0;
const CODES = { SAVE10: 0.10, WELCOME20: 0.20 };
const $ = id => document.getElementById(id);
function money(n) { return n.toFixed(2); }
function totals() {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = subtotal * discountRate;               // SPEC rule 3: discount before VAT
  const vat = (subtotal - discount) * 0.12;               // SPEC rule 4: VAT on the discounted amount
  const total = subtotal - discount + vat;
  return { subtotal, discount, vat, total };
}
function render() {
  $('rows').innerHTML = items.map(i => `<tr><td>${i.name}</td><td>${i.qty}</td><td>${money(i.price)}</td><td>${money(i.price * i.qty)}</td></tr>`).join('');
  const t = totals();
  $('subtotal').textContent = money(t.subtotal); $('discount').textContent = money(t.discount);
  $('vat').textContent = money(t.vat); $('total').textContent = money(t.total);
}
$('add').addEventListener('submit', e => {
  e.preventDefault();
  items.push({ name: $('name').value, price: parseFloat($('price').value), qty: parseInt($('qty').value, 10) || 1 });
  $('add').reset(); $('qty').value = 1; render();
});
$('apply').addEventListener('click', () => {
  const code = $('code').value.trim().toUpperCase();      // SPEC rule 2: codes are not case-sensitive
  if (CODES[code] !== undefined) { discountRate = CODES[code]; $('msg').textContent = 'Code applied'; $('msg').className = ''; }
  else { $('msg').textContent = 'Invalid code'; $('msg').className = 'err'; }
  render();
});
render();
