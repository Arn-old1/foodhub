let cart = [];
const ord_ders = [];
const ord_cart = document.querySelector(".cart");
const cartEmpty = document.querySelector("#cartEmpty");
const cartSummary = document.querySelector("#cartSummary");
const checkoutBtn = document.querySelector(".cart__checkout");
const checkoutSection = document.querySelector("#checkout");
const closeCheck_btn = document.querySelector(".checkout__close");
const checkout = document.querySelector("#checkoutForm");
const buttons = document.querySelectorAll(".btn");
const order = document.querySelector("#orderCount");
const order_button = document.querySelectorAll(".ord_btn");
let menu = document.querySelector(".menu__cards");
const cartList = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");
const inputtext = document.querySelector("#searchInput");
const orders = document.querySelector(".order_btn");
const close_btn = document.querySelector(".cart__close");
const cart_over = document.querySelector(".cart-overlay");
const browser = document.querySelector(".cart__browse");
const allbtn = document.querySelector(".allbtn");

const products = [
  {
    id: 1,
    name: "Margherita Pizza",
    price: 15.99,
    category: "Main Course",
    image: "images/pix.jpg",
    description:
      "Classic Italian pizza with fresh mozzarella,basil and tomato sauce",
    popular: true,
  },
  {
    id: 2,
    name: "Mango Smoothie",
    price: 5.99,
    category: "Beverages",
    image: "images/mango2.jpg",
    description: "Fresh mango blended with yogurt and honey",
    popular: false,
  },
  {
    id: 3,
    name: "Grilled Salmon",
    price: 24.99,
    category: " Main Course",
    image: "images/salmon.jpg",
    description:
      "Fresh Atlantic salmon with Lemon butter sauce and seasonal vegatables",
    popular: false,
  },
  {
    id: 4,
    name: "Bruschetta",
    price: 7.99,
    category: "Appetizers",
    image: "images/bread.jpg",
    description: "Toasted bread topped with fresh tomatoes,garlic and basil",
    popular: true,
  },
  {
    id: 5,
    name: "Caesar Salad",
    price: 9.99,
    category: "Appetizers",
    image: "images/salad.jpg",
    description:
      "Crispy romaine lettuce, parmesan cheese,croutons and Caesar dressing",
    popular: false,
  },
  {
    id: 6,
    name: "Beef Burger",
    price: 16.99,
    image: "images/buger.jpg",
    category: "Main Course",
    description:
      "Juicy beef patty with lettuce, tomato,cheese and special sauce",
    popular: true,
  },
  {
    id: 7,
    name: "Chocolate Lava cake",
    price: 18.99,
    category: "Desserts",
    image: "images/lava.jpg",
    description:
      "Warm chocolate cake with a gooey center,served with vanilla ice cream ",
    popular: true,
  },
  {
    id: 8,
    name: "Thai Green curry",
    price: 18.99,
    category: "Main Course",
    image: "images/thia.jpg",
    description: "Spicy coconut curry with vegetables and jasmine rice",
    popular: false,
  },
  {
    id: 9,
    name: "Crispy Chicken Wings",
    price: 11.99,
    category: "Appetizers",
    image: "images/wings.jpg",
    description: "Golden crispy wings served with a spicy dipping sauce",
    popular: true,
  },
  {
    id: 10,
    name: "Loaded Nachos",
    price: 9.99,
    category: "Appetizers",
    image: "images/nachos.jpg",
    description:
      "Tortilla chips topped with melted cheese, jalapenos and salsa",
    popular: false,
  },
  {
    id: 11,
    name: "Strawberry Cheesecake",
    price: 7.99,
    category: "Desserts",
    image: "images/cheesecake.jpg",
    description: "Creamy cheesecake topped with fresh strawberry sauce",
    popular: true,
  },
  {
    id: 12,
    name: "Chocolate Churros",
    price: 6.99,
    category: "Desserts",
    image: "images/churro.jpg",
    description: "Fresh churros coated in cinnamon sugar with chocolate dip",
    popular: false,
  },
  {
    id: 13,
    name: "Grilled Chicken Special",
    price: 21.99,
    category: "Specials",
    image: "images/chiecken.jpg",
    description:
      "Grilled chicken served with seasoned rice and fresh vegetables",
    popular: true,
  },
  {
    id: 14,
    name: "Chef's Steak Special",
    price: 27.99,
    category: "Specials",
    image: "images/steak.jpg",
    description:
      "Tender grilled steak served with mashed potatoes and vegetables",
    popular: true,
  },
  {
    id: 15,
    name: "Strawberry Banana Smoothie",
    price: 6.99,
    category: "Beverages",
    image: "images/strawberry.jpg",
    description: "Fresh strawberries and bananas blended with creamy yogurt",
    popular: true,
  },
  {
    id: 16,
    name: "Lemon Mint Cooler",
    price: 4.99,
    category: "Beverages",
    image: "images/lemon-mint.jpg",
    description: "Refreshing lemon juice mixed with fresh mint and ice",
    popular: false,
  },
  {
    id: 17,
    name: "Iced Caramel Latte",
    price: 5.99,
    category: "Beverages",
    image: "images/iced.jpg",
    description: "Chilled espresso blended with milk and sweet caramel",
    popular: true,
  },
  {
    id: 18,
    name: "Fresh Watermelon Juice",
    price: 4.5,
    category: "Beverages",
    image: "images/watermelon.jpg",
    description: "Freshly blended watermelon juice served chilled",
    popular: false,
  },
  {
    id: 19,
    name: "Chocolate Milkshake",
    price: 6.5,
    category: "Beverages",
    image: "images/milk.jpg",
    description: "Rich chocolate ice cream blended with chilled milk",
    popular: true,
  },
  {
    id: 20,
    name: "Fresh Orange Juice",
    price: 4.99,
    category: "Beverages",
    image: "images/orange.jpg",
    description: "Freshly squeezed oranges served over ice",
    popular: false,
  },
];

function displayProducts(productList) {
  menu.innerHTML = productList
    .map(
      (product) => `<div class="card"> <img src="${product.image}">
    <p class="card__name">${product.name}</p>
    <p class="card_price">$${product.price.toFixed(2)}</p>
    <span class="tag__name">${product.popular ? "Popular" : ""}</span>
    <p class="details">${product.description}</p>
    <button class="card__button" data-id="${product.id}">Add to Cart </button>
</div>

  `
    )
    .join("");
}
displayProducts(products);

buttons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();

    buttons.forEach((btn) => btn.classList.remove("menu_active"));

    button.classList.add("menu_active");

    let selectedCategory = button.textContent.trim();

    let filteredProducts;

    if (selectedCategory === "All") {
      filteredProducts = products;
    } else {
      filteredProducts = products.filter(
        (product) => product.category === selectedCategory
      );
    }
    displayProducts(filteredProducts);
  });
});

inputtext.addEventListener("input", (event) => {
  const text = event.target.value.toLowerCase().trim();

  const filteredProducts = products.filter((product) => {
    return [
      product.name.toLocaleLowerCase(),
      product.category.toLocaleLowerCase(),
      product.price.toString(),
    ].some((data) => data.includes(text));
  });

  if (filteredProducts.length === 0) {
    menu.innerHTML = `<p class="filtered_p"> No Products Avaliable !</p>`;
    return;
  }
  displayProducts(filteredProducts);
});

order_button.forEach((button) => {
  button.addEventListener("click", () => {
    order_button.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
  });
});

menu.addEventListener("click", (event) => {
  const button = event.target.closest(".card__button");
  button.textContent = "Added";
  if (!button) return;

  let clickedId = +button.dataset.id;

  let matched = products.find((product) => product.id === clickedId);
  if (!matched) return;

  let newobj = {
    name: matched.name,
    price: matched.price,
    id: matched.id,
    quantity: 1,
    image: matched.image,
  };

  const selectedProduct = cart.find((item) => item.id === clickedId);

  if (selectedProduct) {
    selectedProduct.quantity += 1;
  } else {
    cart.push(newobj);
  }
  renderCart();
});

function removeFromCart(id) {
  let idProduct = +id;
  const removed = cart.filter((item) => item.id !== idProduct);
  cart = removed;
  renderCart();
}

function renderCart() {
  cartList.innerHTML = "";

  cart.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
    <img class="cart__img" src="${item.image}"/>
    <span class="cart__name"> ${
      item.name
    }</span> ⎼ <span class="cart__price">${item.price.toFixed(
      2
    )}</span> <div class="cart__quatity"> 
    <button class="decrease-btn" data-id="${item.id}">-</button>
       <span class="cart__quanity">${item.quantity}</span>
    <button class="increase-btn" data-id="${item.id}">+</button>
    </div>
     <button class="removebtn" onclick="removeFromCart('${
       item.id
     }')"><ion-icon class="cot" name="trash-outline"></ion-icon></button>
  `;

    cartList.appendChild(li);

    if (cart.length === 0) {
      cartEmpty.classList.add("hidden");
      cartSummary.classList.remove("hidden");
    } else {
      cartEmpty.classList.add("hidden");
      cartSummary.classList.remove("hidden");
    }
  });
  const subtotal = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);
  cartTotal.textContent = subtotal.toFixed(2);

  const cartitems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector("#orderCount").textContent = cartitems;
}
renderCart();

cartList.addEventListener("click", (event) => {
  event.preventDefault();
  const button = event.target.closest(".decrease-btn, .increase-btn");

  const click = +button.dataset.id;

  const matchingI = cart.find((item) => item.id === click);

  if (button.classList.contains("increase-btn")) {
    matchingI.quantity += 1;
  } else if (button.classList.contains("decrease-btn")) {
    matchingI.quantity -= 1;
    if (matchingI.quantity <= 0) {
      cart = cart.filter((product) => product.id !== click);
    }
  }
  renderCart();
});

orders.addEventListener("click", (event) => {
  event.preventDefault();
  ord_cart.classList.add("open");
  cart_over.classList.add("show");
});

close_btn.addEventListener("click", (event) => {
  event.preventDefault();
  cart_over.classList.remove("show");
  ord_cart.classList.remove("open");
});
browser.addEventListener("click", (event) => {
  event.preventDefault();
  ord_cart.classList.remove("open");
  cart_over.classList.remove("show");
});

const clear = document.querySelector(".cart__clear");
clear.addEventListener("click", (event) => {
  cart.length = 0;
  renderCart();
});

const address = document.querySelector("#deliveryAddress");
const customerPlace = document.querySelector("#customerAddress");
const customerName = document.querySelector("#customerName");
const customerPhone = document.querySelector("#customerPhone");
const orderNotes = document.querySelector("#orderNotes");

const radio = document.querySelectorAll('input[name="orderType"]:checked');

radio.forEach((button) => {
  button.addEventListener("change", (event) => {
    event.preventDefault();
    if (button.value === "delivery") {
      address.classList.remove("hidden");
      customerPlace.required = true;
    } else if (button.value === "pickup") {
      address.classList.add("hidden");
      customerPlace.required = false;
    }
  });
});

checkout.addEventListener("submit", (event) => {
  event.preventDefault();
  const place = customerPlace.value;
  const name = customerName.value;
  const phone = customerPhone.value;
  const note = orderNotes.value;
  const orderType = document.querySelector(
    'input[name="orderType"]:checked'
  ).value;
  const subtotal = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);
  const copy = [...cart];

  const customerDetails = {
    name: name,
    phone: phone,
    note: note,
    address: place,
    orderType,
  };
  const order = {
    customer: customerDetails,
    items: copy,
    total: subtotal,
  };
  ord_ders.push(order);
  alert(
    "Your order  has been placed successfully! Thank you for choosing Papaz Spot"
  );
  cart.length = 0;
  renderCart();
  checkout.reset();
  address.classList.add("hidden");
  customerPlace.required = false;
});

checkoutBtn.addEventListener("click", (event) => {
  event.preventDefault();
  ord_cart.classList.remove("open");
  cart_over.classList.add("show");
  checkoutSection.classList.remove("hidden");
});
closeCheck_btn.addEventListener("click", (event) => {
  event.preventDefault();
  checkoutSection.classList.add("hidden");
  cart_over.classList.remove("show");
});
