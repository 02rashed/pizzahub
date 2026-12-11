
import React from 'react';
import Link from 'next/link';

export default function Footer() {

  return (
    <footer className="border-t border-gray-200 bg-gray-50 text-gray-600">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex justify-between">
          
          {/* COLUMN 1: Brand Logo & Tagline */}
          <div className="flex flex-col items-start">
            <Link href="/" className="group flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden transition-transform duration-200 group-hover:scale-105">
                <img
                  src="https://png.pngtree.com/png-vector/20250701/ourlarge/pngtree-pizza-logo-transparent-image-free-for-online-download-png-image_16593606.webp"
                  alt="Pizza Shop Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold leading-none tracking-tight text-gray-900">
                  PizzaHub
                </span>
                <span className="mt-1 text-xs font-semibold tracking-wide text-orange-600">
                  Hot, fresh &amp; fired to perfection.
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-500">
              Hand-tossed dough, rich San Marzano tomato sauce, and 100% real mozzarella baked fresh to order.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
              Visit &amp; Hours
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-500">
              <li>123 Pizza Avenue, Food District</li>
              <li>Mon – Thu: 11:00 AM – 10:00 PM</li>
              <li>Fri – Sun: 11:00 AM – 11:30 PM</li>
              <li className="pt-1 font-medium text-gray-800">
                Order by Phone: (555) 123-4567
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM BAR: Copyright */}
        <div className="mt-10 border-t border-gray-200 pt-6 text-center text-xs text-gray-500 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>&copy; 2026 PizzaHub. All rights reserved.</p>
          <div className="mt-3 flex justify-center gap-6 sm:mt-0">
            <Link href="/privacy" className="transition-colors hover:text-gray-900">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-gray-900">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}