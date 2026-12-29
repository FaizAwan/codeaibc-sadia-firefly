/* The ONLY file that touches localStorage. Screens call list/get/create/update/remove
   so the storage can later be swapped for a real API without rewriting any screen. */
const DB = (() => {
  const KEY = 'storebuilder_db_v1';
  let cache = null;

  function load(){
    if (cache) return cache;
    try { cache = JSON.parse(localStorage.getItem(KEY)); } catch(e){ cache = null; }
    if (!cache || !cache.records){ cache = { records:{}, seq:1001 }; Object.keys(MODULES).forEach(k => cache.records[k] = []); Seed.run(cache); }
    Object.keys(MODULES).forEach(k => { if(!cache.records[k]) cache.records[k] = []; });
    save();
    return cache;
  }
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch(e){ console.error('Storage full', e); } }

  function writeAudit(module, action, record, user, extra){
    const db = load();
    db.records.auditlog.push({
      id: db.seq++, tenantId: record.tenantId, createdAt: new Date().toISOString(),
      at: new Date().toLocaleString(), user: user ? user.name : 'system',
      action, module, detail: extra || ('#' + record.id)
    });
  }

  function list(module, tenantId){
    const db = load();
    let rows = db.records[module] || [];
    if (module === 'plans') return rows.filter(r => r.tenantId === 0);           // shared catalogue
    if (module === 'tenants') return rows;                                       // tenants are platform records
    return rows.filter(r => r.tenantId === tenantId);
  }
  function get(module, id, tenantId){
    const row = (load().records[module] || []).find(r => String(r.id) === String(id));
    if (!row) return null;
    if (module === 'plans' || module === 'tenants') return row;
    if (tenantId != null && row.tenantId !== tenantId) return null;              // tenant isolation
    return row;
  }
  function create(module, data, session){
    const db = load();
    const rec = Object.assign({}, data, {
      id: db.seq++,
      tenantId: module === 'plans' ? 0 : (module === 'tenants' ? data.id || db.seq : session.tenantId),
      createdAt: new Date().toISOString().slice(0,10)
    });
    if (module === 'tenants') rec.tenantId = 0;
    db.records[module].push(rec);
    writeAudit(module, 'created', rec, session);
    save();
    return rec;
  }
  function update(module, id, data, session){
    const db = load();
    const rec = get(module, id, session ? session.tenantId : null);
    if (!rec) throw new Error('Record not found');
    Object.assign(rec, data, { id: rec.id, tenantId: rec.tenantId });
    writeAudit(module, 'updated', rec, session);
    save();
    return rec;
  }
  function remove(module, id, session){
    const cfg = MODULES[module];
    if (cfg.noDelete) throw new Error('This record can never be erased. Use Cancel or Reverse with a reason.');
    const db = load();
    const rec = get(module, id, session.tenantId);
    if (!rec) throw new Error('Record not found');
    db.records[module] = db.records[module].filter(r => r !== rec);
    writeAudit(module, 'deleted', rec, session);
    save();
    return true;
  }
  /* Never-erase records: change status with a required reason; the record stays. */
  function setStatus(module, id, status, reason, session){
    const rec = get(module, id, session.tenantId);
    if (!rec) throw new Error('Record not found');
    rec.status = status;
    rec._reason = reason;
    rec._closedAt = new Date().toISOString().slice(0,10);
    writeAudit(module, status, rec, session, 'Reason: ' + reason);
    save();
    return rec;
  }
  function exportJSON(){ return JSON.stringify(load(), null, 2); }
  function importJSON(text){
    const data = JSON.parse(text);
    if (!data.records) throw new Error('Not a StoreBuilder backup file');
    Object.keys(MODULES).forEach(k => { if(!data.records[k]) data.records[k] = []; });
    cache = data; save();
  }
  function reset(){ localStorage.removeItem(KEY); cache = null; load(); }
  return { list, get, create, update, remove, setStatus, exportJSON, importJSON, reset };
})();