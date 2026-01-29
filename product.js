// products.js - Product Database with Affiliate Links

const productsData = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        price: 129.99,
        originalPrice: 199.99,
        rating: 4.8,
        reviews: 2341,
        image: "Images/Defult.jpg",
        description: "High-quality wireless headphones with active noise cancellation and 30-hour battery life",
        affiliateLink: "https://amzn.to/your-headphones-link",  // Replace with your actual affiliate link
        discount: 35
    },
    {
        id: 2,
        name: "Smart Fitness Watch",
        price: 89.99,
        originalPrice: 149.99,
        rating: 4.6,
        reviews: 1876,
        image: "⌚",
        description: "Track your fitness goals with advanced health monitoring and GPS tracking",
        affiliateLink: "https://amzn.to/your-watch-link",  // Replace with your actual affiliate link
        discount: 40
    },
    {
        id: 3,
        name: "Portable Power Bank 20000mAh",
        price: 34.99,
        originalPrice: 59.99,
        rating: 4.7,
        reviews: 3521,
        image: "🔋",
        description: "Fast charging power bank with dual USB ports for all your devices",
        affiliateLink: "https://amzn.to/your-powerbank-link",  // Replace with your actual affiliate link
        discount: 42
    },
    {
        id: 4,
        name: "RGB Mechanical Keyboard",
        price: 79.99,
        originalPrice: 119.99,
        rating: 4.9,
        reviews: 1234,
        image: "⌨️",
        description: "Professional gaming keyboard with customizable RGB lighting and mechanical switches",
        affiliateLink: "https://amzn.to/your-keyboard-link",  // Replace with your actual affiliate link
        discount: 33
    },
    {
        id: 5,
        name: "4K Streaming Webcam",
        price: 99.99,
        originalPrice: 159.99,
        rating: 4.5,
        reviews: 987,
        image: "📹",
        description: "Crystal clear 4K video quality perfect for streaming and video calls",
        affiliateLink: "https://amzn.to/your-webcam-link",  // Replace with your actual affiliate link
        discount: 38
    },
    {
        id: 6,
        name: "Ergonomic Wireless Mouse",
        price: 29.99,
        originalPrice: 49.99,
        rating: 4.4,
        reviews: 2156,
        image: "🖱️",
        description: "Comfortable ergonomic design with precision tracking and long battery life",
        affiliateLink: "https://amzn.to/your-mouse-link",  // Replace with your actual affiliate link
        discount: 40
    },
    {
        id: 7,
        name: "Bluetooth Speaker",
        price: 49.99,
        originalPrice: 79.99,
        rating: 4.6,
        reviews: 1543,
        image: "🔊",
        description: "Portable waterproof speaker with 360° sound and 12-hour playtime",
        affiliateLink: "https://amzn.to/your-speaker-link",  // Replace with your actual affiliate link
        discount: 38
    },
    {
        id: 8,
        name: "USB-C Hub Adapter",
        price: 39.99,
        originalPrice: 69.99,
        rating: 4.7,
        reviews: 2890,
        image: "🔌",
        description: "7-in-1 USB-C hub with HDMI, USB 3.0, SD card reader and more",
        affiliateLink: "https://amzn.to/your-hub-link",  // Replace with your actual affiliate link
        discount: 43
    },
    {
        id: 9,
        name: "Wireless Earbuds Pro",
        price: 59.99,
        originalPrice: 99.99,
        rating: 4.8,
        reviews: 4231,
        image: "🎵",
        description: "True wireless earbuds with noise cancellation and premium sound quality",
        affiliateLink: "https://amzn.to/your-earbuds-link",  // Replace with your actual affiliate link
        discount: 40
    }
];

// Make products available globally
if (typeof window !== 'undefined') {
    window.productsData = productsData;
}