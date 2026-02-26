import React, { useState, useEffect } from 'react';
import { Search, Filter, X, ShoppingBag, Star, ChevronLeft, ChevronRight, Grid, List } from 'lucide-react';

const products = [
  { id: 1, name: "Smart Watch", price: 4500, description: "Track fitness, heart rate, and notifications.", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", category: "Electronics", rating: 4.8, stock: 15 },
  { id: 2, name: "Wireless Earbuds", price: 3000, description: "Clear sound with noise reduction.", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", category: "Electronics", rating: 4.5, stock: 23 },
  { id: 3, name: "Sports Shoes", price: 6000, description: "Comfortable running and training shoes.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", category: "Fashion", rating: 4.9, stock: 8 },
  { id: 4, name: "Bluetooth Speaker", price: 5200, description: "Portable speaker with deep bass.", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400", category: "Electronics", rating: 4.7, stock: 12 },
  { id: 5, name: "Laptop Backpack", price: 2800, description: "Durable backpack with laptop padding.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400", category: "Accessories", rating: 4.3, stock: 20 },
  { id: 6, name: "Wireless Mouse", price: 1500, description: "Smooth tracking and ergonomic design.", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400", category: "Electronics", rating: 4.2, stock: 35 },
  { id: 7, name: "Mechanical Keyboard", price: 7500, description: "Fast response mechanical keys.", image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400", category: "Electronics", rating: 4.9, stock: 5 },
  { id: 8, name: "USB Flash Drive 64GB", price: 1200, description: "Fast data transfer and storage.", image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d5?w=400", category: "Electronics", rating: 4.0, stock: 50 },
  { id: 9, name: "External Hard Drive 1TB", price: 8500, description: "Portable storage for backups.", image: "https://images.unsplash.com/photo-1589820296158-c8b8b2c8a2f5?w=400", category: "Electronics", rating: 4.6, stock: 10 },
  { id: 10, name: "HD Webcam", price: 4000, description: "Clear video for meetings and classes.", image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400", category: "Electronics", rating: 4.4, stock: 18 },
  { id: 11, name: "Gaming Headset", price: "Ksh 4,800", description: "Surround sound with noise-cancel mic.", image: "/images/headset.jpg" },
  { id: 12, name: "Power Bank 20,000mAh", price: "Ksh 3,500", description: "Fast charging for multiple devices.", image: "/images/powerbank.jpg" },
  { id: 13, name: "Phone Stand", price: "Ksh 900", description: "Adjustable stand for desk use.", image: "/images/phonestand.jpg" },
  { id: 14, name: "Car Phone Holder", price: "Ksh 1,100", description: "Secure phone mounting in car.", image: "/images/carholder.jpg" },
  { id: 15, name: "Smartphone Tripod", price: "Ksh 2,300", description: "Stable tripod for photos and videos.", image: "/images/tripod.jpg" },

  { id: 16, name: "LED Desk Lamp", price: "Ksh 2,200", description: "Adjustable brightness and angle.", image: "/images/desklamp.jpg" },
  { id: 17, name: "Ring Light", price: "Ksh 3,800", description: "Perfect lighting for content creation.", image: "/images/ringlight.jpg" },
  { id: 18, name: "Fitness Resistance Bands", price: "Ksh 1,200", description: "Workout bands for strength training.", image: "/images/bands.jpg" },
  { id: 19, name: "Yoga Mat", price: "Ksh 2,500", description: "Non-slip mat for yoga and exercise.", image: "/images/yogamat.jpg" },
  { id: 20, name: "Skipping Rope", price: "Ksh 800", description: "Durable rope for cardio workouts.", image: "/images/rope.jpg" },

  { id: 21, name: "Water Bottle (1L)", price: "Ksh 1,000", description: "Reusable BPA-free water bottle.", image: "/images/bottle.jpg" },
  { id: 22, name: "Office Chair", price: "Ksh 12,000", description: "Comfortable ergonomic office chair.", image: "/images/chair.jpg" },
  { id: 23, name: "Laptop Stand", price: "Ksh 2,600", description: "Improves posture and airflow.", image: "/images/laptopstand.jpg" },
  { id: 24, name: "Tablet Cover", price: "Ksh 1,800", description: "Protective cover with stand.", image: "/images/tabletcover.jpg" },
  { id: 25, name: "Screen Cleaning Kit", price: "Ksh 700", description: "Clean screens safely and easily.", image: "/images/cleankit.jpg" },

  { id: 26, name: "Smart Bulb", price: "Ksh 1,900", description: "Control lighting with your phone.", image: "/images/smartbulb.jpg" },
  { id: 27, name: "Extension Cable", price: "Ksh 1,400", description: "Multiple sockets with surge protection.", image: "/images/extension.jpg" },
  { id: 28, name: "Portable Fan", price: "Ksh 2,300", description: "Rechargeable desk fan.", image: "/images/fan.jpg" },
  { id: 29, name: "Digital Alarm Clock", price: "Ksh 1,600", description: "LED display with alarm function.", image: "/images/alarm.jpg" },
  { id: 30, name: "Wall Clock", price: "Ksh 1,300", description: "Modern silent wall clock.", image: "/images/wallclock.jpg" },

  { id: 31, name: "Electric Kettle", price: "Ksh 3,900", description: "Fast boiling electric kettle.", image: "/images/kettle.jpg" },
  { id: 32, name: "Blender", price: "Ksh 6,800", description: "Powerful blender for smoothies.", image: "/images/blender.jpg" },
  { id: 33, name: "Toaster", price: "Ksh 4,200", description: "Two-slice toaster with timer.", image: "/images/toaster.jpg" },
  { id: 34, name: "Rice Cooker", price: "Ksh 7,200", description: "Automatic rice cooking.", image: "/images/ricecooker.jpg" },
  { id: 35, name: "Microwave Oven", price: "Ksh 18,000", description: "Compact microwave for quick meals.", image: "/images/microwave.jpg" },

  { id: 36, name: "Men’s Wrist Watch", price: "Ksh 5,500", description: "Classic analog wrist watch.", image: "/images/watch.jpg" },
  { id: 37, name: "Sunglasses", price: "Ksh 2,000", description: "UV-protected stylish sunglasses.", image: "/images/sunglasses.jpg" },
  { id: 38, name: "Leather Wallet", price: "Ksh 1,700", description: "Genuine leather wallet.", image: "/images/wallet.jpg" },
  { id: 39, name: "Travel Duffel Bag", price: "Ksh 4,600", description: "Spacious bag for travel.", image: "/images/duffel.jpg" },
  { id: 40, name: "Casual Sneakers", price: "Ksh 5,800", description: "Stylish everyday sneakers.", image: "/images/sneakers.jpg" },

  { id: 41, name: "Phone Case", price: "Ksh 1,000", description: "Shockproof phone protection.", image: "/images/phonecase.jpg" },
  { id: 42, name: "Charging Cable", price: "Ksh 600", description: "Fast charging USB cable.", image: "/images/cable.jpg" },
  { id: 43, name: "Wireless Charger", price: "Ksh 2,700", description: "Qi-certified wireless charging pad.", image: "/images/wirelesscharger.jpg" },
  { id: 44, name: "Mini Projector", price: "Ksh 15,000", description: "Portable projector for movies.", image: "/images/projector.jpg" },
  { id: 45, name: "Sound Bar", price: "Ksh 11,500", description: "Enhanced TV audio experience.", image: "/images/soundbar.jpg" },

  { id: 46, name: "Electric Iron", price: "Ksh 3,200", description: "Efficient steam iron.", image: "/images/iron.jpg" },
  { id: 47, name: "Hair Dryer", price: "Ksh 2,900", description: "Quick drying with heat control.", image: "/images/hairdryer.jpg" },
  { id: 48, name: "Shaving Kit", price: "Ksh 2,400", description: "Complete grooming kit.", image: "/images/shaving.jpg" },
  { id: 49, name: "Bluetooth Earphones", price: "Ksh 2,600", description: "Lightweight wireless earphones.", image: "/images/earphones.jpg" },
  { id: 50, name: "Smart Scale", price: "Ksh 4,800", description: "Digital scale with body metrics.", image: "/images/scale.jpg" },
];


const categories = ["All", "Electronics", "Fashion", "Home & Kitchen", "Accessories", "Health & Fitness", "Office"];
const sortOptions = [
  { value: "default", label: "Recommended" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "name", label: "Name A-Z" },
  { value: "rating", label: "Highest Rated" },
];

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState("grid");
  const [cart, setCart] = useState({});
  const productsPerPage = 12;

  // Filter and sort products
  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch(sortBy) {
        case "price-low": return a.price - b.price;
        case "price-high": return b.price - a.price;
        case "name": return a.name.localeCompare(b.name);
        case "rating": return b.rating - a.rating;
        default: return 0;
      }
    });

  // Calculate pagination
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const handleAddToCart = (productId) => {
    setCart(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
    // Animation/feedback could be added here
  };

  const formatPrice = (price) => `Ksh ${price.toLocaleString()}`;

  const renderStars = (rating) => {
  // Handle undefined/null ratings
  if (rating === undefined || rating === null) {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 text-gray-300" />
        ))}
        <span className="ml-2 text-sm text-gray-400">No reviews</span>
      </div>
    );
  }
  
  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
        />
      ))}
      <span className="ml-2 text-sm text-gray-600">{rating.toFixed(1)}</span>
    </div>
  );
};

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Amazing Products</h1>
          <p className="text-xl text-blue-100">Shop from our wide collection of 50+ premium items</p>
        </div>
      </div>

      {/* Controls Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8">
          {/* Search Bar */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Controls */}
          <div className="flex flex-wrap gap-4 items-center">
            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Sort Options */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>

            {/* View Toggle */}
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? 'bg-blue-100 text-blue-600' : 'bg-white text-gray-600'}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 ${viewMode === "list" ? 'bg-blue-100 text-blue-600' : 'bg-white text-gray-600'}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing {indexOfFirstProduct + 1}-{Math.min(indexOfLastProduct, filteredProducts.length)} of {filteredProducts.length} products
            {selectedCategory !== "All" && ` in "${selectedCategory}"`}
          </p>
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-medium">{Object.keys(cart).length} items in cart</span>
          </div>
        </div>

        {/* Products Grid/List */}
        <div className={`${viewMode === "grid" ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'flex flex-col'} gap-6 mb-12`}>
          {currentProducts.map(product => (
            viewMode === "grid" ? (
              // Grid View Card
              <div
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <button
                      onClick={() => handleAddToCart(product.id)}
                      className="bg-white/90 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110"
                    >
                      <ShoppingBag className="w-5 h-5 text-gray-800" />
                    </button>
                  </div>
                  {product.stock < 10 && (
                    <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Only {product.stock} left
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">{product.name}</h3>
                    <span className="text-sm font-medium text-gray-500">{product.category}</span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                  
                  {renderStars(product.rating)}
                  
                  <div className="flex justify-between items-center mt-4">
                    <div>
                      <span className="text-2xl font-bold text-blue-600">{formatPrice(product.price)}</span>
                    </div>
                    <button
                      onClick={() => handleAddToCart(product.id)}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 active:scale-95"
                    >
                      {cart[product.id] ? `Added (${cart[product.id]})` : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              // List View Card
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6"
              >
                <div className="flex gap-6">
                  <div className="w-32 h-32 flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-1">{product.name}</h3>
                        <span className="text-sm text-blue-600 font-medium bg-blue-50 px-3 py-1 rounded-full">
                          {product.category}
                        </span>
                      </div>
                      <span className="text-2xl font-bold text-blue-600">{formatPrice(product.price)}</span>
                    </div>
                    
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        {renderStars(product.rating)}
                        <span className="text-sm text-gray-500">Stock: {product.stock}</span>
                      </div>
                      <button
                        onClick={() => handleAddToCart(product.id)}
                        className="bg-blue-600 text-white px-8 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-300"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mb-12">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {[...Array(totalPages)].map((_, i) => {
              const page = i + 1;
              if (
                page === 1 ||
                page === totalPages ||
                (page >= currentPage - 1 && page <= currentPage + 1)
              ) {
                return (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-lg font-medium ${
                      currentPage === page
                        ? 'bg-blue-600 text-white'
                        : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                );
              } else if (
                page === currentPage - 2 ||
                page === currentPage + 2
              ) {
                return <span key={page} className="px-2">...</span>;
              }
              return null;
            })}
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Categories Quick Links */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Shop by Category</h3>
          <div className="flex flex-wrap gap-3">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-all ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;