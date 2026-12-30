/* Demo data for Firefly Handicrafts (crochet studio, Karachi — founded by Sadia
   Ghouri during COVID) + a second small tenant to demonstrate tenant isolation.
   All product prices sit between PKR 500 and PKR 3,000. Product pictures are
   ORIGINAL built-in SVG illustrations — Pinterest photos are copyrighted, so
   paste your own image URLs in Products → "Image URL" instead. */
const Seed = {
  run(db){
    const now = new Date().toISOString().slice(0,10);
    const R = db.records;
    const add = (m, tenantId, o) => { const id = db.seq++; R[m].push(Object.assign({id, tenantId, createdAt:now}, o)); return id; };
    db.seq = 1001;

    /* --- built-in SVG product illustrations (original artwork) --- */
    const svg = inner => "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 150'>" + inner + "</svg>";
    const bg = c => "<rect width='200' height='150' fill='%23" + c + "'/>";
    const IMG = {
      bunny: svg(bg('dbeafe')
        + "<ellipse cx='100' cy='102' rx='34' ry='28' fill='%23c98d5e'/>"
        + "<circle cx='100' cy='62' r='24' fill='%23d9a678'/>"
        + "<ellipse cx='86' cy='34' rx='7' ry='18' fill='%23d9a678'/><ellipse cx='114' cy='34' rx='7' ry='18' fill='%23d9a678'/>"
        + "<ellipse cx='86' cy='36' rx='3' ry='11' fill='%23f3c0b3'/><ellipse cx='114' cy='36' rx='3' ry='11' fill='%23f3c0b3'/>"
        + "<circle cx='92' cy='60' r='3' fill='%23302418'/><circle cx='108' cy='60' r='3' fill='%23302418'/>"
        + "<path d='M95 70 Q100 75 105 70' stroke='%23302418' stroke-width='2' fill='none' stroke-linecap='round'/>"),
      teddy: svg(bg('ffedd5')
        + "<circle cx='78' cy='44' r='12' fill='%23a9744f'/><circle cx='122' cy='44' r='12' fill='%23a9744f'/>"
        + "<circle cx='78' cy='44' r='6' fill='%23d8b48c'/><circle cx='122' cy='44' r='6' fill='%23d8b48c'/>"
        + "<circle cx='100' cy='60' r='25' fill='%23a9744f'/>"
        + "<ellipse cx='100' cy='106' rx='30' ry='26' fill='%23a9744f'/>"
        + "<ellipse cx='100' cy='68' rx='10' ry='7' fill='%23d8b48c'/>"
        + "<circle cx='91' cy='56' r='3' fill='%23302418'/><circle cx='109' cy='56' r='3' fill='%23302418'/>"),
      octo: svg(bg('dbeafe')
        + "<path d='M62 100 Q62 46 100 46 Q138 46 138 100 L138 112 Q128 102 121 113 Q112 102 106 113 Q96 102 90 113 Q81 102 74 113 L62 112 Z' fill='%231d4ed8'/>"
        + "<circle cx='88' cy='76' r='5' fill='%23ffffff'/><circle cx='112' cy='76' r='5' fill='%23ffffff'/>"
        + "<circle cx='88' cy='76' r='2.4' fill='%23302418'/><circle cx='112' cy='76' r='2.4' fill='%23302418'/>"
        + "<circle cx='100' cy='90' r='4' fill='%23ea580c'/>"),
      flowers: svg(bg('ffedd5')
        + "<path d='M100 132 L100 78 M100 102 Q84 94 80 72 M100 102 Q116 94 120 72' stroke='%234e7d4e' stroke-width='4' fill='none' stroke-linecap='round'/>"
        + "<circle cx='100' cy='64' r='14' fill='%23ea580c'/><circle cx='78' cy='60' r='11' fill='%23f59e0b'/><circle cx='122' cy='60' r='11' fill='%23ea580c'/>"
        + "<circle cx='100' cy='64' r='5' fill='%23ffd66b'/><circle cx='78' cy='60' r='4' fill='%23ffd66b'/><circle cx='122' cy='60' r='4' fill='%23ffd66b'/>"),
      tote: svg(bg('dbeafe')
        + "<path d='M84 60 Q84 34 100 34 Q116 34 116 60' stroke='%231e40af' stroke-width='6' fill='none'/>"
        + "<path d='M62 60 L138 60 L130 126 L70 126 Z' fill='%231d4ed8'/>"
        + "<rect x='62' y='60' width='76' height='12' fill='%231e40af'/>"
        + "<circle cx='100' cy='96' r='14' fill='%23ffffff'/><circle cx='100' cy='96' r='6' fill='%23ea580c'/>"),
      blanket: svg(bg('e9eef8')
        + "<rect x='50' y='56' width='100' height='26' rx='12' fill='%231d4ed8'/>"
        + "<rect x='54' y='80' width='92' height='24' rx='11' fill='%23699bf5'/>"
        + "<rect x='58' y='102' width='84' height='22' rx='10' fill='%23dbeafe'/>"
        + "<circle cx='72' cy='69' r='4' fill='%23ea580c'/><circle cx='100' cy='69' r='4' fill='%23ea580c'/><circle cx='128' cy='69' r='4' fill='%23ea580c'/>"),
      heart: svg(bg('ffedd5')
        + "<path d='M100 122 C68 100 56 80 56 63 C56 49 66 41 78 41 C89 41 96 48 100 56 C104 48 111 41 122 41 C134 41 144 49 144 63 C144 80 132 100 100 122 Z' fill='%23ea580c'/>"
        + "<circle cx='84' cy='62' r='6' fill='%23ffb27a'/>"),
      vase: svg(bg('dbeafe')
        + "<path d='M85 42 L115 42 L112 58 Q128 78 118 104 Q112 122 100 122 Q88 122 82 104 Q72 78 88 58 Z' fill='%231e40af'/>"
        + "<rect x='81' y='34' width='38' height='10' rx='4' fill='%23122a4d'/>"),
      mug: svg(bg('ffedd5')
        + "<rect x='68' y='56' width='56' height='60' rx='8' fill='%23ea580c'/>"
        + "<path d='M124 66 Q146 66 146 84 Q146 102 124 102' stroke='%23ea580c' stroke-width='8' fill='none'/>"
        + "<ellipse cx='96' cy='56' rx='28' ry='7' fill='%23c2410c'/>")
    };

    // Plans (shared platform catalogue, tenantId 0)
    const planBasic = add('plans', 0, {name:'Basic', price:6000, storeLimit:1, features:'1 store, 100 products, COD, email support', active:true});
    const planPro = add('plans', 0, {name:'Pro', price:12000, storeLimit:3, features:'3 stores, unlimited products, coupons, analytics', active:true});
    add('plans', 0, {name:'Enterprise', price:24000, storeLimit:10, features:'10 stores, branches, couriers, priority support', active:true});

    // Tenants
    const t1 = add('tenants', 0, {name:'Firefly Handicrafts', ownerName:'Sadia Ghouri', planId:planPro, city:'Karachi', status:'active'});
    const t2 = add('tenants', 0, {name:'Indigo Pottery Studio', ownerName:'Bilal Ahmed', planId:planBasic, city:'Karachi', status:'active'});

    // Users (demo logins — any password works, none are stored for real)
    R.users.push({id:db.seq++, tenantId:0, createdAt:now, name:'Super Admin', email:'admin@firefly.demo', role:'super_admin', status:'active'});
    add('users', t1, {name:'Sadia Ghouri', email:'sadia@fireflyhandicrafts.demo', role:'owner', status:'active'});
    add('users', t1, {name:'Maryam Tariq', email:'maryam@fireflyhandicrafts.demo', role:'staff', status:'active'});
    add('users', t2, {name:'Bilal Ahmed', email:'bilal@indigopottery.demo', role:'owner', status:'active'});

    /* ================= Tenant 1: Firefly Handicrafts ================= */
    const catToys = add('categories', t1, {name:'Crochet Toys', slug:'crochet-toys', description:'Amigurumi toys crocheted by hand'});
    const catDecor = add('categories', t1, {name:'Home Decor', slug:'home-decor', description:'Cosy touches for every room'});
    const catAcc = add('categories', t1, {name:'Accessories', slug:'accessories', description:'Bags, keychains and everyday carry'});
    const catBaby = add('categories', t1, {name:'Baby & Gifts', slug:'baby-gifts', description:'Soft, safe and gift-ready'});

    const pBunny = add('products', t1, {name:'Amigurumi Bunny', sku:'FF-TOY-101', categoryId:catToys, price:2200, image:IMG.bunny, status:'active', description:'Hand-crocheted cotton bunny, 25 cm tall, machine-washable. Safety-eye finish.'});
    const pTeddy = add('products', t1, {name:'Crochet Teddy Bear', sku:'FF-TOY-102', categoryId:catToys, price:3000, image:IMG.teddy, status:'active', description:'A classic teddy in soft brown acrylic yarn, 30 cm, huggable and durable.'});
    const pOcto = add('products', t1, {name:'Ollie the Octopus', sku:'FF-TOY-103', categoryId:catToys, price:1900, image:IMG.octo, status:'active', description:'Blue amigurumi octopus with eight curly legs — a nursery favourite.'});
    const pFlowers = add('products', t1, {name:'Crochet Flower Bouquet', sku:'FF-DEC-201', categoryId:catDecor, price:1500, image:IMG.flowers, status:'active', description:'A bouquet that never wilts: five crocheted blooms with wrapped stems.'});
    const pTote = add('products', t1, {name:'Market Tote Bag', sku:'FF-ACC-301', categoryId:catAcc, price:1700, image:IMG.tote, status:'active', description:'Sturdy crocheted tote in Firefly blue with an orange sun motif.'});
    const pBlanket = add('products', t1, {name:'Baby Comfort Blanket', sku:'FF-BAB-401', categoryId:catBaby, price:2400, image:IMG.blanket, status:'active', description:'Layered crochet comfort blanket in blues with orange accents, 60 x 60 cm, baby-safe yarn.'});
    const pHeart = add('products', t1, {name:'Heart Keychain', sku:'FF-ACC-302', categoryId:catAcc, price:500, image:IMG.heart, status:'active', description:'Little crocheted orange heart on a metal keyring — the perfect small gift.'});

    add('variants', t1, {productId:pBunny, name:'Size', value:'Small (20 cm)', priceDelta:0, stock:8});
    add('variants', t1, {productId:pBunny, name:'Size', value:'Large (30 cm)', priceDelta:600, stock:4});
    add('variants', t1, {productId:pTeddy, name:'Yarn colour', value:'Honey brown', priceDelta:0, stock:6});
    add('variants', t1, {productId:pOcto, name:'Yarn colour', value:'Firefly blue', priceDelta:0, stock:9});

    add('inventory', t1, {productId:pBunny, stock:12, reorderLevel:5});
    add('inventory', t1, {productId:pTeddy, stock:6, reorderLevel:4});
    add('inventory', t1, {productId:pOcto, stock:9, reorderLevel:4});
    add('inventory', t1, {productId:pTote, stock:3, reorderLevel:5});
    add('inventory', t1, {productId:pHeart, stock:24, reorderLevel:10});

    const cu1a = add('customers', t1, {name:'Sana Malik', email:'sana@example.com', phone:'0300-1112233', city:'Lahore'});
    const cu1b = add('customers', t1, {name:'Omar Sheikh', email:'omar@example.com', phone:'0321-4455667', city:'Faisalabad'});
    add('orders', t1, {orderNo:'FF-1001', customerId:cu1a, total:4400, status:'delivered', placedAt:'2026-06-02', notes:'Gift wrap requested'});
    add('orders', t1, {orderNo:'FF-1002', customerId:cu1b, total:3000, status:'shipped', placedAt:'2026-06-05', notes:''});
    add('orders', t1, {orderNo:'FF-1003', customerId:cu1a, total:2300, status:'pending', placedAt:'2026-06-08', notes:'Birthday gift'});
    add('payments', t1, {orderRef:'FF-1001', method:'COD', amount:4400, status:'success', paidAt:'2026-06-04'});
    add('payments', t1, {orderRef:'FF-1002', method:'bank transfer', amount:3000, status:'success', paidAt:'2026-06-05'});
    add('carts', t1, {customerId:cu1b, items:1, total:3000, status:'converted'});
    add('abandonedcarts', t1, {customerId:cu1b, total:1900, lastActivity:'2026-06-07', reminderSent:true, recovered:false});
    add('coupons', t1, {code:'FIREFLY10', type:'percent', value:10, minTotal:500, active:true});
    add('shippingzones', t1, {name:'Karachi City', cities:'Karachi', rate:250, freeAbove:5000, active:true});
    add('shippingzones', t1, {name:'Nationwide', cities:'All Pakistan', rate:400, freeAbove:8000, active:true});
    add('couriers', t1, {name:'TCS (demo)', contactPhone:'111-123456', rate:350, coverage:'Nationwide', active:true});
    add('reviews', t1, {productId:pBunny, customerName:'Sana Malik', rating:5, comment:'The stitching is so neat — my daughter takes it everywhere.', approved:true});
    add('reviews', t1, {productId:pFlowers, customerName:'Omar Sheikh', rating:4, comment:'Lovely colours, arrived quickly.', approved:true});
    add('returns', t1, {orderRef:'FF-1001', productId:pBunny, reason:'Received two left ear pieces — replaced free of charge', status:'approved', requestedAt:'2026-06-06'});
    add('stores', t1, {name:'Firefly Handicrafts', tagline:'Handmade crochet toys & cosy things', category:'Handicrafts', phone:'021-34560099', status:'active', description:'Founded by Sadia Ghouri in Karachi during COVID, Firefly Handicrafts is a platform that empowers skilled people at home by promoting their craft online.'});
    add('themes', t1, {name:'Blue & Orange Craft', style:'Bold', active:true, notes:'Firefly blue primary with warm orange accents.'});
    add('pages', t1, {title:'Care Guide', slug:'care-guide', content:'Hand wash in cool water, dry flat in shade, and your crochet piece will last for years.', published:true});
    add('domains', t1, {domain:'fireflyhandicrafts.demo', ssl:'active', status:'connected'});
    add('branches', t1, {name:'Karachi Studio', city:'Karachi', address:'Clifton Block 5', phone:'021-34560099', active:true});
    add('analytics', t1, {date:'2026-06-07', visitors:340, orders:6, revenue:15400});
    add('analytics', t1, {date:'2026-06-08', visitors:410, orders:9, revenue:21300});
    add('notifications', t1, {title:'New order FF-1003', channel:'in-app', message:'Order FF-1003 placed by Sana Malik.', read:false, sentAt:'2026-06-08'});
    add('messages', t1, {name:'Fatima Noor', email:'fatima@example.com', subject:'Custom bunny order', message:'Can you make a bunny in mint green for a baby shower next month?', status:'new'});
    add('settings', t1, {key:'store.currency', value:'PKR', group:'general', notes:'Fixed for Pakistan market.'});
    add('subscriptions', t1, {planId:planPro, starts:'2026-01-01', ends:'2026-12-31', status:'active'});
    const s1 = R.subscriptions[R.subscriptions.length-1].id;
    add('subscriptionpayments', t1, {subscriptionId:s1, amount:12000, method:'bank transfer', status:'success', paidAt:'2026-01-01'});

    /* ============ Tenant 2: Indigo Pottery Studio (isolation demo) ============ */
    const catPot = add('categories', t2, {name:'Pottery', slug:'pottery', description:'Wheel-thrown stoneware'});
    const pVase = add('products', t2, {name:'Indigo Vase', sku:'IP-VAS-01', categoryId:catPot, price:3000, image:IMG.vase, status:'active', description:'Wheel-thrown stoneware vase in deep blue glaze.'});
    const pMug = add('products', t2, {name:'Terracotta Mug', sku:'IP-MUG-02', categoryId:catPot, price:1200, image:IMG.mug, status:'active', description:'Hand-glazed terracotta mug, 350 ml.'});
    add('inventory', t2, {productId:pVase, stock:7, reorderLevel:3});
    const cu2a = add('customers', t2, {name:'Zoya Ali', email:'zoya@example.com', phone:'0333-9988776', city:'Karachi'});
    add('orders', t2, {orderNo:'IP-2001', customerId:cu2a, total:3000, status:'paid', placedAt:'2026-06-06', notes:''});
    add('payments', t2, {orderRef:'IP-2001', method:'COD', amount:3000, status:'pending', paidAt:''});
    add('stores', t2, {name:'Indigo Pottery Studio', tagline:'Wheel-thrown stoneware', category:'Handicrafts', phone:'021-34560002', status:'active', description:'Pottery studio in Karachi.'});
    add('themes', t2, {name:'Bold Street', style:'Bold', active:true, notes:''});
    add('branches', t2, {name:'Clifton Outlet', city:'Karachi', address:'Clifton Block 4', phone:'021-34560002', active:true});
    add('analytics', t2, {date:'2026-06-08', visitors:150, orders:2, revenue:3000});
    add('subscriptions', t2, {planId:planBasic, starts:'2026-03-01', ends:'2027-02-28', status:'active'});
    const s2 = R.subscriptions[R.subscriptions.length-1].id;
    add('subscriptionpayments', t2, {subscriptionId:s2, amount:6000, method:'card (demo)', status:'success', paidAt:'2026-03-01'});
  }
};