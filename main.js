// main.js - Main Application Logic

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.mobile-nav a').forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
        });
    });
}

// Generate Star Rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let starsHTML = '';

    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHTML += '★';
        } else if (i === fullStars && hasHalfStar) {
            starsHTML += '★';
        } else {
            starsHTML += '☆';
        }
    }

    return starsHTML;
}

// Get unique categories with product count
function getCategoriesWithCount() {
    if (!window.productsData) return [];

    const categoryCounts = {};

    window.productsData.forEach(product => {
        const category = product.category || 'Uncategorized';
        categoryCounts[category] = (categoryCounts[category] || 0) + 1;
    });

    return Object.entries(categoryCounts).map(([name, count]) => ({
        name,
        count
    }));
}

// Category icons mapping
const categoryIcons = {
    'Electronics': '📱',
    'Wearables': '⌚',
    'Accessories': '🔌',
    'Computer & Gaming': '🎮',
    'Audio': '🎵',
    'Smart Home': '🏠',
    'Default': '📦'
};

// Render Categories Section
function renderCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');

    if (!categoriesGrid) return;

    const categories = getCategoriesWithCount();

    if (categories.length === 0) {
        categoriesGrid.innerHTML = '<p>No categories available</p>';
        return;
    }

    categoriesGrid.innerHTML = categories.map(category => `
        <div class="category-card" onclick="goToCategoryPage('${category.name}')">
            <span class="category-icon">${categoryIcons[category.name] || categoryIcons['Default']}</span>
            <div class="category-name">${category.name}</div>
            <div class="category-count">${category.count} product${category.count !== 1 ? 's' : ''}</div>
        </div>
    `).join('');
}

// Go to category page
function goToCategoryPage(categoryName) {
    window.location.href = `all-products.html?category=${encodeURIComponent(categoryName)}`;
}

// Render Products Function
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');

    if (!window.productsData || !Array.isArray(window.productsData)) {
        productsGrid.innerHTML = '<p>No products available</p>';
        return;
    }

    // Show first 6 products on home page
    const featuredProducts = window.productsData.slice(0, 6);

    productsGrid.innerHTML = featuredProducts.map(product => `
        <div class="product-card">
            <div class="product-image-wrapper">
                <div class="product-image">${product.image}</div>
                ${product.discount ? `<div class="discount-badge">-${product.discount}%</div>` : ''}
            </div>
            
            <div class="product-content">
                <h4 class="product-title">${product.name}</h4>
                
                <p class="product-description">${product.description}</p>
                
                <div class="product-rating">
                    <div class="stars">
                        ${generateStars(product.rating)}
                    </div>
                    <span class="rating-text">
                        ${product.rating} (${product.reviews.toLocaleString()} reviews)
                    </span>
                </div>
                
                <div class="product-pricing">
                    <span class="current-price">$${product.price}</span>
                    <span class="original-price">$${product.originalPrice}</span>
                </div>
                
                <div class="product-buttons">
                    <a href="SingleProduct.html?id=${product.id}" class="btn btn-secondary">
                        View Details
                    </a>
                    <a href="${product.affiliateLink}" 
                       class="btn btn-primary" 
                       target="_blank" 
                       rel="noopener noreferrer"
                       onclick="trackClick('${product.name}', ${product.id})">
                        Order Now →
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}
// Global variable to track current filter
let currentFilter = 'all';

// Load category filter buttons
function loadCategoryFilterButtons() {
    const container = document.getElementById('categoryFilterButtons');
    if (!container) return;

    const categories = getCategoriesWithCount();

    categories.forEach(category => {
        const button = document.createElement('button');
        button.className = 'category-filter-btn';
        button.textContent = category.name;
        button.onclick = () => filterByCategory(category.name);
        container.appendChild(button);
    });
}

// Filter products by category
function filterByCategory(categoryName) {
    currentFilter = categoryName;

    // Update active button
    document.querySelectorAll('.category-filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent === categoryName ||
            (categoryName === 'all' && btn.textContent === 'All Products')) {
            btn.classList.add('active');
        }
    });

    // Filter and render products
    const productsGrid = document.getElementById('productsGrid');

    if (!window.productsData) return;

    let filteredProducts = window.productsData;

    if (categoryName !== 'all') {
        filteredProducts = window.productsData.filter(
            product => product.category === categoryName
        );
    }

    // Limit to 6 products on home page
    const displayProducts = filteredProducts.slice(0, 6);

    // Render products (use your existing renderProducts logic)
    productsGrid.innerHTML = displayProducts.map(product => `
        <div class="product-card">
            <div class="product-image-wrapper">
               <img src="${product.image}" 
                alt="${product.name}" 
               class="product-image"
                 loading="lazy"
                onerror="this.src='images/placeholder.jpg'">
                ${product.discount ? `<div class="discount-badge">-${product.discount}%</div>` : ''}
            </div>
            
            <div class="product-content">
                <h4 class="product-title">${product.name}</h4>
                <p class="product-description">${product.description}</p>
                
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-text">
                        ${product.rating} (${product.reviews.toLocaleString()} reviews)
                    </span>
                </div>
                
                <div class="product-pricing">
                    <span class="current-price">$${product.price}</span>
                    <span class="original-price">$${product.originalPrice}</span>
                </div>
                
                <div class="product-buttons">
                    <a href="product.html?id=${product.id}" class="btn btn-secondary">
                        View Details
                    </a>
                    <a href="${product.affiliateLink}" 
                       class="btn btn-primary" 
                       target="_blank" 
                       rel="noopener noreferrer"
                       onclick="trackClick('${product.name}', ${product.id})">
                        Order Now →
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

// Update your DOMContentLoaded to include this
document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    loadCategoryFilterButtons(); // ADD THIS LINE
    renderProducts();
    console.log('✅ Affiliate landing page loaded successfully');
});
// Track Affiliate Clicks (for analytics)
function trackClick(productName, productId) {
    // Log to console (you can replace this with Google Analytics or other tracking)
    console.log(`Affiliate Click: ${productName} (ID: ${productId})`);

    // Example: Send to Google Analytics (uncomment if you have GA)
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', 'affiliate_click', {
    //         'event_category': 'Affiliate',
    //         'event_label': productName,
    //         'value': productId
    //     });
    // }

    // Example: Send to Facebook Pixel (uncomment if you have FB Pixel)
    // if (typeof fbq !== 'undefined') {
    //     fbq('track', 'Lead', {
    //         content_name: productName,
    //         content_ids: [productId]
    //     });
    // }
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Initialize: Load Products on Page Load
document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderProducts();
    console.log('✅ Affiliate landing page loaded successfully');
});