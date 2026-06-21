// script.js
// MENU DATA
const MENU = [
  {id:1,name:"Jollof Rice",cat:"Rice & Grains",price:2500,icon:"🍚",desc:"Smoky party-style jollof with a rich tomato base and fragrant seasoning. A Nigerian classic.",rating:4.9,rc:128,prep:20,badges:["popular"],cal:480,prot:"14g",carbs:"72g",fat:"12g"},
  {id:2,name:"Fried Rice",cat:"Rice & Grains",price:2500,icon:"🍳",desc:"Colourful fried rice loaded with mixed vegetables, sausage and seasoned to perfection.",rating:4.7,rc:95,prep:20,badges:["new"],cal:520,prot:"16g",carbs:"68g",fat:"14g"},
  {id:3,name:"White Rice & Stew",cat:"Rice & Grains",price:2200,icon:"🫕",desc:"Fluffy white rice paired with a rich slow-cooked tomato pepper stew and assorted meat.",rating:4.6,rc:74,prep:15,badges:[],cal:560,prot:"22g",carbs:"65g",fat:"16g"},
  {id:4,name:"Egusi Soup",cat:"Soups",price:2800,icon:"🥣",desc:"Ground melon seed soup with ugu leaves, crayfish, palm oil and assorted proteins.",rating:4.9,rc:201,prep:30,badges:["chef","popular"],cal:620,prot:"28g",carbs:"18g",fat:"38g"},
  {id:5,name:"Banga Soup",cat:"Soups",price:3000,icon:"🍜",desc:"Aromatic palm fruit soup with Delta-style spices, catfish, and fresh periwinkle.",rating:4.8,rc:112,prep:35,badges:["new"],cal:580,prot:"26g",carbs:"12g",fat:"36g"},
  {id:6,name:"Ogbono Soup",cat:"Soups",price:2700,icon:"🫙",desc:"Viscous draw soup made from wild mango seeds, leafy greens and assorted meat.",rating:4.7,rc:88,prep:30,badges:[],cal:540,prot:"24g",carbs:"14g",fat:"32g"},
  {id:7,name:"Eba",cat:"Swallows",price:500,icon:"⚪",desc:"Classic smooth garri swallow — the perfect companion to any Nigerian soup.",rating:4.5,rc:160,prep:5,badges:[],cal:280,prot:"4g",carbs:"68g",fat:"1g"},
  {id:8,name:"Pounded Yam",cat:"Swallows",price:700,icon:"🟡",desc:"Freshly pounded yam with a smooth, elastic texture — the king of Nigerian swallows.",rating:4.9,rc:190,prep:15,badges:["popular"],cal:320,prot:"5g",carbs:"74g",fat:"1g"},
  {id:9,name:"Amala",cat:"Swallows",price:600,icon:"🟤",desc:"Dark yam flour swallow with a distinct earthy flavour, best with ewedu or gbegiri.",rating:4.7,rc:144,prep:10,badges:[],cal:295,prot:"4g",carbs:"70g",fat:"1g"},
  {id:10,name:"Grilled Chicken",cat:"Protein",price:1800,icon:"🍗",desc:"Marinated and flame-grilled chicken with suya-inspired seasoning. Juicy and irresistible.",rating:4.8,rc:235,prep:25,badges:["popular","hot"],cal:310,prot:"38g",carbs:"4g",fat:"14g"},
  {id:11,name:"Peppered Gizzard",cat:"Protein",price:1500,icon:"🌶️",desc:"Tender gizzard in a fiery pepper sauce with onions and spices. Addictive side or starter.",rating:4.7,rc:167,prep:20,badges:["hot","spicy"],cal:220,prot:"28g",carbs:"8g",fat:"8g"},
  {id:12,name:"Stockfish",cat:"Protein",price:2000,icon:"🐟",desc:"Dried and rehydrated stockfish, slow-cooked to tender. An essential soup companion.",rating:4.6,rc:98,prep:0,badges:[],cal:180,prot:"32g",carbs:"2g",fat:"4g"},
  {id:13,name:"Zobo Drink",cat:"Drinks",price:500,icon:"🥤",desc:"Refreshing hibiscus drink infused with ginger, cloves and pineapple — lightly sweetened.",rating:4.8,rc:312,prep:0,badges:["popular"],cal:45,prot:"0g",carbs:"11g",fat:"0g"},
  {id:14,name:"Chapman",cat:"Drinks",price:800,icon:"🍹",desc:"Nigerian-style Chapman cocktail mix — fruity, bubbly, non-alcoholic and satisfying.",rating:4.6,rc:189,prep:0,badges:[],cal:120,prot:"0g",carbs:"30g",fat:"0g"},
  {id:15,name:"Cold Water",cat:"Drinks",price:200,icon:"💧",desc:"Chilled bottled water to perfectly complement your meal.",rating:4.5,rc:500,prep:0,badges:[],cal:0,prot:"0g",carbs:"0g",fat:"0g"},
];

const AI_RECS = [
  {label:"🔥 Party Special",items:[1,10,13]},
  {label:"🍲 Soup & Swallow",items:[4,8,13]},
  {label:"⚡ Quick Combo",items:[2,11,14]},
  {label:"🌊 Delta Flavour",items:[5,9,13]},
  {label:"👑 Premium Pick",items:[4,10,8]},
];

const BADGE_MAP = {popular:{cls:"bp-pop",lbl:"Popular"},hot:{cls:"bp-hot",lbl:"🔥 Hot"},new:{cls:"bp-new",lbl:"New"},chef:{cls:"bp-chef",lbl:"Chef's Pick"},spicy:{cls:"bp-spicy",lbl:"🌶️ Spicy"}};

// STATE
let cart = [];
let wishlist = new Set();
let loyaltyPts = 0;
let promoDisc = 0;
let activeCat = "All";
let srchQ = "";
let mmQty = 1;
let mmItem = null;
let coStep = 1;
let coPayMethod = "card";

// Helper functions
function getSubtotal() { return cart.reduce((s,i) => s + i.price * i.qty, 0); }
function getDelivery() { return getSubtotal() >= 5000 ? 0 : 500; }
function getTotal() { return Math.max(0, getSubtotal() + getDelivery() - promoDisc); }
function getTotalItems() { return cart.reduce((s,i) => s + i.qty, 0); }

function updateLoyaltyDisplay() {
  loyaltyPts = Math.floor(getSubtotal() / 100);
  document.getElementById('navPts').innerText = loyaltyPts;
  document.getElementById('loyPts').innerHTML = `${loyaltyPts} pts`;
  const fillPercent = Math.min(100, (loyaltyPts / 500) * 100);
  document.getElementById('loyFill').style.width = fillPercent + '%';
  document.getElementById('loyNext').innerHTML = loyaltyPts >= 100 ? '🎉 Redeem 100pts for ₦500 off!' : `Earn ${100 - loyaltyPts} more pts to unlock first reward`;
}

function toast(msg, type = '') {
  const c = document.getElementById('toastC');
  const el = document.createElement('div');
  el.className = `toast${type ? ' ' + type : ''}`;
  el.innerText = msg;
  c.appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 400);
  }, 2800);
}

// CART FUNCTIONS
function addToCart(id, notify = true) {
  const item = MENU.find(m => m.id === id);
  const ex = cart.find(c => c.id === id);
  if (ex) ex.qty++;
  else cart.push({ ...item, qty: 1 });
  renderCart();
  renderMenu();
  updateLoyaltyDisplay();
  if (notify) toast(`${item.icon} ${item.name} added`, 'ok');
  const badge = document.getElementById('cartBadge');
  badge.classList.remove('pop');
  void badge.offsetWidth;
  badge.classList.add('pop');
}

function updQty(id, delta) {
  const idx = cart.findIndex(c => c.id === id);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  renderCart();
  renderMenu();
  updateLoyaltyDisplay();
}

function rmItem(id) {
  cart = cart.filter(c => c.id !== id);
  renderCart();
  renderMenu();
  updateLoyaltyDisplay();
  toast('Item removed');
}

function renderCart() {
  const cnt = getTotalItems();
  document.getElementById('cartBadge').innerText = cnt;
  document.getElementById('cartPtsTag').innerHTML = `+${Math.floor(getSubtotal() / 100)} pts`;
  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');
  const promoRow = document.getElementById('promoRow');
  
  if (!cart.length) {
    body.innerHTML = `<div class="cempty"><span class="cempty-e">🍽️</span><h3>Your cart is empty</h3><p>Add your favourite Nigerian dishes!</p></div>`;
    foot.style.display = 'none';
    promoRow.style.display = 'none';
    return;
  }
  
  body.innerHTML = cart.map(i => `
    <div class="ci">
      <div class="ci-ico">${i.icon}</div>
      <div class="ci-inf">
        <h4>${i.name}</h4>
        <div class="ci-p">₦${(i.price * i.qty).toLocaleString()}</div>
        <div class="ci-ctrl">
          <button class="ciqb" onclick="updQty(${i.id},-1)">−</button>
          <span class="ciq">${i.qty}</span>
          <button class="ciqb" onclick="updQty(${i.id},1)">+</button>
        </div>
      </div>
      <button class="cirm" onclick="rmItem(${i.id})">🗑</button>
    </div>
  `).join('');
  
  foot.style.display = 'block';
  promoRow.style.display = 'flex';
  
  const sub = getSubtotal(), del = getDelivery(), disc = promoDisc, tot = getTotal();
  let summary = `<div class="cln"><span>Subtotal</span><span>₦${sub.toLocaleString()}</span></div>
    <div class="cln"><span>Delivery${del === 0 ? ' ✅ Free' : ''}</span><span>₦${del.toLocaleString()}</span></div>`;
  if (disc > 0) summary += `<div class="cln disc"><span>Promo Discount</span><span>−₦${disc.toLocaleString()}</span></div>`;
  summary += `<div class="cln tot"><span>Total</span><span class="tv">₦${tot.toLocaleString()}</span></div>`;
  document.getElementById('cartLns').innerHTML = summary;
}

function toggleCart() {
  document.getElementById('cartDr').classList.toggle('open');
  document.getElementById('cartOv').classList.toggle('open');
}

function applyPromo() {
  const code = document.getElementById('promoIn').value.trim().toUpperCase();
  const codes = { BUKKA10: 500, FIRSTORDER: 1000, LOYALTY: 300 };
  if (codes[code]) {
    promoDisc = codes[code];
    toast(`✅ Promo applied! ₦${codes[code].toLocaleString()} off`, 'ok');
  } else {
    promoDisc = 0;
    toast('Invalid promo code', 'err');
  }
  renderCart();
}

// MENU RENDERING
function renderMenu() {
  let items = [...MENU];
  if (activeCat !== 'All') items = items.filter(i => i.cat === activeCat);
  if (srchQ) items = items.filter(i => i.name.toLowerCase().includes(srchQ) || i.desc.toLowerCase().includes(srchQ));
  
  const sortVal = document.getElementById('sortSel').value;
  if (sortVal === 'price-asc') items.sort((a,b) => a.price - b.price);
  else if (sortVal === 'price-desc') items.sort((a,b) => b.price - a.price);
  else if (sortVal === 'rating') items.sort((a,b) => b.rating - a.rating);
  else if (sortVal === 'popular') items.sort((a,b) => b.rc - a.rc);
  
  const grid = document.getElementById('mgrid');
  if (!items.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--muted);padding:3rem">No results for "${srchQ}"</div>`;
    return;
  }
  
  grid.innerHTML = items.map(item => {
    const inCart = cart.find(c => c.id === item.id);
    const qty = inCart ? inCart.qty : 0;
    const badgesHtml = (item.badges || []).map(b => `<span class="bp ${BADGE_MAP[b].cls}">${BADGE_MAP[b].lbl}</span>`).join('');
    const wishIcon = wishlist.has(item.id) ? '❤️' : '🤍';
    const wishClass = wishlist.has(item.id) ? ' on' : '';
    return `
      <div class="mcard">
        <div class="cm" onclick="openMM(${item.id})">
          <span class="cm-emoji">${item.icon}</span>
          <div class="bgs">${badgesHtml}</div>
          <button class="wl-btn${wishClass}" onclick="toggleWL(event,${item.id})">${wishIcon}</button>
        </div>
        <div class="cbody" onclick="openMM(${item.id})">
          <h3>${item.name}</h3>
          <p class="cdesc">${item.desc}</p>
          <div class="cmeta">
            <div class="crating">⭐ ${item.rating}<span class="crating-n">(${item.rc})</span></div>
            ${item.prep > 0 ? `<div class="cprep">🕐 ${item.prep}min</div>` : ''}
          </div>
          <div class="cfoot">
            <div><div class="cprice">₦${item.price.toLocaleString()}</div><div class="cppts">+${Math.floor(item.price/100)} pts</div></div>
            <div class="add-wrap" onclick="event.stopPropagation()">
              ${qty > 0 ? 
                `<div class="ic-ctrl"><button class="qsb" onclick="updQty(${item.id},-1)">−</button><span class="qsv">${qty}</span><button class="qsb" onclick="updQty(${item.id},1)">+</button></div>` :
                `<button class="acb" onclick="addToCart(${item.id},true)">+</button>`
              }
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function toggleWL(event, id) {
  event.stopPropagation();
  if (wishlist.has(id)) wishlist.delete(id);
  else wishlist.add(id);
  renderMenu();
  toast(wishlist.has(id) ? '❤️ Added to wishlist' : 'Removed from wishlist');
}

function renderCats() {
  const cats = ['All', ...new Set(MENU.map(i => i.cat))];
  const container = document.getElementById('cats');
  container.innerHTML = cats.map(cat => `<button class="cat-btn${cat === activeCat ? ' active' : ''}" onclick="setActiveCat('${cat}')">${cat}</button>`).join('');
}

function setActiveCat(cat) {
  activeCat = cat;
  srchQ = '';
  document.getElementById('srchIn').value = '';
  renderCats();
  renderMenu();
}

function onSrch() {
  srchQ = document.getElementById('srchIn').value.toLowerCase();
  activeCat = 'All';
  renderCats();
  renderMenu();
}

function toggleSrch() {
  const wrap = document.getElementById('sw');
  wrap.classList.toggle('open');
  if (wrap.classList.contains('open')) document.getElementById('srchIn').focus();
}

// AI CHIPS
function renderAI() {
  const container = document.getElementById('aiChips');
  container.innerHTML = AI_RECS.map(rec => `<span class="ai-chip" onclick="addCombo(${JSON.stringify(rec.items).replace(/"/g, '&quot;')})">${rec.label}</span>`).join('');
}

function addCombo(items) {
  items.forEach(id => addToCart(id, false));
  toast(`✨ Combo added!`, 'ok');
  toggleCart();
}

// MEAL MODAL
function openMM(id) {
  mmItem = MENU.find(m => m.id === id);
  mmQty = 1;
  renderMM();
  document.getElementById('mmOv').classList.add('open');
}

function mmClose() {
  document.getElementById('mmOv').classList.remove('open');
}

function renderMM() {
  const m = mmItem;
  const badgesHtml = (m.badges || []).map(b => `<span class="bp ${BADGE_MAP[b].cls}">${BADGE_MAP[b].lbl}</span>`).join('');
  document.getElementById('mmMod').innerHTML = `
    <div class="mm-hdr">${m.icon}<button class="mm-x" onclick="mmClose()">✕</button></div>
    <div class="mm-bd">
      <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:.6rem">${badgesHtml}</div>
      <h2 class="mm-title">${m.name}</h2>
      <p class="mm-desc">${m.desc}</p>
      <div class="mm-irow">
        <div class="mm-iitem"><div class="mm-ilbl">Rating</div><div class="mm-ival">⭐ ${m.rating} (${m.rc})</div></div>
        ${m.prep > 0 ? `<div class="mm-iitem"><div class="mm-ilbl">Prep Time</div><div class="mm-ival">🕐 ${m.prep} mins</div></div>` : ''}
        <div class="mm-iitem"><div class="mm-ilbl">Loyalty Pts</div><div class="mm-ival">+${Math.floor(m.price/100 * mmQty)} pts</div></div>
      </div>
      <div class="mm-nutr">
        <h4>Nutritional Info (per serving)</h4>
        <div class="ng">
          <div><div class="nv">${m.cal}</div><div class="nk">Calories</div></div>
          <div><div class="nv">${m.prot}</div><div class="nk">Protein</div></div>
          <div><div class="nv">${m.carbs}</div><div class="nk">Carbs</div></div>
          <div><div class="nv">${m.fat}</div><div class="nk">Fat</div></div>
        </div>
      </div>
      <div class="mm-qrow">
        <span class="mm-qlbl">Quantity</span>
        <div class="qctrl">
          <button class="qbtn" onclick="chMMQ(-1)">−</button>
          <span class="qdsp" id="mmQD">${mmQty}</span>
          <button class="qbtn" onclick="chMMQ(1)">+</button>
        </div>
      </div>
      <div class="mm-foot">
        <div class="mm-pbig">₦${(m.price * mmQty).toLocaleString()}</div>
        <button class="mm-abtn" onclick="addFromMM()">Add to Cart →</button>
      </div>
    </div>`;
}

function chMMQ(delta) {
  mmQty = Math.max(1, mmQty + delta);
  document.getElementById('mmQD').innerText = mmQty;
  const m = mmItem;
  document.querySelector('.mm-pbig').innerText = `₦${(m.price * mmQty).toLocaleString()}`;
  const ptsSpan = document.querySelector('.mm-iitem:last-child .mm-ival');
  if (ptsSpan) ptsSpan.innerText = `+${Math.floor(m.price/100 * mmQty)} pts`;
}

function addFromMM() {
  for (let i = 0; i < mmQty; i++) addToCart(mmItem.id, false);
  toast(`${mmItem.icon} ${mmItem.name} ×${mmQty} added!`, 'ok');
  mmClose();
  toggleCart();
}

// CHECKOUT
function openCo() {
  toggleCart();
  coStep = 1;
  coPayMethod = 'card';
  renderCo();
  document.getElementById('coOv').classList.add('open');
}

function coClose() {
  document.getElementById('coOv').classList.remove('open');
}

function renderCo() {
  const mod = document.getElementById('coMod');
  const steps = [1,2,3].map(n => `<div class="sseg${coStep > n-1 ? ' done' : ''}"></div>`).join('');
  
  if (coStep === 1) {
    mod.innerHTML = `
      <div class="co-top"><div class="co-slbl">Step 1 of 3</div><h2>Delivery Details</h2></div>
      <div class="sbar">${steps}</div>
      <div class="co-bd">
        <div class="fld"><label>Full Name</label><input id="co_name" type="text" placeholder="Amaka Okonkwo"/></div>
        <div class="fld"><label>Phone Number</label><input id="co_phone" type="tel" placeholder="+234 800 000 0000"/></div>
        <div class="fld"><label>Email Address</label><input id="co_email" type="email" placeholder="amaka@email.com"/></div>
        <div class="fld"><label>Delivery Address</label><input id="co_addr" type="text" placeholder="House no., street, Maitama, Abuja"/></div>
        <div class="fld"><label>Notes (optional)</label><textarea id="co_notes" placeholder="e.g. Call on arrival, gate code is 1234…"></textarea></div>
      </div>
      <div class="co-acts"><button class="btn-bk" onclick="coClose()">Cancel</button><button class="btn-nx" onclick="coStep=2;renderCo()">Continue → Payment</button></div>`;
  } else if (coStep === 2) {
    let paymentHtml = '';
    if (coPayMethod === 'card') {
      paymentHtml = `<div class="fld"><label>Card Number</label><input type="text" placeholder="0000 0000 0000 0000"/></div>
        <div class="f2"><div class="fld"><label>Expiry</label><input type="text" placeholder="MM / YY"/></div><div class="fld"><label>CVV</label><input type="text" placeholder="•••"/></div></div>
        <div class="fld"><label>Cardholder Name</label><input type="text" placeholder="Name on card"/></div>`;
    } else if (coPayMethod === 'transfer') {
      paymentHtml = `<div class="bank-box">
        <p><strong>Bank:</strong> Guaranty Trust Bank (GTB)</p>
        <p><strong>Account Number:</strong> 0123456789</p>
        <p><strong>Account Name:</strong> 10/10 Bukka Limited</p>
        <div class="bamt">Transfer: ₦${getTotal().toLocaleString()}</div>
      </div>
      <div class="fld"><label>Your Bank (for confirmation)</label><input type="text" placeholder="e.g. Access Bank"/></div>`;
    } else {
      paymentHtml = `<div class="bank-box">
        <p>Dial this code on your registered GTB line:</p>
        <div class="bamt">*737*2*${getTotal()}*777#</div>
        <p style="font-size:.8rem;color:var(--muted);margin-top:.5rem">Enter your transaction reference after payment.</p>
      </div>
      <div class="fld"><label>Transaction Reference</label><input type="text" placeholder="GTB-XXXXXXXXXX"/></div>`;
    }
    mod.innerHTML = `
      <div class="co-top"><div class="co-slbl">Step 2 of 3</div><h2>Payment Method</h2></div>
      <div class="sbar">${steps}</div>
      <div class="co-bd">
        <div class="pay-opts">
          <div class="po${coPayMethod === 'card' ? ' sel' : ''}" onclick="coPayMethod='card';renderCo()"><div class="poi">💳</div><span>Card</span></div>
          <div class="po${coPayMethod === 'transfer' ? ' sel' : ''}" onclick="coPayMethod='transfer';renderCo()"><div class="poi">🏦</div><span>Bank Transfer</span></div>
          <div class="po${coPayMethod === 'ussd' ? ' sel' : ''}" onclick="coPayMethod='ussd';renderCo()"><div class="poi">📱</div><span>USSD</span></div>
        </div>
        ${paymentHtml}
      </div>
      <div class="co-acts"><button class="btn-bk" onclick="coStep=1;renderCo()">← Back</button><button class="btn-nx" onclick="coStep=3;renderCo()">Review Order →</button></div>`;
  } else if (coStep === 3) {
    const itemsHtml = cart.map(i => `<div class="csi"><span>${i.icon} ${i.name} ×${i.qty}</span><span>₦${(i.price * i.qty).toLocaleString()}</span></div>`).join('');
    const payMethodNames = { card: '💳 Debit/Credit Card', transfer: '🏦 Bank Transfer', ussd: '📱 USSD Code' };
    mod.innerHTML = `
      <div class="co-top"><div class="co-slbl">Step 3 of 3</div><h2>Confirm Your Order</h2></div>
      <div class="sbar">${steps}</div>
      <div class="co-bd">
        <div class="co-sum"><h4>Order Summary</h4>${itemsHtml}<hr class="csd"/>
          <div class="csi"><span>Subtotal</span><span>₦${getSubtotal().toLocaleString()}</span></div>
          <div class="csi"><span>Delivery</span><span>₦${getDelivery().toLocaleString()}</span></div>
          ${promoDisc > 0 ? `<div class="csi" style="color:var(--green2)"><span>Discount</span><span>−₦${promoDisc.toLocaleString()}</span></div>` : ''}
          <hr class="csd"/><div class="cst"><span>Total</span><span class="t">₦${getTotal().toLocaleString()}</span></div>
        </div>
        <div class="fld"><label>Payment via</label><input type="text" value="${payMethodNames[coPayMethod]}" readonly style="cursor:default"/></div>
        <div class="fld"><label>Loyalty Points You'll Earn</label><input type="text" value="+${Math.floor(getSubtotal()/100)} pts after this order" readonly style="cursor:default;color:var(--gold2)"/></div>
      </div>
      <div class="co-acts"><button class="btn-bk" onclick="coStep=2;renderCo()">← Back</button><button class="btn-nx" onclick="placeOrder()">🎉 Place Order</button></div>`;
  } else if (coStep === 4) {
    const orderId = 'BB-' + Date.now().toString(36).toUpperCase().slice(-8);
    const earned = Math.floor(getSubtotal() / 100);
    loyaltyPts += earned;
    updateLoyaltyDisplay();
    
    // Send order to PHP backend
    const orderData = {
      orderId: orderId,
      items: cart,
      subtotal: getSubtotal(),
      delivery: getDelivery(),
      discount: promoDisc,
      total: getTotal(),
      paymentMethod: coPayMethod,
      earnedPoints: earned,
      timestamp: new Date().toISOString()
    };
    
    fetch('save_order.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    }).catch(console.error);
    
    mod.innerHTML = `
      <div class="swrap">
        <span class="si">✅</span>
        <h3>Order Confirmed!</h3>
        <p>Thank you! Your order is being prepared and will be on its way shortly.</p>
        <div class="oref">Order ID: <span>${orderId}</span></div>
        <div class="trk">
          <div class="ts on"><div class="tsico">✅</div><div class="tsinf"><strong>Order Received</strong><span>We've got your order</span></div></div>
          <div class="ts"><div class="tsico">👨‍🍳</div><div class="tsinf"><strong>Being Prepared</strong><span>Kitchen is cooking your food</span></div></div>
          <div class="ts"><div class="tsico">🚴</div><div class="tsinf"><strong>Out for Delivery</strong><span>On the way to you</span></div></div>
          <div class="ts"><div class="tsico">🏠</div><div class="tsinf"><strong>Delivered</strong><span>Enjoy your meal!</span></div></div>
        </div>
        <button class="btn-nx" style="width:100%;padding:1rem" onclick="resetOrder()">🍽 Back to Menu</button>
      </div>`;
    toast(`+${earned} loyalty points earned! 🌟`, 'ok');
  }
}

function placeOrder() {
  coStep = 4;
  renderCo();
}

function resetOrder() {
  cart = [];
  promoDisc = 0;
  renderCart();
  renderMenu();
  updateLoyaltyDisplay();
  coClose();
  toast('Order placed! Thank you for choosing 10/10 Bukka 🎉', 'ok');
}

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
  window.addEventListener('scroll', () => {
    document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 60);
  });
  renderAI();
  renderCats();
  renderMenu();
  updateLoyaltyDisplay();
});