// ===== PRODUCT DATA =====
const products = [
  { id: 1, name: "Basmati Rice", farmer: "Ravi Kumar", location: "Punjab", category: "Grain", price: 65, qty: "500 kg", emoji: "🌾", rating: 4.8 },
  { id: 2, name: "Fresh Tomatoes", farmer: "Sunita Devi", location: "Maharashtra", category: "Vegetable", price: 28, qty: "200 kg", emoji: "🍅", rating: 4.6 },
  { id: 3, name: "Alphonso Mangoes", farmer: "Prakash Nair", location: "Ratnagiri", category: "Fruit", price: 320, qty: "100 kg", emoji: "🥭", rating: 4.9 },
  { id: 4, name: "Fresh Milk", farmer: "Ramesh Yadav", location: "Haryana", category: "Dairy", price: 55, qty: "200 L", emoji: "🥛", rating: 4.7 },
  { id: 5, name: "Yellow Lentils (Dal)", farmer: "Suresh Patel", location: "MP", category: "Grain", price: 95, qty: "300 kg", emoji: "🫘", rating: 4.5 },
  { id: 6, name: "Green Spinach", farmer: "Meena Verma", location: "UP", category: "Vegetable", price: 20, qty: "150 kg", emoji: "🥬", rating: 4.4 },
  { id: 7, name: "Bananas", farmer: "Krishnan S", location: "Kerala", category: "Fruit", price: 40, qty: "400 kg", emoji: "🍌", rating: 4.6 },
  { id: 8, name: "Pure Ghee", farmer: "Anita Singh", location: "Rajasthan", category: "Dairy", price: 580, qty: "50 kg", emoji: "🧈", rating: 4.9 },
];

// ===== RENDER PRODUCTS =====
function renderProducts(list) {
  const grid = document.getElementById("productsGrid");
  if (!list.length) {
    grid.innerHTML = `<p style="text-align:center;color:#888;grid-column:1/-1;padding:40px">No products found. Try a different search.</p>`;
    return;
  }
  grid.innerHTML = list.map(p => `
    <div class="product-card" onclick="showProduct(${p.id})">
      <div class="product-img">${p.emoji}</div>
      <div class="product-body">
        <div class="product-category">${p.category}</div>
        <h3>${p.name}</h3>
        <div class="product-farmer">
          <i class="fas fa-user-circle"></i> ${p.farmer} &bull; ${p.location}
        </div>
        <div class="product-footer">
          <div>
            <div class="product-price">₹${p.price}<span style="font-size:12px;font-weight:400">/kg</span></div>
            <div class="product-qty">Available: ${p.qty}</div>
          </div>
          <button class="product-btn" onclick="event.stopPropagation(); showEnquiry('${p.name}', '${p.farmer}')">
            Enquire
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

// ===== FILTER PRODUCTS =====
function filterProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const cat = document.getElementById("categoryFilter").value;
  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(query) || p.farmer.toLowerCase().includes(query) || p.location.toLowerCase().includes(query);
    const matchCat = !cat || p.category === cat;
    return matchSearch && matchCat;
  });
  renderProducts(filtered);
}

// ===== SHOW PRODUCT DETAIL =====
function showProduct(id) {
  const p = products.find(x => x.id === id);
  const stars = "★".repeat(Math.floor(p.rating)) + (p.rating % 1 ? "½" : "");
  document.getElementById("productModalContent").innerHTML = `
    <div style="text-align:center;margin-bottom:24px">
      <div style="font-size:80px;margin-bottom:16px">${p.emoji}</div>
      <span style="background:var(--green-light);color:var(--green);padding:4px 12px;border-radius:20px;font-size:12px;font-weight:700">${p.category}</span>
    </div>
    <h2 style="font-size:28px;margin-bottom:8px">${p.name}</h2>
    <p style="color:var(--text-light);margin-bottom:20px">
      <i class="fas fa-user-circle"></i> <strong>${p.farmer}</strong> &bull; ${p.location}
    </p>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-bottom:24px">
      <div style="background:var(--bg);border-radius:10px;padding:16px;text-align:center">
        <div style="font-size:22px;font-weight:800;color:var(--green)">₹${p.price}</div>
        <div style="font-size:12px;color:var(--text-light)">per kg</div>
      </div>
      <div style="background:var(--bg);border-radius:10px;padding:16px;text-align:center">
        <div style="font-size:22px;font-weight:800;color:var(--green)">${p.qty}</div>
        <div style="font-size:12px;color:var(--text-light)">Available</div>
      </div>
      <div style="background:var(--bg);border-radius:10px;padding:16px;text-align:center">
        <div style="font-size:22px;font-weight:800;color:#f5a623">${p.rating}</div>
        <div style="font-size:12px;color:var(--text-light)">Rating</div>
      </div>
    </div>
    <div style="display:flex;gap:12px">
      <button class="btn btn-primary" style="flex:1;justify-content:center" onclick="closeModal('productModal');showEnquiry('${p.name}','${p.farmer}')">
        <i class="fas fa-paper-plane"></i> Send Enquiry
      </button>
      <button class="btn btn-outline" style="flex:1;justify-content:center" onclick="callFarmer('${p.farmer}')">
        <i class="fas fa-phone"></i> Call Farmer
      </button>
    </div>
  `;
  openModal("productModal");
}

// ===== ENQUIRY =====
function showEnquiry(product, farmer) {
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => {
    const inputs = document.querySelectorAll(".contact-form input");
    if (inputs[1]) inputs[1].value = product + " from " + farmer;
  }, 600);
  showToast(`📩 Enquiry form ready for ${product}`);
}

function callFarmer(name) {
  closeModal("productModal");
  showToast(`📞 Connecting you to ${name}...`);
}

// ===== MODALS =====
function openModal(id) {
  document.getElementById(id).classList.add("active");
  document.body.style.overflow = "hidden";
}
function closeModal(id) {
  document.getElementById(id).classList.remove("active");
  document.body.style.overflow = "";
}
function switchModal(closeId, openId) {
  closeModal(closeId);
  setTimeout(() => openModal(openId), 150);
}

// Close modal on backdrop click
document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal(modal.id);
  });
});

// ===== ROLE TOGGLE =====
function setRole(role) {
  document.getElementById("farmerBtn").classList.toggle("active", role === "farmer");
  document.getElementById("buyerBtn").classList.toggle("active", role === "buyer");
}

// ===== FORM HANDLERS =====
function handleLogin(e) {
  e.preventDefault();
  closeModal("loginModal");
  showToast("✅ Logged in successfully! Welcome back.");
}

function handleRegister(e) {
  e.preventDefault();
  closeModal("registerModal");
  showToast("🎉 Account created! Welcome to FarmerConnect.");
}

function submitFarmerForm(e) {
  e.preventDefault();
  showToast("🌾 Farmer registration submitted! We'll verify soon.");
  e.target.reset();
}

function submitEnquiry(e) {
  e.preventDefault();
  showToast("📩 Enquiry sent! A farmer will contact you shortly.");
  e.target.reset();
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}

// ===== SCROLL EFFECTS =====
window.addEventListener("scroll", () => {
  // Scroll top button
  const scrollBtn = document.getElementById("scrollTop");
  scrollBtn.classList.toggle("visible", window.scrollY > 400);
  // Navbar shadow
  document.getElementById("navbar").style.boxShadow =
    window.scrollY > 10 ? "0 4px 20px rgba(0,0,0,0.12)" : "none";
});

// ===== NAVBAR MOBILE =====
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("open");
}

// ===== SMOOTH SCROLL =====
function scrollTo(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// ===== INIT =====
renderProducts(products);