// product-detail.js - Single Product Page Logic

// Get product ID from URL
function getProductIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

// Find product by ID
function findProductById(id) {
    if (!window.productsData) return null;
    return window.productsData.find(product => product.id === parseInt(id));
}

// Generate stars HTML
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

// Render product details
function renderProductDetails() {
    const productId = getProductIdFromURL();
    
    if (!productId) {
        alert('No product selected!');
        window.location.href = 'index.html';
        return;
    }

    const product = findProductById(productId);
    
    if (!product) {
        alert('Product not found!');
        window.location.href = 'index.html';
        return;
    }

    // Update page title
    document.title = `${product.name} - TechDeals`;

    // Update breadcrumb
    document.getElementById('breadcrumbProduct').textContent = product.name;

    // Update product image
    const imageContainer = document.getElementById('productImage');
    imageContainer.innerHTML = `
        <img src="${product.image}" 
             alt="${product.name}" 
             class="emoji"
             onerror="this.style.display='none'; this.parentElement.innerHTML='<div class=emoji style=font-size:12rem>${product.emoji || '📦'}</div>${product.discount ? '<div class=product-detail-badge>-'+product.discount+'% OFF</div>' : ''}'">
        ${product.discount ? `<div class="product-detail-badge">-${product.discount}% OFF</div>` : ''}
    `;

    // Update product title
    document.getElementById('productTitle').textContent = product.name;

    // Update rating
    document.getElementById('productStars').innerHTML = generateStars(product.rating);
    document.getElementById('productReviews').textContent = 
        `${product.rating} (${product.reviews.toLocaleString()} reviews)`;

    // Update pricing
    document.getElementById('productPrice').textContent = `$${product.price}`;
    document.getElementById('productOriginalPrice').textContent = `$${product.originalPrice}`;
    
    const savings = product.originalPrice - product.price;
    document.getElementById('productSave').textContent = `Save $${savings.toFixed(2)}`;

    // Update description
    document.getElementById('productDescription').textContent = product.description;

    // Update features
    const features = generateFeatures(product);
    const featuresHTML = features.map(feature => `<li>${feature}</li>`).join('');
    document.getElementById('productFeatures').innerHTML = featuresHTML;

    // Update buy button with affiliate link
    const buyBtn = document.getElementById('buyNowBtn');
    buyBtn.onclick = function() {
        trackProductClick(product);
        window.open(product.affiliateLink, '_blank', 'noopener,noreferrer');
    };

    // Load similar products
    renderSimilarProducts(product);
}

// Generate features based on product
function generateFeatures(product) {
    const categoryFeatures = {
        'Electronics': [
            'Latest technology and features',
            'High-quality build materials',
            'Long-lasting battery life',
            'Compatible with all devices',
            '1-year manufacturer warranty',
            'Fast and free shipping'
        ],
        'Wearables': [
            'Advanced health tracking',
            'Water-resistant design',
            'All-day battery life',
            'Smartphone notifications',
            '1-year warranty included',
            'Multiple color options'
        ],
        'Accessories': [
            'Universal compatibility',
            'Durable construction',
            'Compact and portable',
            'Fast charging support',
            '30-day money-back guarantee',
            'Premium quality materials'
        ],
        'Computer & Gaming': [
            'High-performance specs',
            'Ergonomic design',
            'RGB customization',
            'Plug and play setup',
            '2-year warranty',
            'Professional gaming grade'
        ],
        'Audio': [
            'Premium sound quality',
            'Wireless connectivity',
            'Long battery life',
            'Noise cancellation',
            '1-year warranty',
            'Universal device compatibility'
        ],
        'Smart Home': [
            'Voice assistant compatible',
            'Easy app control',
            'Energy efficient',
            'Simple installation',
            '1-year warranty',
            'Works with Alexa & Google Home'
        ]
    };

    return categoryFeatures[product.category] || [
        'Premium quality materials',
        'Fast and free shipping',
        '30-day money-back guarantee',
        '1-year warranty included',
        '24/7 customer support',
        'Easy returns and exchanges'
    ];
}

// Render similar products
function renderSimilarProducts(currentProduct) {
    const similarProductsGrid = document.getElementById('similarProductsGrid');
    
    if (!window.productsData) {
        similarProductsGrid.innerHTML = '<p>No similar products found</p>';
        return;
    }

    // Get similar products from same category (excluding current product)
    const similarProducts = window.productsData
        .filter(product => 
            product.category === currentProduct.category && 
            product.id !== currentProduct.id
        )
        .slice(0, 3);

    if (similarProducts.length === 0) {
        similarProductsGrid.innerHTML = '<p>No similar products found</p>';
        return;
    }

    similarProductsGrid.innerHTML = similarProducts.map(product => `
        <div class="product-card">
            <div class="product-image-wrapper">
                <img src="${product.image}" 
                     alt="${product.name}" 
                     class="product-image"
                     onerror="this.outerHTML='<div class=product-image style=font-size:4rem>${product.emoji || '📦'}</div>'">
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
                
                <a href="product.html?id=${product.id}" 
                   class="btn btn-primary">
                    View Details →
                </a>
            </div>
        </div>
    `).join('');
}

// Track product click
function trackProductClick(product) {
    console.log(`Affiliate Click: ${product.name} (ID: ${product.id})`);
    
    // Add your analytics tracking here
    // Example: Google Analytics
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', 'product_purchase_click', {
    //         'event_category': 'Affiliate',
    //         'event_label': product.name,
    //         'value': product.id
    //     });
    // }
}

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
    });

    document.querySelectorAll('.mobile-nav a').forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
        });
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    renderProductDetails();
    console.log('✅ Product detail page loaded successfully');
});