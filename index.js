
window.onload = function() {
   fetchProducts();
fetchCategories();
}



let allProducts = [];


async function fetchProducts() {
    const res = await fetch("https://fakestoreapi.com/products");
    allProducts = await res.json();
    displayProducts(allProducts);
}


async function fetchCategories() {
    const res = await fetch("https://fakestoreapi.com/products/categories");
    const categories = await res.json();
    
    const select = document.getElementById("categorySelect");
    
    categories.forEach(cat => {
        let option = document.createElement("option");
        option.value = cat;
        option.textContent = cat.toUpperCase();
        select.appendChild(option);
    });
}


function displayProducts(products) {
    const container = document.getElementById("productsContainer");
    container.innerHTML = "";
    if (products.length === 0) {
        showNoResults(true);
        return;
    } 
    showNoResults(false);
    
    products.forEach(p => {
        container.innerHTML += `
        <div onclick="openDetails(${p.id})"
        class="p-4 bg-white shadow rounded cursor-pointer hover:scale-105 transition">
        
        <img src="${p.image}" class="h-40 mx-auto mb-3" />
        
        <h3 class="font-bold text-lg">${p.title}</h3>
        <p class="text-green-600 font-bold">$${p.price}</p>
        <p class="text-sm text-blue-600">${p.category}</p>
        </div>
        `;
    });
}

function showNoResults(show) {
    const noResultsDiv = document.getElementById("no-results").classList.toggle("hidden", !show);
}



document.getElementById("searchInput").addEventListener("input", (e) => {
    let keyword = e.target.value.toLowerCase();
    
    let filtered = allProducts.filter(p =>
        p.title.toLowerCase().includes(keyword)
    );
    
    displayProducts(filtered);
});


document.getElementById("categorySelect").addEventListener("change", (e) => {
    let category = e.target.value;
    
    if (category === "all") {
        displayProducts(allProducts);
    } else {
        let filtered = allProducts.filter(p => p.category === category);
        displayProducts(filtered);
    }
});


function openDetails(id) {
    let product = allProducts.find(p => p.id === id);

    document.getElementById("modalTitle").innerText = product.title;
    document.getElementById("modalImage").src = product.image;
    document.getElementById("modalPrice").innerText = "$" + product.price;
    document.getElementById("modalDescription").innerText = product.description;

    document.getElementById("detailsModal").classList.remove("hidden");
     const rating = product.rating.rate;
            const count = product.rating.count;
            const fullStars = Math.floor(rating);
            const emptyStars = 5 - fullStars;
            
            let stars = '';
            for (let i = 0; i < fullStars; i++) stars += '★';
            for (let i = 0; i < emptyStars; i++) stars += '☆';
            
            document.getElementById('modal-rating').textContent = stars;
            document.getElementById('modal-count').textContent = `(${count} reviews)`;
}

function closeModal() {
    document.getElementById("detailsModal").classList.add("hidden");
}


