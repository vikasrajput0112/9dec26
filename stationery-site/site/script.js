// ---- Product data ----
const products = [
  { name: "Ruled Notebook A5", category: "notebooks", price: 120, emoji: "📓", desc: "160 pages, smooth ruled paper." },
  { name: "Dotted Journal", category: "notebooks", price: 250, emoji: "📔", desc: "Hardcover bullet journal." },
  { name: "Gel Pen Set (10)", category: "writing", price: 180, emoji: "🖊️", desc: "Ten vibrant colours, quick drying." },
  { name: "Fountain Pen", category: "writing", price: 499, emoji: "✒️", desc: "Classic nib with refillable ink." },
  { name: "HB Pencil Box (12)", category: "writing", price: 90, emoji: "✏️", desc: "Dark, smooth, easy to sharpen." },
  { name: "Watercolour Palette", category: "art", price: 320, emoji: "🎨", desc: "24 colours with a brush included." },
  { name: "Sketchbook A4", category: "art", price: 210, emoji: "🖼️", desc: "Thick 150 GSM drawing paper." },
  { name: "Crayon Pack (24)", category: "art", price: 110, emoji: "🖍️", desc: "Non-toxic, bright wax crayons." },
  { name: "Sticky Notes Pack", category: "office", price: 70, emoji: "🗒️", desc: "Five neon colours, 100 sheets each." },
  { name: "Stapler with Pins", category: "office", price: 150, emoji: "📎", desc: "Sturdy stapler plus 1000 pins." },
  { name: "Desk File Folder", category: "office", price: 130, emoji: "🗂️", desc: "Keeps papers sorted and safe." },
  { name: "Highlighter Set (6)", category: "writing", price: 140, emoji: "🖌️", desc: "Pastel highlighters, chisel tip." }
];

// ---- Products page logic ----
const grid = document.getElementById("product-grid");

if (grid) {
  const emptyMsg = document.getElementById("empty-msg");
  const searchInput = document.getElementById("search");
  const cartCount = document.getElementById("cart-count");
  const filterButtons = document.querySelectorAll(".filter-btn");

  let activeCategory = "all";
  let cart = 0;

  function render() {
    const term = searchInput.value.trim().toLowerCase();
    const filtered = products.filter(function (p) {
      const matchCategory = activeCategory === "all" || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(term);
      return matchCategory && matchSearch;
    });

    grid.innerHTML = "";
    filtered.forEach(function (p) {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML =
        '<div class="emoji">' + p.emoji + "</div>" +
        "<h3>" + p.name + "</h3>" +
        "<p>" + p.desc + "</p>" +
        '<span class="price">Rs. ' + p.price + "</span>" +
        '<button class="btn add-btn">Add to Cart</button>';
      grid.appendChild(card);
    });

    emptyMsg.style.display = filtered.length === 0 ? "block" : "none";
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      render();
    });
  });

  searchInput.addEventListener("input", render);

  grid.addEventListener("click", function (e) {
    if (e.target.classList.contains("add-btn")) {
      cart += 1;
      cartCount.textContent = cart;
    }
  });

  render();
}

// ---- Contact form logic ----
const form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("success-msg").style.display = "block";
    form.reset();
  });
}
