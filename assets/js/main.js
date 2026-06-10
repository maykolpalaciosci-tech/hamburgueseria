// Cargar tema guardado antes de que cargue el DOM para evitar parpadeos
const savedTheme = localStorage.getItem('burguesia_theme');
if (savedTheme === 'light') {
  document.body.classList.add('light-mode');
}

// Catálogo de Productos (36 productos, 6 por categoría)
const PRODUCTS = [
  // 1. Hamburguesas Clásicas (id: c1_p1 to c1_p6)
  {
    id: 'c1_p1',
    category: 'clasicas',
    name: 'Sencilla con Queso',
    desc: 'Carne de res premium de 150g, queso cheddar fundido, lechuga fresh, tomate y nuestra salsa secreta.',
    price: 8.90,
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    tag: 'Clásica'
  },
  {
    id: 'c1_p2',
    category: 'clasicas',
    name: 'Doble Smash Bacon',
    desc: 'Dos carnes smash crujientes, doble queso cheddar, tocino ahumado, pepinillos y salsa smash especial.',
    price: 11.50,
    img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80',
    tag: 'Popular'
  },
  {
    id: 'c1_p3',
    category: 'clasicas',
    name: 'Clásica Especial',
    desc: 'Carne a la parrilla, jamón de York, queso Edam, huevo frito campestre, lechuga romana y tomate.',
    price: 10.90,
    img: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80',
    tag: 'Favorita'
  },
  {
    id: 'c1_p4',
    category: 'clasicas',
    name: 'Cheeseburger Deluxe',
    desc: 'Carne de res de primera, triple queso cheddar madurado, cebolla caramelizada suave y salsa BBQ ahumada.',
    price: 12.50,
    img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=80',
    tag: 'Deluxe'
  },
  {
    id: 'c1_p5',
    category: 'clasicas',
    name: 'La Retro Burger',
    desc: 'Sabor tradicional de los 80 con mostaza dulce, ketchup premium, cebolla picadita, pepinillos y carne de res.',
    price: 7.90,
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
    tag: 'Retro'
  },
  {
    id: 'c1_p6',
    category: 'clasicas',
    name: 'Triple Queso',
    desc: 'Carne a la parrilla combinada con un fundido tricolor: Cheddar inglés, Provolone italiano y Monterrey Jack.',
    price: 11.90,
    img: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&w=600&q=80',
    tag: 'Quesera'
  },

  // 2. Hamburguesas Gourmet (id: c2_p1 to c2_p6)
  {
    id: 'c2_p1',
    category: 'gourmet',
    name: 'La Trufada',
    desc: 'Carne dry-aged madurada de 200g, mayonesa artesanal de trufa negra, hongos silvestres salteados y crujiente de parmesano.',
    price: 15.90,
    img: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=600&q=80',
    tag: 'Premium'
  },
  {
    id: 'c2_p2',
    category: 'gourmet',
    name: 'Gourmet de Cabra',
    desc: 'Carne de res premium, medallón de queso de cabra caramelizado a la plancha, cebolla caramelizada, rúcula y miel.',
    price: 14.50,
    img: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80',
    tag: 'Exclusiva'
  },
  {
    id: 'c2_p3',
    category: 'gourmet',
    name: 'Bacon Jam Monster',
    desc: 'Doble carne de res seleccionada, queso cheddar madurado, deliciosa mermelada de tocino casera y cebolla crujiente.',
    price: 14.90,
    img: 'https://images.unsplash.com/photo-1582196016295-f8c894d3790f?auto=format&fit=crop&w=600&q=80',
    tag: 'Recomendada'
  },
  {
    id: 'c2_p4',
    category: 'gourmet',
    name: 'Volcán de Cheddar',
    desc: 'Corona de pan brioche con un cráter bañado en una suntuosa e intensa salsa de queso cheddar fundido y trocitos de tocino.',
    price: 16.50,
    img: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?auto=format&fit=crop&w=600&q=80',
    tag: 'Tendencia'
  },
  {
    id: 'c2_p5',
    category: 'gourmet',
    name: 'La Ibérica',
    desc: 'Carne vacuna seleccionada, lonchas de jamón ibérico de bellota crujiente, queso manchego, alioli suave y tomate frotado.',
    price: 15.50,
    img: 'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?auto=format&fit=crop&w=600&q=80',
    tag: 'Local'
  },
  {
    id: 'c2_p6',
    category: 'gourmet',
    name: 'Crispy Onion BBQ',
    desc: 'Carne premium, queso cheddar, tocino ahumado grueso, aros de cebolla artesanalmente fritos y salsa BBQ de bourbon.',
    price: 13.95,
    img: 'https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?auto=format&fit=crop&w=600&q=80',
    tag: 'Smoky'
  },

  // 3. Hamburguesas de Pollo (id: c3_p1 to c3_p6)
  {
    id: 'c3_p1',
    category: 'pollo',
    name: 'Crispy Chicken',
    desc: 'Pechuga de pollo marinada en buttermilk y super crujiente, ensalada de col (coleslaw), pepinillos dulces y mayonesa picante.',
    price: 9.90,
    img: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=600&q=80',
    tag: 'Más Vendida'
  },
  {
    id: 'c3_p2',
    category: 'pollo',
    name: 'Chicken Grill Lite',
    desc: 'Pechuga de pollo a la plancha con hierbas aromáticas, aguacate fresco, lechuga romana, tomate y aliño de yogur.',
    price: 9.50,
    img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
    tag: 'Fit'
  },
  {
    id: 'c3_p3',
    category: 'pollo',
    name: 'Honey Mustard Chicken',
    desc: 'Pechuga de pollo súper crispy, aderezo suave de mostaza y miel artesanal, queso suizo fundido y lechuga fresca.',
    price: 10.50,
    img: 'https://images.unsplash.com/photo-1615228939096-9ead6c74008e?auto=format&fit=crop&w=600&q=80',
    tag: 'Clásica Pollo'
  },
  {
    id: 'c3_p4',
    category: 'pollo',
    name: 'Chicken Teriyaki',
    desc: 'Filete de pollo a la plancha glaseado con salsa teriyaki, rodaja de piña asada y espolvoreado de sésamo tostado.',
    price: 10.90,
    img: 'https://images.unsplash.com/photo-1513185158878-8d8c2a2a3e3e?auto=format&fit=crop&w=600&q=80',
    tag: 'Tropical'
  },
  {
    id: 'c3_p5',
    category: 'pollo',
    name: 'Buffalo Spicy Chicken',
    desc: 'Pechuga de pollo frita y rebozada en nuestra ardiente salsa buffalo, aderezo ranch de queso azul y cebolla roja.',
    price: 11.20,
    img: 'https://images.unsplash.com/photo-1598182126888-9a6ffc74a447?auto=format&fit=crop&w=600&q=80',
    tag: 'Picante'
  },
  {
    id: 'c3_p6',
    category: 'pollo',
    name: 'Chicken Club Burger',
    desc: 'Pollo crujiente, bacon ahumado crujiente, lechuga, rodajas de tomate, queso suizo fundido y mayonesa ranchera.',
    price: 11.80,
    img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80',
    tag: 'Club'
  },

  // 4. Hamburguesas Veganas y Vegetarianas (id: c4_p1 to c4_p6)
  {
    id: 'c4_p1',
    category: 'veganas',
    name: 'Beyond Classic',
    desc: 'Delicioso medallón de Beyond Meat® (100% origen vegetal), queso cheddar vegano, lechuga, tomate y mayonesa vegana en pan sin huevo.',
    price: 12.90,
    img: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=600&q=80',
    tag: 'Vegana'
  },
  {
    id: 'c4_p2',
    category: 'veganas',
    name: 'Lentejas Power',
    desc: 'Hamburguesa artesanal de lentejas y quinoa rica en proteína, aguacate laminado, hojas de espinaca baby y salsa tahini ligera.',
    price: 9.90,
    img: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&w=600&q=80',
    tag: 'Saludable'
  },
  {
    id: 'c4_p3',
    category: 'veganas',
    name: 'Portobello Caprese',
    desc: 'Sombrero de champiñón portobello gigante a la parrilla, relleno de mozzarella derretida, pesto de albahaca fresca y tomates secos.',
    price: 11.50,
    img: 'https://images.unsplash.com/photo-1508737027454-e6454ef45afd?auto=format&fit=crop&w=600&q=80',
    tag: 'Vegetariana'
  },
  {
    id: 'c4_p4',
    category: 'veganas',
    name: 'Garbanzo & Curry',
    desc: 'Medallón especiado de garbanzo con curry indio suave, chutney dulce de mango, hojas de cilantro fresco y cebolla morada.',
    price: 9.50,
    img: 'https://images.unsplash.com/photo-1547584370-2cc98b8b8dc8?auto=format&fit=crop&w=600&q=80',
    tag: 'Fusión'
  },
  {
    id: 'c4_p5',
    category: 'veganas',
    name: 'Crispy Tofu Burger',
    desc: 'Tofu firme marinado en soja y jengibre, rebozado en panko crujiente, verduras encurtidas orientales y glaseado dulce hoisin.',
    price: 10.20,
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    tag: 'Crunchy Veg'
  },
  {
    id: 'c4_p6',
    category: 'veganas',
    name: 'Falafel Burger',
    desc: 'Medallón de falafel casero con perejil y comino, hummus de garbanzo, rodajas de pepino, salsa tzatziki y rúcula.',
    price: 10.80,
    img: 'https://images.unsplash.com/photo-1547058886-af3b31a9aa7d?auto=format&fit=crop&w=600&q=80',
    tag: 'Árabe'
  },

  // 5. Acompañamientos (Sides) (id: c5_p1 to c5_p6)
  {
    id: 'c5_p1',
    category: 'acompañamientos',
    name: 'Papas Fritas Clásicas',
    desc: 'Nuestras papas fritas cortadas a mano, doble cocción para quedar crujientes por fuera y suaves por dentro, con sal marina.',
    price: 3.90,
    img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80',
    tag: 'Básico'
  },
  {
    id: 'c5_p2',
    category: 'acompañamientos',
    name: 'Rústicas Trufadas',
    desc: 'Papas gajo rústicas con piel, rociadas con aceite de trufa blanca de alba y espolvoreadas con queso parmesano reggiano de 24 meses.',
    price: 5.90,
    img: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80',
    tag: 'Gourmet Side'
  },
  {
    id: 'c5_p3',
    category: 'acompañamientos',
    name: 'Papas con Queso y Bacon',
    desc: 'Ración generosa de papas fritas bañadas en una cremosa salsa caliente de queso cheddar fundido y espolvoreadas con tocino picado crocante.',
    price: 6.50,
    img: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=600&q=80',
    tag: 'Favorito'
  },
  {
    id: 'c5_p4',
    category: 'acompañamientos',
    name: 'Aros de Cebolla',
    desc: 'Cebolla dulce cortada gruesa, rebozada en tempura crujiente de cerveza artesanal negra, acompañados de salsa BBQ ahumada.',
    price: 4.80,
    img: 'https://images.unsplash.com/photo-1639024471283-2bc7b3c6a267?auto=format&fit=crop&w=600&q=80',
    tag: 'Crujientes'
  },
  {
    id: 'c5_p5',
    category: 'acompañamientos',
    name: 'Tequeños de Queso',
    desc: 'Cinco bastoncitos de masa de harina de trigo fritos rellenos de queso blanco llanero hilado, servidos con tártara de ajo.',
    price: 5.50,
    img: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=600&q=80',
    tag: 'Compartir'
  },
  {
    id: 'c5_p6',
    category: 'acompañamientos',
    name: 'Sweet Potato Fries',
    desc: 'Bastoncitos fritos de camote dulce crujiente, sazonados con una pizca de pimentón ahumado y servidos con dip de salsa sweet chili.',
    price: 4.90,
    img: 'https://images.unsplash.com/photo-1580976906764-150ebe04c718?auto=format&fit=crop&w=600&q=80',
    tag: 'Alternativa'
  },

  // 6. Bebidas y Postres (id: c6_p1 to c6_p6)
  {
    id: 'c6_p1',
    category: 'bebidas',
    name: 'Milkshake de Oreo',
    desc: 'Malteada densa de helado premium de vainilla y leche entera, triturada con galletas Oreo genuinas, crema batida y chocolate fudge.',
    price: 5.90,
    img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80',
    tag: 'Dulce'
  },
  {
    id: 'c6_p2',
    category: 'bebidas',
    name: 'Milkshake de Nutella',
    desc: 'Batido cremoso de helado de chocolate belga con generosa crema de avellanas Nutella, toppings de avellanas troceadas y cacao en polvo.',
    price: 6.20,
    img: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80',
    tag: 'Para Chocohólicos'
  },
  {
    id: 'c6_p3',
    category: 'bebidas',
    name: 'Limonada Imperial',
    desc: 'Jugo natural de limones frescos recién exprimidos, macerado con hojas de menta del huerto y jengibre rallado, servido granizado.',
    price: 3.50,
    img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
    tag: 'Refrescante'
  },
  {
    id: 'c6_p4',
    category: 'bebidas',
    name: 'Volcán de Chocolate',
    desc: 'Bizcochuelo artesanal de chocolate amargo recién horneado con núcleo fundido líquido, servido tibio con una bola de helado de vainilla.',
    price: 6.90,
    img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    tag: 'Clásico Postre'
  },
  {
    id: 'c6_p5',
    category: 'bebidas',
    name: 'Brownie con Helado',
    desc: 'Brownie denso de chocolate fudge y trozos de nueces tostadas, servido templado con helado de vainilla francesa y salsa caliente de chocolate.',
    price: 5.80,
    img: 'https://images.unsplash.com/photo-1606313564000-07bf8c772c51?auto=format&fit=crop&w=600&q=80',
    tag: 'Tentación'
  },
  {
    id: 'c6_p6',
    category: 'bebidas',
    name: 'Refresco Premium',
    desc: 'Tu elección de refrescos tradicionales (Coca-Cola, Sprite, Fanta) servido helado en su botella icónica de vidrio retro.',
    price: 2.80,
    img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80',
    tag: 'Bebida'
  }
];

// Estado global de la aplicación
let cart = [];

// Cargar carrito del localStorage
function loadCart() {
  const savedCart = localStorage.getItem('burguesia_cart');
  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
    } catch (e) {
      cart = [];
    }
  }
  updateCartUI();
}

// Guardar carrito en localStorage
function saveCart() {
  localStorage.setItem('burguesia_cart', JSON.stringify(cart));
  updateCartUI();
}

// Actualizar la interfaz del carrito en todas las páginas
function updateCartUI() {
  // 1. Actualizar el contador del botón del carrito en el header
  const cartBadges = document.querySelectorAll('.cart-count');
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  cartBadges.forEach(badge => {
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'flex' : 'none';
  });

  // 2. Renderizar productos dentro del sidebar del carrito
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartTotalValue = document.getElementById('cart-total-value');
  
  if (!cartItemsContainer || !cartTotalValue) return;

  cartItemsContainer.innerHTML = '';
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty-msg">
        <p>Tu carrito está vacío.</p>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 8px;">¡Agrega algunas de nuestras delicias para comenzar!</p>
      </div>
    `;
    cartTotalValue.textContent = 'S/. 0.00';
    return;
  }

  let totalOrderPrice = 0;

  cart.forEach(item => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    if (!product) return;

    const itemTotalPrice = product.price * item.quantity;
    totalOrderPrice += itemTotalPrice;

    const itemHTML = `
      <div class="cart-item" data-id="${item.productId}">
        <img src="${product.img}" alt="${product.name}" class="cart-item-img">
        <div class="cart-item-details">
          <div>
            <h4 class="cart-item-name">${product.name}</h4>
            <div class="cart-item-price">S/. ${product.price.toFixed(2)}</div>
          </div>
          <div class="cart-item-controls">
            <div class="quantity-control">
              <button class="quantity-btn dec-qty-btn" onclick="changeQuantity('${item.productId}', -1)">-</button>
              <span class="quantity-val">${item.quantity}</span>
              <button class="quantity-btn inc-qty-btn" onclick="changeQuantity('${item.productId}', 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart('${item.productId}')">Eliminar</button>
          </div>
        </div>
      </div>
    `;
    cartItemsContainer.innerHTML += itemHTML;
  });

  cartTotalValue.textContent = `S/. ${totalOrderPrice.toFixed(2)}`;
}

// Añadir un producto al carrito
function addToCart(productId) {
  const existingItem = cart.find(item => item.productId === productId);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ productId, quantity: 1 });
  }

  saveCart();
  
  // Abrir automáticamente el sidebar del carrito para dar feedback inmediato al usuario
  openCartSidebar();
}

// Añadir múltiples unidades de un producto al carrito
function addToCartMultiple(productId, qty) {
  const existingItem = cart.find(item => item.productId === productId);
  
  if (existingItem) {
    existingItem.quantity += qty;
  } else {
    cart.push({ productId, quantity: qty });
  }
  saveCart();
}

// Añadir un combo predefinido al carrito
window.addComboToCart = function(comboType) {
  if (comboType === 'pareja') {
    // 2x Doble Smash Bacon (c1_p2) + 1x Papas Fritas Clásicas (c5_p1)
    addToCartMultiple('c1_p2', 2);
    addToCartMultiple('c5_p1', 1);
  } else if (comboType === 'dosporuno') {
    // 2x Sencilla con Queso (c1_p1)
    addToCartMultiple('c1_p1', 2);
  } else if (comboType === 'gourmet') {
    // 1x La Trufada (c2_p1) + 1x Rústicas Trufadas (c5_p2) + 1x Limonada Imperial (c6_p3)
    addToCartMultiple('c2_p1', 1);
    addToCartMultiple('c5_p2', 1);
    addToCartMultiple('c6_p3', 1);
  } else if (comboType === 'familiar') {
    // 2x Bacon Jam Monster (c2_p3) + 2x Sencilla con Queso (c1_p1) + 2x Papas con Queso y Bacon (c5_p3) + 2x Refresco Premium (c6_p6)
    addToCartMultiple('c2_p3', 2);
    addToCartMultiple('c1_p1', 2);
    addToCartMultiple('c5_p3', 2);
    addToCartMultiple('c6_p6', 2);
  } else if (comboType === 'single') {
    // 1x La Retro Burger (c1_p5) + 1x Papas Fritas Clásicas (c5_p1) + 1x Refresco Premium (c6_p6)
    addToCartMultiple('c1_p5', 1);
    addToCartMultiple('c5_p1', 1);
    addToCartMultiple('c6_p6', 1);
  } else if (comboType === 'veggieduo') {
    // 2x Beyond Classic (c4_p1) + 1x Sweet Potato Fries (c5_p6)
    addToCartMultiple('c4_p1', 2);
    addToCartMultiple('c5_p6', 1);
  }
  openCartSidebar();
};

// Cambiar la cantidad de un producto (+1 o -1)
window.changeQuantity = function(productId, delta) {
  const item = cart.find(item => item.productId === productId);
  if (!item) return;

  item.quantity += delta;
  
  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
  }
};

// Eliminar un producto del carrito
window.removeFromCart = function(productId) {
  cart = cart.filter(item => item.productId !== productId);
  saveCart();
};

// Abrir el carrito
function openCartSidebar() {
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('cart-overlay');
  if (sidebar && overlay) {
    sidebar.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden'; // Evitar scroll del fondo
  }
}

// Cerrar el carrito
function closeCartSidebar() {
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('cart-overlay');
  if (sidebar && overlay) {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = 'auto'; // Habilitar scroll de nuevo
  }
}

// Inyectar el modal de pagos dinámicamente si no existe
function ensurePaymentModal() {
  if (document.getElementById('payment-modal-overlay')) return;

  const modalHTML = `
    <div class="payment-overlay" id="payment-modal-overlay">
      <div class="payment-modal">
        <button class="payment-close-btn" id="payment-modal-close" aria-label="Cerrar pasarela">&times;</button>
        
        <div id="payment-main-content">
          <div class="payment-header">
            <h3>Pasarela de Pago Seguro</h3>
            <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 4px;">Completa tu compra de forma rápida y segura</p>
          </div>
          
          <div class="payment-summary">
            <div class="payment-summary-row">
              <span>Subtotal del Pedido</span>
              <span id="pay-summary-subtotal">S/. 0.00</span>
            </div>
            <div class="payment-summary-row">
              <span>Costo de Envío</span>
              <span>Gratis</span>
            </div>
            <div class="payment-summary-row">
              <span>Total a Pagar</span>
              <span id="pay-summary-total">S/. 0.00</span>
            </div>
          </div>
          
          <div class="payment-tabs">
            <button class="payment-tab-btn active" data-tab="tarjeta">Tarjeta Crédito/Débito</button>
            <button class="payment-tab-btn" data-tab="yape">Yape / Plin</button>
            <button class="payment-tab-btn" data-tab="efectivo">PagoEfectivo</button>
          </div>
          
          <!-- CONTENIDO TARJETA -->
          <div class="payment-tab-content active" id="tab-tarjeta">
            <div class="card-perspective">
              <div class="credit-card-inner" id="credit-card-widget">
                <!-- Front -->
                <div class="card-front">
                  <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                    <div class="card-chip"></div>
                    <img src="https://img.icons8.com/color/48/000000/visa.png" class="card-logo" id="credit-card-logo" alt="Visa">
                  </div>
                  <div class="card-number-display" id="card-num-display">•••• •••• •••• ••••</div>
                  <div class="card-info-row">
                    <div>
                      <div class="card-holder-label">Titular de la Tarjeta</div>
                      <div class="card-holder-val" id="card-holder-display">TU NOMBRE</div>
                    </div>
                    <div>
                      <div class="card-expires-label">Vence</div>
                      <div class="card-expires-val" id="card-expiry-display">MM/AA</div>
                    </div>
                  </div>
                </div>
                <!-- Back -->
                <div class="card-back">
                  <div class="card-black-strip"></div>
                  <div class="card-signature-area">
                    <div class="card-signature-label">Firma Autorizada / CVV</div>
                    <div class="card-signature-bar">
                      <div class="card-cvv-display" id="card-cvv-display">•••</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <form class="payment-form" id="card-checkout-form">
              <div class="payment-form-group full-width">
                <label class="payment-label" for="card-number">Número de Tarjeta</label>
                <input type="text" class="payment-input" id="card-number" placeholder="4111 2222 3333 4444" maxlength="19" required>
              </div>
              <div class="payment-form-group full-width">
                <label class="payment-label" for="card-name">Nombre en la Tarjeta</label>
                <input type="text" class="payment-input" id="card-name" placeholder="Juan Pérez" required>
              </div>
              <div class="payment-form-group">
                <label class="payment-label" for="card-expiry">Vencimiento</label>
                <input type="text" class="payment-input" id="card-expiry" placeholder="MM/AA" maxlength="5" required>
              </div>
              <div class="payment-form-group">
                <label class="payment-label" for="card-cvv">CVV</label>
                <input type="text" class="payment-input" id="card-cvv" placeholder="123" maxlength="4" required>
              </div>
              <button type="submit" class="btn btn-gold payment-btn" id="pay-submit-btn">Pagar S/. 0.00 Seguro</button>
            </form>
          </div>
          
          <!-- CONTENIDO YAPE/PLIN -->
          <div class="payment-tab-content" id="tab-yape">
            <div class="payment-qr-container">
              <svg class="payment-qr-img" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect width="100" height="100" fill="#fff"/>
                <path d="M10 10h20v5H15v15h-5zM90 10v20h-5V15H70v-5zM10 90v-20h5v15h15v5zM90 90h-20v-5h15v-15h5z" fill="#000"/>
                <rect x="25" y="25" width="15" height="15" fill="#000"/>
                <rect x="60" y="25" width="15" height="15" fill="#000"/>
                <rect x="25" y="60" width="15" height="15" fill="#000"/>
                <path d="M45 25h10v10h-10zM45 45h10v10h-10zM25 45h10v10h-10zM60 45h10v10h-10zM45 60h10v10h-10zM60 60h10v10h-10z" fill="#000"/>
                <circle cx="50" cy="50" r="4" fill="#f5a623"/>
              </svg>
              <div class="payment-qr-instruction">
                Escanea el código QR desde tu app de <strong>Yape</strong> o <strong>Plin</strong> para realizar el pago de tu pedido. Luego pulsa en "Confirmar Pago".
              </div>
              <button class="btn btn-gold" id="confirm-yape-btn" style="width: 100%;">Confirmar Pago Yape / Plin</button>
            </div>
          </div>
          
          <!-- CONTENIDO PAGOEFECTIVO -->
          <div class="payment-tab-content" id="tab-efectivo">
            <div class="payment-pe-container">
              <div style="font-family: var(--font-title); font-size: 0.9rem; font-weight: 700; color: var(--text-secondary); margin-bottom: 8px; text-transform: uppercase; letter-spacing: 1px;">Código de Pago CIP</div>
              <div class="payment-code-box" id="pe-cip-box" title="Copiar código">
                <span id="cip-code-val">38491829</span>
                <svg viewBox="0 0 24 24" fill="currentColor" style="width: 18px; height: 18px;">
                  <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                </svg>
              </div>
              <div class="payment-qr-instruction">
                Paga este código CIP a través de tu banca móvil o agentes autorizados seleccionando <strong>PagoEfectivo</strong>. El pago se procesará de forma automática.
              </div>
              <button class="btn btn-gold" id="confirm-efectivo-btn" style="width: 100%;">Confirmar Pago Efectivo</button>
            </div>
          </div>
        </div>
        
        <!-- LOADER -->
        <div class="payment-loader" id="payment-loader-screen">
          <div class="payment-spinner"></div>
          <div class="payment-loader-text" id="payment-loader-status">Procesando pago seguro...</div>
        </div>
        
        <!-- EXITO -->
        <div class="payment-success" id="payment-success-screen">
          <div class="success-checkmark">✔</div>
          <h4 id="payment-success-title">¡Pedido Recibido!</h4>
          <p id="payment-success-msg">Tu pago ha sido procesado de forma segura y el pedido ya está en camino a la cocina. ¡Buen provecho!</p>
          <button class="btn btn-primary" style="min-width: 150px;" id="payment-success-close-btn">Cerrar</button>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  // Inicializar Event Listeners del Modal
  initPaymentModalListeners();
}

function initPaymentModalListeners() {
  const overlay = document.getElementById('payment-modal-overlay');
  const closeBtn = document.getElementById('payment-modal-close');
  const successCloseBtn = document.getElementById('payment-success-close-btn');

  // Cerrar Modal
  const closeModal = () => {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    
    // Restaurar vistas
    document.getElementById('payment-main-content').style.display = 'block';
    document.getElementById('payment-loader-screen').style.display = 'none';
    document.getElementById('payment-success-screen').style.display = 'none';
    
    // Resetear formulario
    const cardForm = document.getElementById('card-checkout-form');
    if (cardForm) cardForm.reset();
    
    // Resetear widget de tarjeta
    document.getElementById('card-num-display').textContent = '•••• •••• •••• ••••';
    document.getElementById('card-holder-display').textContent = 'TU NOMBRE';
    document.getElementById('card-expiry-display').textContent = 'MM/AA';
    document.getElementById('card-cvv-display').textContent = '•••';
    document.getElementById('credit-card-widget').classList.remove('flipped');
  };

  closeBtn.addEventListener('click', closeModal);
  successCloseBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  // Eventos de Tabuladores (Pestañas)
  const tabs = document.querySelectorAll('.payment-tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const tabName = tab.getAttribute('data-tab');
      document.querySelectorAll('.payment-tab-content').forEach(content => {
        content.classList.remove('active');
      });
      document.getElementById(`tab-${tabName}`).classList.add('active');
    });
  });

  // Copiar código CIP
  const peBox = document.getElementById('pe-cip-box');
  if (peBox) {
    peBox.addEventListener('click', () => {
      const codeText = document.getElementById('cip-code-val').textContent;
      navigator.clipboard.writeText(codeText).then(() => {
        const originalBg = peBox.style.backgroundColor;
        peBox.style.backgroundColor = 'rgba(76, 175, 80, 0.15)';
        setTimeout(() => peBox.style.backgroundColor = originalBg, 1000);
      });
    });
  }

  // --- Lógica del formulario de Tarjeta de Crédito ---
  const cardNumInput = document.getElementById('card-number');
  const cardNameInput = document.getElementById('card-name');
  const cardExpiryInput = document.getElementById('card-expiry');
  const cardCvvInput = document.getElementById('card-cvv');
  
  const cardWidget = document.getElementById('credit-card-widget');
  const cardLogo = document.getElementById('credit-card-logo');

  // Enmascaramiento y formateo de número de tarjeta
  cardNumInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    let formatted = '';
    for (let i = 0; i < value.length; i++) {
      if (i > 0 && i % 4 === 0) formatted += ' ';
      formatted += value[i];
    }
    e.target.value = formatted;
    
    // Actualizar visualizador
    document.getElementById('card-num-display').textContent = formatted || '•••• •••• •••• ••••';
    
    // Detección del emisor (Visa / Mastercard)
    if (value.startsWith('4')) {
      cardLogo.src = 'https://img.icons8.com/color/48/000000/visa.png';
      cardLogo.style.display = 'block';
    } else if (value.startsWith('5')) {
      cardLogo.src = 'https://img.icons8.com/color/48/000000/mastercard.png';
      cardLogo.style.display = 'block';
    } else {
      cardLogo.style.display = 'none';
    }
  });

  // Nombre en tarjeta
  cardNameInput.addEventListener('input', (e) => {
    document.getElementById('card-holder-display').textContent = e.target.value.toUpperCase() || 'TU NOMBRE';
  });

  // Expiración
  cardExpiryInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
    document.getElementById('card-expiry-display').textContent = value || 'MM/AA';
  });

  // CVV y Efecto Flip
  cardCvvInput.addEventListener('focus', () => {
    cardWidget.classList.add('flipped');
  });

  cardCvvInput.addEventListener('blur', () => {
    cardWidget.classList.remove('flipped');
  });

  cardCvvInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    e.target.value = value;
    document.getElementById('card-cvv-display').textContent = '•'.repeat(value.length) || '•••';
  });

  // Submit Tarjeta
  document.getElementById('card-checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    processSimulation('tarjeta');
  });

  // Click Confirmar Yape
  document.getElementById('confirm-yape-btn').addEventListener('click', () => {
    processSimulation('Yape/Plin');
  });

  // Click Confirmar PagoEfectivo
  document.getElementById('confirm-efectivo-btn').addEventListener('click', () => {
    processSimulation('PagoEfectivo');
  });
}

function processSimulation(method) {
  const mainContent = document.getElementById('payment-main-content');
  const loaderScreen = document.getElementById('payment-loader-screen');
  const successScreen = document.getElementById('payment-success-screen');
  const statusText = document.getElementById('payment-loader-status');

  // Ocultar contenido y mostrar loader
  mainContent.style.display = 'none';
  loaderScreen.style.display = 'flex';
  statusText.textContent = 'Validando datos con tu banco...';

  setTimeout(() => {
    statusText.textContent = 'Procesando pago seguro...';
  }, 1000);

  setTimeout(() => {
    // Éxito del pago
    loaderScreen.style.display = 'none';
    successScreen.style.display = 'flex';
    
    // Configurar título y mensaje según método
    const successTitle = document.getElementById('payment-success-title');
    const successMsg = document.getElementById('payment-success-msg');
    
    if (method === 'tarjeta') {
      successTitle.textContent = '¡Pago Aprobado!';
      successMsg.textContent = 'Tu pago con tarjeta ha sido aprobado de manera exitosa. Tu pedido ya está en camino a la cocina. ¡Buen provecho!';
    } else if (method === 'Yape/Plin') {
      successTitle.textContent = '¡Pago Confirmado!';
      successMsg.textContent = 'Tu pago mediante Yape/Plin se ha registrado correctamente. Lo validaremos de inmediato mientras preparamos tu pedido.';
    } else {
      successTitle.textContent = '¡CIP Generado!';
      successMsg.textContent = 'Tu código de PagoEfectivo CIP se ha enviado. Tu pedido entrará en preparación en cuanto registremos tu pago.';
    }

    // Vaciar carrito
    cart = [];
    saveCart();
    
  }, 2200);
}

// Reemplazar la funcionalidad de checkout para abrir la pasarela
function checkout() {
  if (cart.length === 0) return;
  
  // Asegurarnos de que el modal de pagos existe
  ensurePaymentModal();
  
  // Calcular el total actual del pedido
  let totalOrderPrice = 0;
  cart.forEach(item => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    if (product) {
      totalOrderPrice += product.price * item.quantity;
    }
  });

  // Actualizar totales en el modal de pagos
  document.getElementById('pay-summary-subtotal').textContent = `S/. ${totalOrderPrice.toFixed(2)}`;
  document.getElementById('pay-summary-total').textContent = `S/. ${totalOrderPrice.toFixed(2)}`;
  
  const submitBtn = document.getElementById('pay-submit-btn');
  if (submitBtn) {
    submitBtn.textContent = `Pagar S/. ${totalOrderPrice.toFixed(2)} Seguro`;
  }
  
  // Generar código CIP aleatorio cada vez que se abre en PagoEfectivo
  const cipCode = Math.floor(10000000 + Math.random() * 90000000);
  const cipDisplay = document.getElementById('cip-code-val');
  if (cipDisplay) {
    cipDisplay.textContent = cipCode;
  }

  // Cerrar el sidebar del carrito
  closeCartSidebar();

  // Abrir modal de pagos
  const paymentOverlay = document.getElementById('payment-modal-overlay');
  if (paymentOverlay) {
    paymentOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

// ==========================================
// COMPONENTES DE PÁGINAS Y EVENTOS
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  // Cargar e inicializar el carrito
  loadCart();

  // Lógica de Alternar Tema (Modo Claro / Oscuro)
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      const theme = document.body.classList.contains('light-mode') ? 'light' : 'dark';
      localStorage.setItem('burguesia_theme', theme);
    });
  }

  // 1. Eventos del Sidebar del Carrito
  const cartOpenBtns = document.querySelectorAll('.open-cart-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartOverlay = document.getElementById('cart-overlay');
  const checkoutBtn = document.getElementById('checkout-btn');

  cartOpenBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openCartSidebar();
    });
  });

  if (cartCloseBtn) {
    cartCloseBtn.addEventListener('click', closeCartSidebar);
  }
  if (cartOverlay) {
    cartOverlay.addEventListener('click', closeCartSidebar);
  }
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', checkout);
  }

  // 2. Efecto de Scroll en el Header
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 3. Menú Móvil Hamburger Toggle
  const hamburger = document.getElementById('hamburger-menu');
  const navMenu = document.getElementById('nav-menu');
  
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Cerrar menú al hacer clic en un enlace
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  // 4. Inicializar Slider si está en la página de Inicio
  initHeroSlider();

  // 5. Inicializar Catálogo de Productos si está en la página de Categorías
  initCatalog();

  // 6. Inicializar Ofertas (Temporizadores) si está en la página de Ofertas
  initOffers();

  // 7. Inicializar Formulario de Contacto si está en la página de Contacto
  initContactForm();
});

// ==========================================
// PÁGINA INICIO: LÓGICA DEL SLIDER
// ==========================================
function initHeroSlider() {
  const slider = document.getElementById('hero-slider');
  if (!slider) return;

  const slides = slider.querySelectorAll('.slide');
  const indicatorsContainer = slider.querySelector('.slider-indicators');
  const prevBtn = slider.querySelector('.arrow-prev');
  const nextBtn = slider.querySelector('.arrow-next');
  
  let currentSlide = 0;
  let autoPlayInterval;
  const slideDuration = 5000; // 5 segundos

  // Crear indicadores dinámicamente según la cantidad de slides
  indicatorsContainer.innerHTML = '';
  slides.forEach((_, idx) => {
    const indicator = document.createElement('div');
    indicator.className = `indicator ${idx === 0 ? 'active' : ''}`;
    indicator.setAttribute('data-slide', idx);
    indicator.addEventListener('click', () => {
      goToSlide(idx);
      resetAutoPlay();
    });
    indicatorsContainer.appendChild(indicator);
  });

  const indicators = indicatorsContainer.querySelectorAll('.indicator');

  function goToSlide(n) {
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    currentSlide = (n + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoPlay();
    });
  }

  // Soporte para teclado (flechas de dirección)
  document.addEventListener('keydown', (e) => {
    // Solo si el slider está visible en el viewport
    const rect = slider.getBoundingClientRect();
    const isVisible = (rect.top >= 0 && rect.bottom <= window.innerHeight);
    if (!isVisible) return;

    if (e.key === 'ArrowLeft') {
      prevSlide();
      resetAutoPlay();
    } else if (e.key === 'ArrowRight') {
      nextSlide();
      resetAutoPlay();
    }
  });

  function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, slideDuration);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
  }

  // Iniciar auto-play
  startAutoPlay();
}

// ==========================================
// PÁGINA CATEGORÍAS: FILTRADO Y BÚSQUEDA
// ==========================================
function initCatalog() {
  const productsGrid = document.getElementById('products-grid');
  if (!productsGrid) return;

  const searchInput = document.getElementById('search-products');
  const tabButtons = document.querySelectorAll('.tab-btn');
  
  let currentCategory = 'todos';
  let searchQuery = '';

  // Función para filtrar y renderizar las tarjetas de productos
  function renderCatalog() {
    productsGrid.innerHTML = '';
    
    // Filtrar productos
    const filteredProducts = PRODUCTS.filter(product => {
      const matchesCategory = currentCategory === 'todos' || product.category === currentCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.desc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (filteredProducts.length === 0) {
      productsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-secondary);">
          <svg style="width: 48px; height: 48px; fill: var(--text-muted); margin-bottom: 16px;" viewBox="0 0 24 24">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <h4>No se encontraron productos</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px;">Intenta cambiar los términos de búsqueda o categoría.</p>
        </div>
      `;
      return;
    }

    filteredProducts.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-img-wrapper">
          <img src="${product.img}" alt="${product.name}" class="product-img" loading="lazy">
          <span class="badge badge-gold product-tag">${product.tag}</span>
        </div>
        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-desc">${product.desc}</p>
          <div class="product-footer">
            <span class="product-price">S/. ${product.price.toFixed(2)}</span>
            <button class="add-to-cart-btn" onclick="addToCart('${product.id}')" title="Añadir al carrito">
              <svg viewBox="0 0 24 24">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
              </svg>
            </button>
          </div>
        </div>
      `;
      productsGrid.appendChild(card);
    });
  }

  // Botón para limpiar búsqueda
  const clearSearchBtn = document.getElementById('clear-search');

  // Escuchar entrada del buscador
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      if (clearSearchBtn) {
        clearSearchBtn.style.display = searchQuery.trim() !== '' ? 'flex' : 'none';
      }
      renderCatalog();
    });
  }

  // Escuchar clic en botón de limpiar búsqueda
  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      clearSearchBtn.style.display = 'none';
      searchInput.focus();
      renderCatalog();
    });
  }

  // Escuchar clic en los botones de pestañas
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-category');
      renderCatalog();
    });
  });

  // Cargar catalog de inicio si la URL contiene un hash para categoria
  const hash = window.location.hash.replace('#', '');
  if (hash) {
    const targetTab = Array.from(tabButtons).find(btn => btn.getAttribute('data-category') === hash);
    if (targetTab) {
      tabButtons.forEach(b => b.classList.remove('active'));
      targetTab.classList.add('active');
      currentCategory = hash;
    }
  }

  // Primera renderización
  renderCatalog();
}

// ==========================================
// PÁGINA OFERTAS: CUENTA REGRESIVA
// ==========================================
function initOffers() {
  const countdowns = document.querySelectorAll('.countdown-box');
  if (countdowns.length === 0) return;

  // Establecer hora final para hoy a la medianoche (simulación)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);

  function updateCountdowns() {
    const now = new Date().getTime();
    const diff = tomorrow.getTime() - now;

    if (diff <= 0) {
      countdowns.forEach(box => {
        box.innerHTML = `<span style="font-weight:700; color:var(--color-gold);">¡OFERTA RENOVADA!</span>`;
      });
      return;
    }

    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    countdowns.forEach(box => {
      const hNum = box.querySelector('.h-num');
      const mNum = box.querySelector('.m-num');
      const sNum = box.querySelector('.s-num');
      
      if (hNum && mNum && sNum) {
        hNum.textContent = hours.toString().padStart(2, '0');
        mNum.textContent = minutes.toString().padStart(2, '0');
        sNum.textContent = seconds.toString().padStart(2, '0');
      }
    });
  }

  // Actualizar inmediatamente y luego cada segundo
  updateCountdowns();
  setInterval(updateCountdowns, 1000);

  // Agregar eventos "Añadir al carrito" en Ofertas
  const offerAddBtns = document.querySelectorAll('.offer-add-btn');
  offerAddBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const productId = btn.getAttribute('data-id');
      if (productId) {
        addToCart(productId);
      }
    });
  });
}

// ==========================================
// PÁGINA CONTACTO: FORMULARIO DE ENVÍO
// ==========================================
function initContactForm() {
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-success-msg');
  
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simular validación y envío exitoso
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const msgInput = document.getElementById('form-message');

    if (!nameInput.value || !emailInput.value || !msgInput.value) {
      alert('Por favor, completa todos los campos obligatorios.');
      return;
    }

    // Efecto de carga del botón
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Enviando...';
    submitBtn.disabled = true;

    setTimeout(() => {
      // Mostrar mensaje de éxito
      if (successMsg) {
        successMsg.style.display = 'block';
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      // Reiniciar formulario
      form.reset();
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;

      // Ocultar mensaje de éxito tras 6 segundos
      setTimeout(() => {
        if (successMsg) successMsg.style.display = 'none';
      }, 6000);

    }, 1500);
  });
}
