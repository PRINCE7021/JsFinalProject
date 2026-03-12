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
let currentSearch = "";
let currentCategory = "all";
let currentMaxPrice = 80000;
let currentMinRating = 0;
let currentSort = "default";


// ---- FUNCTION 1: filterBySearchTerm ----
// Returns only products whose name includes the search query
function filterBySearchTerm(data, query) {
    if (query === "") return data;

    return data.filter(function (product) {
        return product.name.toLowerCase().includes(query.toLowerCase());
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

    // Update result count
    countEl.textContent = data.length;

    // If no results, show message
    if (data.length === 0) {
        grid.innerHTML = "";
        noResults.style.display = "block";
        return;
    }

    noResults.style.display = "none";

    // Build a card for each product using map() and template literals
    grid.innerHTML = data.map(function (product) {
        // Highlight the searched word in the product name
        var displayName = product.name;
        if (currentSearch !== "") {
            var regex = new RegExp("(" + currentSearch + ")", "gi");
            displayName = product.name.replace(regex, "<mark>$1</mark>");
        }

        // Generate star string
        var stars = "★".repeat(Math.floor(product.rating)) + " " + product.rating;

        // Format price with commas
        var price = "₹" + product.price.toLocaleString("en-IN");

        return `
      <div class="card">
        <img src="${product.image}" alt="${product.name}" />
        <div class="card-body">
          <div class="card-category">${product.category}</div>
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


// ---- EVENT LISTENERS ----

// Search box - fires on every keystroke
document.getElementById("searchInput").addEventListener("input", function () {
    currentSearch = this.value;
    runFilters();
});

// Category dropdown
document.getElementById("categorySelect").addEventListener("change", function () {
    currentCategory = this.value;
    runFilters();
});

// Price range slider
document.getElementById("priceRange").addEventListener("input", function () {
    currentMaxPrice = parseInt(this.value);
    // Update the label to show current value
    document.getElementById("priceLabel").textContent = "₹" + currentMaxPrice.toLocaleString("en-IN");
    runFilters();
});

// Rating dropdown
document.getElementById("ratingSelect").addEventListener("change", function () {
    currentMinRating = parseFloat(this.value);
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
    currentMaxPrice = 80000;
    currentMinRating = 0;
    currentSort = "default";

    // Reset the UI controls
    document.getElementById("searchInput").value = "";
    document.getElementById("categorySelect").value = "all";
    document.getElementById("priceRange").value = 80000;
    document.getElementById("priceLabel").textContent = "₹80,000";
    document.getElementById("ratingSelect").value = "0";
    document.getElementById("sortSelect").value = "default";

    runFilters();
});


// ---- START ----
// Run once when the page loads to show all products
runFilters();