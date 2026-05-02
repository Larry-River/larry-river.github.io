// Very small interactive app for Lazyy Lake static site (cart, newsletter, simple catalog)

(function(){
  // Cart boilerplate in localStorage
  const CART_KEY = ' LazyyLakeCart ';
  const cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  const cartCount = document.getElementById('cart-count');
  const cartToggle = document.getElementById('cart-toggle');
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartItems = document.getElementById('cart-items');
  const cartFooter = document.getElementById('cart-footer');
  const cartTotalPrice = document.getElementById('cart-total-price');
  const cartClose = document.getElementById('cart-close');
  const cartClear = document.getElementById('cart-clear');
  function saveCart(){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
  function renderCart(){
    cartItems.innerHTML = '';
    if(cart.length==0){ cartItems.innerHTML = '<p class="cart-empty">Your cart is empty.</p>'; cartFooter.style.display='none'; updateCount(); return; }
    let total=0; cart.forEach((it,i)=>{ const itemEl=document.createElement('div'); itemEl.className='cart-item'; itemEl.style.display='flex'; itemEl.style.justifyContent='space-between'; itemEl.style.margin='6px 0'; itemEl.innerHTML = `<span>${it.name} x ${it.qty}</span><span>$${(it.price*it.qty).toFixed(2)}</span>`; cartItems.appendChild(itemEl); total += it.price*it.qty; }); cartFooter.style.display='block'; cartTotalPrice.textContent=' $'+total.toFixed(2); updateCount(); }
  function updateCount(){ cartCount.textContent = cart.reduce((a,b)=>a+b.qty,0); }
  function addItem(name, price){ cart.push({name, price, qty:1}); saveCart(); renderCart(); }
  cartToggle.addEventListener('click', ()=>{ cartSidebar.style.display = 'block'; document.body.style.overflow='hidden'; });
  cartClose.addEventListener('click', ()=>{ cartSidebar.style.display = 'none'; document.body.style.overflow=''; });
  cartOverlay.addEventListener('click', ()=>{ cartSidebar.style.display = 'none'; document.body.style.overflow=''; });
  cartClear.addEventListener('click', ()=>{ localStorage.removeItem(CART_KEY); while(cart.length) cart.pop(); renderCart(); });
  // Simple catalog embed (mock products)
  const featured = [
    {name:'Labrador Hiking Buddy Tee', price:28},
    {name:'Frenchie Gamer Mug', price:16},
    {name:'Golden Retriever Gardener Poster', price:28}
  ];
  const grid = document.getElementById('featured-grid');
  if(grid){ featured.forEach(p => {
    const el = document.createElement('div'); el.className='card'; el.style.padding='10px'; el.innerHTML = `<div class="image-placeholder"><span>Photo</span></div><h3>${p.name}</h3><p class="price">$${p.price}</p><button class="btn btn-primary" data-name="${p.name}" data-price="${p.price}">Add to cart</button>`; grid.appendChild(el);
    el.querySelector('button').addEventListener('click', (e)=>{ const name = e.currentTarget.dataset.name; const price = parseFloat(e.currentTarget.dataset.price); addItem(name, price); });
  }); }
  // Newsletter form (tiny)
  const newsletterForm = document.getElementById('newsletter-form');
  if(newsletterForm){newsletterForm.addEventListener('submit', (ev)=>{ ev.preventDefault(); const email = newsletterForm.querySelector('input').value; document.getElementById('newsletter-note').textContent = 'Thanks for subscribing, ' + email + '!'; newsletterForm.reset(); })}
  // Init
  renderCart();
})();
