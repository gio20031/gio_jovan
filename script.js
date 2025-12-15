document.addEventListener('DOMContentLoaded', () => {
    // --- DATA NG MGA PRODUKTO ---
    const products = [
        { id: 2, name: 'Lamborghini Huracan', price: 245000, image: 'https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
        { id: 3, name: 'Porsche 911 GT3', price: 182900, image: 'https://images.pexels.com/photos/1637859/pexels-photo-1637859.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
        { id: 4, name: 'McLaren 720S', price: 310500, image: 'https://images.pexels.com/photos/3972755/pexels-photo-3972755.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
        { id: 5, name: 'Audi R8', price: 158600, image: 'https://images.pexels.com/photos/627678/pexels-photo-627678.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
        { id: 6, name: 'Bugatti Chiron', price: 3300000, image: 'https://images.pexels.com/photos/3354648/pexels-photo-3354648.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
        { id: 7, name: 'Dodge Challenger', price: 85000, image: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
        { id: 8, name: 'Mercedes-Benz SLS', price: 230000, image: 'https://images.pexels.com/photos/112460/pexels-photo-112460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
        { id: 9, name: 'Ford Mustang GT', price: 55000, image: 'https://images.pexels.com/photos/358189/pexels-photo-358189.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' }
    ];
    // --- MGA ELEMENTO SA HTML ---
    const productGrid = document.getElementById('product-grid');
    const cartCountElement = document.getElementById('cart-count');
    const searchBar = document.getElementById('search-bar');
    const cartContainer = document.querySelector('.cart-container');
    const cartModalOverlay = document.getElementById('cart-modal-overlay');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPriceElement = document.getElementById('cart-total-price');
    const checkoutBtn = document.querySelector('.checkout-btn');
    
    let cart = [];

    // --- FUNCTIONS ---

    /**
     * Renders a list of products to the product grid.
     * @param {Array} productsToDisplay - The array of product objects to display.
     */
    function displayProducts(productsToDisplay) {
        productGrid.innerHTML = ''; // Linisin muna ang grid
        productsToDisplay.forEach((product, index) => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.style.setProperty('--i', index); // For staggered animation
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>$${product.price.toLocaleString()}</p>
                    <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
    }

    /**
     * Updates the cart modal with current items and total price.
     */
    function updateCartDisplay() {
        // Clear previous items
        cartItemsContainer.innerHTML = '';

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            cart.forEach(item => {
                const cartItemElement = document.createElement('div');
                cartItemElement.className = 'cart-item';
                cartItemElement.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <strong>${item.name}</strong>
                        <p>$${item.price.toLocaleString()}</p>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItemElement);
            });
        }

        // Calculate and display total price
        const totalPrice = cart.reduce((total, item) => total + item.price, 0);
        cartTotalPriceElement.textContent = `$${totalPrice.toLocaleString()}`;

        // Update cart count in header
        cartCountElement.textContent = cart.length;
    }

    /**
     * Handles the click event on the "Add to Cart" button.
     * @param {Event} event - The click event.
     */
    function handleAddToCart(event) {
        if (event.target.classList.contains('add-to-cart-btn')) {
            const productId = parseInt(event.target.dataset.id);
            const productToAdd = products.find(p => p.id === productId);

            if (productToAdd) {
                cart.push(productToAdd);
                updateCartDisplay();
            }

            // Mag-animate ng kaunti para mapansin
            cartCountElement.style.transform = 'scale(1.5)';
            setTimeout(() => {
                cartCountElement.style.transform = 'scale(1)';
            }, 200);
        }
    }

    /**
     * Filters and displays products based on the search bar input.
     */
    function handleSearch() {
        const searchTerm = searchBar.value.toLowerCase();
        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm)
        );
        displayProducts(filteredProducts);
    }

    // --- EVENT LISTENERS ---

    // Display all products on initial load
    displayProducts(products);

    // Listen for clicks on the entire product grid for "Add to Cart"
    productGrid.addEventListener('click', handleAddToCart);

    // Listen for input in the search bar
    searchBar.addEventListener('input', handleSearch);

    // Open cart modal
    cartContainer.addEventListener('click', () => {
        updateCartDisplay(); // Ensure cart is up-to-date before showing
        cartModalOverlay.classList.remove('hidden');
    });

    // Close cart modal
    closeCartBtn.addEventListener('click', () => {
        cartModalOverlay.classList.add('hidden');
    });

    cartModalOverlay.addEventListener('click', (event) => {
        if (event.target === cartModalOverlay) { // Close only if overlay is clicked
            cartModalOverlay.classList.add('hidden');
        }
    });

    // Handle checkout
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        const total = cart.reduce((sum, item) => sum + item.price, 0);
        alert(`Thank you for your purchase!\n\nTotal: $${total.toLocaleString()}`);

        // Reset the cart
        cart = [];

        // Update the UI
        updateCartDisplay();

        // Close the modal
        cartModalOverlay.classList.add('hidden');
    });
});
