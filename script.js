let cart = [];
let cartCount = 0;

function addToCart(productName, productPrice) {
  // Add product to cart
  cart.push({ name: productName, price: productPrice });
  cartCount++;

  // Update cart count in header
  document.getElementById('cart-count').textContent = cartCount;

  // Update cart items in modal
  updateCartModal();
}

function updateCartModal() {
  const cartItems = document.getElementById('cart-items');
  cartItems.innerHTML = ''; // Clear current cart items

  let total = 0;
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
    cartItems.appendChild(li);
    total += item.price;
  });

  // Update total price in modal
  document.getElementById('cart-total').textContent = total.toFixed(2);
}

function toggleCart() {
  const cartModal = document.getElementById('cart-modal');
  cartModal.style.display = cartModal.style.display === 'flex' ? 'none' : 'flex';
}

function checkout() {
  alert('Thank you for your purchase!');
  cart = [];
  cartCount = 0;
  document.getElementById('cart-count').textContent = cartCount;
  updateCartModal();
  toggleCart();
}
