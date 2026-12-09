// Shared script for all pages: footer year, cart counter, product list, contact form.

const PRODUCTS = [
  { name: "Classic Ruled Notebook", cat: "notebooks", price: 120, icon: "📓", desc: "A5, 200 pages, hard cover." },
  { name: "Dotted Journal", cat: "notebooks", price: 249, icon: "📔", desc: "Bullet-journal friendly, 160 gsm." },
  { name: "Spiral Notepad (Pack of 3)", cat: "notebooks", price: 150, icon: "🗒️", desc: "Pocket size, perforated sheets." },
  { name: "Gel Pen Set (10)", cat: "pens", price: 180, icon: "🖊️", desc: "Smooth 0.5 mm, assorted colours." },
  { name: "Fountain Pen", cat: "pens", price: 599, icon: "✒️", desc: "Steel nib with ink converter." },
  { name: "Highlighters (6)", cat: "pens", price: 130, icon: "🖍️", desc: "Pastel shades, chisel tip." },
  { name: "Watercolour Box", cat: "art", price: 350, icon: "🎨", desc: "24 colours with brush." },
  { name: "Sketch Pencils (12)", cat: "art", price: 220, icon: "✏️", desc: "Grades 6H to 8B." },
  { name: "Stapler + Pins", cat: "office", price: 199, icon: "📎", desc: "Heavy duty, 25-sheet capacity." },
  { name: "Document Folder", cat: "office", price: 90, icon: "📁", desc: "A4, button closure, waterproof." },
  { name: "Sticky Notes (5 pads)", cat: "office", price: 110, icon: "🟨", desc: "3x3 inch, 100 sheets each." },
  { name: "Desk Organiser", cat: "office", price: 450, icon: "🗄️", desc: "Wooden, 5 compartments." }
];

// ---------- Common ----------
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

function getCart() {
  return parseInt(localStorage.getItem("cartCount") || "0", 10);
}
function updateCartDisplay() {
  const el = document.getElementById("cart-count");
  if (el) el.textContent = getCart();
}
updateCartDisplay();

// ---------- Products page ----------
const grid = document.getElementById("product-grid");
if (grid) {
  const search = document.getElementById("search");
  const noResults = document.getElementById("no-results");
  const filterBtns = document.querySelectorAll(".filter");

  // Allow linking from the home page: products.html?cat=pens
  let currentCat = new URLSearchParams(location.search).get("cat") || "all";

  function render() {
    const term = search.value.trim().toLowerCase();
    const list = PRODUCTS.filter(p =>
      (currentCat === "all" || p.cat === currentCat) &&
      p.name.toLowerCase().includes(term)
    );

    grid.innerHTML = list.map(p => `
      <div class="card product">
        <div class="emoji">${p.icon}</div>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="price">₹${p.price}</div>
        <button class="btn add-btn">Add to cart</button>
      </div>`).join("");

    noResults.classList.toggle("hidden", list.length > 0);
    filterBtns.forEach(b => b.classList.toggle("active", b.dataset.cat === currentCat));
  }

  filterBtns.forEach(btn => btn.addEventListener("click", () => {
    currentCat = btn.dataset.cat;
    render();
  }));
  search.addEventListener("input", render);

  grid.addEventListener("click", e => {
    const btn = e.target.closest(".add-btn");
    if (!btn) return;
    localStorage.setItem("cartCount", getCart() + 1);
    updateCartDisplay();
    btn.textContent = "Added ✓";
    setTimeout(() => (btn.textContent = "Add to cart"), 1000);
  });

  render();
}

// ---------- Contact page ----------
const form = document.getElementById("contact-form");
if (form) {
  const status = document.getElementById("form-status");

  form.addEventListener("submit", e => {
    e.preventDefault();
    let valid = true;

    ["name", "email", "message"].forEach(id => {
      const field = document.getElementById(id);
      const ok = id === "email"
        ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)
        : field.value.trim() !== "";
      field.classList.toggle("invalid", !ok);
      if (!ok) valid = false;
    });

    if (!valid) {
      status.textContent = "Please fill in all fields correctly.";
      status.className = "err";
      return;
    }

    // No backend: just confirm on screen.
    status.textContent = `Thanks, ${document.getElementById("name").value}! We'll get back to you soon.`;
    status.className = "ok";
    form.reset();
  });
}
