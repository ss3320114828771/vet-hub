'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { products, shopInfo } from '@/lib/data';

export default function AdminDashboard() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check authentication state
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    if (isLoggedIn !== 'true') {
      router.push('/admin/login');
    } else {
      setLoading(false);
      // Trigger animation after mount
      setTimeout(() => setIsVisible(true), 100);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    router.push('/admin/login');
  };

  // Stats calculation
  const stats = [
    { label: 'Total Products', value: products.length, color: 'from-teal-500 to-cyan-500', icon: '📦', change: '+5 this month' },
    { label: 'Categories', value: 12, color: 'from-orange-500 to-red-500', icon: '📁', change: 'Active' },
    { label: 'Low Stock Items', value: products.filter(p => p.stock < 30).length, color: 'from-purple-500 to-pink-500', icon: '⚠️', change: 'Needs attention' },
    { label: 'Inventory Value', value: `Rs. ${products.reduce((sum, p) => sum + p.price * p.stock, 0).toLocaleString()}`, color: 'from-green-500 to-emerald-500', icon: '💰', change: 'Estimated' },
  ];

  // Mock orders data
  const recentOrders = [
    { id: '#001', customer: 'Farmer Ahmed', items: 5, total: 12500, status: 'Completed', statusColor: 'bg-green-500/20 text-green-400' },
    { id: '#002', customer: 'Livestock Farm', items: 12, total: 38000, status: 'Pending', statusColor: 'bg-yellow-500/20 text-yellow-400' },
    { id: '#003', customer: 'Poultry Farm XYZ', items: 8, total: 22000, status: 'Completed', statusColor: 'bg-green-500/20 text-green-400' },
    { id: '#004', customer: 'Cattle Ranch', items: 3, total: 8500, status: 'Processing', statusColor: 'bg-blue-500/20 text-blue-400' },
  ];

  // Loading Spinner while checking auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="w-16 h-16 border-4 border-t-teal-500 border-r-transparent border-b-purple-500 border-l-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"></div>
        {/* Fix for the error: Completed the className and tags */}
        <div className="absolute top-0 left-0 w-full h-full" style={{ background: 'radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.15), transparent 50%)' }}></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 pt-24 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-gray-400 mt-1">Welcome back, {shopInfo.owner.split(' ')[0]}</p>
            </div>
            <div className="flex gap-3">
               <Link href="/" className="px-4 py-2 rounded-xl glass text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300 text-sm">
                 View Shop
               </Link>
               <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-pink-600 text-white text-sm font-medium hover:shadow-lg hover:shadow-red-500/30 transition-all duration-300"
               >
                 Logout
               </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`p-6 rounded-3xl glass hover:bg-white/10 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-2xl shadow-lg`}>
                    {stat.icon}
                  </div>
                </div>
                <h3 className="text-gray-400 text-sm mb-1">{stat.label}</h3>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-2">{stat.change}</p>
              </div>
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Recent Orders Table */}
            <div className={`lg:col-span-2 rounded-3xl glass overflow-hidden transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="p-6 border-b border-white/10">
                <h2 className="text-xl font-semibold text-white">Recent Orders</h2>
                <p className="text-sm text-gray-500">Latest transactions from customers</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-4 px-6 text-gray-400 text-xs uppercase tracking-wider">Order ID</th>
                      <th className="text-left py-4 px-6 text-gray-400 text-xs uppercase tracking-wider">Customer</th>
                      <th className="text-left py-4 px-6 text-gray-400 text-xs uppercase tracking-wider">Status</th>
                      <th className="text-right py-4 px-6 text-gray-400 text-xs uppercase tracking-wider">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="py-4 px-6 text-gray-300 font-medium">{order.id}</td>
                        <td className="py-4 px-6 text-white">{order.customer}</td>
                        <td className="py-4 px-6">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${order.statusColor}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right text-white font-medium">Rs. {order.total.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions / Info */}
            <div className={`space-y-6 transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              
              {/* Shop Info */}
              <div className="p-6 rounded-3xl glass">
                <h3 className="text-lg font-semibold text-white mb-4">Shop Information</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Owner</span>
                    <span className="text-white">{shopInfo.owner}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Phone</span>
                    <span className="text-white">{shopInfo.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Location</span>
                    <span className="text-white text-right text-xs">{shopInfo.address.split(',').slice(0, 2).join(',')}</span>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="p-6 rounded-3xl glass">
                <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
                <div className="space-y-3">
                   <Link href="/products" className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group">
                     <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                       </svg>
                     </div>
                     <div className="text-left">
                       <p className="text-white font-medium">Add Product</p>
                       <p className="text-gray-500 text-xs">Update inventory</p>
                     </div>
                   </Link>
                   
                   <Link href="/contact" className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group">
                     <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                     </div>
                     <div className="text-left">
                       <p className="text-white font-medium">Messages</p>
                       <p className="text-gray-500 text-xs">View inquiries</p>
                     </div>
                   </Link>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}