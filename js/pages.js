/* Marketing site, pricing, auth (demo), dynamic-upgrade page, super admin panel. */
const Pages = (() => {
  const wrap = html => { document.getElementById('view').innerHTML = html; window.scrollTo(0,0); };

  function home(){ wrap(
    '<div class="hero"><div><h1>Open your own online store, today.</h1>' +
    '<p class="lede">StoreBuilder gives you a theme, products, cart, checkout and orders — everything a small shop needs to start selling online in Pakistan.</p>' +
    '<div class="hero-actions"><a class="btn btn-primary" href="#/signup">Start free demo</a><a class="btn btn-ghost" href="#/pricing">See pricing</a></div></div>' +
    '<div class="hero-art">Your store, your brand, live in minutes.</div></div>' +
    '<div class="section"><h2>What you get</h2><div class="grid cards3">' +
    card('Storefront', 'A themed shop with products, cart and checkout.') +
    card('Orders & payments', 'Track orders, COD and demo card payments.') +
    card('Reports', 'Dashboard totals and a printable activity report.') + '</div></div>' +
    '<div class="section"><h2>How it works</h2><ol class="steps">' +
    '<li>Create your tenant and store.</li><li>Add categories and products.</li><li>Share your storefront and take orders.</li></ol></div>'); }
  const card = (t,d) => '<div class="card"><h3>' + t + '</h3><p>' + d + '</p></div>';

  const about = () => wrap('<div class="section"><h1>About StoreBuilder</h1><p>StoreBuilder is a demo project built to teach how a multi-tenant e-commerce platform works. Every screen — from products to subscriptions — is fully functional against browser storage.</p><p>It is a learning project: no real payments are processed and no real personal data should be entered.</p></div>');
  const features = () => wrap('<div class="section"><h1>Features</h1><div class="grid cards3">' +
    ['Themes','Products & variants','Inventory','Coupons','Shipping zones','Couriers','Customers','Orders','Returns','Reviews','Analytics','Audit log']
    .map(f => card(f, 'Full create, read, update and delete support.')).join('') + '</div></div>');
  const services = () => wrap('<div class="section"><h1>Services</h1><div class="grid cards3">' +
    card('Store setup', 'We help you configure your first store and theme.') +
    card('Product import', 'Bring your catalogue in as JSON.') +
    card('Training', 'Simple guides for owners and staff.') + '</div></div>');

  function contact(){
    wrap('<div class="section"><h1>Contact us</h1><p>Demo form — messages are saved to the Contact Messages module of the demo tenant.</p>' +
      '<form id="ct-form" class="card" novalidate>' +
      '<div class="field"><label for="ct-name">Name *</label><input id="ct-name" class="input"/><p class="err">Required.</p></div>' +
      '<div class="field"><label for="ct-email">Email *</label><input id="ct-email" class="input" type="email"/><p class="err">Valid email required.</p></div>' +
      '<div class="field"><label for="ct-sub">Subject *</label><input id="ct-sub" class="input"/><p class="err">Required.</p></div>' +
      '<div class="field"><label for="ct-msg">Message *</label><textarea id="ct-msg" class="input"></textarea><p class="err">Required.</p></div>' +
      '<button class="btn btn-primary">Send message</button></form>');
    document.getElementById('ct-form').addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      ['ct-name','ct-email','ct-sub','ct-msg'].forEach(id => {
        const el = document.getElementById(id), f = el.closest('.field');
        const bad = !el.value.trim() || (id === 'ct-email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value));
        f.classList.toggle('invalid', bad); if (bad) ok = false;
      });
      if (!ok) return;
      const t = Session.current ? Session.current.tenantId : Session.firstTenant();
      DB.create('messages', {name:ct('ct-name'), email:ct('ct-email'), subject:ct('ct-sub'), message:ct('ct-msg'), status:'new'}, {tenantId:t, name:'contact form'});
      UI.toast('Message sent. We will reply by email.', 'ok');
      e.target.reset();
    });
  }
  const ct = id => document.getElementById(id).value.trim();

  function pricing(){ wrap('<div class="section"><h1>Pricing</h1><p>Simple monthly plans in PKR. Cancel any time from your subscription screen.</p>' +
    '<div class="grid cards3">' +
    plan('Basic', 6000, '1 store · 100 products · COD · email support') +
    plan('Pro', 12000, '3 stores · unlimited products · coupons · analytics') +
    plan('Enterprise', 24000, '10 stores · branches · couriers · priority support') + '</div>' +
    '<p style="margin-top:24px"><a class="btn btn-primary" href="#/signup">Start now</a></p>'); }
  const plan = (n,p,f) => '<div class="card"><h3>' + n + '</h3><div class="price">' + UI.money(p) + '<small> / month</small></div><p>' + f + '</p></div>';

  function login(){
    wrap('<div class="auth-wrap"><h1>Login</h1>' +
      '<p class="demo-note">Demo only: no real passwords are collected. Any password works.</p>' +
      '<form id="lg-form" class="card" novalidate>' +
      '<div class="field"><label for="lg-role">Role</label><select id="lg-role" class="input"><option value="owner">Store owner</option><option value="staff">Staff</option><option value="customer">Customer</option><option value="super_admin">Super admin</option></select></div>' +
      '<div class="field"><label for="lg-tenant">Store / tenant</label><select id="lg-tenant" class="input"></select></div>' +
      '<div class="field"><label for="lg-name">Your name</label><input id="lg-name" class="input" value="Demo User"/></div>' +
      '<div class="field"><label for="lg-pass">Password (anything)</label><input id="lg-pass" class="input" type="password"/></div>' +
      '<button class="btn btn-primary">Login</button> <a class="btn btn-ghost" href="#/signup">Sign up</a></form></div>');
    const sel = document.getElementById('lg-tenant');
    DB.list('tenants', 0).forEach(t => sel.add(new Option(t.name, t.id)));
    document.getElementById('lg-form').addEventListener('submit', e => {
      e.preventDefault();
      const role = document.getElementById('lg-role').value;
      Session.login({ role, tenantId:Number(sel.value), name:document.getElementById('lg-name').value.trim() || 'Demo User' });
      /* Customers land straight in the shop; staff and owners in the admin. */
      location.hash = role === 'customer' ? '#/storefront' : '#/app/dashboard';
    });
  }

  function signup(){
    wrap('<div class="auth-wrap"><h1>Sign up</h1>' +
      '<p class="demo-note">Demo only — creates a demo tenant in this browser. Never enter real personal data.</p>' +
      '<form id="su-form" class="card" novalidate>' +
      '<div class="field"><label for="su-store">Store name *</label><input id="su-store" class="input"/><p class="err">Required.</p></div>' +
      '<div class="field"><label for="su-name">Your name *</label><input id="su-name" class="input"/><p class="err">Required.</p></div>' +
      '<div class="field"><label for="su-email">Email *</label><input id="su-email" class="input" type="email"/><p class="err">Valid email required.</p></div>' +
      '<div class="field"><label for="su-plan">Plan</label><select id="su-plan" class="input"></select></div>' +
      '<button class="btn btn-primary">Create my store</button></form></div>');
    const ps = document.getElementById('su-plan');
    DB.list('plans', 0).forEach(p => ps.add(new Option(p.name + ' — ' + UI.money(p.price) + '/mo', p.id)));
    document.getElementById('su-form').addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      ['su-store','su-name','su-email'].forEach(id => {
        const el = document.getElementById(id), f = el.closest('.field');
        const bad = !el.value.trim() || (id === 'su-email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value));
        f.classList.toggle('invalid', bad); if (bad) ok = false;
      });
      if (!ok) return;
      const tenant = DB.create('tenants', {name:ct('su-store'), ownerName:ct('su-name'), planId:Number(ps.value), city:'', status:'active'}, {tenantId:0, name:ct('su-name')});
      DB.create('stores', {name:ct('su-store'), tagline:'', category:'Other', phone:'', status:'active', description:''}, {tenantId:tenant.id, name:ct('su-name')});
      Session.login({ role:'owner', tenantId:tenant.id, name:ct('su-name') });
      UI.toast('Your store is ready!', 'ok');
      location.hash = '#/app/dashboard';
    });
  }

  /* Explains the static demo and the Python + PostgreSQL upgrade path. */
  function dynamic(){ wrap('<div class="section" style="max-width:760px"><h1>Do you want to make this DYNAMIC?</h1>' +
    '<p>Right now all data lives <strong>only in this browser</strong> (localStorage). That means: your data is not shared with other people or devices, clearing browser data erases it, and there are no real logins.</p>' +
    '<h2>The next step: Python + PostgreSQL</h2><ol class="steps">' +
    '<li>Run a Python (Flask) server with a PostgreSQL database — real tables for every module.</li>' +
    '<li>Replace the functions in <code>js/data.js</code> with API calls (fetch) to the server — no screen needs to change.</li>' +
    '<li>Add real logins with hashed passwords and roles (owner, staff, super admin).</li>' +
    '<li>Deploy on a live server so many users, on many devices, share one database.</li></ol>' +
    '<p style="margin-top:24px"><a class="btn btn-primary" href="#/app/dashboard">Back to dashboard</a></p></div>'); }

  /* Super admin: cross-tenant overview (read-only) + tenant switcher. */
  function superAdmin(){
    const tenants = DB.list('tenants', 0);
    const counts = tenants.map(t => ({
      t,
      orders: DB.list('orders', t.id).length,
      products: DB.list('products', t.id).length,
      revenue: DB.list('orders', t.id).filter(o => o.status !== 'cancelled').reduce((s,o) => s + Number(o.total||0), 0)
    }));
    wrap('<div class="page-head"><h1>Super admin panel</h1></div>' +
      '<p class="demo-note">Cross-tenant overview. Use the tenant switcher in the header to open one tenant\u2019s workspace — one store can never see another store\u2019s data.</p>' +
      '<div class="table-wrap"><table><thead><tr><th>Tenant</th><th>Owner</th><th>Plan</th><th>Orders</th><th>Products</th><th>Revenue</th><th>Status</th></tr></thead><tbody>' +
      counts.map(c => '<tr><td>' + UI.esc(c.t.name) + '</td><td>' + UI.esc(c.t.ownerName) + '</td><td>' + UI.esc(UI.ref('plans', c.t.planId)) + '</td><td>' + c.orders + '</td><td>' + c.products + '</td><td>' + UI.money(c.revenue) + '</td><td>' + UI.badge(c.t.status) + '</td></tr>').join('') +
      '</tbody></table></div>');
  }

  return { home, about, features, services, contact, pricing, login, signup, dynamic, superAdmin };
})();