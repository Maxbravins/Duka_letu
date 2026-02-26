import { useState, useEffect } from 'react';
import { ArrowRight, ShoppingBag, Star, Truck, Shield, CreditCard } from 'lucide-react';

function Homepage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const heroSlides = [
    {
      title: "Premium Quality",
      subtitle: "Discover products that redefine excellence",
      bgColor: "bg-gradient-to-r from-blue-600 to-purple-600",
      image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600"
    },
    {
      title: "Amazing Deals",
      subtitle: "Up to 50% off on selected items",
      bgColor: "bg-gradient-to-r from-emerald-500 to-cyan-500",
      image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1600"
    },
    {
      title: "Fast Delivery",
      subtitle: "Free shipping on orders above Ksh 5,000",
      bgColor: "bg-gradient-to-r from-orange-500 to-pink-500",
      image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w-1600"
    }
  ];

  const features = [
    { icon: <Truck className="w-6 h-6" />, title: "Free Shipping", desc: "On orders over Ksh 5,000" },
    { icon: <Shield className="w-6 h-6" />, title: "Secure Payment", desc: "100% secure transactions" },
    { icon: <CreditCard className="w-6 h-6" />, title: "Easy Returns", desc: "30-day return policy" },
    { icon: <Star className="w-6 h-6" />, title: "Quality Guarantee", desc: "Premium products only" }
  ];

  const featuredProducts = [
    { id: 1, name: "Smart Watch Pro", price: "Ksh 4,500", rating: 4.8, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", tag: "Bestseller" },
    { id: 2, name: "Wireless Earbuds", price: "Ksh 3,000", rating: 4.5, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", tag: "Sale" },
    { id: 3, name: "Premium Sports Shoes", price: "Ksh 6,000", rating: 4.9, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", tag: "New" },
    { id: 4, name: "Bluetooth Speaker", price: "Ksh 5,200", rating: 4.7, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400", tag: "Trending" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${currentSlide === index ? 'opacity-100' : 'opacity-0'}`}
          >
            <div className={`absolute inset-0 ${slide.bgColor} opacity-90`} />
            <img 
              src={slide.image} 
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
            
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-6 w-full">
                <div className="max-w-xl">
                  <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-xl text-gray-200 mb-8">
                    {slide.subtitle}
                  </p>
                  <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
                    Shop Now <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${currentSlide === index ? 'bg-white w-8' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Products</h2>
            <p className="text-gray-600 text-lg">Curated collection of our best selling items</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div 
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {product.tag && (
                    <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-semibold ${
                      product.tag === 'Bestseller' ? 'bg-orange-500 text-white' :
                      product.tag === 'Sale' ? 'bg-red-500 text-white' :
                      product.tag === 'New' ? 'bg-green-500 text-white' :
                      'bg-blue-500 text-white'
                    }`}>
                      {product.tag}
                    </span>
                  )}
                  <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ShoppingBag className="w-5 h-5 text-gray-800" />
                  </button>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold">{product.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4">Premium quality with warranty</p>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-blue-600">{product.price}</span>
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-300 active:scale-95">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all duration-300">
              View All Products →
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Join Thousands of Happy Customers
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Experience shopping like never before with Dukaletu
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all">
              Start Shopping
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-white/10 transition-all">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Homepage;