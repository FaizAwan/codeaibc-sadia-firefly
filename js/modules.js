/* Module definitions. Each module: title, sidebar group, fields, list columns and rules.
   noDelete: record can never be erased — only Cancel / Reverse with a reason.
   readOnly: screen is read-only (Audit log is written automatically). */
const MODULES = {
  stores:{title:'Stores',group:'Storefront',columns:['name','category','status','phone'],fields:[
    {name:'name',label:'Store name',type:'text',required:true},
    {name:'tagline',label:'Tagline',type:'text'},
    {name:'category',label:'Category',type:'select',options:['Handicrafts','Fashion','Electronics','Grocery','Books','Other']},
    {name:'phone',label:'Phone',type:'text'},
    {name:'status',label:'Status',type:'select',options:['active','draft','suspended']},
    {name:'description',label:'Description',type:'textarea'}]},
  themes:{title:'Themes',group:'Storefront',columns:['name','style','active'],fields:[
    {name:'name',label:'Theme name',type:'text',required:true},
    {name:'style',label:'Style',type:'select',options:['Minimal','Bold','Editorial','Classic']},
    {name:'active',label:'Active theme',type:'checkbox'},
    {name:'notes',label:'Notes',type:'textarea'}]},
  pages:{title:'Store Pages',group:'Storefront',columns:['title','slug','published'],fields:[
    {name:'title',label:'Title',type:'text',required:true},
    {name:'slug',label:'Slug',type:'text',required:true},
    {name:'content',label:'Content',type:'textarea'},
    {name:'published',label:'Published',type:'checkbox'}]},
  domains:{title:'Domains',group:'Storefront',columns:['domain','ssl','status'],fields:[
    {name:'domain',label:'Domain',type:'text',required:true},
    {name:'ssl',label:'SSL',type:'select',options:['active','pending']},
    {name:'status',label:'Status',type:'select',options:['connected','pending','failed']}]},
  analytics:{title:'Store Analytics',group:'Storefront',columns:['date','visitors','orders','revenue'],fields:[
    {name:'date',label:'Date',type:'date',required:true},
    {name:'visitors',label:'Visitors',type:'number',required:true},
    {name:'orders',label:'Orders',type:'number',required:true},
    {name:'revenue',label:'Revenue (PKR)',type:'money',required:true}]},

  products:{title:'Products',group:'Catalog',columns:['name','sku','categoryId','price','status'],fields:[
    {name:'name',label:'Product name',type:'text',required:true},
    {name:'sku',label:'SKU',type:'text',required:true},
    {name:'categoryId',label:'Category',type:'select',ref:'categories'},
    {name:'price',label:'Price (PKR)',type:'money',required:true},
    {name:'image',label:'Image URL (paste your own photo URL, or leave blank)',type:'text'},
    {name:'status',label:'Status',type:'select',options:['active','draft','archived']},
    {name:'description',label:'Description',type:'textarea'}]},
  variants:{title:'Variants',group:'Catalog',columns:['productId','name','value','priceDelta','stock'],fields:[
    {name:'productId',label:'Product',type:'select',ref:'products',required:true},
    {name:'name',label:'Option name',type:'text',required:true},
    {name:'value',label:'Option value',type:'text',required:true},
    {name:'priceDelta',label:'Extra price (PKR)',type:'money'},
    {name:'stock',label:'Stock',type:'number'}]},
  categories:{title:'Categories',group:'Catalog',columns:['name','slug'],fields:[
    {name:'name',label:'Name',type:'text',required:true},
    {name:'slug',label:'Slug',type:'text',required:true},
    {name:'description',label:'Description',type:'textarea'}]},
  inventory:{title:'Inventory',group:'Catalog',columns:['productId','branchId','stock','reorderLevel'],fields:[
    {name:'productId',label:'Product',type:'select',ref:'products',required:true},
    {name:'branchId',label:'Branch',type:'select',ref:'branches'},
    {name:'stock',label:'Stock',type:'number',required:true},
    {name:'reorderLevel',label:'Reorder level',type:'number'}]},
  reviews:{title:'Reviews',group:'Catalog',columns:['productId','customerName','rating','approved'],fields:[
    {name:'productId',label:'Product',type:'select',ref:'products',required:true},
    {name:'customerName',label:'Customer name',type:'text',required:true},
    {name:'rating',label:'Rating (1-5)',type:'number',required:true},
    {name:'comment',label:'Comment',type:'textarea'},
    {name:'approved',label:'Approved',type:'checkbox'}]},

  orders:{title:'Orders',group:'Sales',noDelete:true,cancel:'cancelled',columns:['orderNo','customerId','total','status','placedAt'],fields:[
    {name:'orderNo',label:'Order no',type:'text',required:true},
    {name:'customerId',label:'Customer',type:'select',ref:'customers',required:true},
    {name:'total',label:'Total (PKR)',type:'money',required:true},
    {name:'status',label:'Status',type:'select',options:['pending','paid','shipped','delivered','cancelled','reversed']},
    {name:'placedAt',label:'Placed on',type:'date',required:true},
    {name:'notes',label:'Notes',type:'textarea'}]},
  carts:{title:'Carts',group:'Sales',columns:['customerId','items','total','status'],fields:[
    {name:'customerId',label:'Customer',type:'select',ref:'customers',required:true},
    {name:'items',label:'Item count',type:'number',required:true},
    {name:'total',label:'Total (PKR)',type:'money',required:true},
    {name:'status',label:'Status',type:'select',options:['open','converted','abandoned']}]},
  abandonedcarts:{title:'Abandoned Carts',group:'Sales',columns:['customerId','total','lastActivity','recovered'],fields:[
    {name:'customerId',label:'Customer',type:'select',ref:'customers',required:true},
    {name:'total',label:'Total (PKR)',type:'money',required:true},
    {name:'lastActivity',label:'Last activity',type:'date',required:true},
    {name:'reminderSent',label:'Reminder sent',type:'checkbox'},
    {name:'recovered',label:'Recovered',type:'checkbox'}]},
  coupons:{title:'Coupons',group:'Sales',columns:['code','type','value','active'],fields:[
    {name:'code',label:'Code',type:'text',required:true},
    {name:'type',label:'Type',type:'select',options:['percent','fixed']},
    {name:'value',label:'Value',type:'number',required:true},
    {name:'minTotal',label:'Min total (PKR)',type:'money'},
    {name:'active',label:'Active',type:'checkbox'}]},
  returns:{title:'Returns',group:'Sales',noDelete:true,cancel:'rejected',reverse:'refunded',columns:['orderRef','productId','status','requestedAt'],fields:[
    {name:'orderRef',label:'Order no',type:'text',required:true},
    {name:'productId',label:'Product',type:'select',ref:'products',required:true},
    {name:'reason',label:'Reason',type:'textarea',required:true},
    {name:'status',label:'Status',type:'select',options:['requested','approved','rejected','refunded','reversed']},
    {name:'requestedAt',label:'Requested on',type:'date',required:true}]},

  customers:{title:'Customers',group:'Customers',columns:['name','email','phone','city'],fields:[
    {name:'name',label:'Name',type:'text',required:true},
    {name:'email',label:'Email',type:'email',required:true},
    {name:'phone',label:'Phone',type:'text'},
    {name:'city',label:'City',type:'text'},
    {name:'notes',label:'Notes',type:'textarea'}]},
  messages:{title:'Contact Messages',group:'Customers',columns:['name','email','subject','status'],fields:[
    {name:'name',label:'Name',type:'text',required:true},
    {name:'email',label:'Email',type:'email',required:true},
    {name:'subject',label:'Subject',type:'text',required:true},
    {name:'message',label:'Message',type:'textarea',required:true},
    {name:'status',label:'Status',type:'select',options:['new','replied','closed']}]},

  shippingzones:{title:'Shipping Zones',group:'Shipping',columns:['name','rate','freeAbove','active'],fields:[
    {name:'name',label:'Zone name',type:'text',required:true},
    {name:'cities',label:'Cities covered',type:'text'},
    {name:'rate',label:'Rate (PKR)',type:'money',required:true},
    {name:'freeAbove',label:'Free above (PKR)',type:'money'},
    {name:'active',label:'Active',type:'checkbox'}]},
  couriers:{title:'Couriers',group:'Shipping',columns:['name','rate','coverage','active'],fields:[
    {name:'name',label:'Courier name',type:'text',required:true},
    {name:'contactPhone',label:'Contact phone',type:'text'},
    {name:'rate',label:'Base rate (PKR)',type:'money',required:true},
    {name:'coverage',label:'Coverage',type:'text'},
    {name:'active',label:'Active',type:'checkbox'}]},

  payments:{title:'Payments',group:'Finance',noDelete:true,cancel:'refunded',reverse:'reversed',columns:['orderRef','method','amount','status','paidAt'],fields:[
    {name:'orderRef',label:'Order no',type:'text',required:true},
    {name:'method',label:'Method',type:'select',options:['COD','bank transfer','card (demo)']},
    {name:'amount',label:'Amount (PKR)',type:'money',required:true},
    {name:'status',label:'Status',type:'select',options:['pending','success','refunded','reversed']},
    {name:'paidAt',label:'Paid on',type:'date'}]},
  subscriptionpayments:{title:'Subscription Payments',group:'Finance',noDelete:true,cancel:'refunded',reverse:'reversed',columns:['subscriptionId','amount','method','status','paidAt'],fields:[
    {name:'subscriptionId',label:'Subscription',type:'select',ref:'subscriptions',required:true},
    {name:'amount',label:'Amount (PKR)',type:'money',required:true},
    {name:'method',label:'Method',type:'select',options:['bank transfer','card (demo)']},
    {name:'status',label:'Status',type:'select',options:['pending','success','refunded','reversed']},
    {name:'paidAt',label:'Paid on',type:'date'}]},

  users:{title:'Users & Roles',group:'Workspace',columns:['name','email','role','status'],fields:[
    {name:'name',label:'Name',type:'text',required:true},
    {name:'email',label:'Email',type:'email',required:true},
    {name:'role',label:'Role',type:'select',options:['owner','staff'],required:true},
    {name:'branchId',label:'Branch',type:'select',ref:'branches'},
    {name:'status',label:'Status',type:'select',options:['active','disabled']}]},
  branches:{title:'Branches',group:'Workspace',columns:['name','city','phone','active'],fields:[
    {name:'name',label:'Branch name',type:'text',required:true},
    {name:'city',label:'City',type:'text',required:true},
    {name:'address',label:'Address',type:'text'},
    {name:'phone',label:'Phone',type:'text'},
    {name:'active',label:'Active',type:'checkbox'}]},
  settings:{title:'Settings',group:'Workspace',columns:['key','value','group'],fields:[
    {name:'key',label:'Key',type:'text',required:true},
    {name:'value',label:'Value',type:'text',required:true},
    {name:'group',label:'Group',type:'text'},
    {name:'notes',label:'Notes',type:'textarea'}]},
  notifications:{title:'Notifications',group:'Workspace',columns:['title','channel','read','sentAt'],fields:[
    {name:'title',label:'Title',type:'text',required:true},
    {name:'channel',label:'Channel',type:'select',options:['email','sms','in-app']},
    {name:'message',label:'Message',type:'textarea'},
    {name:'read',label:'Read',type:'checkbox'},
    {name:'sentAt',label:'Sent on',type:'date'}]},
  plans:{title:'Plans',group:'Billing',columns:['name','price','storeLimit','active'],fields:[
    {name:'name',label:'Plan name',type:'text',required:true},
    {name:'price',label:'Price (PKR/month)',type:'money',required:true},
    {name:'storeLimit',label:'Store limit',type:'number'},
    {name:'features',label:'Features',type:'text'},
    {name:'active',label:'Active',type:'checkbox'}]},
  subscriptions:{title:'Subscriptions',group:'Billing',noDelete:true,cancel:'cancelled',columns:['planId','starts','ends','status'],fields:[
    {name:'planId',label:'Plan',type:'select',ref:'plans',required:true},
    {name:'starts',label:'Starts',type:'date',required:true},
    {name:'ends',label:'Ends',type:'date',required:true},
    {name:'status',label:'Status',type:'select',options:['active','cancelled','expired']}]},
  tenants:{title:'Tenants',group:'Billing',superOnly:true,columns:['name','ownerName','planId','status'],fields:[
    {name:'name',label:'Tenant name',type:'text',required:true},
    {name:'ownerName',label:'Owner name',type:'text',required:true},
    {name:'planId',label:'Plan',type:'select',ref:'plans'},
    {name:'city',label:'City',type:'text'},
    {name:'status',label:'Status',type:'select',options:['active','suspended']}]},

  auditlog:{title:'Audit Log',group:'System',readOnly:true,columns:['at','user','action','module','detail'],fields:[
    {name:'at',label:'When',type:'text'},
    {name:'user',label:'User',type:'text'},
    {name:'action',label:'Action',type:'text'},
    {name:'module',label:'Module',type:'text'},
    {name:'detail',label:'Detail',type:'text'}]}
};
const GROUP_ORDER = ['Overview','Storefront','Catalog','Sales','Customers','Shipping','Finance','Workspace','Billing','System'];