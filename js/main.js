const products = [
  { id: 1, name: "Polera", price: 12990, desc: "Polera cómoda", img: "https://via.placeholder.com/300" },
  { id: 2, name: "Pantalón", price: 19990, desc: "Pantalón moderno", img: "https://via.placeholder.com/300" },
  { id: 3, name: "Audífonos", price: 24990, desc: "Sonido HD", img: "https://via.placeholder.com/300" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  const count = document.querySelectorAll("#cart-count");
  count.forEach(el => el.textContent = cart.length);
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function renderProducts() {
  const list = document.getElementById("product-list");
  if (!list) return;

  products.forEach(p => {
    list.innerHTML += `
      <article class="col-12 col-md-4 mb-4">
        <div class="card h-100">
          <img src="${p.img}" class="card-img-top" alt="${p.name}">
          <div class="card-body">
            <h5 class="card-title">${p.name}</h5>
            <p>$${p.price}</p>
            <a href="product.html?id=${p.id}" class="btn btn-primary">Ver más</a>
            <button class="btn btn-success ms-2" onclick="addToCart(${p.id})">Agregar</button>
          </div>
        </div>
      </article>
    `;
  });
}

function renderDetail() {
  const detail = document.getElementById("product-detail");
  if (!detail) return;

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  const p = products.find(prod => prod.id === id);

  if (p) {
    detail.innerHTML = `
      <div class="row">
        <div class="col-md-6">
          <img src="${p.img}" class="img-fluid">
        </div>
        <div class="col-md-6">
          <h2>${p.name}</h2>
          <p>${p.desc}</p>
          <p><strong>$${p.price}</strong></p>
          <button class="btn btn-success" onclick="addToCart(${p.id})">Agregar al carrito</button>
        </div>
      </div>
    `;
  }
}

function renderCart() {
  const list = document.getElementById("cart-list");
  if (!list) return;

  list.innerHTML = "";
  cart.forEach(item => {
    list.innerHTML += `<li class="list-group-item">${item.name} - $${item.price}</li>`;
  });
}

function addToCart(id) {
  const p = products.find(prod => prod.id === id);
  if (p) {
    cart.push(p);
    saveCart();
    alert("Producto agregado al carrito");
  }
}

renderProducts();
renderDetail();
renderCart();
updateCartCount();