const loader = document.getElementById('loader');
const errorMessage = document.getElementById('error-message');
const productContainer = document.getElementById('product-container');
const searchInput = document.getElementById('search-input'); // New!

let allProducts = []; 

async function fetchProducts() {
    try {
        errorMessage.classList.add('hidden');
        productContainer.innerHTML = ''; 

        const response = await fetch('https://fakestoreapi.com/products');

        if (!response.ok) {
            throw new Error(`Server returned status: ${response.status}`);
        }

        allProducts = await response.json();

        displayProducts(allProducts);

    } catch (error) {
        console.error("Fetch error:", error);
        errorMessage.textContent = "Failed to load products. Please try again later.";
        errorMessage.classList.remove('hidden');
    } finally {
        loader.classList.add('hidden');
    }
}

function displayProducts(products) {
    productContainer.innerHTML = '';
    
    if (products.length === 0) {
        productContainer.innerHTML = '<p style="text-align:center; grid-column: 1/-1;">No products found.</p>';
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p class="price">$${product.price.toFixed(2)}</p>
        `;
        productContainer.appendChild(card);
    });
}

searchInput.addEventListener('input', (event) => {
    const searchTerm = event.target.value.toLowerCase();

    const filteredProducts = allProducts.filter(product => {
        return product.title.toLowerCase().includes(searchTerm);
    });

    displayProducts(filteredProducts);
});

fetchProducts();