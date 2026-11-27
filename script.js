// PlantPal is a small client-side demo. Replace the diagnosis function with an API call when one is available.
const image = (id, width = 720) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

const starterProducts = [
  { id: "monstera", name: "Monstera Deliciosa", category: "Indoor Plants", price: 34, nursery: "Fern & Found", image: image("photo-1614594975525-e45190c55d0b"), availability: "In stock", water: "Weekly", light: "Bright, indirect", difficulty: "Easy", description: "A statement-making tropical with iconic split leaves. Easy-going, joyful, and ready to bring a little jungle energy to your home.", featured: "Bestseller" },
  { id: "snake", name: "Snake Plant", category: "Indoor Plants", price: 26, nursery: "The Greenhouse Co.", image: image("photo-1593691509543-c55fb32e5cee"), availability: "In stock", water: "Every 2–3 weeks", light: "Low to bright", difficulty: "Beginner", description: "Sculptural, resilient, and wonderfully low-maintenance. A perfect first plant that looks good in any room.", featured: "Easy care" },
  { id: "lavender", name: "English Lavender", category: "Outdoor Plants", price: 19, nursery: "Little Root Nursery", image: image("photo-1499002238440-d264edd596ec"), availability: "Only 4 left", water: "When soil is dry", light: "Full sun", difficulty: "Easy", description: "Fragrant purple blooms and silvery foliage make this sun-loving lavender a lovely fit for a patio or garden.", featured: "Seasonal" },
  { id: "peace-lily", name: "Peace Lily", category: "Indoor Plants", price: 31, nursery: "Fern & Found", image: image("photo-1593691509543-c55fb32e5cee"), availability: "In stock", water: "Weekly", light: "Medium, indirect", difficulty: "Easy", description: "Graceful white blooms and glossy leaves bring a calm, considered feel to your space.", featured: "" },
  { id: "aloe", name: "Aloe Vera", category: "Succulents", price: 17, nursery: "The Greenhouse Co.", image: image("photo-1509423350716-97f9360b4e09"), availability: "In stock", water: "Every 2–3 weeks", light: "Bright light", difficulty: "Beginner", description: "A sun-loving succulent with architectural leaves and an easy-care nature. Happiest in a bright window.", featured: "Easy care" },
  { id: "fiddle", name: "Fiddle Leaf Fig", category: "Indoor Plants", price: 48, nursery: "Little Root Nursery", image: image("photo-1501004318641-b39e6451bec6"), availability: "In stock", water: "Weekly", light: "Bright, indirect", difficulty: "Intermediate", description: "A bold, leafy focal point for a bright corner. Its oversized leaves make a beautiful statement.", featured: "" },
  { id: "succulent", name: "Desert Bloom Trio", category: "Succulents", price: 24, nursery: "Fern & Found", image: image("photo-1459411552884-841db9b3cc2a"), availability: "In stock", water: "Every 2–3 weeks", light: "Bright light", difficulty: "Beginner", description: "Three hand-picked succulents in a sweet little collection. A thoughtful gift for plant people.", featured: "Gift idea" },
  { id: "rose", name: "Blush Garden Rose", category: "Flowers", price: 29, nursery: "Little Root Nursery", image: image("photo-1494972308805-463bc619d34e"), availability: "Only 2 left", water: "Keep soil moist", light: "Full sun", difficulty: "Intermediate", description: "Soft blush petals and a classic garden fragrance. Grown with care for a cheerful outdoor display.", featured: "Seasonal" },
  { id: "olive", name: "Mini Olive Tree", category: "Trees", price: 56, nursery: "The Greenhouse Co.", image: image("photo-1509423350716-97f9360b4e09"), availability: "In stock", water: "When soil is dry", light: "Full sun", difficulty: "Intermediate", description: "A charming little Mediterranean tree with delicate silvery leaves. Give it a bright, sunny spot.", featured: "" },
  { id: "pothos", name: "Golden Pothos", category: "Indoor Plants", price: 22, nursery: "Fern & Found", image: image("photo-1501004318641-b39e6451bec6"), availability: "In stock", water: "Weekly", light: "Low to bright", difficulty: "Beginner", description: "A trailing favourite with heart-shaped leaves and a forgiving nature. Lovely on shelves or in a hanging pot.", featured: "Bestseller" }
];
const nurseries = [
  { id: "fern-found", name: "Fern & Found", location: "Brooklyn, NY", distance: "1.2 miles away", rating: "4.9", hours: "Open today, 9am–6pm", image: image("photo-1416879595882-3373a0480b5b", 850), description: "A neighbourhood plant shop with a soft spot for rare leaves, thoughtful pots, and helping new plant parents grow with confidence.", products: ["monstera", "peace-lily", "succulent", "pothos"] },
  { id: "greenhouse-co", name: "The Greenhouse Co.", location: "Queens, NY", distance: "2.8 miles away", rating: "4.8", hours: "Open today, 10am–7pm", image: image("photo-1485955900006-10f4d324d411", 850), description: "Grown with love in our family greenhouse. Find fuss-free favourites and a few unusual beauties for every kind of home.", products: ["snake", "aloe", "olive"] },
  { id: "little-root", name: "Little Root Nursery", location: "Jersey City, NJ", distance: "4.1 miles away", rating: "4.7", hours: "Open today, 9am–5pm", image: image("photo-1466692476868-aef1dfb1e735", 850), description: "A small independent nursery celebrating seasonal colour, sustainable growing, and the magic of a garden in bloom.", products: ["lavender", "fiddle", "rose"] }
];
const initialOrders = [
  { id: "PP-1048", date: "October 18, 2025", status: "Delivered", total: 60, products: [{ id: "monstera", quantity: 1 }, { id: "aloe", quantity: 1 }] },
  { id: "PP-1032", date: "September 29, 2025", status: "Processing", total: 48, products: [{ id: "fiddle", quantity: 1 }] }
];

const readStore = (key, fallback) => {
  try { const saved = localStorage.getItem(key); return saved ? JSON.parse(saved) : fallback; }
  catch (error) { console.warn(`Could not read ${key} from localStorage.`, error); return fallback; }
};
let products = readStore("plantpal-products", starterProducts);
let cart = readStore("plantpal-cart", []);
let wishlist = readStore("plantpal-wishlist", []);
let orders = readStore("plantpal-orders", initialOrders);
let currentUser = readStore("plantpal-user", null);
let selectedCategory = "All plants";
let doctorPhoto = "";
let checkoutDraft = {};
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const findProduct = id => products.find(product => product.id === id) || starterProducts.find(product => product.id === id);
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const money = value => `$${Number(value).toFixed(2)}`;
const getNursery = name => nurseries.find(nursery => nursery.name === name) || nurseries[0];

function toast(message) {
  const region = document.querySelector("#toast-region");
  const notice = document.createElement("div");
  notice.className = "toast";
  notice.textContent = message;
  region.append(notice);
  setTimeout(() => notice.remove(), 3000);
}
function setCart() { save("plantpal-cart", cart); updateCartCount(); }
function updateCartCount() { document.querySelectorAll(".cart-count").forEach(count => count.textContent = cart.reduce((sum, item) => sum + item.quantity, 0)); }
function addToCart(id, quantity = 1) {
  const product = findProduct(id);
  if (!product) return toast("Sorry, that plant is no longer available.");
  const item = cart.find(entry => entry.id === id);
  if (item) item.quantity += quantity;
  else cart.push({ id, quantity });
  setCart();
  toast(`${product.name} added to your bag.`);
}
function changeQuantity(id, amount) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.quantity += amount;
  cart = cart.filter(entry => entry.quantity > 0);
  setCart();
  render();
}
function route() {
  const raw = location.hash.slice(1) || "home";
  const [page, ...parts] = raw.split("/");
  return { page, id: parts.join("/") };
}
function navigate(path) { location.hash = path; }
function productCard(product) {
  const saved = wishlist.includes(product.id);
  return `<article class="product-card">
    <div class="product-image-wrap">
      <a href="#plant/${encodeURIComponent(product.id)}" aria-label="View ${escapeHTML(product.name)}"><img class="product-image" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy"></a>
      ${product.featured ? `<span class="badge">${escapeHTML(product.featured)}</span>` : ""}
      <button class="wishlist-button ${saved ? "is-saved" : ""}" data-action="wishlist" data-id="${escapeHTML(product.id)}" aria-label="${saved ? "Remove from" : "Add to"} wishlist">${saved ? "♥" : "♡"}</button>
    </div>
    <div class="product-info">
      <div class="product-meta"><span>${escapeHTML(product.category)}</span><span class="availability">${escapeHTML(product.availability)}</span></div>
      <h3><a href="#plant/${encodeURIComponent(product.id)}">${escapeHTML(product.name)}</a></h3>
      <div class="product-meta"><span>From ${escapeHTML(product.nursery)}</span></div>
      <div class="product-bottom"><span class="price">${money(product.price)}</span><button class="quick-add" data-action="add-cart" data-id="${escapeHTML(product.id)}">Add to bag +</button></div>
    </div>
  </article>`;
}
function nurseryCard(nursery) {
  return `<article class="nursery-card">
    <a href="#nursery/${encodeURIComponent(nursery.id)}"><img class="nursery-image" src="${escapeHTML(nursery.image)}" alt="${escapeHTML(nursery.name)} storefront" loading="lazy"></a>
    <div class="nursery-body"><div class="nursery-title-row"><h3><a href="#nursery/${encodeURIComponent(nursery.id)}">${escapeHTML(nursery.name)}</a></h3><span class="rating">★ ${nursery.rating}</span></div>
    <div class="nursery-location">⌖ ${escapeHTML(nursery.location)} · ${escapeHTML(nursery.distance)}</div>
    <p>${escapeHTML(nursery.description)}</p><div class="product-bottom"><span class="availability">${escapeHTML(nursery.hours)}</span><a class="text-link" href="#nursery/${encodeURIComponent(nursery.id)}">Explore →</a></div></div>
  </article>`;
}
function homePage() {
  const categories = [
    ["Indoor plants", "Indoor Plants", "photo-1501004318641-b39e6451bec6"],
    ["Outdoor plants", "Outdoor Plants", "photo-1416879595882-3373a0480b5b"],
    ["Succulents", "Succulents", "photo-1459411552884-841db9b3cc2a"],
    ["Flowers", "Flowers", "photo-1494972308805-463bc619d34e"],
    ["Trees", "Trees", "photo-1509423350716-97f9360b4e09"]
  ];
  return `<section class="hero"><div class="hero-inner"><div class="hero-copy"><p class="eyebrow">A little greener, every day</p><h1>Bring Nature<br>Closer to Home.</h1><p>Meet your next leafy friend. Shop thoughtfully grown plants from independent nurseries right in your neighbourhood.</p><div class="hero-buttons"><a class="button button-light" href="#shop">Explore plants <span>→</span></a><a class="button button-outline" style="border-color:rgba(255,255,255,.65);color:white" href="#nurseries">Find nurseries</a></div><div class="hero-note"><span class="avatars"><i class="avatar">M</i><i class="avatar">J</i><i class="avatar">A</i></span> Loved by 2,400+ happy plant people</div></div></div></section>
  <div class="container"><div class="trust-row"><div class="trust-item"><span class="trust-icon">✿</span>Locally grown plants</div><div class="trust-item"><span class="trust-icon">♧</span>Carefully packed</div><div class="trust-item"><span class="trust-icon">♡</span>Independent nurseries</div><div class="trust-item"><span class="trust-icon">✧</span>Here to help you grow</div></div></div>
  <section class="section"><div class="container"><div class="section-heading"><div><p class="eyebrow">Find your kind of green</p><h2>Shop by category</h2></div><a class="text-link" href="#shop">All plants <span>→</span></a></div><div class="category-grid">${categories.map(([label, category, photo]) => `<a class="category-card" href="#shop?category=${encodeURIComponent(category)}" style="--image:url('${image(photo,500)}')"><span>${label}</span></a>`).join("")}</div></div></section>
  <section class="section" style="padding-top:10px"><div class="container"><div class="section-heading"><div><p class="eyebrow">A few leafy favourites</p><h2>Plants people love</h2></div><a class="text-link" href="#shop">Shop all plants <span>→</span></a></div><div class="product-grid">${products.slice(0,4).map(productCard).join("")}</div></div></section>
  <section class="section" style="padding-top:20px"><div class="container"><div class="split-feature"><div class="split-image"></div><div class="split-copy"><p class="eyebrow">Growing is better together</p><h2>Find your new<br>favourite local.</h2><p>Meet the people behind the plants. Discover independent nurseries in your neighbourhood, explore their collections, and support local growing.</p><a class="button button-dark" href="#nurseries">Meet our nurseries <span>→</span></a></div></div></div></section>
  <section class="section" style="padding-top:15px"><div class="container"><div class="section-heading"><div><p class="eyebrow">Good things grow nearby</p><h2>Nurseries near you</h2></div><a class="text-link" href="#nurseries">Find a nursery <span>→</span></a></div><div class="nursery-grid">${nurseries.map(nurseryCard).join("")}</div></div></section>
  <section class="section" style="padding-top:5px"><div class="container"><div class="split-feature"><div class="split-copy"><p class="eyebrow">A little plant-parent backup</p><h2>Not sure what's<br>going on with your plant?</h2><p>Our friendly Plant Doctor can help you make sense of the clues and get your green friend back on track. Upload a photo and tell us what you're seeing.</p><a class="button button-dark" href="#doctor">Meet the Plant Doctor <span>→</span></a></div><div class="split-image" style="background-image:url('${image("photo-1494438639946-1ebd1d20bf85",1000)}')"></div></div></div></section>
  <section class="testimonial"><p class="eyebrow">Notes from the plant people</p><blockquote>“PlantPal helped me find the perfect plant for my tiny apartment — and the nursery delivered it with so much care.”</blockquote><cite>— Jamie L., happy plant parent</cite></section>`;
}
function shopPage() {
  const categories = ["All plants", "Indoor Plants", "Outdoor Plants", "Succulents", "Flowers", "Trees"];
  const rawHash = location.hash;
  const categoryParam = rawHash.includes("?category=") ? decodeURIComponent(rawHash.split("?category=")[1]) : "";
  if (categoryParam && categories.includes(categoryParam)) selectedCategory = categoryParam;
  const filtered = products.filter(product => (selectedCategory === "All plants" || product.category === selectedCategory));
  return `<div class="container"><header class="page-intro"><p class="eyebrow">A little green goes a long way</p><h1>Find your plant.</h1><p>Thoughtfully grown, locally loved. Browse the collection and find a leafy friend that feels like you.</p></header>
    <div class="shop-toolbar"><div class="filter-bar">${categories.map(category => `<button class="filter-chip ${selectedCategory === category ? "active" : ""}" data-action="category" data-category="${escapeHTML(category)}">${escapeHTML(category)}</button>`).join("")}</div>
    <div class="filter-controls"><input id="shop-search" type="search" placeholder="Search plants..." aria-label="Search plants"><select id="sort-products" aria-label="Sort products"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name: A to Z</option></select></div></div>
    <div class="shop-layout"><aside class="filter-sidebar"><h3>Refine your search</h3><label>Price range</label><div class="price-range"><input id="min-price" type="number" placeholder="$ Min" min="0" aria-label="Minimum price"><span>–</span><input id="max-price" type="number" placeholder="$ Max" min="0" aria-label="Maximum price"></div><hr class="detail-rule"><h3>Plant care</h3><div class="filter-row"><label><input type="checkbox" class="care-filter" value="Beginner"> Beginner friendly</label><label><input type="checkbox" class="care-filter" value="Easy"> Easy care</label></div><p style="font-size:10px;color:var(--muted);margin:15px 0 0">All plants come from a local PlantPal nursery.</p></aside>
    <div class="shop-main"><p id="results-count" style="color:var(--muted);font-size:11px;margin:0 0 13px">${filtered.length} plants to make your own</p><div class="product-grid" id="shop-results">${filtered.map(productCard).join("") || '<div class="empty-state">No plants in this category just yet. Try another filter.</div>'}</div></div></div></div>`;
}
function plantPage(id) {
  const product = findProduct(decodeURIComponent(id));
  if (!product) return `<div class="container page-intro"><h1>Plant not found</h1><p>That plant may have found a home already.</p><a class="button button-dark" href="#shop">Browse plants</a></div>`;
  const nursery = getNursery(product.nursery);
  const related = products.filter(item => item.id !== product.id && item.category === product.category).slice(0,3);
  return `<div class="container detail-page"><div class="breadcrumbs"><a href="#shop">Plants</a> / ${escapeHTML(product.category)} / ${escapeHTML(product.name)}</div><div class="detail-grid"><img class="detail-main-image" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">
  <div class="detail-copy"><p class="eyebrow">${escapeHTML(product.category)} · ${escapeHTML(product.difficulty)} care</p><h1>${escapeHTML(product.name)}</h1><span class="price">${money(product.price)}</span><p>${escapeHTML(product.description)}</p><span class="availability">${escapeHTML(product.availability)}</span><hr class="detail-rule"><p class="eyebrow">A little care goes a long way</p><div class="care-grid"><div class="care-item"><span>◷</span><strong>WATERING</strong><small>${escapeHTML(product.water)}</small></div><div class="care-item"><span>☼</span><strong>SUNLIGHT</strong><small>${escapeHTML(product.light)}</small></div><div class="care-item"><span>✿</span><strong>DIFFICULTY</strong><small>${escapeHTML(product.difficulty)}</small></div></div>
  <div class="detail-actions"><div class="quantity-control"><button data-action="detail-qty" data-change="-1" aria-label="Decrease quantity">−</button><input id="detail-quantity" type="number" value="1" min="1" max="20" aria-label="Quantity"><button data-action="detail-qty" data-change="1" aria-label="Increase quantity">+</button></div><button class="button button-dark" data-action="detail-add" data-id="${escapeHTML(product.id)}">Add to bag</button><button class="button button-outline" data-action="buy-now" data-id="${escapeHTML(product.id)}">Buy now</button></div>
  <div class="nursery-mini"><img src="${escapeHTML(nursery.image)}" alt=""><div><strong>Grown by ${escapeHTML(nursery.name)}</strong><span>${escapeHTML(nursery.location)} · ★ ${nursery.rating}</span></div><a href="#nursery/${encodeURIComponent(nursery.id)}">Visit</a></div></div></div>
  ${related.length ? `<section class="section"><div class="section-heading"><div><p class="eyebrow">You might also love</p><h2>More leafy friends</h2></div></div><div class="product-grid">${related.map(productCard).join("")}</div></section>` : ""}</div>`;
}
function nurseriesPage() {
  return `<div class="container"><div class="nursery-banner"><div class="nursery-banner-copy"><p class="eyebrow" style="color:#c8d6bd">Your neighbourhood, a little greener</p><h2>Meet the growers<br>behind your greens.</h2><p>Our nursery partners are passionate plant people who grow and hand-pick the best for your home.</p><a class="button button-light" href="#shop">Explore their plants →</a></div><div class="nursery-banner-image"></div></div><header class="page-intro"><p class="eyebrow">Independent, local, lovely</p><h1>Find a nursery.</h1><p>Discover the good people growing beautiful plants near you.</p></header><div class="nursery-filters"><input id="nursery-search" type="search" placeholder="Search by nursery or location..." aria-label="Search nurseries"><select id="nursery-sort" aria-label="Sort nurseries"><option value="nearby">Sort: nearest</option><option value="rating">Highest rated</option><option value="name">Name: A to Z</option></select></div><div class="nursery-grid" id="nursery-results">${nurseries.map(nurseryCard).join("")}</div>
  <section class="section"><div class="map-section"><p class="eyebrow">Good things around the corner</p><h2>Local roots, all around.</h2><p>Our partner nurseries are just a short trip away. Tap a nursery card to see what they're growing.</p><div class="map-illustration">${nurseries.map(n => `<a class="map-pin" href="#nursery/${encodeURIComponent(n.id)}">● ${escapeHTML(n.name)}</a>`).join("")}</div><p style="font-size:9px;margin:10px 0 0">Demo map illustration — nursery locations shown are sample data.</p></div></section></div>`;
}
function nurseryProfilePage(id) {
  const nursery = nurseries.find(item => item.id === decodeURIComponent(id));
  if (!nursery) return `<div class="container page-intro"><h1>Nursery not found</h1><a class="button button-dark" href="#nurseries">Back to nurseries</a></div>`;
  const nurseryProducts = products.filter(product => product.nursery === nursery.name);
  return `<div class="container"><div class="nursery-banner" style="margin-top:30px"><div class="nursery-banner-copy"><p class="eyebrow" style="color:#c8d6bd">Independent nursery · ★ ${nursery.rating}</p><h2>${escapeHTML(nursery.name)}</h2><p>${escapeHTML(nursery.description)}</p><p>⌖ ${escapeHTML(nursery.location)} · ${escapeHTML(nursery.distance)}<br>${escapeHTML(nursery.hours)}</p><a class="button button-light" href="mailto:hello@plantpal.example">Contact nursery</a></div><div class="nursery-banner-image" style="background-image:url('${escapeHTML(nursery.image)}')"></div></div><section class="section"><div class="section-heading"><div><p class="eyebrow">Grown with care by ${escapeHTML(nursery.name)}</p><h2>Shop their plants</h2></div></div><div class="product-grid">${nurseryProducts.map(productCard).join("") || '<p>No products listed yet.</p>'}</div></section></div>`;
}
function cartPage() {
  if (!cart.length) return `<div class="container"><header class="page-intro"><p class="eyebrow">A little bag of green</p><h1>Your bag is taking a breather.</h1><p>There's nothing here just yet. Find a plant you love and we'll save it for you.</p><a class="button button-dark" href="#shop" style="margin-top:20px">Explore plants →</a></header></div>`;
  const subtotal = cart.reduce((sum,item) => sum + findProduct(item.id).price * item.quantity, 0);
  return `<div class="container"><header class="page-intro"><p class="eyebrow">Almost home</p><h1>Your plant bag.</h1></header><div class="cart-layout"><div class="cart-items">${cart.map(item => { const p = findProduct(item.id); return `<div class="cart-row"><img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}"><div><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.nursery)} · ${money(p.price)} each</p></div><div class="quantity-control"><button data-action="cart-qty" data-id="${escapeHTML(p.id)}" data-change="-1" aria-label="Decrease quantity">−</button><input value="${item.quantity}" readonly aria-label="Quantity"><button data-action="cart-qty" data-id="${escapeHTML(p.id)}" data-change="1" aria-label="Increase quantity">+</button></div><div><div class="price">${money(p.price * item.quantity)}</div><button class="cart-remove" data-action="remove-cart" data-id="${escapeHTML(p.id)}">Remove</button></div></div>`; }).join("")}</div><aside class="summary-card"><h3>Order summary</h3><div class="summary-line"><span>Subtotal</span><span>${money(subtotal)}</span></div><div class="summary-line"><span>Delivery</span><span>Free</span></div><div class="summary-line"><span>Local nursery care</span><span>Included</span></div><div class="summary-line summary-total"><span>Total</span><span>${money(subtotal)}</span></div><a class="button button-dark" href="#checkout">Continue to checkout →</a><p style="margin:12px 0 0;color:var(--muted);font-size:9px;text-align:center">Payment is simulated for this demo project.</p></aside></div></div>`;
}
function checkoutPage() {
  if (!cart.length) return `<div class="container page-intro"><h1>Your bag is empty.</h1><a href="#shop" class="button button-dark">Explore plants</a></div>`;
  const total = cart.reduce((sum,item)=>sum+findProduct(item.id).price*item.quantity,0);
  return `<div class="container"><header class="page-intro"><p class="eyebrow">One last step</p><h1>Delivery details.</h1><p>We'll get your leafy friends on their way.</p></header><div class="form-layout"><form id="checkout-form" class="form-card"><h2>Where should we deliver?</h2><div class="form-grid">${field("full-name","Full name","text",true,"Your name")}${field("email","Email address","email",true,"you@example.com")}${field("phone","Phone number","tel",true,"(555) 000-0000")}${field("zip","ZIP code","text",true,"10001")}<div class="form-field full"><label for="address">Street address *</label><input id="address" name="address" required placeholder="123 Green Street"><span class="form-error">Please enter your delivery address.</span></div><div class="form-field full"><label for="notes">Delivery note (optional)</label><textarea id="notes" name="notes" placeholder="Gate code, leave by the door..."></textarea></div></div><p style="margin:14px 0;color:var(--muted);font-size:10px">Demo checkout — no payment is collected.</p><button class="button button-dark" type="submit">Place demo order · ${money(total)}</button></form><aside class="summary-card"><h3>Your order</h3>${cart.map(item=>`<div class="summary-line"><span>${escapeHTML(findProduct(item.id).name)} × ${item.quantity}</span><span>${money(findProduct(item.id).price*item.quantity)}</span></div>`).join("")}<div class="summary-line"><span>Delivery</span><span>Free</span></div><div class="summary-line summary-total"><span>Total</span><span>${money(total)}</span></div></aside></div></div>`;
}
function field(name,label,type,required,placeholder) {
  return `<div class="form-field"><label for="${name}">${label}${required ? " *" : ""}</label><input id="${name}" name="${name}" type="${type}" ${required ? "required" : ""} placeholder="${placeholder}"><span class="form-error">Please enter a valid ${label.toLowerCase()}.</span></div>`;
}
function confirmationPage() {
  const order = orders[0];
  return `<div class="container"><section class="confirmation"><div class="confirmation-mark">✓</div><p class="eyebrow">A happy little delivery is on its way</p><h1>Order placed!</h1><p>Your demo order <strong>${escapeHTML(order?.id || "PP-0000")}</strong> is in. Our nursery partners will take it from here.</p><p>Total: <strong>${money(order?.total || 0)}</strong> · Status: <span class="status pending">Pending</span></p><a class="button button-dark" href="#orders">View my orders</a><p style="font-size:9px;margin-top:18px">This is a simulated checkout confirmation for the PlantPal project.</p></section></div>`;
}
function ordersPage() {
  return `<div class="container"><header class="page-intro"><p class="eyebrow">A history of happy plants</p><h1>My orders.</h1><p>Keep track of your leafy arrivals and the plants already at home.</p></header>${orders.length ? orders.map(order => `<article class="order-card"><div class="order-card-head"><div><strong>Order ${escapeHTML(order.id)}</strong><small>Placed ${escapeHTML(order.date)}</small></div><span class="status ${order.status.toLowerCase()}">${escapeHTML(order.status)}</span></div><div class="order-products">${order.products.map(item=>{const p=findProduct(item.id);return `<img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" title="${escapeHTML(p.name)}">`;}).join("")}<span>${order.products.map(item=>`${escapeHTML(findProduct(item.id).name)} × ${item.quantity}`).join(" · ")}</span></div><div class="product-bottom"><span class="price">Total ${money(order.total)}</span><button class="button button-outline button-small" data-action="order-detail" data-id="${escapeHTML(order.id)}">View order details</button></div></article>`).join("") : `<div class="empty-state">No orders yet. Your next favourite plant is waiting.<br><a class="text-link" href="#shop">Browse plants →</a></div>`}</div>`;
}
function doctorPage() {
  return `<div class="container"><section class="doctor-hero"><div class="doctor-hero-copy"><p class="eyebrow" style="color:#c8d6bd">A friendly hand for your green friends</p><h1>Your Plant's<br>Personal Doctor.</h1><p>Share what you're noticing and we'll help you understand what might be going on — and what to try next.</p></div><div class="doctor-hero-art"></div></section><div class="doctor-content"><form id="doctor-form" class="doctor-form"><p class="eyebrow">Let's take a closer look</p><h2>Tell us about your plant.</h2><p>Our demo guide offers general suggestions, not a confirmed diagnosis.</p><label class="upload-box" for="plant-photo"><input id="plant-photo" type="file" accept="image/*"><span id="upload-preview">${doctorPhoto ? `<img src="${doctorPhoto}" alt="Your plant photo preview">` : `<strong>＋ Add a plant photo</strong><span>Choose an image from your device (optional)</span>`}</span></label><div class="form-field" style="margin-bottom:13px"><label for="plant-type">What kind of plant is it?</label><select id="plant-type"><option value="">I'm not sure</option>${[...new Set(products.map(product=>product.category))].map(item=>`<option>${escapeHTML(item)}</option>`).join("")}<option>Monstera</option><option>Succulent</option><option>Peace Lily</option></select></div><div class="form-field" style="margin-bottom:15px"><label for="plant-problem">What have you noticed?</label><textarea id="plant-problem" placeholder="Yellow leaves, drooping, spots, slow growth..."></textarea></div><button class="button button-dark" type="submit">Get care suggestions →</button></form><div id="doctor-result" class="doctor-placeholder"><span>✿</span><p>Care starts with noticing.<br>Tell us what's happening and we'll offer a few ideas.</p></div></div></div>`;
}
function diagnose(problemText, type) {
  const text = problemText.toLowerCase();
  if (/yellow|pale|yellowing/.test(text)) return { title:"Yellowing leaves", symptoms:"Leaves turning yellow, often starting near the base or appearing soft.", cause:"Overwatering is common, but changing light or natural older-leaf shedding can also play a part.", steps:["Check that the pot has drainage and empty any standing water.","Let the top few centimetres of soil dry before watering again.","Remove fully yellow leaves with clean scissors and watch new growth."], water:"Check soil first; water only when the top layer is dry.", light:"Bright, indirect light is a gentle starting point." };
  if (/droop|wilt|limp/.test(text)) return { title:"Drooping or wilted leaves", symptoms:"Leaves look soft, curled, or lower than usual.", cause:"The plant may be thirsty, sitting in soggy soil, or adjusting to a recent move.", steps:["Feel the soil a few centimetres down before watering.","If soil is wet, pause watering and check pot drainage.","Keep the plant in a steady spot away from drafts while it recovers."], water:"Water thoroughly only when the soil is ready; avoid a fixed schedule.", light:"Keep to the plant's usual indirect light while it recovers." };
  if (/brown|crispy|edge|tip/.test(text)) return { title:"Brown or crispy leaf edges", symptoms:"Dry brown tips or crispy edges, while the rest of the leaf may look healthy.", cause:"Dry air, inconsistent watering, or direct harsh sun may be contributing.", steps:["Trim only the dry edges with clean scissors if you wish.","Check the soil regularly and water evenly when the plant needs it.","Move it away from hot windows or heating vents; consider gentle humidity."], water:"Keep watering consistent, but let the soil type guide you.", light:"Choose bright, filtered light rather than strong midday sun." };
  if (/spot|spots|mould|mold|fung/.test(text)) return { title:"Leaf spots to keep an eye on", symptoms:"Small marks or patches on the leaf surface.", cause:"Spots can have several causes, including wet foliage, pests, or environmental stress.", steps:["Separate the plant from close neighbours while you inspect it.","Avoid wetting leaves and remove badly affected foliage with clean tools.","Check both sides of leaves for pests; seek local expert advice if spots spread."], water:"Water the soil rather than the leaves and avoid waterlogged roots.", light:"Provide gentle airflow and the plant's usual light." };
  return { title:"A general plant-care check-in", symptoms:"You're noticing a change, and that's a useful first clue.", cause:"Without an in-person inspection, the cause isn't certain. Water, light, drainage, and recent changes are good places to start.", steps:["Check soil moisture and make sure excess water can drain away.","Look closely at stems and both sides of leaves for pests or new changes.","Think about recent changes in light, temperature, or location; adjust one thing at a time."], water:"Check the soil before watering; avoid overwatering.", light:"Match the plant's preferred light and avoid sudden changes." };
}
function diagnosisMarkup(result) {
  const suggestions = products.filter(p => /aloe|snake|monstera|pothos/.test(p.id)).slice(0,2);
  return `<p class="eyebrow">Your demo care guide</p><h2>${escapeHTML(result.title)}</h2><h3>What you might see</h3><p>${escapeHTML(result.symptoms)}</p><h3>Possible causes</h3><p>${escapeHTML(result.cause)}</p><h3>Things to try</h3><ol>${result.steps.map(step=>`<li>${escapeHTML(step)}</li>`).join("")}</ol><h3>Water & sunlight</h3><p><strong>Water:</strong> ${escapeHTML(result.water)}<br><strong>Light:</strong> ${escapeHTML(result.light)}</p><h3>PlantPal picks</h3><p>${suggestions.map(p=>`<a class="text-link" href="#plant/${encodeURIComponent(p.id)}">${escapeHTML(p.name)} · ${money(p.price)} →</a>`).join("<br>")}</p><div class="doctor-disclaimer">Demo care suggestions only — this is not an AI or professional diagnosis. Plant symptoms can have many causes. When in doubt, consult your local nursery or a qualified horticulture expert.</div>`;
}
function dashboardPage(id) {
  if (!currentUser || currentUser.role !== "nursery") return `<div class="container page-intro"><p class="eyebrow">For our growing partners</p><h1>Nursery dashboard.</h1><p>Log in as a nursery owner or create a nursery account to manage your demo catalogue.</p><a class="button button-dark" href="#login">Log in</a> <a class="button button-outline" href="#register">Create nursery account</a></div>`;
  const section = id || "overview";
  const nurseryProducts = products.filter(p => p.nursery === currentUser.nursery);
  const completedOrders = orders.filter(o => o.status === "Delivered");
  const completedRevenue = completedOrders.reduce((sum,o) => sum + o.total,0);
  const platformFee = 0.08;
  const estimatedEarnings = completedRevenue * (1 - platformFee);
  const links = [["overview","Overview"],["products","Manage products"],["orders","Manage orders"],["sales","Sales & earnings"],["profile","Nursery profile"]];
  let content = "";
  if (section === "products") content = `<h2>Your products</h2><p>Manage the plants in your catalogue.</p><button class="button button-dark button-small" data-action="show-product-form">＋ Add new product</button><div id="product-form-wrap"></div><div class="table-wrap" style="margin-top:20px"><table><thead><tr><th>Plant</th><th>Category</th><th>Price</th><th>Availability</th><th>Actions</th></tr></thead><tbody>${products.filter(p=>p.nursery===currentUser.nursery).map(p=>`<tr><td><div class="table-product"><img src="${escapeHTML(p.image)}" alt=""><strong>${escapeHTML(p.name)}</strong></div></td><td>${escapeHTML(p.category)}</td><td>${money(p.price)}</td><td>${escapeHTML(p.availability)}</td><td><div class="table-actions"><button class="text-button" data-action="edit-product" data-id="${escapeHTML(p.id)}">Edit</button><button class="text-button" data-action="delete-product" data-id="${escapeHTML(p.id)}">Delete</button></div></td></tr>`).join("") || '<tr><td colspan="5">No products yet.</td></tr>'}</tbody></table></div>`;
  else if (section === "orders") content = `<h2>Incoming orders</h2><p>Update customers as their plants make their way home.</p><div class="table-wrap"><table><thead><tr><th>Order</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th></tr></thead><tbody>${orders.map(order=>`<tr><td><strong>${escapeHTML(order.id)}</strong></td><td>${escapeHTML(order.date)}</td><td>${order.products.reduce((n,item)=>n+item.quantity,0)} items</td><td>${money(order.total)}</td><td><select class="order-status" data-id="${escapeHTML(order.id)}">${["Pending","Processing","Shipped","Delivered"].map(status=>`<option ${status===order.status?"selected":""}>${status}</option>`).join("")}</select></td></tr>`).join("") || '<tr><td colspan="5">No orders yet.</td></tr>'}</tbody></table></div>`;
  else if (section === "sales") content = `<h2>Sales & earnings</h2><p>Financial information calculated from completed stored orders.</p><div class="stats-grid"><div class="stat-card"><span>Total revenue</span><strong>${money(completedRevenue)}</strong></div><div class="stat-card"><span>Completed orders</span><strong>${completedOrders.length}</strong></div><div class="stat-card"><span>Average order value</span><strong>${money(completedOrders.length ? completedRevenue/completedOrders.length : 0)}</strong></div></div><div class="stats-grid"><div class="stat-card"><span>Estimated earnings</span><strong>${money(estimatedEarnings)}</strong><small>After an 8% platform fee</small></div><div class="stat-card"><span>All order records</span><strong>${orders.length}</strong></div><div class="stat-card"><span>Active catalogue</span><strong>${nurseryProducts.length}</strong></div></div><h3 style="font-family:var(--serif);font-weight:500">Recent sales</h3><div class="table-wrap"><table><thead><tr><th>Order</th><th>Date</th><th>Revenue</th><th>Status</th></tr></thead><tbody>${orders.map(o=>`<tr><td>${escapeHTML(o.id)}</td><td>${escapeHTML(o.date)}</td><td>${money(o.total)}</td><td><span class="status ${o.status.toLowerCase()}">${escapeHTML(o.status)}</span></td></tr>`).join("")}</tbody></table></div>`;
  else if (section === "profile") content = `<h2>Nursery profile</h2><p>Keep your details up to date for local plant people.</p><form id="profile-form" class="form-card"><div class="form-field"><label for="nursery-name">Nursery name</label><input id="nursery-name" value="${escapeHTML(currentUser.nursery || "My Nursery")}" required></div><div class="form-field"><label for="nursery-location">Location</label><input id="nursery-location" value="${escapeHTML(currentUser.location || "Brooklyn, NY")}" required></div><div class="form-field"><label for="nursery-phone">Phone number</label><input id="nursery-phone" value="${escapeHTML(currentUser.phone || "")}" required></div><div class="form-field"><label for="nursery-hours">Opening hours</label><input id="nursery-hours" value="${escapeHTML(currentUser.hours || "Mon-Sat, 9am-6pm")}"></div><div class="form-field"><label for="nursery-about">A little about you</label><textarea id="nursery-about" placeholder="Tell customers what makes your nursery special.">${escapeHTML(currentUser.about || "")}</textarea></div><button class="button button-dark" type="submit">Save profile</button></form>`;
  else content = `<h2>Welcome back, ${escapeHTML(currentUser.name || "plant partner")}.</h2><p>Here's how your nursery is doing.</p><div class="stats-grid"><div class="stat-card"><span>Total sales</span><strong>${money(completedRevenue)}</strong></div><div class="stat-card"><span>Total orders</span><strong>${orders.length}</strong></div><div class="stat-card"><span>Total products</span><strong>${nurseryProducts.length}</strong></div></div><div class="stats-grid"><div class="stat-card"><span>Total earnings</span><strong>${money(estimatedEarnings)}</strong></div><div class="stat-card"><span>Low stock products</span><strong>${nurseryProducts.filter(p=>p.stock !== undefined && p.stock <= 5).length}</strong></div><div class="stat-card"><span>Completed orders</span><strong>${completedOrders.length}</strong></div></div><h3 style="font-family:var(--serif);font-weight:500">Recent orders</h3><div class="table-wrap"><table><thead><tr><th>Order</th><th>Placed</th><th>Total</th><th>Status</th></tr></thead><tbody>${orders.slice(0,4).map(o=>`<tr><td>${escapeHTML(o.id)}</td><td>${escapeHTML(o.date)}</td><td>${money(o.total)}</td><td><span class="status ${o.status.toLowerCase()}">${escapeHTML(o.status)}</span></td></tr>`).join("") || '<tr><td colspan="4">No orders yet.</td></tr>'}</tbody></table></div>`;
  return `<div class="container"><header class="page-intro"><p class="eyebrow">PlantPal partner studio</p><h1>Grow your business.</h1></header><div class="dashboard-layout"><aside class="dashboard-sidebar"><h3>Partner studio</h3>${links.map(([key,label])=>`<a class="${section===key?"active":""}" href="#dashboard/${key}">${label}</a>`).join("")}<a href="#home">← Back to shop</a></aside><section class="dashboard-content">${content}</section></div></div>`;
}
function authPage(type) {
  const isRegister = type === "register";
  return `<div class="container"><div class="auth-wrap"><div class="auth-image"><h2>Make room for a little more green.</h2></div><section class="auth-panel"><p class="eyebrow">${isRegister ? "Your green story starts here" : "Good to see you again"}</p><h1>${isRegister ? "Join PlantPal." : "Welcome back."}</h1><p>${isRegister ? "Choose how you'd like to grow with PlantPal." : "Log in to check on your plants and orders."}</p>
  ${isRegister ? `<div class="account-role-grid" aria-label="Choose account type"><label class="account-role-card"><input type="radio" name="role-choice" value="customer" checked><span class="account-role-icon">♧</span><strong>Continue as Customer</strong><small>Shop plants and track your orders</small></label><label class="account-role-card"><input type="radio" name="role-choice" value="nursery"><span class="account-role-icon">✿</span><strong>Continue as Nursery Owner</strong><small>Manage your nursery and sales</small></label></div>` : ""}
  <form id="${isRegister?"register":"login"}-form">
  ${isRegister ? `<input type="hidden" name="role" id="account-role" value="customer"><div class="form-field"><label for="auth-name">Full name *</label><input id="auth-name" name="name" required placeholder="Alex Green"><span class="form-error">Please enter your name.</span></div>` : ""}
  <div class="form-field"><label for="auth-email">Email address *</label><input id="auth-email" name="email" type="email" required placeholder="you@example.com"><span class="form-error">Enter a valid email address.</span></div>
  <div class="form-field"><label for="auth-password">Password *</label><div class="password-wrap"><input id="auth-password" name="password" type="password" required minlength="${isRegister?8:1}" placeholder="${isRegister?"At least 8 characters":"Your password"}"><button type="button" class="password-toggle" data-action="toggle-password">Show</button></div><span class="form-error">${isRegister?"Use at least 8 characters.":"Please enter your password."}</span></div>
  ${isRegister ? `<div class="form-field"><label for="auth-confirm">Confirm password *</label><input id="auth-confirm" name="confirm" type="password" required minlength="8" placeholder="Re-enter your password"><span class="form-error">Passwords must match.</span></div><div id="nursery-register-fields" style="display:none"><div class="form-field"><label for="auth-nursery-name">Nursery name *</label><input id="auth-nursery-name" name="nurseryName" placeholder="Fern & Found"></div><div class="form-field"><label for="auth-nursery-location">Nursery location *</label><input id="auth-nursery-location" name="nurseryLocation" placeholder="Brooklyn, NY"></div><div class="form-field"><label for="auth-nursery-phone">Nursery phone number *</label><input id="auth-nursery-phone" name="nurseryPhone" type="tel" placeholder="(555) 000-0000"></div></div>` : `<div class="auth-options"><label><input type="checkbox" name="remember"> Remember me</label><button type="button" class="text-button" data-action="forgot-password">Forgot password?</button></div>`}
  <div id="auth-message" aria-live="polite"></div><button class="button button-dark auth-submit" type="submit">${isRegister?"Create account":"Log in"}</button></form><div class="auth-switch">${isRegister?'Already part of PlantPal? <a href="#login">Log in</a>':'New to PlantPal? <a href="#register">Create an account</a>'}</div></section></div></div>`;
}
function render() {
  const { page, id } = route();
  const app = document.querySelector("#app");
  const loginLink=document.querySelector(".header-login");
  if(loginLink){
    loginLink.textContent=currentUser?(currentUser.role==="nursery"?"Dashboard":"Account"):"Log in";
    loginLink.href=currentUser?(currentUser.role==="nursery"?"#dashboard/overview":"#orders"):"#login";
  }
  document.querySelectorAll(".main-nav a").forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${page}`));
  const pages = { home: homePage, shop: shopPage, nurseries: nurseriesPage, cart: cartPage, checkout: checkoutPage, confirmation: confirmationPage, orders: ordersPage, doctor: doctorPage, login: () => authPage("login"), register: () => authPage("register") };
  if (page === "plant") app.innerHTML = plantPage(id);
  else if (page === "nursery") app.innerHTML = nurseryProfilePage(id);
  else if (page === "dashboard") app.innerHTML = dashboardPage(id);
  else app.innerHTML = (pages[page] || homePage)();
  updateCartCount();
  document.querySelector(".main-nav").classList.remove("is-open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  window.scrollTo(0, 0);
}
function filterShop() {
  const query = document.querySelector("#shop-search")?.value.trim().toLowerCase() || "";
  const min = Number(document.querySelector("#min-price")?.value) || 0;
  const maxInput = document.querySelector("#max-price")?.value;
  const max = maxInput ? Number(maxInput) : Infinity;
  const sort = document.querySelector("#sort-products")?.value || "featured";
  const checked = [...document.querySelectorAll(".care-filter:checked")].map(input=>input.value);
  let filtered = products.filter(p => (selectedCategory === "All plants" || p.category === selectedCategory) && p.name.toLowerCase().includes(query) && p.price >= min && p.price <= max && (!checked.length || checked.includes(p.difficulty)));
  if (sort === "price-low") filtered.sort((a,b)=>a.price-b.price);
  if (sort === "price-high") filtered.sort((a,b)=>b.price-a.price);
  if (sort === "name") filtered.sort((a,b)=>a.name.localeCompare(b.name));
  const results = document.querySelector("#shop-results");
  if (results) {
    results.innerHTML = filtered.map(productCard).join("") || '<div class="empty-state">No plants match those filters. Try changing your search.</div>';
    document.querySelector("#results-count").textContent = `${filtered.length} ${filtered.length===1?"plant":"plants"} found`;
  }
}
function filterNurseries() {
  const query = document.querySelector("#nursery-search")?.value.trim().toLowerCase() || "";
  const sort = document.querySelector("#nursery-sort")?.value || "nearby";
  let list = nurseries.filter(n => `${n.name} ${n.location} ${n.description}`.toLowerCase().includes(query));
  if (sort === "rating") list.sort((a,b)=>Number(b.rating)-Number(a.rating));
  if (sort === "name") list.sort((a,b)=>a.name.localeCompare(b.name));
  const results = document.querySelector("#nursery-results");
  if (results) results.innerHTML = list.map(nurseryCard).join("") || '<div class="empty-state">No nurseries match your search yet.</div>';
}
function renderProductForm(product = null) {
  const wrap = document.querySelector("#product-form-wrap");
  if (!wrap) return;
  wrap.innerHTML = `<form id="product-form" class="form-card" style="margin-top:15px"><h3>${product?"Edit plant":"Add a new plant"}</h3><input type="hidden" name="id" value="${escapeHTML(product?.id || "")}"><div class="form-grid"><div class="form-field"><label>Plant name *</label><input name="name" required value="${escapeHTML(product?.name || "")}"></div><div class="form-field"><label>Price *</label><input name="price" type="number" min="0.01" step="0.01" required value="${escapeHTML(product?.price || "")}"></div><div class="form-field"><label>Category *</label><select name="category">${["Indoor Plants","Outdoor Plants","Succulents","Flowers","Trees"].map(c=>`<option ${product?.category===c?"selected":""}>${c}</option>`).join("")}</select></div><div class="form-field"><label>Stock quantity *</label><input name="stock" type="number" min="0" required value="${escapeHTML(product?.stock ?? 10)}"></div><div class="form-field"><label>Sunlight requirements</label><input name="light" value="${escapeHTML(product?.light || "Bright, indirect")}"></div><div class="form-field"><label>Watering instructions</label><input name="water" value="${escapeHTML(product?.water || "Weekly")}"></div><div class="form-field full"><label>Plant image URL</label><input name="image" value="${escapeHTML(product?.image || image("photo-1497250681960-ef046c08a56e"))}"></div><div class="form-field full"><label>Description</label><textarea name="description">${escapeHTML(product?.description || "")}</textarea></div></div><button class="button button-dark" type="submit">${product?"Save changes":"Add plant"}</button> <button class="button button-outline" type="button" data-action="cancel-product-form">Cancel</button></form>`;
}
document.addEventListener("click", event => {
  const actionElement = event.target.closest("[data-action]");
  if (!actionElement) return;
  const { action, id } = actionElement.dataset;
  if (action === "wishlist") {
    wishlist = wishlist.includes(id) ? wishlist.filter(item=>item!==id) : [...wishlist,id];
    save("plantpal-wishlist", wishlist);
    actionElement.classList.toggle("is-saved", wishlist.includes(id));
    actionElement.textContent = wishlist.includes(id) ? "♥" : "♡";
    toast(wishlist.includes(id) ? "Saved to your wishlist." : "Removed from your wishlist.");
  }
  if (action === "add-cart") addToCart(id);
  if (action === "category") { selectedCategory = actionElement.dataset.category; document.querySelectorAll(".filter-chip").forEach(chip=>chip.classList.toggle("active",chip.dataset.category===selectedCategory)); filterShop(); }
  if (action === "cart-qty") changeQuantity(id, Number(actionElement.dataset.change));
  if (action === "remove-cart") { cart = cart.filter(item=>item.id!==id); setCart(); render(); toast("Plant removed from your bag."); }
  if (action === "detail-qty") { const input=document.querySelector("#detail-quantity"); input.value=Math.max(1,Math.min(20,Number(input.value)+Number(actionElement.dataset.change))); }
  if (action === "detail-add") addToCart(id, Math.max(1,Number(document.querySelector("#detail-quantity").value)||1));
  if (action === "buy-now") { addToCart(id); navigate("checkout"); }
  if (action === "order-detail") { const order=orders.find(item=>item.id===id); if(order) toast(`${order.id} · ${order.status} · ${money(order.total)}`); }
  if (action === "toggle-password") { const input=document.querySelector("#auth-password"); input.type=input.type==="password"?"text":"password"; actionElement.textContent=input.type==="password"?"Show":"Hide"; }
  if (action === "forgot-password") toast("Password reset instructions would be emailed in the connected Supabase app.");
  if (action === "show-product-form") renderProductForm();
  if (action === "cancel-product-form") document.querySelector("#product-form-wrap").innerHTML="";
  if (action === "edit-product") renderProductForm(findProduct(id));
  if (action === "delete-product") {
    const product=findProduct(id);
    if (product && confirm(`Remove ${product.name} from your catalogue?`)) {
      products=products.filter(item=>item.id!==id); save("plantpal-products",products); render(); toast("Product removed.");
    }
  }
});
document.addEventListener("input", event => {
  if (["shop-search","min-price","max-price","sort-products"].includes(event.target.id) || event.target.classList.contains("care-filter")) filterShop();
  if (event.target.id === "nursery-search") filterNurseries();
});
document.addEventListener("change", event => {
  if (event.target.name === "role-choice") {
    const role = event.target.value;
    document.querySelector("#account-role").value = role;
    document.querySelectorAll(".account-role-card").forEach(card => card.classList.toggle("active", card.querySelector("input").checked));
    const nurseryFields = document.querySelector("#nursery-register-fields");
    if (nurseryFields) {
      nurseryFields.style.display = role === "nursery" ? "block" : "none";
      nurseryFields.querySelectorAll("input").forEach(input => input.required = role === "nursery");
    }
  }
  if (event.target.id === "nursery-sort") filterNurseries();
  if (event.target.classList.contains("order-status")) {
    const order=orders.find(item=>item.id===event.target.dataset.id);
    if(order){order.status=event.target.value;save("plantpal-orders",orders);toast(`Order ${order.id} updated to ${order.status}.`);}
  }
  if(event.target.id==="plant-photo") {
    const file=event.target.files?.[0];
    if(!file) return;
    if(!file.type.startsWith("image/")) return toast("Please choose an image file.");
    if(file.size > 5*1024*1024) return toast("Please choose an image under 5 MB.");
    const reader=new FileReader();
    reader.onload=()=>{doctorPhoto=reader.result;const preview=document.querySelector("#upload-preview");if(preview)preview.innerHTML=`<img src="${doctorPhoto}" alt="Your plant photo preview">`;};
    reader.onerror=()=>toast("We couldn't read that image. Please try another.");
    reader.readAsDataURL(file);
  }
});
document.addEventListener("submit", event => {
  const form=event.target;
  if(form.id==="global-search-form" || form.matches(".global-search")) {
    event.preventDefault();
    const query=document.querySelector("#global-search-input").value.trim();
    document.querySelector(".search-panel").hidden=true;
    selectedCategory="All plants";
    navigate(`shop`);
    setTimeout(()=>{const input=document.querySelector("#shop-search");if(input){input.value=query;filterShop();}},0);
  }
  if(form.id==="newsletter-form" || form.matches(".newsletter-form")) {
    event.preventDefault();
    toast("Thanks for subscribing to greener days!");
    form.reset();
  }
  if(form.id==="doctor-form") {
    event.preventDefault();
    const problem=document.querySelector("#plant-problem").value.trim();
    const result=diagnose(problem,document.querySelector("#plant-type").value);
    document.querySelector("#doctor-result").className="doctor-result";
    document.querySelector("#doctor-result").innerHTML=diagnosisMarkup(result);
    toast("Your general care suggestions are ready.");
  }
  if(form.id==="checkout-form") {
    event.preventDefault();
    if(!form.reportValidity()) return;
    const total=cart.reduce((sum,item)=>sum+findProduct(item.id).price*item.quantity,0);
    const order={id:`PP-${Math.floor(1000+Math.random()*9000)}`,date:new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}),status:"Pending",total,products:cart.map(item=>({...item}))};
    orders.unshift(order);save("plantpal-orders",orders);cart=[];setCart();navigate("confirmation");
  }
  if(form.id==="login-form") {
    event.preventDefault();
    const email=form.elements.email.value.trim().toLowerCase();
    const password=form.elements.password.value;
    const users=readStore("plantpal-users",[]);
    const user=users.find(item=>item.email===email&&item.password===password);
    const message=document.querySelector("#auth-message");
    if(!user){message.innerHTML='<p style="color:#a44038;font-size:11px">We could not find a matching demo account. Please register first.</p>';return;}
    currentUser={...user};save("plantpal-user",currentUser);toast(`Welcome back, ${user.name}!`);navigate(user.role==="nursery"?"dashboard/overview":"home");
  }
  if(form.id==="register-form") {
    event.preventDefault();
    if(!form.reportValidity()) return;
    if(form.elements.password.value !== form.elements.confirm.value) {
      document.querySelector("#auth-message").innerHTML='<p style="color:#a44038;font-size:11px">Passwords do not match.</p>';
      return;
    }
    const users=readStore("plantpal-users",[]);
    const email=form.elements.email.value.trim().toLowerCase();
    if(users.some(user=>user.email===email)){document.querySelector("#auth-message").innerHTML='<p style="color:#a44038;font-size:11px">An account with this email already exists. Try logging in.</p>';return;}
    const role=form.elements.role.value;
    const user={name:form.elements.name.value.trim(),email,password:form.elements.password.value,role,nursery:role==="nursery"?form.elements.nurseryName.value.trim():undefined,location:role==="nursery"?form.elements.nurseryLocation.value.trim():undefined,phone:role==="nursery"?form.elements.nurseryPhone.value.trim():undefined};
    users.push(user);save("plantpal-users",users);currentUser=user;save("plantpal-user",currentUser);toast("Your PlantPal account is ready!");
    navigate(role==="nursery"?"dashboard/overview":"home");
  }
  if(form.id==="product-form") {
    event.preventDefault();
    const data=new FormData(form);
    const id=data.get("id")||`plant-${Date.now()}`;
    const existing=findProduct(id);
    const stock=Number(data.get("stock"));
    const product={id,name:String(data.get("name")).trim(),price:Number(data.get("price")),category:String(data.get("category")),nursery:currentUser.nursery,image:String(data.get("image")).trim()||image("photo-1497250681960-ef046c08a56e"),description:String(data.get("description")).trim()||"A lovely plant, grown with care by your local nursery.",availability:stock>0?(stock<=5?`Only ${stock} left`:"In stock"):"Out of stock",stock,water:String(data.get("water")).trim()||"Weekly",light:String(data.get("light")).trim()||"Bright, indirect",difficulty:existing?.difficulty||"Easy",featured:existing?.featured||""};
    if(existing)products=products.map(item=>item.id===id?product:item);else products.unshift(product);
    save("plantpal-products",products);render();toast(existing?"Product updated.":"New product added.");
  }
  if(form.id==="profile-form") {
    event.preventDefault();
    currentUser.nursery=document.querySelector("#nursery-name").value.trim();
    currentUser.location=document.querySelector("#nursery-location").value.trim();
    currentUser.phone=document.querySelector("#nursery-phone").value.trim();
    currentUser.hours=document.querySelector("#nursery-hours").value.trim();
    currentUser.about=document.querySelector("#nursery-about").value.trim();
    save("plantpal-user",currentUser);toast("Your nursery profile has been saved.");
  }
});
document.querySelector(".menu-toggle").addEventListener("click", event => {
  const nav=document.querySelector(".main-nav");
  const open=nav.classList.toggle("is-open");
  event.currentTarget.setAttribute("aria-expanded",String(open));
});
document.querySelector(".search-open").addEventListener("click",()=>{const panel=document.querySelector(".search-panel");panel.hidden=!panel.hidden;if(!panel.hidden)document.querySelector("#global-search-input").focus();});
window.addEventListener("hashchange",render);
render();
