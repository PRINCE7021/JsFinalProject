// ===================================
// script.js
// ShopSearch - Product Filter Engine
// BTech CSE 2025-29 | ITM Skills University
// ===================================


// ---- DATASET ----
// Array of product objects (each has multiple properties)
const products = [
    {
        name: "Wireless Earbuds",
        category: "Electronics",
        price: 4999,
        rating: 4.3,
        image : 'buds.png',
    },
    {
        name: "Iphone 17",
        category: "Electronics",
        price: 59999,
        rating: 4.6,
        image : 'phone.png',
    },
    {
        name: "Smart Watch",
        category: "Electronics",
        price: 12999,
        rating: 4.1,
        image: 'watch.png',
    },
    {
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 2999,
        rating: 3.9,
        image: 'speaker.png',
    },
    {
        name: "JavaScript Guide",
        category: "Books",
        price: 599,
        rating: 4.6,
        image: 'jsbook.png',
    },
    {
        name: "Running Shoes",
        category: "Sports",
        price: 3499,
        rating: 4.2,
        image:'shoes.png',
    },
    {
        name: "Cricket Bat",
        category: "Sports",
        price: 1799,
        rating: 4.0,
        image :'bat.png',
    },
    {
        name: "Football",
        category: "Sports",
        price: 799,
        rating: 3.9,
        image: 'football.png',
    },

];


// ---- STATE ----
// Stores the current value of all filters
const DEFAULT_MAX_PRICE = 80000;
let currentSearch = "";
let currentCategory = "all";
let currentMaxPrice = DEFAULT_MAX_PRICE;
let currentMinRating = 0;
let currentSort = "default";


// ---- HELPERS ----
function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function highlightMatch(text, query) {
    var trimmed = (query || "").trim();
    if (trimmed === "") return escapeHtml(text);

    var regex = new RegExp("(" + escapeRegExp(trimmed) + ")", "gi");
    return text.split(regex).map(function (part, idx) {
        var safe = escapeHtml(part);
        return idx % 2 === 1 ? "<mark>" + safe + "</mark>" : safe;
    }).join("");
}


// ---- FUNCTION 1: filterBySearchTerm ----
// Returns only products whose name includes the search query
function filterBySearchTerm(data, query) {
    var normalized = (query || "").trim().toLowerCase();
    if (normalized === "") return data;

    return data.filter(function (product) {
        return product.name.toLowerCase().includes(normalized);
    });
}


// ---- FUNCTION 2: applyCategoryFilters ----
// Returns products that match category, price, and rating filters
function applyCategoryFilters(data, category, maxPrice, minRating) {
    return data.filter(function (product) {
        // Check category
        var categoryMatch = (category === "all") || (product.category === category);

        // Check price
        var priceMatch = product.price <= maxPrice;

        // Check rating
        var ratingMatch = product.rating >= minRating;

        // Product must pass ALL three checks
        return categoryMatch && priceMatch && ratingMatch;
    });
}


// ---- FUNCTION 3: sortResults ----
// Sorts the filtered product array based on selected sort type
function sortResults(data, sortType) {
    // Use spread to avoid changing the original array
    var sorted = [...data];

    if (sortType === "price-low") {
        sorted.sort(function (a, b) { return a.price - b.price; });

    } else if (sortType === "price-high") {
        sorted.sort(function (a, b) { return b.price - a.price; });

    } else if (sortType === "name-az") {
        sorted.sort(function (a, b) { return a.name.localeCompare(b.name); });

    } else if (sortType === "rating") {
        sorted.sort(function (a, b) { return b.rating - a.rating; });
    }

    return sorted;
}


// ---- FUNCTION 4: renderResults ----
// Creates HTML cards and puts them into the page
function renderResults(data) {
    var grid = document.getElementById("productGrid");
    var noResults = document.getElementById("noResults");
    var countEl = document.getElementById("resultCount");
    var unitEl = document.getElementById("resultUnit");

    // Update result count
    countEl.textContent = data.length;
    if (unitEl) {
        unitEl.textContent = data.length === 1 ? "product" : "products";
    }

    // If no results, show message
    if (data.length === 0) {
        grid.innerHTML = "";
        grid.style.display = "none";
        noResults.style.display = "block";
        return;
    }

    grid.style.display = "grid";
    noResults.style.display = "none";

    // Build a card for each product using map() and template literals
    grid.innerHTML = data.map(function (product) {
        // Safely highlight the searched word in the product name
        var displayName = highlightMatch(product.name, currentSearch);

        // Generate star string with consistent 1-decimal rating display
        var stars = "★".repeat(Math.floor(product.rating)) + " " + product.rating.toFixed(1);

        // Format price with commas
        var price = "₹" + product.price.toLocaleString("en-IN");

        return `
      <div class="card">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" />
        <div class="card-body">
          <div class="card-category">${escapeHtml(product.category)}</div>
          <div class="card-name">${displayName}</div>
          <div class="card-rating">${stars}</div>
          <div class="card-price">${price}</div>
        </div>
      </div>
    `;
    }).join("");
}


// ---- MAIN: Run all filters and render ----
// This function runs every time any filter changes
function runFilters() {
    var result = [...products];

    // Step 1 - Filter by search
    result = filterBySearchTerm(result, currentSearch);

    // Step 2 - Filter by category, price, rating
    result = applyCategoryFilters(result, currentCategory, currentMaxPrice, currentMinRating);

    // Step 3 - Sort
    result = sortResults(result, currentSort);

    // Step 4 - Show on page
    renderResults(result);
}


// Sync JS filter state and formatted labels from DOM controls (handles browser reload state)
function syncStateFromControls() {
    var searchEl = document.getElementById("searchInput");
    var categoryEl = document.getElementById("categorySelect");
    var priceEl = document.getElementById("priceRange");
    var ratingEl = document.getElementById("ratingSelect");
    var sortEl = document.getElementById("sortSelect");

    currentSearch = searchEl.value;
    currentCategory = categoryEl.value;

    var parsedPrice = parseInt(priceEl.value, 10);
    currentMaxPrice = Number.isFinite(parsedPrice) ? parsedPrice : DEFAULT_MAX_PRICE;
    document.getElementById("priceLabel").textContent = "₹" + currentMaxPrice.toLocaleString("en-IN");

    var parsedRating = parseFloat(ratingEl.value);
    currentMinRating = Number.isFinite(parsedRating) ? parsedRating : 0;

    currentSort = sortEl.value;
}


// ---- EVENT LISTENERS ----

// Search box - fires on every keystroke; Escape clears search
document.getElementById("searchInput").addEventListener("input", function () {
    currentSearch = this.value;
    runFilters();
});

document.getElementById("searchInput").addEventListener("keydown", function (event) {
    if (event.key === "Escape" && this.value !== "") {
        this.value = "";
        currentSearch = "";
        runFilters();
    }
});

// Category dropdown
document.getElementById("categorySelect").addEventListener("change", function () {
    currentCategory = this.value;
    runFilters();
});

// Price range slider
document.getElementById("priceRange").addEventListener("input", function () {
    var parsedPrice = parseInt(this.value, 10);
    currentMaxPrice = Number.isFinite(parsedPrice) ? parsedPrice : DEFAULT_MAX_PRICE;
    // Update the label to show current value
    document.getElementById("priceLabel").textContent = "₹" + currentMaxPrice.toLocaleString("en-IN");
    runFilters();
});

// Rating dropdown
document.getElementById("ratingSelect").addEventListener("change", function () {
    var parsedRating = parseFloat(this.value);
    currentMinRating = Number.isFinite(parsedRating) ? parsedRating : 0;
    runFilters();
});

// Sort dropdown
document.getElementById("sortSelect").addEventListener("change", function () {
    currentSort = this.value;
    runFilters();
});

// Reset button - resets everything back to default
document.getElementById("resetBtn").addEventListener("click", function () {
    currentSearch = "";
    currentCategory = "all";
    currentMaxPrice = DEFAULT_MAX_PRICE;
    currentMinRating = 0;
    currentSort = "default";

    // Reset the UI controls
    document.getElementById("searchInput").value = "";
    document.getElementById("categorySelect").value = "all";
    document.getElementById("priceRange").value = DEFAULT_MAX_PRICE;
    document.getElementById("priceLabel").textContent = "₹" + DEFAULT_MAX_PRICE.toLocaleString("en-IN");
    document.getElementById("ratingSelect").value = "0";
    document.getElementById("sortSelect").value = "default";

    runFilters();
});


// ---- START ----
// Sync controls and run once when the page loads to show all products
syncStateFromControls();
runFilters();