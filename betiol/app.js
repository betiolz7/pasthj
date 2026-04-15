const products = [
  {
    id: 'whey-900',
    name: 'Whey Protein 900g Max Titanium',
    brand: 'AFORJA',
    rating: 5,
    ratingCount: 2341,
    price: 189,
    oldPrice: 249,
    discount: '-24%',
    description: 'Proteína de rápida absorção com excelente sabor, ideal para recuperação muscular e ganho de massa magra.',
    image: 'https://storage.googleapis.com/nexapp-flutter.appspot.com/production/products/2015371e92e95b7b5859868de72797c0',
    badge: 'MAIS VENDIDO',
    category: 'Whey Protein',
    tags: ['Ganho de massa', 'Mais vendido'],
  },
  {
    id: 'c4-beta',
    name: 'C4 Beta Pump Pre Workout 300g',
    brand: 'AFORJA',
    rating: 5,
    ratingCount: 1872,
    price: 89.99,
    oldPrice: 119,
    discount: '-25%',
    description: 'Pré-treino com energia e foco para treinos intensos e maior volume muscular.',
    image: 'https://storage.googleapis.com/nexapp-flutter.appspot.com/production/products/e48fc26363919299ae7684a81d7514b2',
    badge: 'NOVO',
    category: 'Pré-Treinos',
    tags: ['Foco e energia', 'Novo'],
  },
  {
    id: 'c4-acai',
    name: 'C4 Beta Pump Pré Workout Sabor Açaí',
    brand: 'AFORJA',
    rating: 5,
    ratingCount: 984,
    price: 89.99,
    oldPrice: 119,
    discount: '-25%',
    description: 'Pré-treino em sabor açaí para mais energia, foco e resistência no treino.',
    image: 'https://storage.googleapis.com/nexapp-flutter.appspot.com/production/products/6b93f9ffae0ca94b4165b8b1744d6451',
    badge: 'MAIS VENDIDO',
    category: 'Pré-Treinos',
    tags: ['Foco e energia', 'Mais vendido'],
  },
  {
    id: 'whey-shark',
    name: '100% Whey Protein Refil 900g Shark ProP',
    brand: 'AFORJA',
    rating: 4,
    ratingCount: 567,
    price: 134.99,
    oldPrice: 169,
    discount: '-22%',
    description: 'Whey de alta qualidade com excelente perfil de aminoácidos para recuperação pós-treino.',
    image: 'https://storage.googleapis.com/nexapp-flutter.appspot.com/production/products/2ec352320e15ead91f8f25f42ac16f62',
    badge: 'DESTAQUE',
    category: 'Whey Protein',
    tags: ['Ganho de massa', 'Destaque'],
  },
  {
    id: 'creatina-blackskull',
    name: 'Creatina BlackSkull Sem Sabor 300G',
    brand: 'AFORJA',
    rating: 4,
    ratingCount: 567,
    price: 134.99,
    oldPrice: 169,
    discount: '-22%',
    description: 'Creatina pura para mais força e resistência nos treinos, sem sabor e fácil de misturar.',
    image: 'https://storage.googleapis.com/nexapp-flutter.appspot.com/production/products/7bdf9d8cf55ad67d64355f1fa0070ce2',
    badge: 'DESTAQUE',
    category: 'Creatina',
    tags: ['Força', 'Resistência'],
  },
  {
    id: 'atlhetica-leite-avela',
    name: 'Atlhética Nutrition Sabor Leite & Avelã',
    brand: 'AFORJA',
    rating: 4,
    ratingCount: 567,
    price: 134.99,
    oldPrice: 169,
    discount: '-22%',
    description: 'Sabor diferenciado e composição equilibrada para quem busca melhor desempenho no treino.',
    image: 'https://storage.googleapis.com/nexapp-flutter.appspot.com/production/products/8683d2b6998f8fb9c59317ff0541593e',
    badge: 'DESTAQUE',
    category: 'Whey Protein',
    tags: ['Sabor', 'Saúde geral'],
  },
  {
    id: 'vitamina-d3-k2',
    name: 'Vitamina D3 + K2 60 cáps',
    brand: 'AFORJA',
    rating: 4,
    ratingCount: 567,
    price: 49,
    oldPrice: 69,
    discount: '-29%',
    description: 'Fórmula de vitamina D3 com K2 para apoio à imunidade, ossos e bem-estar diário.',
    image: 'https://storage.googleapis.com/nexapp-flutter.appspot.com/production/products/8683d2b6998f8fb9c59317ff0541593e',
    badge: 'SAÚDE',
    category: 'Vitaminas',
    tags: ['Saúde geral'],
  },
];

const STORAGE_KEY = 'aforja-cart-v1';
let currentFilter = 'Todos';
let currentSearch = '';
const SESSION_KEY = 'aforja-session-v1';
const USERS = [
  { email: 'cliente@aforja.com', password: '123456', name: 'João Silva' },
];

function loadCart() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function getProductById(id) {
  return products.find((product) => product.id === id);
}

function getFilteredProducts() {
  return products.filter((product) => {
    const matchesFilter = currentFilter === 'Todos' || product.category === currentFilter || product.tags.includes(currentFilter);
    const searchText = currentSearch.toLowerCase();
    const matchesSearch = !searchText || product.name.toLowerCase().includes(searchText) || product.description.toLowerCase().includes(searchText);
    return matchesFilter && matchesSearch;
  });
}

function updateActiveFilterUI() {
  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.classList.toggle('active', button.dataset.filter === currentFilter);
  });
  document.querySelectorAll('.nav-link[data-category]').forEach((link) => {
    link.classList.toggle('active', link.dataset.category === currentFilter);
  });
  document.querySelectorAll('.cat[data-category]').forEach((cat) => {
    cat.classList.toggle('active', cat.dataset.category === currentFilter);
  });
}

function setFilter(filter) {
  currentFilter = filter;
  updateActiveFilterUI();
  renderProductList();
}

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-img">
      ${product.badge ? `<div class="badge-top ${product.badge === 'NOVO' ? 'badge-new' : ''}">${product.badge}</div>` : ''}
      <div class="product-img-inner">
        <img src="${product.image}" alt="${product.name}">
      </div>
    </div>
    <div class="product-info">
      <div class="product-brand">${product.brand}</div>
      <div class="product-name">${product.name}</div>
      <div class="stars">${'★'.repeat(product.rating)}${'☆'.repeat(5 - product.rating)} <span class="rating-count">(${product.ratingCount})</span></div>
      <div class="price-row">
        <span class="price">${formatCurrency(product.price)}</span>
        <span class="price-old">${formatCurrency(product.oldPrice)}</span>
        <span class="discount">${product.discount}</span>
      </div>
      <button class="add-btn" type="button">Compra rápida</button>
    </div>
  `;

  card.addEventListener('click', () => {
    window.location.href = `product.html?id=${product.id}`;
  });

  const addBtn = card.querySelector('.add-btn');
  addBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    addToCart(product.id);
    addBtn.textContent = 'Adicionado!';
    addBtn.disabled = true;
    setTimeout(() => {
      addBtn.textContent = 'Compra rápida';
      addBtn.disabled = false;
    }, 900);
  });

  return card;
}

function renderProductList() {
  const container = document.getElementById('product-list');
  if (!container) return;

  const productsToShow = getFilteredProducts();
  container.innerHTML = '';

  if (!productsToShow.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Nenhum produto encontrado</h3>
        <p>Experimente outra categoria ou palavra-chave.</p>
      </div>
    `;
    return;
  }

  productsToShow.forEach((product) => {
    container.appendChild(createProductCard(product));
  });
}

function sendPrompt(message) {
  alert(`💬 ${message}\n\nNossa equipe virtual está pronta para ajudar!`);
}

function addToCart(productId, quantity = 1) {
  const cart = loadCart();
  const item = cart.find((entry) => entry.id === productId);

  if (item) {
    item.quantity += quantity;
  } else {
    cart.push({ id: productId, quantity });
  }
  saveCart(cart);
}

function removeFromCart(productId) {
  const cart = loadCart().filter((item) => item.id !== productId);
  saveCart(cart);
  renderCartPage();
  renderCheckoutPage();
}

function setCartItemQuantity(productId, quantity) {
  const cart = loadCart();
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;
  item.quantity = Math.max(1, quantity);
  saveCart(cart);
}

function adjustCartQuantity(productId, delta) {
  const cart = loadCart();
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;
  item.quantity = Math.max(1, item.quantity + delta);
  saveCart(cart);
}

function updateCartBadge() {
  const cart = loadCart();
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll('.badge').forEach((badge) => {
    badge.textContent = count;
  });
}

function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

function loadSession() {
  return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
}

function saveSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function isLoggedIn() {
  return Boolean(loadSession());
}

function getUserSession() {
  return loadSession();
}

function updateAccountLinks() {
  const loggedIn = isLoggedIn();
  document.querySelectorAll('.account-link').forEach((link) => {
    link.href = loggedIn ? 'account.html' : 'login.html';
  });

  const logoutBtn = document.getElementById('logout-header-btn');
  if (logoutBtn) {
    logoutBtn.style.display = loggedIn ? 'inline-flex' : 'none';
    if (loggedIn) {
      logoutBtn.onclick = () => {
        clearSession();
        updateAccountLinks();
        window.location.href = 'index.html';
      };
    } else {
      logoutBtn.onclick = null;
    }
  }
}

function getUrlParams() {
  return new URLSearchParams(window.location.search);
}

function renderCheckoutPage() {
  const summary = document.getElementById('checkout-summary');
  const form = document.getElementById('checkout-form');
  if (!summary) return;

  const cart = loadCart();
  if (cart.length === 0) {
    summary.innerHTML = `
      <div class="checkout-empty">
        <h2>Seu carrinho está vazio</h2>
        <p>Adicione produtos e volte aqui para finalizar a compra.</p>
        <a class="btn-primary" href="index.html">Ver produtos</a>
      </div>
    `;
    if (form) form.style.display = 'none';
    return;
  }

  let subtotal = 0;
  summary.innerHTML = `
    <div class="checkout-summary-header">
      <div class="section-subtitle">Resumo do pedido</div>
      <h2>Revisão da sua compra</h2>
    </div>
    <div class="checkout-items"></div>
  `;

  const itemsContainer = summary.querySelector('.checkout-items');
  cart.forEach((item) => {
    const product = getProductById(item.id);
    if (!product) return;
    const itemTotal = product.price * item.quantity;
    subtotal += itemTotal;
    const row = document.createElement('div');
    row.className = 'checkout-item-row';
    row.innerHTML = `
      <div>
        <strong>${product.name}</strong>
        <span>${formatCurrency(product.price)} x ${item.quantity}</span>
      </div>
      <strong>${formatCurrency(itemTotal)}</strong>
    `;
    itemsContainer.appendChild(row);
  });

  const totals = document.createElement('div');
  totals.className = 'checkout-totals';
  totals.innerHTML = `
    <div class="checkout-totals-row"><span>Subtotal</span><strong>${formatCurrency(subtotal)}</strong></div>
    <div class="checkout-totals-row"><span>Frete</span><strong>Grátis</strong></div>
    <div class="checkout-totals-row total"><span>Total</span><strong>${formatCurrency(subtotal)}</strong></div>
  `;
  summary.appendChild(totals);

  if (form) {
    form.style.display = 'block';
    form.onsubmit = (event) => {
      event.preventDefault();
      if (cart.length === 0) return;
      localStorage.removeItem(STORAGE_KEY);
      updateCartBadge();
      renderCartPage();
      renderCheckoutPage();
      alert('Compra finalizada! Obrigado pela preferência.');
      window.location.href = 'index.html';
    };
  }
}

function initIndexPage() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      currentSearch = event.target.value.trim().toLowerCase();
      renderProductList();
    });
  }

  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      setFilter(button.dataset.filter);
    });
  });

  document.querySelectorAll('.cat[data-category]').forEach((cat) => {
    cat.addEventListener('click', () => {
      setFilter(cat.dataset.category);
    });
  });

  const accountBtn = document.getElementById('account-btn');
  if (accountBtn) {
    accountBtn.addEventListener('click', () => {
      alert('Em breve sua conta estará disponível com pedidos e histórico de compras.');
    });
  }

  updateActiveFilterUI();
  renderProductList();
}

function renderProductDetail() {
  const params = getUrlParams();
  const productId = params.get('id');
  const product = getProductById(productId);
  const container = document.getElementById('product-detail');

  if (!product || !container) return;

  const pageTitleHeader = document.getElementById('product-title-header');
  if (pageTitleHeader) pageTitleHeader.textContent = product.name;
  document.title = `${product.name} | Aforja`;

  container.innerHTML = `
    <div class="product-detail-card">
      <div class="product-detail-img">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-detail-info">
        <div class="product-brand">${product.brand}</div>
        <h1>${product.name}</h1>
        <div class="product-detail-meta">
          <span class="price">${formatCurrency(product.price)}</span>
          <span class="price-old">${formatCurrency(product.oldPrice)}</span>
          <span class="discount">${product.discount}</span>
        </div>
        <div class="stars">${'★'.repeat(product.rating)}${'☆'.repeat(5 - product.rating)} <span class="rating-count">(${product.ratingCount})</span></div>
        <p>${product.description}</p>
        <div class="product-detail-actions">
          <button id="detail-add-btn" class="btn-primary">Adicionar ao carrinho</button>
          <a class="btn-outline" href="index.html">Voltar aos produtos</a>
        </div>
      </div>
    </div>
  `;

  const addButton = document.getElementById('detail-add-btn');
  addButton.addEventListener('click', () => {
    addToCart(product.id);
    addButton.textContent = 'Adicionado ao carrinho';
  });

  renderRelatedProducts(product);
}

function initCategoryPage() {
  const params = getUrlParams();
  const category = params.get('category') || 'Todos';
  currentFilter = category === 'Todos' ? 'Todos' : category;
  currentSearch = '';

  const title = document.getElementById('category-title');
  const description = document.getElementById('category-description');
  const categoryBack = document.getElementById('category-back');

  if (title) title.textContent = currentFilter === 'Todos' ? 'Todos os produtos' : currentFilter;
  if (description) description.textContent = currentFilter === 'Todos'
    ? 'Explore nossa seleção completa de suplementos.'
    : `Produtos de ${currentFilter} para você.`;
  if (categoryBack) categoryBack.href = 'index.html';

  updateActiveFilterUI();
  renderProductList();
}

function initLoginPage() {
  const form = document.getElementById('login-form');
  const error = document.getElementById('login-error');
  const page = document.querySelector('.auth-page');
  if (!form || !page) return;

  if (isLoggedIn()) {
    window.location.href = 'account.html';
    return;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value.trim();
    const user = USERS.find((item) => item.email === email && item.password === password);

    if (!user) {
      if (error) error.textContent = 'Email ou senha incorretos. Tente novamente.';
      return;
    }

    saveSession({ email: user.email, name: user.name });
    window.location.href = 'account.html';
  });
}

function renderAccountPage() {
  const page = document.querySelector('.account-page');
  if (!page) return;

  const user = getUserSession();
  if (!user) {
    window.location.href = 'login.html';
    return;
  }

  const name = document.getElementById('account-name');
  const logoutBtn = document.getElementById('logout-btn');
  const orders = document.getElementById('account-orders');

  if (name) name.textContent = user.name;
  if (orders) {
    const cart = loadCart();
    if (!cart.length) {
      orders.innerHTML = '<p>Você ainda não adicionou produtos ao carrinho.</p>';
    } else {
      orders.innerHTML = cart.map((item) => {
        const product = getProductById(item.id);
        if (!product) return '';
        return `<div class="account-order-item"><strong>${product.name}</strong><span>${item.quantity}x</span></div>`;
      }).join('');
    }
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      clearSession();
      window.location.href = 'login.html';
    });
  }
}

function renderRelatedProducts(product) {
  const container = document.getElementById('related-products');
  if (!container) return;

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  if (!relatedProducts.length) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = `
    <div class="section-header">
      <div class="section-title">Produtos relacionados</div>
      <a href="index.html" class="see-all">Ver todos →</a>
    </div>
    <div class="products related-products"></div>
  `;

  const grid = container.querySelector('.related-products');
  relatedProducts.forEach((item) => {
    const card = createProductCard(item);
    grid.appendChild(card);
  });
}

function renderCartPage() {
  const cart = loadCart();
  const container = document.getElementById('cart-items');
  const summary = document.getElementById('cart-summary');
  const cartPage = document.querySelector('.cart-page');

  if (!container || !summary || !cartPage) return;

  cartPage.classList.remove('empty-state');
  container.innerHTML = '';

  if (cart.length === 0) {
    cartPage.classList.add('empty-state');
    container.innerHTML = `
      <div class="cart-empty">
        <h2>Seu carrinho está vazio</h2>
        <p>Adicione produtos ao carrinho para finalizar a compra.</p>
        <a class="btn-primary" href="index.html">Continue comprando</a>
      </div>
    `;
    summary.innerHTML = `
      <div class="cart-summary">
        <h2>Resumo do pedido</h2>
        <div class="cart-summary-row"><span>Subtotal</span><strong>${formatCurrency(0)}</strong></div>
        <div class="cart-summary-row"><span>Frete</span><strong>Grátis</strong></div>
        <div class="cart-summary-row total"><span>Total</span><strong>${formatCurrency(0)}</strong></div>
        <p style="color:#555; font-size:13px; margin-top:16px;">Adicione itens para ver o valor final e finalizar a compra.</p>
      </div>
    `;
    return;
  }

  let subtotal = 0;

  cart.forEach((item) => {
    const product = getProductById(item.id);
    if (!product) return;
    const itemTotal = product.price * item.quantity;
    subtotal += itemTotal;

    const itemElement = document.createElement('div');
    itemElement.className = 'cart-item';
    itemElement.innerHTML = `
      <div class="cart-item-image"><img src="${product.image}" alt="${product.name}"></div>
      <div class="cart-item-info">
        <strong>${product.name}</strong>
        <div class="stars">${'★'.repeat(product.rating)}${'☆'.repeat(5 - product.rating)} <span class="rating-count">(${product.ratingCount})</span></div>
        <span>${formatCurrency(product.price)} cada</span>
        <div class="quantity-control">
          <button class="qty-btn" data-action="decrease" data-id="${product.id}">-</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" data-action="increase" data-id="${product.id}">+</button>
        </div>
      </div>
      <div class="cart-item-actions">
        <span class="cart-item-total">${formatCurrency(itemTotal)}</span>
        <button class="remove-btn" data-id="${product.id}">Remover</button>
      </div>
    `;

    itemElement.querySelector('[data-action="decrease"]').addEventListener('click', (event) => {
      event.stopPropagation();
      adjustCartQuantity(product.id, -1);
      renderCartPage();
      renderCheckoutPage();
    });

    itemElement.querySelector('[data-action="increase"]').addEventListener('click', (event) => {
      event.stopPropagation();
      adjustCartQuantity(product.id, 1);
      renderCartPage();
      renderCheckoutPage();
    });

    itemElement.querySelector('.remove-btn').addEventListener('click', (event) => {
      event.stopPropagation();
      removeFromCart(product.id);
    });

    container.appendChild(itemElement);
  });

  summary.innerHTML = `
    <div class="cart-summary card">
      <h2>Resumo do pedido</h2>
      <div class="cart-summary-row"><span>Subtotal</span><strong>${formatCurrency(subtotal)}</strong></div>
      <div class="cart-summary-row"><span>Frete</span><strong>Grátis</strong></div>
      <div class="cart-summary-row total"><span>Total</span><strong>${formatCurrency(subtotal)}</strong></div>
      <a href="checkout.html" class="btn-primary">Ir para checkout</a>
    </div>
  `;
}

function initPage() {
  updateCartBadge();
  updateAccountLinks();
  initIndexPage();
  initCategoryPage();
  initLoginPage();
  renderAccountPage();
  renderProductDetail();
  renderCartPage();
  renderCheckoutPage();
}

document.addEventListener('DOMContentLoaded', initPage);
