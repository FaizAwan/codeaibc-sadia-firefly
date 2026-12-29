/* Realistic demo data for two tenants. Demo only — no real people or businesses. */
const Seed = {
  run(db){
    const now = new Date().toISOString().slice(0,10);
    const R = db.records;
    const add = (m, tenantId, o) => { const id = db.seq++; R[m].push(Object.assign({id, tenantId, createdAt:now}, o)); return id; };
    db.seq = 1001;

    // Plans (shared, tenantId 0 = platform)
    const planBasic = add('plans', 0, {name:'Basic', price:6000, storeLimit:1, features:'1 store, 100 products, COD, email support', active:true});
    const planPro = add('plans', 0, {name:'Pro', price:12000, storeLimit:3, features:'3 stores, unlimited products, coupons, analytics', active:true});
    const planEnt = add('plans', 0, {name:'Enterprise', price:24000, storeLimit:10, features:'10 stores, branches, couriers, priority support', active:true});

    // Tenants
    const t1 = add('tenants', 0, {name:'Lahore Threads', ownerName:'Ayesha Khan', planId:planPro, city:'Lahore', status:'active'});
    const t2 = add('tenants', 0, {name:'Karachi Kicks', ownerName:'Bilal Ahmed', planId:planBasic, city:'Karachi', status:'active'});

    // Users (demo logins — any password works, none are stored for real)
    R.users.push({id:db.seq++, tenantId:0, createdAt:now, name:'Super Admin', email:'admin@storebuilder.demo', role:'super_admin', status:'active'});
    add('users', t1, {name:'Ayesha Khan', email:'ayesha@lahorethreads.demo', role:'owner', status:'active'});
    add('users', t1, {name:'Hina Raza', email:'hina@lahorethreads.demo', role:'staff', status:'active'});
    add('users', t2, {name:'Bilal Ahmed', email:'bilal@karachikicks.demo', role:'owner', status:'active'});

    // Tenant 1: Lahore Threads (fashion)
    const c1a = add('categories', t1, {name:'Kurta', slug:'kurta', description:'Stitched kurtas'});
    const c1b = add('categories', t1, {name:'Shawl', slug:'shawl', description:'Winter shawls'});
    const p1a = add('products', t1, {name:'Lawn Kurta — Emerald', sku:'LT-KUR-101', categoryId:c1a, price:3200, status:'active', description:'Printed lawn kurta with cotton lining.'});
    const p1b = add('products', t1, {name:'Lawn Kurta — Rust', sku:'LT-KUR-102', categoryId:c1a, price:3200, status:'active', description:'Warm rust print, sizes S–XL.'});
    const p1c = add('products', t1, {name:'Pashmina Shawl', sku:'LT-SHW-201', categoryId:c1b, price:7500, status:'active', description:'Soft wool blend shawl.'});
    add('variants', t1, {productId:p1a, name:'Size', value:'M', priceDelta:0, stock:18});
    add('variants', t1, {productId:p1a, name:'Size', value:'L', priceDelta:200, stock:9});
    add('variants', t1, {productId:p1c, name:'Colour', value:'Ivory', priceDelta:500, stock:5});
    add('inventory', t1, {productId:p1a, stock:27, reorderLevel:10});
    add('inventory', t1, {productId:p1c, stock:6, reorderLevel:8});
    const cu1a = add('customers', t1, {name:'Sana Malik', email:'sana@example.com', phone:'0300-1112233', city:'Lahore'});
    const cu1b = add('customers', t1, {name:'Omar Sheikh', email:'omar@example.com', phone:'0321-4455667', city:'Faisalabad'});
    add('orders', t1, {orderNo:'LT-1001', customerId:cu1a, total:6400, status:'delivered', placedAt:'2026-06-02'});
    add('orders', t1, {orderNo:'LT-1002', customerId:cu1b, total:7500, status:'shipped', placedAt:'2026-06-05'});
    add('orders', t1, {orderNo:'LT-1003', customerId:cu1a, total:3400, status:'pending', placedAt:'2026-06-08'});
    add('payments', t1, {orderRef:'LT-1001', method:'COD', amount:6400, status:'success', paidAt:'2026-06-04'});
    add('payments', t1, {orderRef:'LT-1002', method:'bank transfer', amount:7500, status:'success', paidAt:'2026-06-05'});
    add('carts', t1, {customerId:cu1b, items:2, total:6400, status:'converted'});
    add('abandonedcarts', t1, {customerId:cu1b, total:3200, lastActivity:'2026-06-07', reminderSent:true, recovered:false});
    add('coupons', t1, {code:'SUMMER10', type:'percent', value:10, minTotal:3000, active:true});
    add('shippingzones', t1, {name:'Lahore City', cities:'Lahore', rate:250, freeAbove:5000, active:true});
    add('shippingzones', t1, {name:'Punjab', cities:'Faisalabad, Multan, Rawalpindi', rate:400, freeAbove:8000, active:true});
    add('couriers', t1, {name:'TCS (demo)', contactPhone:'111-123456', rate:350, coverage:'Nationwide', active:true});
    add('reviews', t1, {productId:p1a, customerName:'Sana Malik', rating:5, comment:'Fabric quality is great.', approved:true});
    add('returns', t1, {orderRef:'LT-1001', productId:p1a, reason:'Wrong size delivered', status:'approved', requestedAt:'2026-06-06'});
    add('stores', t1, {name:'Lahore Threads', tagline:'Everyday eastern wear', category:'Fashion', phone:'042-35770001', status:'active', description:'Family-run clothing studio in Lahore.'});
    add('themes', t1, {name:'Editorial Linen', style:'Editorial', active:true, notes:'Serif headings, warm neutrals.'});
    add('pages', t1, {title:'Size Guide', slug:'size-guide', content:'Kurta sizes run true to size.', published:true});
    add('domains', t1, {domain:'lahorethreads.storebuilder.demo', ssl:'active', status:'connected'});
    add('branches', t1, {name:'Main Branch', city:'Lahore', address:'Gulberg III', phone:'042-35770001', active:true});
    add('analytics', t1, {date:'2026-06-07', visitors:340, orders:6, revenue:18400});
    add('analytics', t1, {date:'2026-06-08', visitors:410, orders:9, revenue:26300});
    add('notifications', t1, {title:'New order LT-1003', channel:'in-app', message:'Order LT-1003 placed by Sana Malik.', read:false, sentAt:'2026-06-08'});
    add('messages', t1, {name:'Fatima Noor', email:'fatima@example.com', subject:'Wholesale enquiry', message:'Do you offer wholesale rates for boutiques?', status:'new'});
    add('settings', t1, {key:'store.currency', value:'PKR', group:'general', notes:'Fixed for Pakistan market.'});
    add('subscriptions', t1, {planId:planPro, starts:'2026-01-01', ends:'2026-12-31', status:'active'});
    const s1 = R.subscriptions[R.subscriptions.length-1].id;
    add('subscriptionpayments', t1, {subscriptionId:s1, amount:12000, method:'bank transfer', status:'success', paidAt:'2026-01-01'});

    // Tenant 2: Karachi Kicks (sneakers)
    const c2a = add('categories', t2, {name:'Sneakers', slug:'sneakers', description:'Street sneakers'});
    const p2a = add('products', t2, {name:'Runner X1', sku:'KK-RUN-X1', categoryId:c2a, price:9500, status:'active', description:'Lightweight daily runner.'});
    const p2b = add('products', t2, {name:'Court Classic', sku:'KK-CRT-02', categoryId:c2a, price:7200, status:'active', description:'Leather court shoe.'});
    add('variants', t2, {productId:p2a, name:'Size', value:'42', priceDelta:0, stock:12});
    add('inventory', t2, {productId:p2a, stock:12, reorderLevel:5});
    const cu2a = add('customers', t2, {name:'Zoya Ali', email:'zoya@example.com', phone:'0333-9988776', city:'Karachi'});
    add('orders', t2, {orderNo:'KK-2001', customerId:cu2a, total:9500, status:'paid', placedAt:'2026-06-06'});
    add('payments', t2, {orderRef:'KK-2001', method:'COD', amount:9500, status:'pending', paidAt:''});
    add('stores', t2, {name:'Karachi Kicks', tagline:'Sneakers for the coast', category:'Fashion', phone:'021-34560002', status:'active', description:'Sneaker boutique in Karachi.'});
    add('themes', t2, {name:'Bold Street', style:'Bold', active:true, notes:''});
    add('branches', t2, {name:'Clifton Outlet', city:'Karachi', address:'Clifton Block 4', phone:'021-34560002', active:true});
    add('analytics', t2, {date:'2026-06-08', visitors:150, orders:2, revenue:9500});
    add('subscriptions', t2, {planId:planBasic, starts:'2026-03-01', ends:'2027-02-28', status:'active'});
    const s2 = R.subscriptions[R.subscriptions.length-1].id;
    add('subscriptionpayments', t2, {subscriptionId:s2, amount:6000, method:'card (demo)', status:'success', paidAt:'2026-03-01'});
  }
};