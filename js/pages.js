/* Public pages for Firefly Handicrafts, pricing, auth (demo), dynamic-upgrade page, super admin panel. */
const Pages = (() => {
  const wrap = html => { document.getElementById('view').innerHTML = html; window.scrollTo(0,0); };
  const card = (t,d) => '<div class="card"><h3>' + t + '</h3><p>' + d + '</p></div>';

  function home(){ wrap(
    '<div class="hero"><div><h1>Handmade crochet toys &amp; cosy things.</h1>' +
    '<p class="lede">Firefly Handicrafts is a platform that empowers people by promoting their skills — started by <strong>Sadia Ghouri</strong> from Karachi during COVID, so every skilled person at home can run a business online. Prices from PKR 500 to PKR 3,000.</p>' +
    '<div class="hero-actions"><a class="btn btn-primary" href="#/storefront">Shop now</a><a class="btn btn-accent" href="#/pricing">See prices</a><a class="btn btn-ghost" href="#/about">Our story</a></div></div>' +
    '<div class="hero-art">Every stitch tells a story.</div></div>' +
    '<div class="section"><h2>Shop by category</h2><div class="grid cards3">' +
    card('Crochet Toys', 'Bunnies, teddies and octopuses — safe, soft and washable.') +
    card('Home Decor', 'Flower bouquets that never wilt and cosy accents.') +
    card('Baby &amp; Gifts', 'Comfort blankets and gift-ready sets for little ones.') + '</div></div>' +
    '<div class="section"><div class="card"><h3>\u201CWe don\u2019t just sell handmade things — we help skill become income.\u201D</h3>' +
    '<p>Sadia Ghouri, founder — read how one idea from Karachi during COVID grew into a platform for skilled people everywhere.</p>' +
    '<a class="btn btn-accent" href="#/about">Read our story</a></div></div>' +
    '<div class="section"><h2>How it works</h2><ol class="steps">' +
    '<li>Pick your handmade piece from the shop — everything is PKR 500 to 3,000.</li><li>We wrap it with care — gift wrapping on request.</li><li>Delivered to your door, cash on delivery available.</li></ol></div>'); }

  const about = () => wrap('<div class="section" style="max-width:760px"><h1>Our story</h1>' +
    '<p><strong>Firefly Handicrafts began in 2020, in the middle of the COVID-19 lockdowns.</strong> Sadia Ghouri, a crafter from Karachi, saw talented people all around her — women who crocheted, stitched, painted and baked beautifully — sitting at home with skills but no income, and no way to reach customers.</p>' +
    '<p>So she started Firefly Handicrafts with one mission: <strong>a platform to empower people by promoting their skills.</strong> The idea was simple — every skilled person, even working from home, should be able to run a real business online and earn from their own hands.</p>' +
    '<p>Today that idea lives in every stitch. Each toy, bouquet and blanket on this site is handmade by artisans working from their own homes — and every order you place goes straight to the hands that made it. Because everything is handmade, no two pieces are exactly alike: small variations in colour and size are the signature of a real person making something real.</p>' +
    '<div class="card"><h3>\u201CWe don\u2019t just sell handmade things. We help skill become income.\u201D</h3><p>— Sadia Ghouri, founder, Karachi</p></div></div>');

  const features = () => wrap('<div class="section"><h1>What we make</h1><div class="grid cards3">' +
    card('Amigurumi toys', 'Bunnies, teddies and octopuses in baby-safe yarn.') +
    card('Home decor', 'Bouquets, wall hangings and cosy accents.') +
    card('Accessories', 'Tote bags and keychains for everyday carry.') +
    card('Baby gifts', 'Comfort blankets and gift-ready sets.') +
    card('Custom orders', 'Your colours, your size — made to order.') +
    card('Gift wrapping', 'Every order wrapped with care, free of charge.') + '</div></div>');

  const services = () => wrap('<div class="section"><h1>Services</h1><div class="grid cards3">' +
    card('Custom amigurumi', 'We crochet your character, pet or mascot to order.') +
    card('Baby shower sets', 'Matching blanket, bunny and rattle gift sets.') +
    card('Crochet workshops', 'Weekend beginner classes at our Karachi studio.') + '</div></div>');

  function contact(){
    wrap('<div class="section"><h1>Contact us</h1><p>Questions about an order or a custom piece? Send us a message — we reply within one working day.</p>' +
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

  function pricing(){ wrap('<div class="section"><h1>Collections &amp; pricing</h1><p>Every piece is one of a kind, so prices vary slightly by size and yarn. Everything falls between <strong>PKR 500 and PKR 3,000</strong> — starting prices below.</p>' +
    '<div class="grid cards3">' +
    '<div class="card"><h3>Crochet Toys</h3><div class="price">from ' + UI.money(1900) + '</div><p>Amigurumi bunnies, teddies and octopuses, 20–30 cm.</p></div>' +
    '<div class="card"><h3>Home Decor</h3><div class="price">from ' + UI.money(1500) + '</div><p>Everlasting flower bouquets and cosy accents.</p></div>' +
    '<div class="card"><h3>Gifts &amp; Accessories</h3><div class="price">from ' + UI.money(500) + '</div><p>Heart keychains, tote bags and small gift-ready pieces.</p></div>' + '</div>' +
    '<p style="margin-top:24px"><a class="btn btn-primary" href="#/storefront">Browse the shop</a></p>'); }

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
      DB.create('stores', {name:ct('su-store'), tagline:'', category:'Handicrafts', phone:'', status:'active', description:''}, {tenantId:tenant.id, name:ct('su-name')});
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