'use client';

import { useEffect, useState } from 'react';
import { shopInfo } from '@/lib/data';

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      title: 'Quality Products',
      description: 'We source only genuine and high-quality veterinary medicines from trusted manufacturers.',
      icon: '✓',
      color: 'from-teal-500 to-emerald-600'
    },
    {
      title: 'Expert Guidance',
      description: 'Professional advice and guidance for all your animal healthcare needs.',
      icon: '⚡',
      color: 'from-orange-500 to-red-600'
    },
    {
      title: 'Wide Range',
      description: 'Comprehensive selection of medicines, supplements, and healthcare products.',
      icon: '📦',
      color: 'from-purple-500 to-indigo-600'
    },
    {
      title: 'Fair Pricing',
      description: 'Competitive and transparent pricing with no hidden costs.',
      icon: '💰',
      color: 'from-pink-500 to-rose-600'
    }
  ];

  const timeline = [
    { year: '2009', title: 'Established', description: 'Started veterinary medicine shop in Village Adlana' },
    { year: '2012', title: 'Expansion', description: 'Expanded product range to include all livestock medicines' },
    { year: '2016', title: 'Growth', description: 'Became trusted supplier for surrounding villages' },
    { year: '2020', title: 'Modernization', description: 'Introduced new product lines and better services' },
    { year: '2024', title: 'Digital Era', description: 'Launched online platform for better customer service' },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"></div>
        <div className="absolute top-20 left-20 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 pt-24 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="inline-block px-4 py-2 rounded-full glass text-teal-400 text-sm mb-4">
              About Us
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Know <span className="gradient-text">Our Story</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Dedicated to providing quality veterinary healthcare solutions since 2009
            </p>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className={`space-y-6 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Trusted Veterinary Care Provider
              </h2>
              <p className="text-gray-300 leading-relaxed">
                Welcome to Hafiz Sajid Veterinary Medicines, your trusted partner in animal healthcare. 
                Established with a vision to provide quality veterinary medicines to farmers and livestock owners, 
                we have been serving the community with dedication and expertise.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Located in Village Adlana, Tehsil Bhawana, District Chiniot, we offer a comprehensive range 
                of veterinary products including antibiotics, supplements, dewormers, vaccines, and healthcare 
                products for all types of livestock and poultry.
              </p>
              
              <div className="p-6 rounded-2xl glass">
                <h3 className="text-xl font-semibold text-white mb-4">Our Owner</h3>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl">
                    HS
                  </div>
                  <div>
                    <p className="font-semibold text-white text-lg">{shopInfo.owner}</p>
                    <p className="text-gray-400">Veterinary Medicine Expert</p>
                    <p className="text-teal-400 text-sm">{shopInfo.phone}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="relative">
                <div className="aspect-square rounded-3xl overflow-hidden glow-border">
                  <img
                    src="/n1.jpeg"
                    alt="Hafiz Sajid Veterinary Medicines Shop"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 p-6 rounded-2xl glass">
                  <p className="text-3xl font-bold gradient-text">15+</p>
                  <p className="text-gray-400 text-sm">Years of Service</p>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`p-6 rounded-3xl glass text-center transition-all duration-500 hover:scale-105 hover:bg-white/10 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div className={`transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-12">
              Our <span className="gradient-text">Journey</span>
            </h2>
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-teal-500 via-purple-500 to-pink-500 rounded-full hidden sm:block"></div>
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-8 ${index % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}
                  >
                    <div className={`flex-1 ${index % 2 === 0 ? 'sm:text-right' : 'sm:text-left'} hidden sm:block`}>
                      <div className="p-6 rounded-2xl glass inline-block">
                        <span className="text-teal-400 font-bold">{item.year}</span>
                        <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                        <p className="text-gray-400 text-sm">{item.description}</p>
                      </div>
                    </div>
                    <div className="w-4 h-4 rounded-full bg-gradient-to-br from-teal-500 to-purple-600 flex-shrink-0 hidden sm:block"></div>
                    <div className="flex-1 sm:hidden">
                      <div className="p-6 rounded-2xl glass">
                        <span className="text-teal-400 font-bold">{item.year}</span>
                        <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                        <p className="text-gray-400 text-sm">{item.description}</p>
                      </div>
                    </div>
                    <div className="flex-1 hidden sm:block"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="mt-20 p-8 rounded-3xl glass text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Visit Our Shop</h3>
            <p className="text-gray-300 mb-6">{shopInfo.address}</p>
            <a
              href="https://maps.google.com/?q=Adlana+Bhawana+Chiniot"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-medium hover:shadow-lg hover:shadow-teal-500/30 transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}