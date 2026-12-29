/* Router, session, sidebar and header state. The storefront is PUBLIC:
   guests can browse and buy; admin screens still require a login. */
const ROLE_LABELS = { owner:'store owner', staff:'staff', customer:'customer', super_admin:'super admin' };

const Session = (() => {
  const KEY = 'firefly_session';
  let current = null;
  try { current = JSON.parse(sessionStorage.getItem(KEY)); } catch(e){ current = null; }
  function login(s){ current = s; current.tenantName = tenantName(s.tenantId); sessionStorage.setItem(KEY, JSON.stringify(s)); paint(); }
  function logout(){ current = null; sessionStorage.removeItem(KEY); paint(); location.hash = '#/home'; }
  function tenantName(id){ const t = DB.get('tenants', id, null); return t ? t.name : 'Unknown'; }
  function firstTenant(){ const t = DB.list('tenants', 0)[0]; return t ? t.id : 0; }
  function paint(){
    const on = !!current;
    document.getElementById('user-chip').hidden = !on;
    document.getElementById('logout-btn').hidden = !on;
    document.getElementById('login-link').hidden = on;
    document.getElementById('dynamic-btn').hidden = !on;
    document.getElementById('tenant-chip').hidden = !on;
    const sw = document.getElementById('tenant-switch');
    sw.hidden = !(on && current.role === 'super_admin');
    if (on){
      document.getElementById('user-chip').textContent = current.name + ' · ' + (ROLE_LABELS[current.role] || current.role);
      document.getElementById('tenant-chip').textContent = current.tenantName;
      if (current.role === 'super_admin'){
        sw.innerHTML = '';
        DB.list('tenants', 0).forEach(t => sw.add(new Option(t.name, t.id)));
        sw.value = current.tenantId;
      }
    }
    buildSidebar();
  }
  return { get current(){ return current; }, login, logout, paint, firstTenant };
})();

function buildSidebar(){
  const nav = document.getElementById('sidebar');

  /* Guests: public shop navigation. */
  if (!Session.current){
    nav.innerHTML =
      '<a href="#/home">Home</a>' +
      '<a href="#/storefront">Shop</a>' +
      '<a href="#/about">Our story</a>' +
      '<a href="#/pricing">Collections</a>' +
      '<a href="#/contact">Contact</a>';
    nav.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === location.hash));
    return;
  }

  const role = Session.current.role;

  /* Customers only get the storefront — no admin screens. */
  if (role === 'customer'){
    nav.innerHTML = '<a href="#/storefront" data-r="storefront">View storefront</a>';
    return;
  }

  const groups = {};
  Object.keys(MODULES).forEach(k => {
    const m = MODULES[k];
    if (m.superOnly && role !== 'super_admin') return;
    (groups[m.group] = groups[m.group] || []).push(k);
  });
  let html = '<a href="#/app/dashboard" data-r="dashboard">Dashboard</a><a href="#/storefront" data-r="storefront">View storefront</a>';
  GROUP_ORDER.forEach(g => {
    if (!groups[g]) return;
    html += '<div class="group-head">' + g + '</div>' + groups[g].map(k =>
      '<a href="#/app/' + k + '" data-r="' + k + '">' + MODULES[k].title + '</a>').join('');
  });
  if (role === 'super_admin') html += '<div class="group-head">Platform</div><a href="#/super" data-r="super">Super admin panel</a>';
  nav.innerHTML = html;
  nav.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.dataset.r === (route() || [])[1]));
}

function route(){ return location.hash.replace(/^#\//,'').split('/'); }

function render(){
  const [p, a, b, c] = route();
  const app = Session.current;
  document.querySelectorAll('.sidebar a').forEach(el => el.classList.toggle('active', el.getAttribute('href') === location.hash));
  if (['home','about','features','services','contact','pricing','login','signup'].includes(p)) return Pages[p]();
  if (p === 'dynamic') return Pages.dynamic();
  if (p === 'super'){
    if (!app) return (location.hash = '#/login');
    if (app.role !== 'super_admin'){ UI.toast('Super admin only.', 'err'); return Dashboard.render(); }
    return Pages.superAdmin();
  }
  if (p === 'storefront') return Storefront.shop(); /* public — no login needed */
  if (p === 'app'){
    if (!app){ location.hash = '#/login'; return; }
    if (app.role === 'customer'){ UI.toast('Customers use the storefront — no admin screens.', 'err'); return Storefront.shop(); }
    if (a === 'dashboard') return Dashboard.render();
    if (a && MODULES[a]){
      if (MODULES[a].superOnly && app.role !== 'super_admin'){ UI.toast('Super admin only.', 'err'); return Dashboard.render(); }
      if (!b) return Crud.list(a);
      if (b === 'new') return Crud.form(a);
      if (c === 'edit') return Crud.form(a, b);
      return Crud.detail(a, b);
    }
    return Dashboard.render();
  }
  location.hash = app ? '#/app/dashboard' : '#/home';
}

/* Header wiring */
document.getElementById('logout-btn').addEventListener('click', () => Session.logout());
document.getElementById('dynamic-btn').addEventListener('click', () => location.hash = '#/dynamic');
document.getElementById('menu-btn').addEventListener('click', () => {
  const nav = document.getElementById('sidebar');
  const open = nav.classList.toggle('open');
  document.getElementById('menu-btn').setAttribute('aria-expanded', open);
});
document.getElementById('tenant-switch').addEventListener('change', e => {
  const s = Session.current;
  Session.login({ role:s.role, tenantId:Number(e.target.value), name:s.name });
  location.hash = '#/app/dashboard';
  render();
});
window.addEventListener('hashchange', render);

Session.paint();
if (!location.hash) location.hash = '#/home';
render();