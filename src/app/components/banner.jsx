import React from 'react';
import Link from 'next/link';

export default function Banner() {
  return (
    <section className="relative overflow-hidden bg-stone-950 text-white">
      <div className="absolute inset-0">
        <img
          src="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcR11sP1RcFQKJX2lOg-t6Yc3b1tWHW0mO4Wl8rZ-EbPzhKEqi46nbKG144NqhYn9RH4gYRySeXEF8YBHrw"
          alt="Fresh wood-fired pepperoni pizza with melted cheese on a dark table"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/85 to-stone-950/30" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-32 lg:px-8 flex justify-between">
        <div className="">
             <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Craving Real Pizza?{' '}
            <span className="block text-orange-500">
              Welcome to PizzaHub.
            </span>
          </h1>

        </div>
        <div className="max-w-2xl py-20">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-400 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
            Wood-Fired &amp; Delivered Hot
          </div>
          <p className="mt-6 text-base leading-relaxed text-stone-300 sm:text-lg">
            Hand-stretched 48-hour fermented dough, crushed San Marzano tomatoes, and bubbling 100% mozzarella baked in our stone oven and rushed straight to your door.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/menu"
              className="inline-flex items-center justify-center rounded-xl bg-orange-600 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-orange-600/25 transition-all hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
            >
              Browse Full Menu
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-xl border border-stone-700 bg-stone-900/70 px-7 py-3.5 text-base font-semibold text-stone-200 backdrop-blur-sm transition-colors hover:border-stone-500 hover:bg-stone-800 hover:text-white"
            >
              Claim 20% Off First Order
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-stone-800/80 pt-6 text-sm">
            <div>
              <p className="font-bold text-white">30 Mins</p>
              <p className="mt-0.5 text-xs text-stone-400">Average Delivery</p>
            </div>
            <div>
              <p className="font-bold text-white">4.9 ★ Rating</p>
              <p className="mt-0.5 text-xs text-stone-400">2,400+ Happy Lovers</p>
            </div>
            <div>
              <p className="font-bold text-white">Fresh Daily</p>
              <p className="mt-0.5 text-xs text-stone-400">Zero Frozen Dough</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}