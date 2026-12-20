(() => {
  'use strict';
  const FREE_DELIVERY = 499;
  const indianNumber = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
  const STORAGE = { cart: 'apnaKiranaCart', lang: 'apnaKiranaLanguage', pin: 'apnaKiranaPin', orders: 'apnaKiranaOrders' };
  const categories = [
    { id: 'staples', en: 'Atta, Rice & Dal', hi: 'आटा, चावल और दाल', icon: '◈', color: '#f2e3c5' },
    { id: 'oils', en: 'Oils, Ghee & Masala', hi: 'तेल, घी और मसाले', icon: '◉', color: '#f5e7bf' },
    { id: 'dairy', en: 'Dairy, Bread & Breakfast', hi: 'डेयरी, ब्रेड और नाश्ता', icon: '◒', color: '#e4eff1' },
    { id: 'produce', en: 'Fresh Sabzi & Fruits', hi: 'ताज़ी सब्ज़ी और फल', icon: '✿', color: '#e4efdb' },
    { id: 'snacks', en: 'Chai, Snacks & Biscuits', hi: 'चाय, स्नैक्स और बिस्कुट', icon: '☕', color: '#f4e5da' },
    { id: 'home', en: 'Home & Personal Care', hi: 'घर और पर्सनल केयर', icon: '✦', color: '#e7e5ef' }
  ];
  const products = [
    { id:'atta', name:'Chakki Fresh Atta', hi:'चक्की फ्रेश आटा', brand:'Shakti Bhog', category:'staples', type:'bag', icon:'🌾', terms:'atta flour aata आटा गेहूं गेहूं का आटा', variants:[['1 kg',64,52],['5 kg',310,259],['10 kg',600,499]] },
    { id:'rice', name:'Basmati Rice', hi:'बासमती चावल', brand:'India Gate', category:'staples', type:'bag', icon:'🍚', terms:'rice chawal चावल बासमती', variants:[['1 kg',155,129],['5 kg',740,625]] },
    { id:'toor-dal', name:'Toor / Arhar Dal', hi:'तूर / अरहर दाल', brand:'Apna Select', category:'staples', type:'jar', icon:'🟡', terms:'dal daal toor arhar दाल तूर अरहर', variants:[['500 g',95,79],['1 kg',185,149]] },
    { id:'moong-dal', name:'Moong Dal', hi:'मूंग दाल', brand:'Apna Select', category:'staples', type:'jar', icon:'🟢', terms:'dal daal moong मूंग दाल', variants:[['500 g',82,69],['1 kg',158,129]] },
    { id:'mustard-oil', name:'Kachi Ghani Mustard Oil', hi:'कच्ची घानी सरसों तेल', brand:'Fortune', category:'oils', type:'bottle', icon:'🟠', terms:'oil tel mustard सरसों तेल sarson', variants:[['500 ml',112,94],['1 L',215,179]] },
    { id:'ghee', name:'Cow Ghee', hi:'देसी गाय का घी', brand:'Amul', category:'oils', type:'jar', icon:'🧈', terms:'ghee घी cow desi', variants:[['500 ml',340,299],['1 L',650,579]] },
    { id:'haldi', name:'Haldi Powder', hi:'हल्दी पाउडर', brand:'Everest', category:'oils', type:'spice', icon:'🟡', terms:'haldi turmeric मसाला हल्दी', variants:[['100 g',42,35],['200 g',78,65]] },
    { id:'garam-masala', name:'Garam Masala', hi:'गरम मसाला', brand:'MDH', category:'oils', type:'spice', icon:'🌶️', terms:'garam masala मसाला spice', variants:[['100 g',90,76],['200 g',170,145]] },
    { id:'milk', name:'Full Cream Milk', hi:'फुल क्रीम दूध', brand:'Sanchi', category:'dairy', type:'carton', icon:'🥛', terms:'milk doodh दूध full cream', variants:[['500 ml',35,32],['1 L',68,62]] },
    { id:'paneer', name:'Fresh Paneer', hi:'ताज़ा पनीर', brand:'Sanchi', category:'dairy', type:'pack', icon:'🧀', terms:'paneer पनीर cheese', variants:[['200 g',95,82],['500 g',225,199]] },
    { id:'curd', name:'Curd / Dahi', hi:'दही', brand:'Amul Masti', category:'dairy', type:'cup', icon:'🥣', terms:'curd dahi दही yoghurt yogurt', variants:[['400 g',42,36],['1 kg',95,82]] },
    { id:'poha', name:'Thick Poha', hi:'मोटा पोहा', brand:'Apna Select', category:'dairy', type:'bag', icon:'🌾', terms:'poha पोहा breakfast', variants:[['500 g',48,39],['1 kg',92,75]] },
    { id:'onion', name:'Onion / Pyaz', hi:'प्याज़', brand:'Fresh pick', category:'produce', type:'produce', icon:'🧅', terms:'onion pyaz प्याज प्याज़ कांदा', variants:[['1 kg',48,36],['2 kg',92,68]] },
    { id:'potato', name:'Potato / Aloo', hi:'आलू', brand:'Fresh pick', category:'produce', type:'produce', icon:'🥔', terms:'potato aloo आलू potato', variants:[['1 kg',36,28],['2 kg',68,52]] },
    { id:'tomato', name:'Tomato / Tamatar', hi:'टमाटर', brand:'Fresh pick', category:'produce', type:'produce', icon:'🍅', terms:'tomato tamatar टमाटर', variants:[['500 g',35,26],['1 kg',66,48]] },
    { id:'banana', name:'Banana / Kela', hi:'केला', brand:'Fresh pick', category:'produce', type:'produce', icon:'🍌', terms:'banana kela केला फल fruit', variants:[['6 pcs',42,35],['12 pcs',78,65]] },
    { id:'tea', name:'Assam Leaf Tea', hi:'असम पत्ती चाय', brand:'Tata Tea', category:'snacks', type:'bag', icon:'🍃', terms:'tea chai चाय chai patti पत्ती', variants:[['250 g',145,125],['500 g',285,249]] },
    { id:'makhana', name:'Roasted Makhana', hi:'भुना मखाना', brand:'Apna Select', category:'snacks', type:'bag', icon:'⚪', terms:'makhana मखाना fox nuts snack', variants:[['100 g',120,99],['200 g',230,189]] },
    { id:'biscuits', name:'Marie Biscuits', hi:'मैरी बिस्कुट', brand:'Britannia', category:'snacks', type:'pack', icon:'🍪', terms:'biscuit biscuits बिस्कुट snack', variants:[['200 g',32,27],['400 g',62,52]] },
    { id:'bhujia', name:'Bhujia Sev', hi:'भुजिया सेव', brand:'Haldiram’s', category:'snacks', type:'pack', icon:'🥨', terms:'bhujia sev namkeen नमकीन भुजिया', variants:[['200 g',55,45],['400 g',105,89]] },
    { id:'dishwash', name:'Dishwash Bar', hi:'बर्तन धोने की टिकिया', brand:'Vim', category:'home', type:'pack', icon:'🧽', food:false, terms:'dishwash sabun साबुन बर्तन bar', variants:[['200 g',25,20],['500 g',55,45]] },
    { id:'detergent', name:'Detergent Powder', hi:'डिटर्जेंट पाउडर', brand:'Surf Excel', category:'home', type:'bag', icon:'🫧', food:false, terms:'detergent washing powder कपड़े', variants:[['500 g',95,79],['1 kg',185,155]] },
    { id:'toothpaste', name:'Herbal Toothpaste', hi:'हर्बल टूथपेस्ट', brand:'Dabur Red', category:'home', type:'tube', icon:'🪥', food:false, terms:'toothpaste दंतमंजन paste brush', variants:[['100 g',65,55],['200 g',115,99]] },
    { id:'soap', name:'Bath Soap', hi:'नहाने का साबुन', brand:'Mysore Sandal', category:'home', type:'pack', icon:'🧼', food:false, terms:'soap sabun साबुन bath', variants:[['125 g',75,65],['4 × 125 g',285,249]] }
  ];
  const i18n = {
    en:{deliverTo:'Deliver to',searchLabel:'Search groceries',searchPlaceholder:'Search atta, dal, chai…',monthly:'Monthly List',cart:'Cart',popular:'Popular:',heroEyebrow:'YOUR NEIGHBOURHOOD KIRANA, ONLINE',heroLine1:'Good food.',heroLine2:'Ghar tak.',heroText:'Everyday essentials, honest prices, and a little more time for the things that matter.',fresh:'Fresh picks',delivery:'Same-day delivery',local:'Bhopal local',repeat:'Repeat Monthly Rashan',marketToday:'THE MARKET, TODAY',heading:'Your everyday favourites',subheading:'Good quality, fair prices. Pick what you need.',dealsOnly:'Deals only',sort:'Sort',featured:'Featured',lowToHigh:'Price: low to high',highToLow:'Price: high to low',biggestSavings:'Biggest savings',nothingFound:'Nothing in the basket… yet',tryAnother:'Try another search or category.',showEverything:'Show everything',footerNote:'Your neighbourhood, stocked with care.',demoSite:'Demo storefront',viewCart:'View cart',yourBasket:'YOUR BASKET',coupon:'Have a coupon?',apply:'Apply',couponHelp:'Try RASHAN50 or FIRST10',billDetails:'Bill details',itemTotal:'Item total (at MRP)',productDiscount:'Product discount',couponDiscount:'Coupon discount',deliveryFee:'Delivery fee',gstNote:'GST (5%) is included in listed prices.',toPay:'To pay',checkout:'Continue to checkout',secureDemo:'Secure demo checkout · No real payment is processed',deliveryArea:'DELIVERY AREA',whereTo:'Where should we deliver?',pinIntro:'Enter your PIN code to see delivery details.',pinLabel:'6-digit PIN code',savePin:'Save PIN',sameDay:'Same-day slot: 6:00 PM – 8:00 PM',freeOver:'Free delivery on orders ₹499 and above · ₹29 below',demoCheckout:'DEMO CHECKOUT',deliveryDetails:'Delivery details',demoExplain:'This is a demo order. No payment will be collected.',fullName:'Full name',mobile:'Mobile number',address:'House / flat & colony',landmark:'Landmark (optional)',deliverySlot:'Delivery slot',paymentMethod:'Payment method',upiId:'UPI ID (simulated)',placeOrder:'Place demo order',add:'Add',items:'items',item:'item',addMore:'Add {amount} more for FREE delivery',unlocked:'You unlocked FREE delivery!',basketEmpty:'Your basket is empty',noDeals:'No deals match these filters.',invalidPin:'Enter a valid 6-digit Indian PIN code.',pinSaved:'Delivery PIN saved.',invalidCoupon:'Enter a valid coupon code.',rashanMin:'RASHAN50 applies on orders of ₹599 or more.',couponApplied:'Coupon applied.',firstApplied:'FIRST10 applied (up to ₹100).',mobileError:'Enter a valid 10-digit Indian mobile number.',nameError:'Please enter your name.',addressError:'Please enter your delivery address.',upiError:'Enter a valid simulated UPI ID (name@upi).',orderPlaced:'Order placed! Your basket is on its way.',monthlyAdded:'Monthly Rashan starter bundle added to your cart.',removed:'Item removed from cart.',copied:'Order summary copied.',copyFailed:'Could not copy automatically. Please select and copy the summary.',print:'Print receipt',copy:'Copy order summary for WhatsApp',saved:'Order saved locally',order:'Order',noProducts:'No products found',viewAll:'All items'},
    hi:{deliverTo:'यहाँ डिलीवरी',searchLabel:'किराना खोजें',searchPlaceholder:'आटा, दाल, चाय खोजें…',monthly:'महीने की सूची',cart:'कार्ट',popular:'लोकप्रिय:',heroEyebrow:'आपकी पड़ोस की किराना दुकान, ऑनलाइन',heroLine1:'अच्छा खाना।',heroLine2:'घर तक।',heroText:'रोज़मर्रा का सामान, सही दाम और अपनों के लिए थोड़ा और समय।',fresh:'ताज़ा सामान',delivery:'आज ही डिलीवरी',local:'भोपाल की दुकान',repeat:'महीने का राशन दोहराएँ',marketToday:'आज का बाज़ार',heading:'आपकी रोज़ की पसंद',subheading:'अच्छी गुणवत्ता, सही दाम। अपनी ज़रूरत चुनें।',dealsOnly:'सिर्फ ऑफ़र',sort:'क्रम',featured:'खास पसंद',lowToHigh:'दाम: कम से ज़्यादा',highToLow:'दाम: ज़्यादा से कम',biggestSavings:'बड़ी बचत',nothingFound:'अभी कुछ नहीं मिला…',tryAnother:'दूसरी खोज या श्रेणी आज़माएँ।',showEverything:'सभी सामान दिखाएँ',footerNote:'आपका पड़ोस, प्यार से भरा।',demoSite:'डेमो दुकान',viewCart:'कार्ट देखें',yourBasket:'आपकी टोकरी',coupon:'कूपन है?',apply:'लगाएँ',couponHelp:'RASHAN50 या FIRST10 आज़माएँ',billDetails:'बिल का विवरण',itemTotal:'सामान का कुल (MRP)',productDiscount:'सामान पर छूट',couponDiscount:'कूपन छूट',deliveryFee:'डिलीवरी शुल्क',gstNote:'5% GST दिए गए दाम में शामिल है।',toPay:'कुल भुगतान',checkout:'चेकआउट जारी रखें',secureDemo:'सुरक्षित डेमो चेकआउट · कोई असली भुगतान नहीं होगा',deliveryArea:'डिलीवरी क्षेत्र',whereTo:'कहाँ डिलीवरी करें?',pinIntro:'डिलीवरी की जानकारी के लिए PIN कोड डालें।',pinLabel:'6 अंकों का PIN कोड',savePin:'PIN सेव करें',sameDay:'आज का समय: शाम 6:00 – 8:00 बजे',freeOver:'₹499 या अधिक पर मुफ़्त डिलीवरी · कम पर ₹29',demoCheckout:'डेमो चेकआउट',deliveryDetails:'डिलीवरी की जानकारी',demoExplain:'यह डेमो ऑर्डर है। कोई भुगतान नहीं लिया जाएगा।',fullName:'पूरा नाम',mobile:'मोबाइल नंबर',address:'मकान / फ्लैट और कॉलोनी',landmark:'पहचान की जगह (वैकल्पिक)',deliverySlot:'डिलीवरी का समय',paymentMethod:'भुगतान का तरीका',upiId:'UPI ID (डेमो)',placeOrder:'डेमो ऑर्डर करें',add:'जोड़ें',items:'आइटम',item:'आइटम',addMore:'मुफ़्त डिलीवरी के लिए ₹{amount} और जोड़ें',unlocked:'मुफ़्त डिलीवरी मिल गई!',basketEmpty:'आपकी टोकरी खाली है',noDeals:'इन फ़िल्टर में कोई ऑफ़र नहीं मिला।',invalidPin:'6 अंकों का सही भारतीय PIN कोड डालें।',pinSaved:'डिलीवरी PIN सेव हो गया।',invalidCoupon:'सही कूपन कोड डालें।',rashanMin:'RASHAN50 ₹599 या अधिक के ऑर्डर पर लागू है।',couponApplied:'कूपन लागू हो गया।',firstApplied:'FIRST10 लागू हुआ (₹100 तक)।',mobileError:'सही 10 अंकों का भारतीय मोबाइल नंबर डालें।',nameError:'अपना नाम डालें।',addressError:'डिलीवरी का पता डालें।',upiError:'डेमो UPI ID सही डालें (name@upi)।',orderPlaced:'ऑर्डर हो गया! आपका सामान तैयार हो रहा है।',monthlyAdded:'महीने के राशन का शुरुआती पैक कार्ट में जुड़ गया।',removed:'सामान कार्ट से हटाया गया।',copied:'ऑर्डर का विवरण कॉपी हुआ।',copyFailed:'अपने आप कॉपी नहीं हुआ। विवरण चुनकर कॉपी करें।',print:'रसीद प्रिंट करें',copy:'WhatsApp के लिए ऑर्डर कॉपी करें',saved:'ऑर्डर यहाँ सेव हुआ',order:'ऑर्डर',noProducts:'कोई सामान नहीं मिला',viewAll:'सभी सामान',namePlaceholder:'आपका नाम',mobilePlaceholder:'10 अंकों का नंबर',addressPlaceholder:'फ्लैट, सड़क, कॉलोनी',landmarkPlaceholder:'पास में…',couponPlaceholder:'कोड डालें',morning:'सुबह · 7–9 बजे',afternoon:'दोपहर · 1–3 बजे',evening:'शाम · 6–8 बजे',upiPayment:'UPI · GPay / PhonePe / Paytm',codPayment:'कैश ऑन डिलीवरी',cardPayment:'कार्ड / नेटबैंकिंग (डेमो)'}
  };
  const state = { language: localStorage.getItem(STORAGE.lang) === 'hi' ? 'hi' : 'en', category: 'all', search: '', deals: false, sort: 'featured', cart: readJSON(STORAGE.cart, []), pin: localStorage.getItem(STORAGE.pin) || '462001', coupon: null, toastTimer: null, lastFocus: null };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const money = amount => `₹${indianNumber.format(Math.round(amount))}`;
  const tr = key => i18n[state.language][key] || i18n.en[key] || key;
  function readJSON(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
  function persistCart() { localStorage.setItem(STORAGE.cart, JSON.stringify(state.cart)); }
  function productById(id) { return products.find(product => product.id === id); }
  function variantInfo(item) { const product = productById(item.productId); return product?.variants[item.variantIndex]; }
  function cartQuantity(productId, variantIndex) { return state.cart.find(row => row.productId === productId && row.variantIndex === variantIndex)?.qty || 0; }
  function cartMetrics() { let count=0, pay=0, mrp=0; for (const row of state.cart) { const variant=variantInfo(row); if (!variant) continue; count += row.qty; pay += variant[2]*row.qty; mrp += variant[1]*row.qty; } return { count, pay, mrp, discount:mrp-pay }; }
  function tName(product) { return state.language === 'hi' ? product.hi : product.name; }
  function renderCategoryControls() {
    const allText = tr('viewAll');
    $('#categoryFilters').innerHTML = `<button class="category-pill ${state.category==='all'?'active':''}" type="button" data-category="all">${allText}</button>` + categories.map(category => `<button class="category-pill ${state.category===category.id?'active':''}" type="button" data-category="${category.id}">${state.language==='hi'?category.hi:category.en}</button>`).join('');
    $('#categoryRail').innerHTML = `<div class="rail-heading">${state.language==='hi'?'श्रेणी चुनें':'SHOP BY CATEGORY'}</div><button class="rail-item ${state.category==='all'?'active':''}" type="button" data-category="all"><span class="rail-icon">⌂</span>${allText}</button>` + categories.map(category => `<button class="rail-item ${state.category===category.id?'active':''}" type="button" data-category="${category.id}"><span class="rail-icon">${category.icon}</span>${state.language==='hi'?category.hi:category.en}</button>`).join('');
  }
  function productArt(product,index=0) {
    const category=categories.find(item=>item.id===product.category), bg=category.color;
    const palette={staples:['#d8b56b','#9b6b38'],oils:['#e3a92f','#ba601f'],dairy:['#a9d0d1','#4c8491'],produce:['#88a452','#d95b43'],snacks:['#c9854e','#76442d'],home:['#9394b2','#575b79']}[product.category];
    let shape='<rect x="43" y="27" width="42" height="63" rx="7" fill="white" stroke="#d4d8ce" stroke-width="2"/><path d="M49 28h30l-5-10H54z" fill="#eee8da"/>';
    if (['bag','pack','spice'].includes(product.type)) shape=`<path d="M42 22h44l7 13-4 56H39l-4-56z" fill="white" stroke="#d4d8ce" stroke-width="2"/><path d="M35 35h58" stroke="${palette[0]}" stroke-width="9"/><rect x="45" y="53" width="38" height="23" rx="3" fill="${bg}"/>`;
    if (product.type==='bottle') shape=`<path d="M53 23h22v12l7 7v47H46V42l7-7z" fill="#e7a727" stroke="#a76716" stroke-width="2"/><rect x="54" y="15" width="20" height="10" rx="2" fill="#80623b"/><rect x="51" y="54" width="27" height="19" rx="3" fill="#fff0bf"/>`;
    if (product.type==='carton') shape='<path d="M44 25 62 17l24 9v66H42V30z" fill="#fff" stroke="#cbd6d2" stroke-width="2"/><path d="M44 25 62 17v13l-20 5m20-5 24-9" fill="#d9eeee"/><path d="M47 55h34v19H47z" fill="#6aabb2"/>';
    if (product.type==='produce') shape=`<circle cx="63" cy="59" r="30" fill="${palette[0]}"/><path d="M62 31q-1-12 9-17m-8 17q-14-13-23-3" fill="none" stroke="#386c3e" stroke-width="5" stroke-linecap="round"/><path d="M48 42q16 14 29 0" fill="none" stroke="#ffffff55" stroke-width="4"/>`;
    if (product.type==='jar'||product.type==='cup') shape=`<path d="M43 29h42l-4 59H47z" fill="#fff" stroke="#cfd5cf" stroke-width="2"/><rect x="42" y="22" width="44" height="10" rx="3" fill="${palette[1]}"/><rect x="47" y="50" width="34" height="19" rx="3" fill="${bg}"/>`;
    if (product.type==='tube') shape='<path d="M47 24h33l-5 59H53z" fill="#fff" stroke="#cfd5cf" stroke-width="2"/><path d="M49 34h29v23H49z" fill="#8da669"/><path d="M55 83h17l-3 9h-11z" fill="#c9c8bf"/>';
    return `<div class="product-visual" style="--visual-bg:${bg}"><span class="deal-badge">${discount(variantPrice(product,index))}% OFF</span>${product.food===false?'':'<span class="veg-mark" aria-label="Vegetarian"></span>'}<svg viewBox="0 0 126 112" role="img" aria-label="${escapeHtml(tName(product))} illustration">${shape}<text x="63" y="68" text-anchor="middle" font-size="8" font-weight="700" fill="#435447">${escapeHtml(product.brand.split(' ')[0].toUpperCase())}</text><text x="63" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#26382b">${escapeHtml(product.name.split(' ')[0])}</text><text x="63" y="12" text-anchor="middle" font-size="23">${product.icon}</text></svg></div>`;
  }
  function variantPrice(product,index) { return product.variants[index]; }
  function discount(variant) { return Math.max(0,Math.round((1-variant[2]/variant[1])*100)); }
  function renderProducts() {
    let list=products.filter(product => {
      const categoryMatch=state.category==='all'||product.category===state.category;
      const query=state.search.trim().toLocaleLowerCase();
      const searchMatch=!query||`${product.name} ${product.hi} ${product.brand} ${product.terms}`.toLocaleLowerCase().includes(query);
      const dealMatch=!state.deals||product.variants.some(variant=>discount(variant)>0);
      return categoryMatch&&searchMatch&&dealMatch;
    });
    if(state.sort==='low')list=[...list].sort((a,b)=>a.variants[0][2]-b.variants[0][2]);
    if(state.sort==='high')list=[...list].sort((a,b)=>b.variants[0][2]-a.variants[0][2]);
    if(state.sort==='savings')list=[...list].sort((a,b)=>discount(b.variants[0])-discount(a.variants[0]));
    $('#productGrid').innerHTML=list.map(product=>{
      const index=Math.max(0,Math.min(product.variants.length-1,Number(product.selectedVariant)||0)); product.selectedVariant=index;
      const variant=product.variants[index],qty=cartQuantity(product.id,index);
      return `<article class="product-card" data-product="${product.id}">${productArt(product,index)}<div class="product-info"><div class="product-name">${escapeHtml(tName(product))}</div><div class="product-hindi">${state.language==='hi'?product.name:product.hi} <span>· ${escapeHtml(product.brand)}</span></div><label class="sr-only" for="variant-${product.id}">${escapeHtml(tName(product))} pack size</label><select class="weight-select" id="variant-${product.id}" data-variant-for="${product.id}">${product.variants.map((option,i)=>`<option value="${i}" ${i===index?'selected':''}>${option[0]} · ${money(option[2])}</option>`).join('')}</select><div class="product-bottom"><div class="price-block"><span class="selling-price">${money(variant[2])}</span><span class="mrp-price">MRP ${money(variant[1])}</span></div>${qty?`<div class="qty-control" aria-label="Quantity"><button type="button" data-action="decrease" data-product="${product.id}" data-variant="${index}" aria-label="Decrease ${escapeHtml(tName(product))}">−</button><strong>${qty}</strong><button type="button" data-action="increase" data-product="${product.id}" data-variant="${index}" aria-label="Increase ${escapeHtml(tName(product))}">+</button></div>`:`<button class="add-button" type="button" data-action="add" data-product="${product.id}" data-variant="${index}">${tr('add')}</button>`}</div></div></article>`;
    }).join('');
    $('#emptyState').hidden=list.length>0;
    $('#productCount').textContent=`${list.length} ${state.language==='hi'?'सामान':'items'}`;
    $('#activeFilterNote').textContent=state.deals&&!list.length?tr('noDeals'):'';
  }
  function renderQuickChips() {
    const chips=[['Atta','atta'],['Toor Dal','toor dal'],['Mustard Oil','mustard oil'],['Milk','milk'],['Chai','chai'],['Onion','onion']];
    $('#quickChips').innerHTML=chips.map(([label,query])=>`<button type="button" class="quick-chip" data-query="${query}">${state.language==='hi'?({Atta:'आटा','Toor Dal':'तूर दाल','Mustard Oil':'सरसों तेल',Milk:'दूध',Chai:'चाय',Onion:'प्याज़'}[label]):label}</button>`).join('');
  }
  function renderCart() {
    const metrics=cartMetrics();
    $('#cartBadge').textContent=metrics.count;
    $('#mobileCartBar').hidden=metrics.count===0;
    $('#mobileCartCount').textContent=`${metrics.count} ${state.language==='hi'?tr('item'):metrics.count===1?tr('item'):tr('items')}`;
    $('#mobileCartTotal').textContent=money(metrics.pay);
    $('#cartItems').innerHTML=state.cart.length?state.cart.map(row=>{
      const product=productById(row.productId),variant=variantInfo(row); if(!product||!variant)return '';
      const category=categories.find(item=>item.id===product.category);
      return `<div class="cart-row"><div class="cart-thumb" style="background:${category.color}">${product.icon}</div><div><div class="cart-row-name">${escapeHtml(tName(product))}</div><div class="cart-row-pack">${escapeHtml(variant[0])} · ${money(variant[2])} ${state.language==='hi'?'प्रति पैक':'each'}</div></div><div class="cart-row-end"><div class="cart-row-price">${money(variant[2]*row.qty)}</div><div class="cart-row-controls"><button type="button" data-cart-action="decrease" data-product="${product.id}" data-variant="${row.variantIndex}" aria-label="Decrease quantity">−</button><span>${row.qty}</span><button type="button" data-cart-action="increase" data-product="${product.id}" data-variant="${row.variantIndex}" aria-label="Increase quantity">+</button><button class="remove-button" type="button" data-cart-action="remove" data-product="${product.id}" data-variant="${row.variantIndex}" aria-label="Remove item">×</button></div></div></div>`;
    }).join(''):`<div class="cart-empty"><strong>${tr('basketEmpty')}</strong>${state.language==='hi'?'कुछ पसंदीदा सामान चुनकर शुरू करें।':'Pick a few favourites to get started.'}</div>`;
    const remaining=Math.max(0,FREE_DELIVERY-metrics.pay);
    $('#deliveryProgress').innerHTML=metrics.pay>=FREE_DELIVERY?`<strong>✓ ${tr('unlocked')}</strong><div class="progress-track"><span style="width:100%"></span></div>`:`<span>${tr('addMore').replace('{amount}',money(remaining))}</span><div class="progress-track"><span style="width:${Math.min(100,metrics.pay/FREE_DELIVERY*100)}%"></span></div>`;
    const delivery=metrics.pay===0||metrics.pay>=FREE_DELIVERY?0:29;
    const couponDiscount=getCouponDiscount(metrics.pay);
    $('#billMrp').textContent=money(metrics.mrp); $('#billProductDiscount').textContent=`−${money(metrics.discount)}`; $('#billDelivery').textContent=money(delivery); $('#billCouponDiscount').textContent=`−${money(couponDiscount)}`; $('#couponLine').hidden=!state.coupon||couponDiscount===0;
    $('#billPay').textContent=money(Math.max(0,metrics.pay-couponDiscount+delivery)); $('#totalSavings').textContent=`${state.language==='hi'?'इस ऑर्डर पर कुल बचत':'Total savings on this order'}: ${money(metrics.discount+couponDiscount)}`;
    $('#checkoutOpen').disabled=metrics.count===0;
  }
  function getCouponDiscount(subtotal) { if(state.coupon==='FIRST10')return Math.min(100,Math.floor(subtotal*.1));if(state.coupon==='RASHAN50'&&subtotal>=599)return 50;return 0; }
  function updateAll() { renderCategoryControls();renderQuickChips();renderProducts();renderCart();applyLanguage(); }
  function applyLanguage() {
    document.documentElement.lang=state.language==='hi'?'hi':'en';
    $$('[data-i18n]').forEach(node=>{const key=node.dataset.i18n;if(i18n[state.language][key])node.textContent=tr(key);});
    $$('[data-i18n-placeholder]').forEach(node=>node.placeholder=tr(node.dataset.i18nPlaceholder));
    $$('[data-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===state.language)));
    $('#pinSummary').textContent=`${state.pin} · ${state.pin==='462001'?'Bhopal':state.language==='hi'?'आपका क्षेत्र':'Your area'}`;
    $('#pinInput').value=state.pin;
    $('#searchInput').value=state.search; $('#clearSearch').hidden=!state.search;
    $('#couponInput').placeholder=state.language==='hi'?'कोड डालें':'Enter code';
    const orderForm=$('#orderForm');
    orderForm.elements.name.placeholder=state.language==='hi'?'आपका नाम':'Your name';
    orderForm.elements.mobile.placeholder=state.language==='hi'?'10 अंकों का नंबर':'10-digit number';
    orderForm.elements.address.placeholder=state.language==='hi'?'फ्लैट, सड़क, कॉलोनी':'Flat, street, colony';
    orderForm.elements.landmark.placeholder=state.language==='hi'?'पास में…':'Near…';
    orderForm.elements.slot.options[0].text=state.language==='hi'?'सुबह · 7–9 बजे':'Morning · 7–9 AM';
    orderForm.elements.slot.options[1].text=state.language==='hi'?'दोपहर · 1–3 बजे':'Afternoon · 1–3 PM';
    orderForm.elements.slot.options[2].text=state.language==='hi'?'शाम · 6–8 बजे':'Evening · 6–8 PM';
    orderForm.elements.payment.options[0].text=state.language==='hi'?'UPI · GPay / PhonePe / Paytm':'UPI · GPay / PhonePe / Paytm';
    orderForm.elements.payment.options[1].text=state.language==='hi'?'कैश ऑन डिलीवरी':'Cash on Delivery';
    orderForm.elements.payment.options[2].text=state.language==='hi'?'कार्ड / नेटबैंकिंग (डेमो)':'Card / NetBanking (demo)';
    $('#dealsOnly').checked=state.deals; $('#sortSelect').value=state.sort;
    renderCategoryControls();renderQuickChips();renderProducts();renderCart();
  }
  function setLanguage(language) { state.language=language;localStorage.setItem(STORAGE.lang,language);applyLanguage(); }
  function escapeHtml(value) { return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
  function addItem(productId,variantIndex,amount=1) {
    const row=state.cart.find(item=>item.productId===productId&&item.variantIndex===variantIndex);
    if(row)row.qty=Math.min(10,row.qty+amount);else state.cart.push({productId,variantIndex,qty:Math.min(10,amount)});
    persistCart();renderProducts();renderCart();
  }
  function changeQuantity(productId,variantIndex,delta) {
    const index=state.cart.findIndex(item=>item.productId===productId&&item.variantIndex===variantIndex);if(index<0)return;
    const next=state.cart[index].qty+delta;if(next<=0)state.cart.splice(index,1);else state.cart[index].qty=Math.min(10,next);
    persistCart();renderProducts();renderCart();
  }
  function showToast(message) { const toast=$('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(state.toastTimer);state.toastTimer=setTimeout(()=>toast.classList.remove('show'),2700); }
  function setCategory(category) { state.category=category;renderCategoryControls();renderProducts(); }
  function openDrawer() { state.lastFocus=document.activeElement;$('#scrim').hidden=false;requestAnimationFrame(()=>$('#scrim').classList.add('visible'));$('#cartDrawer').classList.add('open');$('#cartDrawer').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';$('#cartClose').focus(); }
  function closeDrawer() { $('#cartDrawer').classList.remove('open');$('#cartDrawer').setAttribute('aria-hidden','true');$('#scrim').classList.remove('visible');setTimeout(()=>$('#scrim').hidden=true,280);document.body.style.overflow='';state.lastFocus?.focus?.(); }
  function openDialog(dialog) { state.lastFocus=document.activeElement;dialog.showModal(); }
  function seedMonthlyCart() {
    const bundle=[['atta',1],['toor-dal',1],['mustard-oil',1],['tea',1],['milk',1]];
    for(const [id,index] of bundle) { const product=productById(id);const variantIndex=product.variants.length>1?index:0;const existing=state.cart.find(row=>row.productId===id&&row.variantIndex===variantIndex);if(existing)existing.qty=Math.min(10,existing.qty+1);else state.cart.push({productId:id,variantIndex,qty:1}); }
    persistCart();renderProducts();renderCart();showToast(tr('monthlyAdded'));
  }
  function applyCoupon() {
    const code=$('#couponInput').value.trim().toUpperCase(), subtotal=cartMetrics().pay, message=$('#couponMessage');message.className='inline-message';
    if(!code){message.textContent=tr('invalidCoupon');return;}
    if(code==='RASHAN50'&&subtotal<599){state.coupon=null;message.textContent=tr('rashanMin');renderCart();return;}
    if(!['RASHAN50','FIRST10'].includes(code)){state.coupon=null;message.textContent=tr('invalidCoupon');renderCart();return;}
    state.coupon=code;message.textContent=code==='FIRST10'?tr('firstApplied'):tr('couponApplied');message.classList.add('success');renderCart();
  }
  function validatePin(value) { return /^[1-9][0-9]{5}$/.test(value); }
  function renderReceipt(order) {
    $('#checkoutFormView').hidden=true;const view=$('#receiptView');view.hidden=false;
    view.innerHTML=`<div class="receipt-card"><div class="receipt-check">✓</div><span class="eyebrow">${tr('saved')}</span><h2>${state.language==='hi'?'धन्यवाद!':'Thank you!'}</h2><p>${tr('orderPlaced')}</p><div class="receipt-id">${tr('order')} ${order.id}</div><div class="receipt-summary">${order.items.map(item=>`<div class="receipt-item"><span>${escapeHtml(item.name)} · ${escapeHtml(item.pack)} × ${item.qty}</span><strong>${money(item.total)}</strong></div>`).join('')}<div class="receipt-total"><span>${tr('toPay')}</span><span>${money(order.total)}</span></div></div><p>${escapeHtml(order.name)} · ${escapeHtml(order.mobile)}<br>${escapeHtml(order.address)} · ${escapeHtml(order.slot)}</p><div class="receipt-actions"><button type="button" id="printReceipt">${tr('print')}</button><button type="button" id="copyReceipt">${tr('copy')}</button></div></div>`;
    $('#printReceipt').addEventListener('click',()=>window.print());
    $('#copyReceipt').addEventListener('click',async()=>{const summary=`Apna Kirana ${tr('order')} ${order.id}\n${order.items.map(item=>`${item.name} (${item.pack}) x ${item.qty}: ${money(item.total)}`).join('\n')}\n${tr('toPay')}: ${money(order.total)}\n${order.name} · ${order.mobile}\n${order.address} · ${order.slot}`;try{await navigator.clipboard.writeText(summary);showToast(tr('copied'));}catch{showToast(tr('copyFailed'));}});
  }
  function placeOrder(form) {
    const data=new FormData(form),name=String(data.get('name')||'').trim(),mobile=String(data.get('mobile')||'').trim(),address=String(data.get('address')||'').trim(),payment=String(data.get('payment')||''),upi=String(data.get('upi')||'').trim(),error=$('#orderError');error.textContent='';
    if(!name){error.textContent=tr('nameError');form.elements.name.focus();return;}
    if(!/^[6-9][0-9]{9}$/.test(mobile)){error.textContent=tr('mobileError');form.elements.mobile.focus();return;}
    if(!address){error.textContent=tr('addressError');form.elements.address.focus();return;}
    if(payment==='UPI'&&!/^[\w.-]+@[\w.-]+$/.test(upi)){error.textContent=tr('upiError');form.elements.upi.focus();return;}
    const metrics=cartMetrics(),delivery=metrics.pay>=FREE_DELIVERY?0:29,couponDiscount=getCouponDiscount(metrics.pay),order={id:`AK-${new Date().getFullYear()}-${Math.floor(1000+Math.random()*9000)}`,createdAt:new Date().toISOString(),name,mobile,address,landmark:String(data.get('landmark')||'').trim(),slot:String(data.get('slot')),payment,pin:state.pin,items:state.cart.map(row=>{const product=productById(row.productId),variant=variantInfo(row);return {productId:row.productId,name:product.name,pack:variant[0],qty:row.qty,total:variant[2]*row.qty};}),mrp:metrics.mrp,productDiscount:metrics.discount,coupon:state.coupon,couponDiscount,total:metrics.pay-couponDiscount+delivery};
    const orders=readJSON(STORAGE.orders,[]);orders.unshift(order);localStorage.setItem(STORAGE.orders,JSON.stringify(orders));state.cart=[];state.coupon=null;persistCart();renderProducts();renderCart();renderReceipt(order);
  }
  function bindEvents() {
    document.addEventListener('click',event=>{
      const categoryButton=event.target.closest('[data-category]');if(categoryButton){setCategory(categoryButton.dataset.category);return;}
      const quick=event.target.closest('[data-query]');if(quick){state.search=quick.dataset.query;$('#searchInput').value=state.search;renderProducts();$('#clearSearch').hidden=false;return;}
      const action=event.target.closest('[data-action]');if(action){const id=action.dataset.product,index=Number(action.dataset.variant);if(action.dataset.action==='add'||action.dataset.action==='increase')addItem(id,index);else changeQuantity(id,index,-1);return;}
      const cartAction=event.target.closest('[data-cart-action]');if(cartAction){const id=cartAction.dataset.product,index=Number(cartAction.dataset.variant),kind=cartAction.dataset.cartAction;if(kind==='increase')changeQuantity(id,index,1);else if(kind==='decrease')changeQuantity(id,index,-1);else{state.cart=state.cart.filter(row=>row.productId!==id||row.variantIndex!==index);persistCart();renderProducts();renderCart();showToast(tr('removed'));}return;}
    });
    $('#productGrid').addEventListener('change',event=>{if(event.target.matches('[data-variant-for]')){const product=productById(event.target.dataset.variantFor);product.selectedVariant=Number(event.target.value);renderProducts();}});
    $('#searchInput').addEventListener('input',event=>{state.search=event.target.value;$('#clearSearch').hidden=!state.search;renderProducts();});
    $('#clearSearch').addEventListener('click',()=>{state.search='';$('#searchInput').value='';$('#clearSearch').hidden=true;renderProducts();$('#searchInput').focus();});
    $('#searchForm').addEventListener('submit',event=>event.preventDefault());
    $('#categoryFilters').addEventListener('click',()=>{});
    $('#dealsOnly').addEventListener('change',event=>{state.deals=event.target.checked;renderProducts();});
    $('#sortSelect').addEventListener('change',event=>{state.sort=event.target.value;renderProducts();});
    $('#resetFilters').addEventListener('click',()=>{state.search='';state.category='all';state.deals=false;$('#searchInput').value='';updateAll();});
    $$('[data-language]').forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.language)));
    $('#pinOpen').addEventListener('click',()=>openDialog($('#pinDialog')));
    $('#pinForm').addEventListener('submit',event=>{event.preventDefault();const value=$('#pinInput').value.trim(),message=$('#pinMessage');message.className='inline-message';if(!validatePin(value)){message.textContent=tr('invalidPin');return;}state.pin=value;localStorage.setItem(STORAGE.pin,value);$('#pinSummary').textContent=`${value} · ${value==='462001'?'Bhopal':state.language==='hi'?'आपका क्षेत्र':'Your area'}`;message.textContent=tr('pinSaved');message.classList.add('success');setTimeout(()=>$('#pinDialog').close(),550);});
    $('#monthlyButton').addEventListener('click',seedMonthlyCart);$('#heroMonthly').addEventListener('click',seedMonthlyCart);
    $('#cartOpen').addEventListener('click',openDrawer);$('#mobileCartOpen').addEventListener('click',openDrawer);$('#cartClose').addEventListener('click',closeDrawer);$('#scrim').addEventListener('click',closeDrawer);
    $('#applyCoupon').addEventListener('click',applyCoupon);$('#couponInput').addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();applyCoupon();}});
    $('#checkoutOpen').addEventListener('click',()=>{if(cartMetrics().count){$('#checkoutFormView').hidden=false;$('#receiptView').hidden=true;$('#orderError').textContent='';openDialog($('#checkoutDialog'));}});
    $('#orderForm').addEventListener('submit',event=>{event.preventDefault();placeOrder(event.currentTarget);});
    $('#orderForm').elements.payment.addEventListener('change',event=>$('#upiField').hidden=event.target.value!=='UPI');
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&$('#cartDrawer').classList.contains('open'))closeDrawer();});
    $('#cartDrawer').addEventListener('keydown',event=>{if(event.key!=='Tab')return;const controls=$$('button:not(:disabled),input:not(:disabled),select:not(:disabled)',$('#cartDrawer')).filter(el=>el.offsetParent!==null);if(!controls.length)return;if(event.shiftKey&&document.activeElement===controls[0]){event.preventDefault();controls.at(-1).focus();}else if(!event.shiftKey&&document.activeElement===controls.at(-1)){event.preventDefault();controls[0].focus();}});
  }
  function init() {
    state.cart=state.cart.filter(row=>productById(row.productId)&&Number.isInteger(row.variantIndex)&&productById(row.productId).variants[row.variantIndex]&&Number.isFinite(row.qty)&&row.qty>0).map(row=>({...row,qty:Math.min(10,row.qty)}));
    persistCart();$('#pinInput').value=state.pin;$('#dealsOnly').checked=false;
    bindEvents();updateAll();
  }
  init();
})();
