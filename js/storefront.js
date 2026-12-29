/* Customer-facing storefront for the active tenant: products, cart, checkout.
   The shop is PUBLIC — guests browse and buy without logging in; guest orders
   land in the first tenant (Firefly Handicrafts). Checkout creates real
   Order + Payment records (COD / demo card — no real card data). */
const Storefront = (() => {
  const CART_KEY = 'firefly_cart';
  const cart = () => { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch(e){ return []; } };
  const saveCart = c => localStorage.setItem(CART_KEY, JSON.stringify(c));
  const activeTenant = () => Session.current ? Session.current.tenantId : Session.firstTenant();
  const asUser = () => Session.current ? Session.current : { tenantId: activeTenant(), name: 'guest' };

  function shop(){
    const t = activeTenant();
    const store = DB.list('stores', t)[0] || {name:'Firefly Handicrafts', tagline:''};
    const products = DB.list('products', t).filter(p => p.status === 'active');
    const zones = DB.list('shippingzones', t).filter(z => z.active);
    document.getElementById('view').innerHTML =
      '<div class="page-head"><h1>' + UI.esc(store.name) + '</h1><span class="spacer"></span>' +
      '<button class="btn btn-ghost btn-sm" id="view-cart">Cart (' + cart().length + ')</button></div>' +
      '<p style="color:var(--muted)">' + UI.esc(store.tagline || 'Handmade pieces, made to order.') + '</p>' +
      (products.length ? '<div class="grid shop-grid">' + products.map(p =>
        '<div class="product-card"><div class="product-thumb">' +
        (p.image ? '<img src="' + UI.esc(p.image) + '" alt="' + UI.esc(p.name) + '" width="400" height="300" loading="lazy">' : UI.esc(p.name.slice(0,2).toUpperCase())) +
        '</div><div class="body"><strong>' + UI.esc(p.name) + '</strong><span>' + UI.money(p.price) + '</span>' +
        '<button class="btn btn-primary btn-sm" data-add="' + p.id + '">Add to cart</button></div></div>').join('') + '</div>'
      : '<div class="card empty"><h3>No products yet</h3><p>Add products in the admin to see them here.</p></div>') +
      '<button class="btn btn-primary cart-fab" id="cart-fab">Cart (' + cart().length + ')</button>';

    document.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', () => {
      const c = cart(); c.push(b.dataset.add); saveCart(c); UI.toast('Added to cart.', 'ok'); shop();
    }));
    document.getElementById('view-cart').addEventListener('click', openCart);
    document.getElementById('cart-fab').addEventListener('click', openCart);
    Storefront._zones = zones;
  }

  function openCart(){
    const t = activeTenant();
    const c = cart();
    const items = c.map(id => DB.get('products', id, t)).filter(Boolean);
    const sub = items.reduce((s,p) => s + Number(p.price||0), 0);
    const zones = Storefront._zones || [];
    UI.modal('<h3>Your cart</h3>' +
      (items.length ? '<ul style="padding-left:18px">' + items.map(p => '<li>' + UI.esc(p.name) + ' — ' + UI.money(p.price) + '</li>').join('') + '</ul>' : '<p>Your cart is empty.</p>') +
      (items.length ? '<div class="field"><label for="ck-coupon">Coupon code</label><input id="ck-coupon" class="input" placeholder="e.g. FIREFLY10"/></div>' +
      '<div class="field"><label for="ck-zone">Shipping</label><select id="ck-zone" class="input">' + zones.map(z => '<option value="' + z.id + '">' + UI.esc(z.name) + ' — ' + UI.money(z.rate) + '</option>').join('') + '</select></div>' +
      '<div class="field"><label for="ck-name">Full name</label><input id="ck-name" class="input"/></div>' +
      '<div class="field"><label for="ck-phone">Phone</label><input id="ck-phone" class="input"/></div>' +
      '<div class="field"><label for="ck-addr">Delivery address</label><input id="ck-addr" class="input"/></div>' +
      '<div class="field"><label for="ck-pay">Payment</label><select id="ck-pay" class="input"><option>COD</option><option>card (demo)</option></select></div>' +
      '<p><strong>Total: <span id="ck-total">' + UI.money(sub) + '</span></strong></p>' : '') +
      '<div class="row"><button class="btn btn-ghost" data-close>Close</button>' +
      (items.length ? '<button class="btn btn-primary" id="ck-place">Place order</button>' : '') + '</div>');

    if (!items.length) return;
    const zoneSel = document.getElementById('ck-zone');
    const totalEl = document.getElementById('ck-total');
    let discount = 0;
    const upd = () => {
      const z = zones.find(z => String(z.id) === zoneSel.value);
      const rate = z ? Number(z.rate) : 0;
      totalEl.textContent = UI.money(Math.max(0, sub - discount) + rate);
    };
    zoneSel.addEventListener('change', upd);
    document.getElementById('ck-coupon').addEventListener('input', e => {
      const code = DB.list('coupons', t).find(c => c.active && c.code.toLowerCase() === e.target.value.trim().toLowerCase());
      discount = code ? (code.type === 'percent' ? sub * code.value / 100 : code.value) : 0;
      upd();
    });
    upd();
    document.getElementById('ck-place').addEventListener('click', () => {
      const name = document.getElementById('ck-name').value.trim();
      const phone = document.getElementById('ck-phone').value.trim();
      const addr = document.getElementById('ck-addr').value.trim();
      if (!name || !phone || !addr){ UI.toast('Please fill name, phone and address.', 'err'); return; }
      const user = asUser();
      let cust = DB.list('customers', t).find(x => x.phone === phone);
      if (!cust) cust = DB.create('customers', {name, email:'', phone, city:'', notes:'From storefront checkout'}, user);
      const no = 'FF-' + Date.now().toString().slice(-5);
      DB.create('orders', {orderNo:no, customerId:cust.id, total:Math.max(0, sub - discount), status:'pending', placedAt:new Date().toISOString().slice(0,10), notes:'Address: ' + addr}, user);
      DB.create('payments', {orderRef:no, method:document.getElementById('ck-pay').value, amount:Math.max(0, sub - discount), status:'pending', paidAt:''}, user);
      saveCart([]);
      UI.close();
      UI.toast('Order ' + no + ' placed. Thank you!', 'ok');
      shop();
    });
  }

  return { shop, openCart };
})();