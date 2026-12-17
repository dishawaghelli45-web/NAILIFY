
/* =========================================
   NAILIFY - COMPLETE UPDATED JAVASCRIPT
========================================= */


/* =========================================
   1. PRODUCT DATA
========================================= */

const products = [

    {
        id: 1,
        name: "Nude Elegance",
        price: 2000,
        category: "nude",
        shape: "Almond",
        length: "Medium",
        image: "https://www.s-chics.com/cdn/shop/files/cafe_nude_scenbild.jpg?v=1765403612&width=1090",
        description: "Elegant nude press-on nails for a timeless and classy look."
    },

    {
        id: 2,
        name: "Classic French",
        price: 2200,
        category: "french",
        shape: "Almond",
        length: "Medium",
        image: "https://redaspenlove.com/cdn/shop/files/2_c3b42533-fc0d-4170-bac2-4c4c3b702d69.png?v=1768848209",
        description: "Beautiful French tips that bring a clean and elegant finish."
    },

    {
        id: 3,
        name: "Ganache Brown",
        price: 2400,
        category: "brown",
        shape: "Almond",
        length: "Medium",
        image: "https://www.nailreformation.com/cdn/shop/files/OnHand-5_129f18dd-f0b5-40e3-867f-6a1f2c6650f0.jpg?v=1757655144",
        description: "Rich chocolate brown nails for a sophisticated style."
    },

    {
        id: 4,
        name: "Pink Glazed",
        price: 2100,
        category: "pink",
        shape: "Almond",
        length: "Medium",
        image: "https://chixxie.bg/cdn/shop/files/Pink_Glazed1.webp?v=1760730936&width=800",
        description: "Soft pink glazed nails with a beautiful glossy finish."
    },

    {
        id: 5,
        name: "Caramel Nude",
        price: 2300,
        category: "nude",
        shape: "Coffin",
        length: "Medium",
        image: "https://outclawed.com/cdn/shop/products/tan-nude-1-SR.jpg?v=1639638991",
        description: "Warm caramel tones for a minimal and polished look."
    },

    {
        id: 6,
        name: "Brown French",
        price: 2500,
        category: "brown",
        shape: "Square",
        length: "Medium",
        image: "https://i.etsystatic.com/23461252/r/il/bbf9a8/4307982391/il_1080xN.4307982391_dkxf.jpg",
        description: "A modern square French manicure with a soft brown finish."
    },

    {
        id: 7,
        name: "Cocoa Glow",
        price: 2400,
        category: "brown",
        shape: "Square",
        length: "Medium",
        image: "https://www.shadepax.com/cdn/shop/files/brown_press_on_nails.jpg?v=1776893894&width=1536",
        description: "Glossy cocoa brown nails for everyday elegance."
    },

    {
        id: 8,
        name: "Bridal French",
        price: 2800,
        category: "french",
        shape: "Almond",
        length: "Medium",
        image: "https://i.etsystatic.com/64552243/r/il/ce3dc1/7751128847/il_fullxfull.7751128847_scem.jpg",
        description: "A delicate French design for special occasions."
    },

    {
        id: 9,
        name: "Beige Coffin",
        price: 2300,
        category: "nude",
        shape: "Coffin",
        length: "Medium",
        image: "https://www.rainyroses.com/cdn/shop/files/CS-97.jpg?v=1712542681",
        description: "Chic beige nails with a modern coffin shape."
    },

    {
        id: 10,
        name: "Tan Nude",
        price: 2200,
        category: "nude",
        shape: "Coffin",
        length: "Medium",
        image: "https://outclawed.com/cdn/shop/products/tan-nude-1-SR.jpg?v=1639638991",
        description: "Natural tan nude nails for a simple, refined look."
    },

    {
        id: 11,
        name: "Dark Chocolate",
        price: 2600,
        category: "dark",
        shape: "Coffin",
        length: "Medium",
        image: "https://chaunlegendnails.com/cdn/shop/files/LGND-139.jpg?v=1738110581&width=1920",
        description: "Deep chocolate nails with a bold, luxurious finish."
    },

    {
        id: 12,
        name: "French Classic",
        price: 2200,
        category: "french",
        shape: "Square",
        length: "Medium",
        image: "https://redaspenlove.com/cdn/shop/files/nevaya.png?v=1772562021",
        description: "A timeless French design for every occasion."
    },

    {
        id: 13,
        name: "Trench Coat",
        price: 2500,
        category: "nude",
        shape: "Almond",
        length: "Medium",
        image: "https://www.nailreformation.com/cdn/shop/files/IMG_7981.jpg?v=1767928838",
        description: "A warm neutral nail design with a luxury feel."
    },

    {
        id: 14,
        name: "Nude Ombre",
        price: 2700,
        category: "pink",
        shape: "Almond",
        length: "Medium",
        image: "https://pressingnails.com/cdn/shop/files/Ombre_Almond_Pressing_Nails_3.jpg?v=1772582369&width=2268",
        description: "A soft ombre blend for a graceful finish."
    },

    {
        id: 15,
        name: "Round French",
        price: 2100,
        category: "french",
        shape: "Round",
        length: "Medium",
        image: "https://gushbeauty.com/cdn/shop/files/31_3d3df977-9556-4f8f-8525-885b8686ec59.png?v=1749644571&width=2048",
        description: "Soft rounded nails with a delicate French tip."
    },

    {
        id: 16,
        name: "Neutral Beige",
        price: 2300,
        category: "nude",
        shape: "Almond",
        length: "Medium",
        image: "https://helloloveinc.com/cdn/shop/files/Neutral_Beige_Stick_On_Almond_Nail_BMI-A.jpg?v=1740681203&width=1445",
        description: "Beautiful neutral beige nails for a minimal look."
    },

    {
        id: 17,
        name: "Milky White",
        price: 2400,
        category: "pink",
        shape: "Round",
        length: "Medium",
        image: "https://oliveandjune.com/cdn/shop/files/2_2_800x.png?v=1714503413",
        description: "Milky white nails with a soft and clean appearance."
    },

    {
        id: 18,
        name: "Burgundy Charm",
        price: 2600,
        category: "dark",
        shape: "Almond",
        length: "Medium",
        image: "https://naylue.com/assets/web/gd-01-930183047290-g1.webp",
        description: "A deep burgundy wine shade for a statement look."
    }

];


/* =========================================
   2. CART STORAGE
========================================= */

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("nailifyCart")) || [];
} catch (error) {
    cart = [];
}

function saveCart() {
    localStorage.setItem("nailifyCart", JSON.stringify(cart));
}

function formatPrice(price) {
    return "Rs. " + Number(price).toLocaleString("en-PK");
}


/* =========================================
   3. PRODUCT CARD DESIGN
========================================= */

function createProductCard(product) {

    return `
        <div class="product-card">

            <a href="product.html?id=${product.id}">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >
            </a>

            <div class="product-info">

                <a href="product.html?id=${product.id}">
                    <h3>${product.name}</h3>
                </a>

                <p>${product.shape} | ${product.length}</p>

                <div class="product-price">
                    ${formatPrice(product.price)}
                </div>

                <a href="product.html?id=${product.id}" class="btn">
                    View Product
                </a>

            </div>
        </div>
    `;
}


/* =========================================
   4. HOME PAGE PRODUCTS
========================================= */

const homeProducts = document.getElementById("homeProducts");

if (homeProducts) {

    homeProducts.innerHTML = products
        .slice(0, 4)
        .map(createProductCard)
        .join("");

}


/* =========================================
   5. SHOP PAGE PRODUCTS
========================================= */

const shopProducts = document.getElementById("shopProducts");
const productSearch = document.getElementById("productSearch");

let selectedCategory = "all";

function displayShopProducts() {

    if (!shopProducts) return;

    let filteredProducts = products.filter(product => {

        const categoryMatch =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        const searchText = productSearch
            ? productSearch.value.toLowerCase().trim()
            : "";

        const searchMatch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText) ||
            product.shape.toLowerCase().includes(searchText);

        return categoryMatch && searchMatch;

    });

    if (filteredProducts.length === 0) {

        shopProducts.innerHTML =
            "<p>No products found. Try another search.</p>";

        return;
    }

    shopProducts.innerHTML =
        filteredProducts.map(createProductCard).join("");

}

if (shopProducts) {

    const params = new URLSearchParams(window.location.search);

    const categoryFromURL = params.get("category");

    const allowedCategories = [
        "nude",
        "pink",
        "french",
        "brown",
        "dark"
    ];

    if (allowedCategories.includes(categoryFromURL)) {
        selectedCategory = categoryFromURL;
    }

    displayShopProducts();

    if (productSearch) {
        productSearch.addEventListener("input", displayShopProducts);
    }

    const filterButtons = document.querySelectorAll("[data-filter]");

    filterButtons.forEach(button => {

        if (button.dataset.filter === selectedCategory) {
            button.classList.add("active");
        }

        button.addEventListener("click", function () {

            selectedCategory = this.dataset.filter;

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            displayShopProducts();

        });

    });

}


/* =========================================
   6. PRODUCT DETAILS PAGE
========================================= */

const detailImage = document.getElementById("detailImage");
const detailName = document.getElementById("detailName");
const detailPrice = document.getElementById("detailPrice");
const detailDescription = document.getElementById("detailDescription");
const detailShape = document.getElementById("detailShape");
const detailLength = document.getElementById("detailLength");
const detailAddToCart = document.getElementById("detailAddToCart");
const productQuantity = document.getElementById("productQuantity");

let currentProduct = null;

if (detailName) {

    const params = new URLSearchParams(window.location.search);

    const productId = Number(params.get("id"));

    currentProduct = products.find(product => product.id === productId);

    if (!currentProduct) {
        currentProduct = products[0];
    }

    if (detailImage) {
        detailImage.src = currentProduct.image;
        detailImage.alt = currentProduct.name;
    }

    detailName.textContent = currentProduct.name;

    if (detailPrice) {
        detailPrice.textContent = formatPrice(currentProduct.price);
    }

    if (detailDescription) {
        detailDescription.textContent = currentProduct.description;
    }

    if (detailShape) {
        detailShape.textContent = currentProduct.shape;
    }

    if (detailLength) {
        detailLength.textContent = currentProduct.length;
    }

    document.title = currentProduct.name + " | NAILIFY";

}


/* =========================================
   7. ADD PRODUCT TO CART
========================================= */

function addToCart(product, quantity = 1) {

    if (!product) return;

    quantity = Math.max(1, parseInt(quantity) || 1);

    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {

        existingItem.quantity += quantity;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });

    }

    saveCart();

    alert(product.name + " added to your cart!");

    updateCartCount();

}

if (detailAddToCart) {

    detailAddToCart.addEventListener("click", function () {

        const quantity = productQuantity
            ? productQuantity.value
            : 1;

        addToCart(currentProduct, quantity);

    });

}


/* =========================================
   8. CART PAGE
========================================= */

const cartItems = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartDelivery = document.getElementById("cartDelivery");
const cartTotal = document.getElementById("cartTotal");

function renderCart() {

    if (!cartItems) return;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty</h2>
                <p>Explore our beautiful press-on nail collection.</p>
                <a href="shop.html" class="btn">Shop Now</a>
            </div>
        `;

        if (cartSubtotal) {
            cartSubtotal.textContent = formatPrice(0);
        }

        if (cartDelivery) {
            cartDelivery.textContent = formatPrice(0);
        }

        if (cartTotal) {
            cartTotal.textContent = formatPrice(0);
        }

        return;
    }

    cartItems.innerHTML = cart.map(item => `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">

                <h3>${item.name}</h3>

                <p>${formatPrice(item.price)}</p>

                <label>
                    Quantity:

                    <input
                        type="number"
                        min="1"
                        value="${item.quantity}"
                        data-quantity="${item.id}"
                        class="cart-quantity"
                    >
                </label>

                <button
                    type="button"
                    class="remove-cart-item"
                    data-remove="${item.id}"
                >
                    Remove
                </button>

            </div>

            <strong>
                ${formatPrice(item.price * item.quantity)}
            </strong>

        </div>

    `).join("");

    updateCartTotal();

}

function updateCartTotal() {

    const subtotal = cart.reduce((total, item) => {

        return total + item.price * item.quantity;

    }, 0);

    const delivery = subtotal > 0 ? 200 : 0;

    const total = subtotal + delivery;

    if (cartSubtotal) {
        cartSubtotal.textContent = formatPrice(subtotal);
    }

    if (cartDelivery) {
        cartDelivery.textContent = formatPrice(delivery);
    }

    if (cartTotal) {
        cartTotal.textContent = formatPrice(total);
    }

}

if (cartItems) {

    renderCart();

    cartItems.addEventListener("click", function (event) {

        const removeButton = event.target.closest("[data-remove]");

        if (removeButton) {

            const productId = Number(removeButton.dataset.remove);

            cart = cart.filter(item => item.id !== productId);

            saveCart();

            renderCart();

            updateCartCount();

        }

    });

    cartItems.addEventListener("change", function (event) {

        if (event.target.matches("[data-quantity]")) {

            const productId = Number(event.target.dataset.quantity);

            const quantity = Math.max(
                1,
                parseInt(event.target.value) || 1
            );

            const item = cart.find(item => item.id === productId);

            if (item) {
                item.quantity = quantity;
            }

            saveCart();

            renderCart();

            updateCartCount();

        }

    });

}


/* =========================================
   9. CART COUNT
========================================= */

function updateCartCount() {

    const totalItems = cart.reduce((total, item) => {

        return total + item.quantity;

    }, 0);

    document.querySelectorAll(".cart-count").forEach(element => {

        element.textContent = totalItems;

    });

}

updateCartCount();


/* =========================================
   10. CHECKOUT BUTTON
========================================= */

const checkoutBtn = document.getElementById("checkoutBtn");

if (checkoutBtn) {

    checkoutBtn.addEventListener("click", function () {

        if (cart.length === 0) {

            alert("Your cart is empty!");

            return;
        }

        alert(
            "Thank you for shopping with NAILIFY! " +
            "This is a demo checkout. Online payment and order placement are not connected yet."
        );

    });

}


/* =========================================
   11. MOBILE NAVIGATION MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {

        navLinks.classList.toggle("show");

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

        });

    });

}


/* =========================================
   12. CONTACT FORM
========================================= */

const contactForm = document.getElementById("contactForm");

const contactResponse = document.getElementById("contactResponse");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();

        const email = document.getElementById("contactEmail").value.trim();

        const subject = document.getElementById("contactSubject").value.trim();

        const message = document.getElementById("contactMessage").value.trim();

        if (!name || !email || !subject || !message) {

            alert("Please fill in all fields.");

            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            alert("Please enter a valid email address.");

            return;
        }

        if (contactResponse) {

            contactResponse.textContent =
                "Thank you, " + name +
                "! Your message has been received in this demo.";

        }

        contactForm.reset();

    });

}


/* =========================================
   13. NEWSLETTER FORM
========================================= */

const newsletterForm = document.querySelector(".newsletter form");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const emailInput = newsletterForm.querySelector("input");

        if (!emailInput || !emailInput.value.trim()) {

            alert("Please enter your email address.");

            return;
        }

        alert("Thank you for subscribing to NAILIFY!");

        newsletterForm.reset();

    });

}


/* =========================================
   14. IMAGE ERROR HANDLING
========================================= */

document.querySelectorAll("img").forEach(image => {

    image.addEventListener("error", function () {

        this.alt = "Product image unavailable";

        this.style.backgroundColor = "#e9dfd2";

        this.style.objectFit = "contain";

    });

});


/* =========================================
   15. CONSOLE MESSAGE
========================================= */

console.log("NAILIFY website JavaScript loaded successfully!");
