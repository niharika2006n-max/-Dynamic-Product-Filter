const products = [
    { name: "Laptop", price: 55000 },
    { name: "Mobile", price: 25000 },
    { name: "Headphones", price: 3000 },
    { name: "Keyboard", price: 1500 },
    { name: "Monitor", price: 12000 }
];

const productList = document.getElementById("productList");
const sortSelect = document.getElementById("sortSelect");

// Display products
function displayProducts(items) {
    productList.innerHTML = "";
    items.forEach(product => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `
            <h3>${product.name.toUpperCase()}</h3>
            <p class="price">₹${product.price}</p>
        `;
        productList.appendChild(div);
    });
}

// Sort products
sortSelect.addEventListener("change", () => {
    let sortedProducts = [...products];

    if (sortSelect.value === "low-high") {
        sortedProducts.sort((a, b) => a.price - b.price);
    } else if (sortSelect.value === "high-low") {
        sortedProducts.sort((a, b) => b.price - a.price);
    } else if (sortSelect.value === "az") {
        sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    displayProducts(sortedProducts);
});

// Initial load
displayProducts(products);
