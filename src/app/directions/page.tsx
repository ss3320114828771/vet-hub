'use client';

import { useEffect, useState } from 'react';
import { shopInfo } from '@/lib/data';

export default function DirectionsPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const landmarks = [
    { name: 'From Bhawana City', instruction: 'Head towards Adlana village road, approximately 10 minute drive from main bazaar.' },
    { name: 'From Chiniot City', instruction: 'Take the Bhawana road, continue for about 25km, then turn left at Adlana signboard.' },
    { name: 'Nearby Landmark', instruction: 'Located near the main bus stop of Adlana village, next to the local grocery market.' },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-cyan-900/20 to-slate-900"></div>
        <div className="absolute top-10 right-10 w-96 h-96 bg-teal-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 pt-24 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Header Section */}
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="inline-block px-4 py-2 rounded-full glass text-cyan-400 text-sm mb-4">
              Our Location
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              How to <span className="gradient-text">Find Us</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Visit our shop for the best veterinary medicines and expert advice for your livestock.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-start">
            
            {/* Map Section */}
            <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="rounded-3xl overflow-hidden glow-border">
                <div className="aspect-video w-full">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d34062.7!2d72.5!3d31.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x392252c56b0105b5%3A0x82c0b1c5c6d5e47!2sBhawana%2C%20Chiniot%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1600000000000!5m2!1sen!2s"
                    className="w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
              
              {/* Quick Contact below map */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                 <a
                  href="tel:03084591993"
                  className="p-4 rounded-2xl glass flex items-center justify-center gap-3 text-white hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <span className="font-medium">Call Us</span>
                </a>
                
                <a
                  href="https://maps.google.com/?q=Adlana+Bhawana+Chiniot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl glass flex items-center justify-center gap-3 text-white hover:bg-white/10 transition-all duration-300 group"
                >
                   <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span className="font-medium">Open Maps</span>
                </a>
              </div>
            </div>

            {/* Info & Directions Section */}
            <div className={`space-y-6 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              
              {/* Address Card */}
              <div className="p-6 rounded-3xl glass">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-teal-500/30">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">Shop Address</h3>
                    <p className="text-gray-400">{shopInfo.address}</p>
                  </div>
                </div>
              </div>

              {/* Directions List */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white">Directions</h2>
                {landmarks.map((item, index) => (
                  <div 
                    key={index} 
                    className="p-5 rounded-2xl glass hover:bg-white/10 transition-all duration-300 group cursor-default"
                  >
                    <div className="flex items-center gap-4 mb-2">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
                        {index + 1}
                      </div>
                      <h4 className="text-lg font-semibold text-white">{item.name}</h4>
                    </div>
                    <p className="text-gray-400 ml-14">{item.instruction}</p>
                  </div>
                ))}
              </div>

              {/* Business Hours Card */}
              <div className="p-6 rounded-3xl glass">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Business Hours</h3>
                    <p className="text-sm text-gray-400">Open 7 days a week</p>
                  </div>
                </div>
                <div className="space-y-2 ml-16">
                  <div className="flex justify-between text-gray-300">
                    <span>Monday - Saturday</span>
                    <span className="font-medium text-teal-400">{shopInfo.hours.weekdays}</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Sunday</span>
                    <span className="font-medium text-orange-400">{shopInfo.hours.sunday}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}