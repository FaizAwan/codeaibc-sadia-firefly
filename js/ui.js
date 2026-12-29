/* Shared UI helpers: escaping, toasts, modals, formatting. */
const UI = (() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = n => 'PKR ' + Number(n || 0).toLocaleString('en-PK');
  const ref = (module, id) => { const r = DB.get(module, id, Session.current ? Session.current.tenantId : null); return r ? (r.name || r.title || r.code || r.orderNo || ('#' + r.id)) : '—'; };
  const badge = v => {
    const t = String(v || '');
    const cls = /active|success|delivered|approved|connected|published|recovered|refunded/.test(t) ? 'ok'
      : /pending|draft|requested|new|shipped/.test(t) ? 'warn'
      : /cancel|reject|fail|suspend|expire|revers|disabled|archived/.test(t) ? 'bad' : 'info';
    return '<span class="badge ' + cls + '">' + esc(t || '—') + '</span>';
  };
  const cell = (m, f, row) => {
    const v = row[f];
    if (v === true) return 'Yes'; if (v === false) return 'No';
    const def = MODULES[m].fields.find(x => x.name === f) || {};
    if (def.type === 'money') return money(v);
    if (def.ref) return ref(def.ref, v);
    if (def.type === 'select' && def.options) return badge(v);
    return esc(v == null || v === '' ? '—' : v);
  };

  function toast(msg, type){
    const box = document.getElementById('toasts');
    const t = document.createElement('div');
    t.className = 'toast ' + (type || '');
    t.textContent = msg;
    box.appendChild(t);
    setTimeout(() => t.remove(), 3500);
  }

  function modal(html){
    const root = document.getElementById('modal-root');
    root.innerHTML = '<div class="modal-back"><div class="modal" role="dialog" aria-modal="true">' + html + '</div></div>';
    const back = root.firstElementChild;
    back.addEventListener('click', e => { if (e.target === back) close(); });
    const btn = root.querySelector('[data-close]');
    if (btn) btn.addEventListener('click', close);
    const first = root.querySelector('input,textarea,select,button');
    if (first) first.focus();
    return root.querySelector('.modal');
  }
  function close(){ document.getElementById('modal-root').innerHTML = ''; }

  /* Confirm dialog. withReason: require a reason (for Cancel / Reverse). */
  function confirm(opts){
    return new Promise(resolve => {
      const m = modal(
        '<h3>' + esc(opts.title) + '</h3><p>' + esc(opts.message) + '</p>' +
        (opts.withReason ? '<div class="field"><label for="cf-reason">Reason (required)</label><input id="cf-reason" class="input"/><p class="err">Please write a reason.</p></div>' : '') +
        '<div class="row"><button class="btn btn-ghost" data-close>Keep it</button>' +
        '<button class="btn ' + (opts.danger ? 'btn-danger' : 'btn-primary') + '" id="cf-ok">' + esc(opts.okLabel || 'Confirm') + '</button></div>'
      );
      m.querySelector('#cf-ok').addEventListener('click', () => {
        const reason = opts.withReason ? m.querySelector('#cf-reason').value.trim() : '';
        if (opts.withReason && !reason){ m.querySelector('.field').classList.add('invalid'); return; }
        UI.close(); resolve(reason || true);
      });
    });
  }
  return { esc, money, ref, badge, cell, toast, modal, close, confirm };
})();