/* One generic CRUD engine renders every module screen: list, detail, create, edit. */
const Crud = (() => {
  const PAGE = 8;
  const state = {}; // per-module list state: search, filter, sort, dir, page

  function st(key){
    if (!state[key]) state[key] = { search:'', filter:'', sort:'', dir:1, page:1 };
    return state[key];
  }

  function rows(key){
    const s = st(key);
    let rows = DB.list(key, Session.current.tenantId);
    if (s.search){
      const q = s.search.toLowerCase();
      rows = rows.filter(r => MODULES[key].fields.some(f => String(r[f.name] || '').toLowerCase().includes(q)));
    }
    if (s.filter) rows = rows.filter(r => String(r.status) === s.filter);
    if (s.sort){
      rows = rows.slice().sort((a,b) => {
        const x = a[s.sort], y = b[s.sort];
        return (typeof x === 'number' ? x - y : String(x||'').localeCompare(String(y||''))) * s.dir;
      });
    }
    return rows;
  }

  function list(key){
    const cfg = MODULES[key], s = st(key);
    const all = rows(key);
    const pages = Math.max(1, Math.ceil(all.length / PAGE));
    s.page = Math.min(s.page, pages);
    const view = all.slice((s.page-1)*PAGE, s.page*PAGE);
    const statusField = cfg.fields.find(f => f.name === 'status');

    const head = cfg.columns.map(c => {
      const f = cfg.fields.find(x => x.name === c);
      const arrow = s.sort === c ? (s.dir === 1 ? ' ▲' : ' ▼') : '';
      return '<th data-sort="' + c + '" aria-label="Sort by ' + esc(f ? f.label : c) + '">' + esc(f ? f.label : c) + arrow + '</th>';
    }).join('');

    const body = view.length ? view.map(r =>
      '<tr data-id="' + r.id + '" tabindex="0" role="button" aria-label="Open ' + esc(cfg.title) + ' record">' +
      cfg.columns.map(c => '<td>' + UI.cell(key, c, r) + '</td>').join('') + '</tr>'
    ).join('') : '';

    const filters = statusField
      ? '<select id="flt" class="input input-sm" aria-label="Filter by status"><option value="">All statuses</option>' +
        statusField.options.map(o => '<option value="' + o + '"' + (s.filter === o ? ' selected' : '') + '>' + o + '</option>').join('') + '</select>'
      : '';

    document.getElementById('view').innerHTML =
      '<div class="page-head"><h1>' + esc(cfg.title) + '</h1><span class="spacer"></span>' +
      (cfg.readOnly ? '' : '<a class="btn btn-primary" href="#/app/' + key + '/new">+ New ' + esc(cfg.title.replace(/s$/,'')) + '</a>') + '</div>' +
      (cfg.readOnly ? '<p class="demo-note">This log is written automatically by the system and can only be read.</p>' : '') +
      '<div class="toolbar"><input id="srch" class="input input-sm" placeholder="Search…" value="' + UI.esc(s.search) + '" aria-label="Search ' + esc(cfg.title) + '">' + filters + '</div>' +
      (view.length
        ? '<div class="table-wrap"><table><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table></div>' +
          '<div class="pager"><span>Page ' + s.page + ' of ' + pages + ' · ' + all.length + ' records</span>' +
          '<button class="btn btn-ghost btn-sm" id="prev"' + (s.page<=1?' disabled':'') + '>Prev</button>' +
          '<button class="btn btn-ghost btn-sm" id="next"' + (s.page>=pages?' disabled':'') + '>Next</button></div>'
        : '<div class="card empty"><h3>Nothing here yet</h3><p>' + (s.search || s.filter ? 'No records match your search or filter.' : 'Create your first ' + cfg.title.toLowerCase().slice(0,-1) + ' to get started.') + '</p>' +
          (cfg.readOnly || s.search || s.filter ? '' : '<a class="btn btn-primary" href="#/app/' + key + '/new">+ Create one</a>') + '</div>');

    const srch = document.getElementById('srch');
    srch.addEventListener('input', () => { s.search = srch.value; s.page = 1; list(key); document.getElementById('srch').focus(); const v = document.getElementById('srch'); v.setSelectionRange(v.value.length, v.value.length); });
    const flt = document.getElementById('flt');
    if (flt) flt.addEventListener('change', () => { s.filter = flt.value; s.page = 1; list(key); });
    document.querySelectorAll('th[data-sort]').forEach(th => th.addEventListener('click', () => {
      const c = th.dataset.sort;
      if (s.sort === c) s.dir *= -1; else { s.sort = c; s.dir = 1; }
      list(key);
    }));
    document.querySelectorAll('tr[data-id]').forEach(tr => {
      const open = () => location.hash = '#/app/' + key + '/' + tr.dataset.id;
      tr.addEventListener('click', open);
      tr.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    const prev = document.getElementById('prev'), next = document.getElementById('next');
    if (prev) prev.addEventListener('click', () => { s.page--; list(key); });
    if (next) next.addEventListener('click', () => { s.page++; list(key); });
  }

  function form(key, id){
    const cfg = MODULES[key];
    const rec = id ? DB.get(key, id, Session.current.tenantId) : {};
    if (id && !rec){ UI.toast('Record not found', 'err'); return list(key); }
    const fields = cfg.fields.map(f => {
      const v = rec[f.name] != null ? rec[f.name] : (f.type === 'checkbox' ? false : '');
      let input;
      if (f.type === 'textarea') input = '<textarea id="f-' + f.name + '" class="input">' + UI.esc(v) + '</textarea>';
      else if (f.type === 'checkbox') input = '<label class="check"><input type="checkbox" id="f-' + f.name + '"' + (v ? ' checked' : '') + '> ' + UI.esc(f.label) + '</label>';
      else if (f.type === 'select' && f.ref){
        const opts = DB.list(f.ref, Session.current.tenantId);
        input = '<select id="f-' + f.name + '" class="input"><option value="">— choose —</option>' +
          opts.map(o => '<option value="' + o.id + '"' + (String(v) === String(o.id) ? ' selected' : '') + '>' + UI.esc(o.name || o.title || o.code || o.planName || '#' + o.id) + '</option>').join('') + '</select>';
      }
      else if (f.type === 'select') input = '<select id="f-' + f.name + '" class="input">' + f.options.map(o => '<option' + (v === o ? ' selected' : '') + '>' + o + '</option>').join('') + '</select>';
      else input = '<input id="f-' + f.name + '" class="input" type="' + (f.type === 'number' || f.type === 'money' ? 'number' : f.type === 'date' ? 'date' : f.type === 'email' ? 'email' : 'text') + '" value="' + UI.esc(v) + '">';
      if (f.type === 'checkbox') return '<div class="field" data-f="' + f.name + '">' + input + '</div>';
      return '<div class="field" data-f="' + f.name + '"><label for="f-' + f.name + '">' + UI.esc(f.label) + (f.required ? ' *' : '') + '</label>' + input + '<p class="err">' + (f.type === 'email' ? 'Enter a valid email.' : 'This field is required.') + '</p></div>';
    }).join('');

    document.getElementById('view').innerHTML =
      '<div class="page-head"><h1>' + (id ? 'Edit ' : 'New ') + esc(cfg.title.replace(/s$/,'')) + '</h1><span class="spacer"></span>' +
      '<a class="btn btn-ghost" href="#/app/' + key + '">Back to list</a></div>' +
      '<form class="card" id="crud-form" novalidate>' + fields +
      '<div class="row" style="display:flex;gap:12px"><button class="btn btn-primary" type="submit">' + (id ? 'Save changes' : 'Create') + '</button>' +
      '<a class="btn btn-ghost" href="#/app/' + key + '">Cancel</a></div></form>';

    document.getElementById('crud-form').addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      const data = {};
      cfg.fields.forEach(f => {
        const el = document.getElementById('f-' + f.name);
        const wrap = document.querySelector('.field[data-f="' + f.name + '"]');
        let v = f.type === 'checkbox' ? el.checked : el.value.trim();
        let bad = false;
        if (f.required && (v === '' || v == null)) bad = true;
        if (f.type === 'email' && v && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) bad = true;
        if (f.type === 'number' || f.type === 'money') v = v === '' ? '' : Number(v);
        if (bad){ wrap.classList.add('invalid'); ok = false; } else wrap.classList.remove('invalid');
        data[f.name] = v;
      });
      if (!ok){ UI.toast('Please fix the highlighted fields', 'err'); return; }
      try {
        if (id) DB.update(key, id, data, Session.current); else DB.create(key, data, Session.current);
        UI.toast(id ? 'Changes saved.' : 'Record created.', 'ok');
        location.hash = '#/app/' + key;
      } catch(err){ UI.toast(err.message, 'err'); }
    });
  }

  async function detail(key, id){
    const cfg = MODULES[key];
    const rec = DB.get(key, id, Session.current.tenantId);
    if (!rec){ UI.toast('Record not found', 'err'); return list(key); }
    const rowsHtml = cfg.fields.map(f =>
      '<dt>' + UI.esc(f.label) + '</dt><dd>' + (f.name === '_reason' && rec._reason ? UI.esc(rec._reason) : UI.cell(key, f.name, rec)) + '</dd>').join('');
    document.getElementById('view').innerHTML =
      '<div class="page-head"><h1>' + esc(cfg.title.replace(/s$/,'')) + ' detail</h1><span class="spacer"></span>' +
      '<a class="btn btn-ghost" href="#/app/' + key + '">Back</a></div>' +
      '<div class="card"><dl class="detail">' + rowsHtml + '</dl>' +
      (cfg.readOnly ? '' :
        '<div class="row" style="display:flex;gap:12px;margin-top:24px">' +
        '<a class="btn btn-primary" href="#/app/' + key + '/' + rec.id + '/edit">Edit</a>' +
        (cfg.noDelete
          ? (cfg.reverse ? '<button class="btn btn-ghost" id="rev-btn">Reverse</button>' : '') +
            '<button class="btn btn-danger" id="cancel-btn">' + (cfg.reverse ? 'Cancel' : 'Close record') + '</button>'
          : '<button class="btn btn-danger" id="del-btn">Delete</button>') +
        '</div>') + '</div>';

    const del = document.getElementById('del-btn');
    if (del) del.addEventListener('click', async () => {
      const ok = await UI.confirm({ title:'Delete this record?', message:'This will permanently remove it. This cannot be undone.', okLabel:'Delete', danger:true });
      if (ok){ try { DB.remove(key, id, Session.current); UI.toast('Record deleted.', 'ok'); location.hash = '#/app/' + key; } catch(e){ UI.toast(e.message, 'err'); } }
    });
    const cancelBtn = document.getElementById('cancel-btn');
    if (cancelBtn) cancelBtn.addEventListener('click', async () => {
      const reason = await UI.confirm({ title:'Cancel this record?', message:'The record is kept forever, only its status changes to “' + cfg.cancel + '”.', okLabel:'Cancel record', danger:true, withReason:true });
      if (reason){ DB.setStatus(key, id, cfg.cancel, reason, Session.current); UI.toast('Record cancelled — history preserved.', 'ok'); detail(key, id); }
    });
    const rev = document.getElementById('rev-btn');
    if (rev) rev.addEventListener('click', async () => {
      const reason = await UI.confirm({ title:'Reverse this record?', message:'The record is kept forever, only its status changes to “' + cfg.reverse + '”.', okLabel:'Reverse', danger:true, withReason:true });
      if (reason){ DB.setStatus(key, id, cfg.reverse, reason, Session.current); UI.toast('Record reversed — history preserved.', 'ok'); detail(key, id); }
    });
  }

  return { list, form, detail };
})();