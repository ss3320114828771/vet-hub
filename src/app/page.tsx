'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { products, shopInfo } from '@/lib/data';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 5);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const featuredProducts = products.slice(0, 6);

  const stats = [
    { number: '500+', label: 'Products', color: 'from-teal-500 to-cyan-500' },
    { number: '1000+', label: 'Happy Customers', color: 'from-orange-500 to-amber-500' },
    { number: '15+', label: 'Years Experience', color: 'from-purple-500 to-violet-500' },
    { number: '24/7', label: 'Support', color: 'from-pink-500 to-rose-500' },
  ];

  const services = [
    {
      title: 'Cattle Medicines',
      description: 'Complete range of medicines for cows, buffaloes, and bulls',
      icon: '🐄',
      color: 'from-teal-500 to-emerald-600',
      delay: '0ms'
    },
    {
      title: 'Poultry Care',
      description: 'Vaccines and medicines for chickens, ducks, and turkeys',
      icon: '🐔',
      color: 'from-orange-500 to-red-600',
      delay: '100ms'
    },
    {
      title: 'Small Animals',
      description: 'Healthcare products for goats, sheep, and other livestock',
      icon: '🐐',
      color: 'from-purple-500 to-indigo-600',
      delay: '200ms'
    },
    {
      title: 'Supplements',
      description: 'Vitamins and minerals for optimal animal health',
      icon: '💊',
      color: 'from-pink-500 to-rose-600',
      delay: '300ms'
    },
    {
      title: 'Farm Equipment',
      description: 'Essential tools and equipment for modern farming',
      icon: '🚜',
      color: 'from-cyan-500 to-blue-600',
      delay: '400ms'
    },
    {
      title: 'Expert Advice',
      description: 'Professional guidance for animal healthcare needs',
      icon: '👨‍⚕️',
      color: 'from-amber-500 to-yellow-600',
      delay: '500ms'
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"></div>
        
        {/* Floating Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-orange-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 right-1/4 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `linear-gradient(rgba(13, 148, 136, 0.1) 1px, transparent 1px), 
                           linear-gradient(90deg, rgba(13, 148, 136, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className={`space-y-8 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-sm text-gray-300">Open Now - Quality Veterinary Care</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                <span className="text-white">Your Trusted</span>
                <br />
                <span className="gradient-text">Veterinary Medicine</span>
                <br />
                <span className="text-white">Partner</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-gray-300 max-w-xl">
                Premium quality medicines and supplements for all your livestock needs. 
                Serving farmers with dedication and expertise for over 15 years.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/products"
                  className="group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold text-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-teal-500/30 hover:-translate-y-1"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Explore Products
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
                
                <Link
                  href="/contact"
                  className="group px-8 py-4 rounded-2xl glass text-white font-semibold text-lg transition-all duration-300 hover:bg-white/20 hover:-translate-y-1"
                >
                  <span className="flex items-center justify-center gap-2">
                    Contact Us
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </span>
                </Link>
              </div>
              
              {/* Owner Info */}
              <div className="flex items-center gap-4 p-4 rounded-2xl glass">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                  HS
                </div>
                <div>
                  <p className="font-semibold text-white">{shopInfo.owner}</p>
                  <p className="text-sm text-gray-400">Owner & Veterinary Expert</p>
                </div>
              </div>
            </div>
            
            {/* Hero Images */}
            <div className="relative hidden lg:block">
              <div className="relative w-full h-[500px]">
                {/* Main Image */}
                <div className="absolute inset-0 rounded-3xl overflow-hidden glow-border">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/30 to-purple-500/30 animate-pulse"></div>
                  <img
                    src={`/n${currentSlide + 1}.jpeg`}
                    alt="Veterinary Medicines"
                    className="w-full h-full object-cover transition-opacity duration-1000"
                    key={currentSlide}
                  />
                </div>
                
                {/* Floating Cards */}
                <div className="absolute -left-8 top-10 p-4 rounded-2xl glass floating">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-semibold">Quality Assured</p>
                      <p className="text-xs text-gray-400">100% Genuine Products</p>
                    </div>
                  </div>
                </div>
                
                <div className="absolute -right-8 bottom-20 p-4 rounded-2xl glass floating-delay-2">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-semibold">Fast Delivery</p>
                      <p className="text-xs text-gray-400">Quick Service</p>
                    </div>
                  </div>
                </div>
                
                <div className="absolute left-10 bottom-0 p-4 rounded-2xl glass floating-delay-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-semibold">Expert Support</p>
                      <p className="text-xs text-gray-400">Professional Advice</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group p-6 rounded-3xl glass text-center transition-all duration-500 hover:scale-105 hover:bg-white/10"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  {stat.number}
                </div>
                <p className="text-gray-400 text-sm sm:text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full glass text-teal-400 text-sm mb-4">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              What We <span className="gradient-text">Offer</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Comprehensive veterinary healthcare solutions for all types of livestock and poultry
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative p-6 rounded-3xl glass overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:bg-white/10"
                style={{ animationDelay: service.delay }}
              >
                {/* Gradient Border on Hover */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 rounded-3xl" style={{
                    background: `linear-gradient(135deg, rgba(13, 148, 136, 0.3), rgba(249, 115, 22, 0.3), rgba(139, 92, 246, 0.3))`,
                    padding: '2px',
                  }}></div>
                </div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-3xl mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
                  <p className="text-gray-400">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full glass text-orange-400 text-sm mb-4">
              Featured Products
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Popular <span className="gradient-text">Products</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Top-quality veterinary medicines trusted by farmers across the region
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className="group card-3d relative rounded-3xl glass overflow-hidden transition-all duration-500"
              >
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-xs font-medium">
                    {product.category}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-teal-400 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                        Rs. {product.price.toLocaleString()}
                      </span>
                    </div>
                    <Link
                      href="/products"
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-medium hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:shadow-2xl hover:shadow-purple-500/30 hover:-translate-y-1 transition-all duration-300"
            >
              View All Products
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative p-8 sm:p-12 rounded-3xl overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 animated-bg opacity-90"></div>
            <div className="absolute inset-0 bg-black/40"></div>
            
            <div className="relative z-10 text-center">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
                Need Expert Advice?
              </h2>
              <p className="text-gray-200 mb-8 max-w-xl mx-auto">
                Contact us for professional guidance on animal healthcare. We are here to help you with the best solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:03084591993"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white text-gray-900 font-semibold hover:bg-gray-100 hover:shadow-xl transition-all duration-300"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Now
                </a>
                <a
                  href="https://wa.me/923084591993"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-green-500 text-white font-semibold hover:bg-green-600 hover:shadow-xl hover:shadow-green-500/30 transition-all duration-300"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}