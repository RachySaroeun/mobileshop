const products = [
{ 
    id: 1, 
    name: "iPhone 14 Pro", 
    price: 999, 
    brand: "apple", 
    img: "https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?auto=format&fit=crop&w=500" 
  },
// Replace just the iPhone 13 line in your products array:
{ 
  id: 2, 
  name: "iPhone 13", 
  price: 699, 
  brand: "apple", 
  img: "https://www.apple.com/newsroom/images/product/iphone/standard/Apple_iphone13_colors_09142021_big.jpg.slideshow-large_2x.jpg" 
},
  {
    id: 3,
    name: "Samsung S23 Ultra",
    price: 1199,
    brand: "samsung",
    img: "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Samsung A54",
    price: 449,
    brand: "samsung",
    img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Xiaomi 13T",
    price: 599,
    brand: "xiaomi",
    img: "https://images.unsplash.com/photo-1621330396173-e41b1cafd17f?q=80&w=500&auto=format&fit=crop",
  },
];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function render() {
  const searchTerm = document.getElementById("search").value.toLowerCase();
  const brandTerm = document.getElementById("filter").value;
  const container = document.getElementById("products");

  const filtered = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm);
    const matchesBrand = brandTerm === "all" || p.brand === brandTerm;
    return matchesSearch && matchesBrand;
  });

  container.innerHTML = filtered
    .map(
      (p) => `
    <div class="product">
      <img src="${p.img}" alt="${p.name}" class="product-img">
      <h3>${p.name}</h3>
      <p style="color: #007bff; font-weight: bold;">$${p.price.toLocaleString()}</p>
      <button onclick="addToCart(${p.id})" style="width:100%; padding:10px; border-radius:8px; background:#007bff; color:white; border:none; cursor:pointer;">Add to Cart</button>
    </div>
  `,
    )
    .join("");
}

function addToCart(id) {
  const item = products.find((p) => p.id === id);
  cart.push(item);
  saveAndUpdate();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveAndUpdate();
}

function saveAndUpdate() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateUI();
}

function updateUI() {
  document.getElementById("count").innerText = cart.length;
  const cartBox = document.getElementById("cart-items");
  const totalSpan = document.getElementById("total");
  let total = 0;

  cartBox.innerHTML = cart
    .map((item, i) => {
      total += item.price;
      return `
      <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
        <span>${item.name}</span>
        <span>$${item.price} <button onclick="removeItem(${i})" style="color:red; border:none; cursor:pointer;">✕</button></span>
      </div>
    `;
    })
    .join("");

  totalSpan.innerText = total.toLocaleString(undefined, {
    minimumFractionDigits: 2,
  });
}

function toggleCart() {
  document.getElementById("cart").classList.toggle("hidden");
}

document.getElementById("search").addEventListener("input", render);
document.getElementById("filter").addEventListener("change", render);

render();
updateUI();
