'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Get cart count from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      const cart = JSON.parse(savedCart);
      const count = cart.reduce((sum: number, item: { quantity: number }) => sum + item.quantity, 0);
      setCartCount(count);
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/directions', label: 'Directions' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'glass-dark shadow-2xl py-2' 
          : 'bg-transparent py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-teal-500 via-orange-500 to-purple-600 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 shadow-lg">
                  <span className="text-white font-bold text-xl sm:text-2xl">HS</span>
                </div>
                <div className="absolute -inset-1 bg-gradient-to-br from-teal-500 via-orange-500 to-purple-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg sm:text-xl font-bold gradient-text">Hafiz Sajid</h1>
                <p className="text-xs sm:text-sm text-gray-400">Veterinary Medicines</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-gray-300 hover:text-white transition-colors duration-300 group"
                >
                  <span className="relative z-10">{link.label}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-purple-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-teal-500 to-purple-500 group-hover:w-full transition-all duration-300"></div>
                </Link>
              ))}
            </div>

            {/* Desktop Right Section */}
            <div className="hidden lg:flex items-center space-x-4">
              <Link
                href="/cart"
                className="relative p-3 rounded-xl glass hover:bg-white/20 transition-all duration-300 group"
              >
                <svg className="w-6 h-6 text-teal-400 group-hover:text-teal-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center text-xs text-white font-bold animate-pulse">
                    {cartCount}
                  </span>
                )}
              </Link>
              
              <Link
                href="/admin/login"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-lg hover:shadow-purple-500/30 transform hover:-translate-y-0.5 transition-all duration-300"
              >
                Admin
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center space-x-3">
              <Link
                href="/cart"
                className="relative p-2 rounded-xl glass"
              >
                <svg className="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center text-xs text-white font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>
              
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-xl glass hover:bg-white/20 transition-all duration-300"
                aria-label="Toggle menu"
              >
                <div className="w-6 h-6 relative">
                  <span className={`absolute left-0 w-6 h-0.5 bg-gradient-to-r from-teal-400 to-purple-400 transition-all duration-300 ${isOpen ? 'top-[11px] rotate-45' : 'top-1'}`}></span>
                  <span className={`absolute left-0 top-[11px] w-6 h-0.5 bg-gradient-to-r from-orange-400 to-pink-400 transition-all duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                  <span className={`absolute left-0 w-6 h-0.5 bg-gradient-to-r from-purple-400 to-teal-400 transition-all duration-300 ${isOpen ? 'top-[11px] -rotate-45' : 'top-5'}`}></span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
        isOpen ? 'visible' : 'invisible'
      }`}>
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-gradient-to-br from-slate-900/95 via-purple-900/90 to-slate-900/95 backdrop-blur-xl transition-opacity duration-500 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsOpen(false)}
        ></div>
        
        {/* Menu Content */}
        <div className={`absolute top-0 right-0 h-full w-full max-w-sm transition-transform duration-500 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="h-full flex flex-col pt-24 pb-8 px-6">
            {/* Decorative Elements */}
            <div className="absolute top-20 right-10 w-32 h-32 bg-gradient-to-br from-teal-500/20 to-purple-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-40 left-5 w-40 h-40 bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-full blur-3xl"></div>
            
            {/* Navigation Links */}
            <nav className="flex-1 space-y-2 relative z-10">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block w-full group`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="relative p-4 rounded-2xl glass hover:bg-white/10 transition-all duration-300 overflow-hidden">
                    {/* Animated Border */}
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute inset-0 rounded-2xl" style={{
                        background: 'linear-gradient(90deg, #0D9488, #F97316, #8B5CF6, #EC4899)',
                        padding: '2px',
                        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        WebkitMaskComposite: 'xor',
                        maskComposite: 'exclude',
                      }}></div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium text-gray-200 group-hover:text-white transition-colors">
                        {link.label}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500/30 to-purple-500/30 flex items-center justify-center transform group-hover:translate-x-1 group-hover:scale-110 transition-all duration-300">
                        <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </nav>
            
            {/* Admin Button */}
            <div className="space-y-4 relative z-10">
              <Link
                href="/admin/login"
                onClick={() => setIsOpen(false)}
                className="block w-full p-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-center text-white font-semibold transform hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-purple-500/30"
              >
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Admin Login</span>
                </div>
              </Link>
              
              {/* Contact Info */}
              <div className="p-4 rounded-2xl glass text-center">
                <p className="text-sm text-gray-400">Need Help?</p>
                <a href="tel:03084591993" className="text-teal-400 font-medium hover:text-teal-300 transition-colors">
                  0308 4591993
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}