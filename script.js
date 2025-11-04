/* MedRelief - script.js
   All data and UI interactions are handled here.
   Uses localStorage for cart and simple demo auth.
*/

// --- Sample medicine dataset (you can extend it) ---
const MEDICINES = {
  paracetamol: {
    id: "paracetamol",
    name: "Paracetamol",
    info: "Relieves pain and reduces fever. Common dosage: 500mg.",
    long: "Paracetamol (acetaminophen) is used to treat mild to moderate pain and reduce fever. Safe when used as directed.",
    price: 20,
    img: "images/paracetamol.jpg",
    altImg: "https://via.placeholder.com/420x320.png?text=Paracetamol"
  },
  amoxicillin: {
    id: "amoxicillin",
    name: "Amoxicillin",
    info: "Antibiotic for bacterial infections. Use only as prescribed.",
    long: "Amoxicillin belongs to the penicillin group of antibiotics and treats various infections caused by bacteria.",
    price: 50,
    img: "images/amoxicillin.jpg",
    altImg: "https://via.placeholder.com/420x320.png?text=Amoxicillin"
  },
  cetirizine: {
    id: "cetirizine",
    name: "Cetirizine",
    info: "Antihistamine for allergy relief.",
    long: "Cetirizine is an antihistamine used to relieve allergy symptoms such as runny nose, sneezing and itchy eyes.",
    price: 15,
    img: "images/cetirizine.jpg",
    altImg: "https://via.placeholder.com/420x320.png?text=Cetirizine"
  },
  ibuprofen: {
    id: "ibuprofen",
    name: "Ibuprofen",
    info: "Anti-inflammatory that relieves pain and swelling.",
    long: "Ibuprofen is a non-steroidal anti-inflammatory drug (NSAID) used to reduce pain, fever, and inflammation.",
    price: 30,
    img: "images/ibuprofen.jpg",
    altImg: "https://via.placeholder.com/420x320.png?text=Ibuprofen"
  },
  azithromycin: {
    id: "azithromycin",
    name: "Azithromycin",
    info: "Antibiotic prescribed for various infections.",
    long: "Azithromycin helps treat many different types of infections caused by bacteria.",
    price: 120,
    img: "images/azithromycin.jpg",
    altImg: "https://via.placeholder.com/420x320.png?text=Azithromycin"
  }
};

// --- Utility helpers ---
function getCart() {
  return JSON.parse(localStorage.getItem('mr_cart') || '{}');
}
function setCart(cart) {
  localStorage.setItem('mr_cart', JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  const cart = getCart();
  const count = Object.values(cart).reduce((s, it) => s + it.qty, 0);
  const els = document.querySelectorAll('#cartCount, #cartCountTop, #cartCountDet');
  els.forEach(e => { if (e) e.textContent = `(${count})`; });
}
function formatPrice(n){ return Number(n).toFixed(0); }

// --- Render featured medicines on home page ---
function renderFeatured() {
  const target = document.getElementById('featuredGrid');
  if (!target) return;
  const keys = Object.keys(MEDICINES).slice(0,4);
  target.innerHTML = keys.map(k => {
    const m = MEDICINES[k];
    const img = m.img;
    return `
      <div class="card">
        <img src="${img}" alt="${m.name}" onerror="this.src='${m.altImg}';" />
        <h4>${m.name}</h4>
        <p>${m.info}</p>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px;">
          <div class="price">₹${formatPrice(m.price)}</div>
          <div class="actions">
            <a class="btn" href="details.html?id=${m.id}">Details</a>
            <button class="btn primary" onclick="addToCart('${m.id}',1)">Add</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

// --- Render medicines catalog page ---
function renderMedicinesPage() {
  const grid = document.getElementById('medicineGrid');
  if (!grid) return;
  const q = (new URLSearchParams(window.location.search).get('search') || '').toLowerCase();
  const sort = document.getElementById('sortSelect') ? document.getElementById('sortSelect').value : 'default';
  let arr = Object.values(MEDICINES);

  if (q) {
    arr = arr.filter(m => (m.name + ' ' + m.info + ' ' + m.long).toLowerCase().includes(q));
  }
  if (sort === 'price-asc') arr.sort((a,b)=>a.price-b.price);
  if (sort === 'price-desc') arr.sort((a,b)=>b.price-a.price);
  if (sort === 'name-asc') arr.sort((a,b)=>a.name.localeCompare(b.name));

  if (!arr.length) {
    document.getElementById('noResults').style.display = 'block';
    grid.innerHTML = '';
    return;
  } else {
    document.getElementById('noResults').style.display = 'none';
  }

  grid.innerHTML = arr.map(m => `
    <div class="card">
      <img src="${m.img}" alt="${m.name}" onerror="this.src='${m.altImg}';" />
      <h4>${m.name}</h4>
      <p>${m.info}</p>
      <div class="actions">
        <div class="price">₹${formatPrice(m.price)}</div>
        <div style="display:flex;gap:8px;">
          <a class="btn" href="details.html?id=${m.id}">Details</a>
          <button class="btn primary" onclick="addToCart('${m.id}',1)">Add</button>
        </div>
      </div>
    </div>`).join('');

  // wire search input
  const si = document.getElementById('searchInput');
  if (si) {
    si.addEventListener('input', (e) => {
      const v = e.target.value.trim();
      window.location.search = v ? `?search=${encodeURIComponent(v)}` : '';
    });
  }
  const ss = document.getElementById('sortSelect');
  if (ss) ss.addEventListener('change', () => renderMedicinesPage());
}

// --- Render details page ---
function renderDetailsPage(id) {
  const el = document.getElementById('detailCard');
  if (!el) return;
  const m = MEDICINES[id];
  if (!m) {
    el.innerHTML = '<p style="padding:20px">Medicine not found.</p>';
    return;
  }
  const img = m.img;
  el.innerHTML = `
    <img src="${img}" alt="${m.name}" onerror="this.src='${m.altImg}';" />
    <div class="detail-body">
      <h2>${m.name}</h2>
      <p class="muted">${m.info}</p>
      <p>${m.long}</p>
      <p class="price">₹${formatPrice(m.price)}</p>

      <div class="qty-row">
        <label for="qty">Quantity</label>
        <input id="qty" type="number" min="1" value="1" />
        <button class="btn primary" id="addBtn">Add to Cart</button>
      </div>
    </div>
  `;
  document.getElementById('addBtn').addEventListener('click', () => {
    const q = Math.max(1, Number(document.getElementById('qty').value || 1));
    addToCart(m.id, q);
    alert(`${m.name} added to cart.`);
  });
}

// --- Cart handling ---
function addToCart(id, qty = 1) {
  const cart = getCart();
  if (!cart[id]) cart[id] = { id, qty: 0 };
  cart[id].qty = Number(cart[id].qty) + Number(qty);
  setCart(cart);
  showQuickToast('Added to cart');
  // if on cart page, re-render
  if (window.location.pathname.endsWith('cart.html')) renderCartPage();
}

function removeFromCart(id) {
  const cart = getCart();
  if (cart[id]) {
    delete cart[id];
    setCart(cart);
    renderCartPage();
  }
}

function updateQty(id, newQty) {
  const cart = getCart();
  if (cart[id]) {
    cart[id].qty = Math.max(1, Number(newQty));
    setCart(cart);
    renderCartPage();
  }
}

// --- Render cart page ---
function renderCartPage() {
  const container = document.getElementById('cartItems');
  const cart = getCart();
  const keys = Object.keys(cart);
  const cartEmpty = document.getElementById('cartEmpty');
  const summary = document.getElementById('cartSummary');
  if (!container) return;

  if (!keys.length) {
    container.innerHTML = '';
    cartEmpty.style.display = 'block';
    if (summary) summary.style.display = 'none';
    updateCartCount();
    return;
  } else {
    cartEmpty.style.display = 'none';
    if (summary) summary.style.display = 'block';
  }

  // build rows
  let subtotal = 0;
  container.innerHTML = keys.map(id => {
    const c = cart[id];
    const m = MEDICINES[id];
    const rowTotal = m.price * c.qty;
    subtotal += rowTotal;
    return `
      <div class="cart-row">
        <img src="${m.img}" alt="${m.name}" onerror="this.src='${m.altImg}';" />
        <div class="cart-info">
          <strong>${m.name}</strong>
          <div style="color:var(--muted);font-size:0.9rem;margin-top:6px">${m.info}</div>
          <div style="margin-top:8px;display:flex;align-items:center;gap:8px;">
            Qty: <input type="number" min="1" value="${c.qty}" onchange="updateQty('${id}', this.value)" style="width:68px;padding:6px;border-radius:8px;border:1px solid #ddd" />
            <button class="btn" onclick="removeFromCart('${id}')">Remove</button>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:800">₹${formatPrice(rowTotal)}</div>
        </div>
      </div>
    `;
  }).join('');

  const discount = 0;
  const total = subtotal - discount;
  document.getElementById('subtotal').textContent = formatPrice(subtotal);
  document.getElementById('discount').textContent = formatPrice(discount);
  document.getElementById('total').textContent = formatPrice(total);
  updateCartCount();
}

// --- Simple toast ---
function showQuickToast(text) {
  // small unobtrusive message using alert fallback
  // You can enhance this to a nicer toast UI
  console.log('TOAST:', text);
}

// --- Init on page load ---
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderFeatured();
});
