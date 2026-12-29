/* Dashboard: KPIs computed from real data, dynamic banner, printable report, export/import. */
const Dashboard = (() => {
  function render(){
    const t = Session.current.tenantId;
    const orders = DB.list('orders', t);
    const active = orders.filter(o => !['cancelled','reversed'].includes(o.status));
    const revenue = active.reduce((s,o) => s + Number(o.total||0), 0);
    const products = DB.list('products', t).length;
    const customers = DB.list('customers', t).length;
    const lowStock = DB.list('inventory', t).filter(i => Number(i.stock) <= Number(i.reorderLevel || 0)).length;
    const openMsg = DB.list('messages', t).filter(m => m.status === 'new').length;
    const recent = orders.slice(-5).reverse();

    document.getElementById('view').innerHTML =
      '<div class="banner"><strong>Do you want to make this DYNAMIC?</strong>' +
      '<span>Your data currently lives only in this browser.</span><span class="spacer" style="flex:1"></span>' +
      '<a class="btn btn-primary btn-sm" href="#/dynamic">See how to upgrade</a></div>' +
      '<div class="page-head"><h1>Dashboard</h1><span class="spacer"></span>' +
      '<button class="btn btn-ghost btn-sm" id="print-rep">Print report</button>' +
      '<button class="btn btn-ghost btn-sm" id="exp-btn">Export JSON</button>' +
      '<button class="btn btn-ghost btn-sm" id="imp-btn">Import JSON</button>' +
      '<input type="file" id="imp-file" accept="application/json" hidden></div>' +
      '<div class="grid kpis">' +
      kpi('Orders (active)', active.length) + kpi('Revenue', UI.money(revenue)) +
      kpi('Products', products) + kpi('Customers', customers) +
      kpi('Low-stock items', lowStock) + kpi('New messages', openMsg) + '</div>' +
      '<h2 style="margin-top:32px">Recent orders</h2>' +
      (recent.length ? '<div class="table-wrap"><table><thead><tr><th>Order no</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody>' +
        recent.map(o => '<tr data-o="' + o.id + '"><td>' + UI.esc(o.orderNo) + '</td><td>' + UI.esc(UI.ref('customers', o.customerId)) + '</td><td>' + UI.money(o.total) + '</td><td>' + UI.badge(o.status) + '</td></tr>').join('') +
        '</tbody></table></div>' : '<div class="card empty"><h3>No orders yet</h3><p>Orders placed in your storefront will appear here.</p></div>');

    document.querySelectorAll('tr[data-o]').forEach(tr => tr.addEventListener('click', () => location.hash = '#/app/orders/' + tr.dataset.o));
    document.getElementById('print-rep').addEventListener('click', printReport);
    document.getElementById('exp-btn').addEventListener('click', () => {
      const blob = new Blob([DB.exportJSON()], {type:'application/json'});
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'storebuilder-backup.json'; a.click();
      UI.toast('Backup downloaded.', 'ok');
    });
    const file = document.getElementById('imp-file');
    document.getElementById('imp-btn').addEventListener('click', () => file.click());
    file.addEventListener('change', () => {
      const f = file.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { try { DB.importJSON(r.result); UI.toast('Data imported.', 'ok'); render(); } catch(e){ UI.toast('Import failed: ' + e.message, 'err'); } };
      r.readAsText(f);
    });
  }
  const kpi = (label, val) => '<div class="card kpi"><h3>' + UI.esc(label) + '</h3><div class="num">' + val + '</div></div>';

  /* Printable report uses a dedicated print area; @media print hides everything else. */
  function printReport(){
    const t = Session.current.tenantId;
    const orders = DB.list('orders', t).filter(o => !['cancelled','reversed'].includes(o.status));
    const revenue = orders.reduce((s,o) => s + Number(o.total||0), 0);
    document.getElementById('print-area').innerHTML =
      '<h1>' + UI.esc(Session.current.tenantName) + ' — Activity report</h1>' +
      '<p>Generated ' + new Date().toLocaleString() + ' · demo data stored in this browser</p>' +
      '<p>Active orders: ' + orders.length + ' · Revenue: ' + UI.money(revenue) + '</p>' +
      '<table><thead><tr><th>Order no</th><th>Customer</th><th>Total</th><th>Status</th><th>Placed</th></tr></thead><tbody>' +
      orders.map(o => '<tr><td>' + UI.esc(o.orderNo) + '</td><td>' + UI.esc(UI.ref('customers', o.customerId)) + '</td><td>' + UI.money(o.total) + '</td><td>' + UI.esc(o.status) + '</td><td>' + UI.esc(o.placedAt) + '</td></tr>').join('') +
      '</tbody></table>';
    window.print();
  }
  return { render };
})();