'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function CustomerDashboard() {
  const [user, setUser] = useState({
    name: 'Rashed',
    email: 'rashed@example.com',
    role: 'Customer Account',
    phone: '+1 (555) 234-5678',
    address: '123 Pizza Avenue, Apt 4B',
  });

  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('overview'); 
  const [saveMessage, setSaveMessage] = useState('');

  // Calculate order metrics dynamically
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === 'Pending').length;
  const acceptedOrders = orders.filter((o) => o.status === 'Accepted').length;
  const cancelledOrders = orders.filter(
    (o) => o.status === 'Rejected' || o.status === 'Cancelled'
  ).length;

  const handleProfileSave = (e) => {
    e.preventDefault();
    setSaveMessage('Profile details updated successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleSignOut = () => {
    console.log('Signing out...');
  };

  const userInitial = user.name ? user.name.charAt(0).toUpperCase() : 'U';

  return (
    <div className="min-h-screen bg-stone-50 text-gray-900">
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-2xl font-extrabold text-white shadow-md shadow-orange-600/20">
                {userInitial}
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
                    Your Pizza Nights
                  </span>
                  <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600">
                    {user.role}
                  </span>
                </div>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                  Welcome back, {user.name}!
                </h1>
                <p className="mt-0.5 text-sm text-gray-500">
                  Track hot deliveries, review past slices, and manage your account.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-orange-500"
              >
                <span>Order Pizza</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
              >
                Edit Profile
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50/60 px-3.5 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100"
              >
                Sign Out
              </button>
            </div>
          </div>

          <div className="mt-8 flex space-x-2 border-t border-gray-100 pt-4">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'orders', label: `My Orders (${totalOrders})` },
              { id: 'profile', label: 'Profile Settings' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'text-gray-600 hover:bg-stone-100 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {(activeTab === 'overview' || activeTab === 'orders') && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-500">Total Orders</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-base text-orange-600">
                  🍕
                </span>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-gray-900">{totalOrders}</p>
              <p className="mt-1 text-xs text-gray-400">Your all-time pizza history</p>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-500">Pending</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-base text-amber-600">
                  ⏳
                </span>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-gray-900">{pendingOrders}</p>
              <p className="mt-1 text-xs text-gray-400">Awaiting pizzeria confirmation</p>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-500">Accepted</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-base text-emerald-600">
                  🔥
                </span>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-gray-900">{acceptedOrders}</p>
              <p className="mt-1 text-xs text-gray-400">In the oven or on the way</p>
            </div>

            {/* Rejected / Cancelled */}
            <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-500">
                  Rejected / Cancelled
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-base text-red-600">
                  ✕
                </span>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-gray-900">{cancelledOrders}</p>
              <p className="mt-1 text-xs text-gray-400">Closed or refunded orders</p>
            </div>
          </div>
        )}

        {(activeTab === 'overview' || activeTab === 'orders') && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Left 2 Columns: Orders Panel */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-2">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div>
                  <h2 className="text-lg font-extrabold text-gray-900">
                    {activeTab === 'orders' ? 'All Orders' : 'Your Recent Orders'}
                  </h2>
                  <p className="text-xs text-gray-500">
                    A quick look at what&apos;s baking and delivered.
                  </p>
                </div>
                {activeTab === 'overview' && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('orders')}
                    className="text-sm font-semibold text-orange-600 hover:text-orange-500"
                  >
                    View all &rarr;
                  </button>
                )}
              </div>

              {orders.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 p-3">
                    <img
                      src="https://png.pngtree.com/png-vector/20250701/ourlarge/pngtree-pizza-logo-transparent-image-free-for-online-download-png-image_16593606.webp"
                      alt="PizzaHub Slice"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-gray-900">
                    Nothing on the table just yet.
                  </h3>
                  <p className="mt-1 max-w-sm text-sm text-gray-500">
                    Find your next wood-fired favorite and place your first hot order today.
                  </p>
                  <Link
                    href="/menu"
                    className="mt-6 inline-flex items-center justify-center rounded-xl bg-stone-900 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-orange-600"
                  >
                    Browse the Menu
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="font-bold text-gray-900">{order.pizzaName}</p>
                        <p className="text-xs text-gray-500">
                          {order.size} &bull; {order.date}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-gray-900">
                          ${Number(order.total).toFixed(2)}
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            order.status === 'Accepted'
                              ? 'bg-emerald-50 text-emerald-700'
                              : order.status === 'Pending'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-6">
              <div className="relative overflow-hidden rounded-2xl bg-stone-900 p-6 text-white shadow-sm">
                <span className="inline-block rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-400">
                  PizzaHub Community
                </span>
                <h3 className="mt-4 text-xl font-extrabold">
                  Made for the neighborhood.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                  Thanks for being part of PizzaHub! Every 5th large pizza unlocks a free garlic knot box on your next order.
                </p>
                <div className="mt-5 rounded-xl border border-stone-800 bg-stone-950/60 p-3.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-stone-400">Slice Rewards Progress</span>
                    <span className="text-orange-400">{totalOrders % 5} / 5 Orders</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-stone-800">
                    <div
                      className="h-full rounded-full bg-orange-500 transition-all"
                      style={{ width: `${((totalOrders % 5) / 5) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                    Default Delivery Info
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('profile')}
                    className="text-xs font-semibold text-orange-600 hover:text-orange-500"
                  >
                    Change
                  </button>
                </div>
                <div className="mt-4 space-y-2 text-sm text-gray-600">
                  <p className="font-semibold text-gray-900">{user.name}</p>
                  <p>{user.email}</p>
                  <p>{user.phone}</p>
                  <p className="text-xs text-gray-500">{user.address}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="mx-auto max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-extrabold text-gray-900">Profile Settings</h2>
            <p className="mt-1 text-sm text-gray-500">
              Update your name, contact number, and default pizza drop-off address.
            </p>

            {saveMessage && (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                {saveMessage}
              </div>
            )}

            <form onSubmit={handleProfileSave} className="mt-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                <input
                  type="text"
                  value={user.name}
                  onChange={(e) => setUser({ ...user, name: e.target.value })}
                  className="mt-1.5 block w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    value={user.email}
                    onChange={(e) => setUser({ ...user, email: e.target.value })}
                    className="mt-1.5 block w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Phone</label>
                  <input
                    type="text"
                    value={user.phone}
                    onChange={(e) => setUser({ ...user, phone: e.target.value })}
                    className="mt-1.5 block w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Delivery Address
                </label>
                <input
                  type="text"
                  value={user.address}
                  onChange={(e) => setUser({ ...user, address: e.target.value })}
                  className="mt-1.5 block w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className="rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-orange-500"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}