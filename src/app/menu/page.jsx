'use client';

import React, { useState, useEffect } from 'react';

const API_URL = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/pizzaCollection`;

export default function PizzaMenu() {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSizes, setSelectedSizes] = useState({});
  const [orderedToast, setOrderedToast] = useState(null);

  const fetchPizzas = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(API_URL, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`Failed to fetch pizzas (${response.status})`);
      }
      const data = await response.json();
      setPizzas(Array.isArray(data) ? data : data.pizzas || []);
    } catch (err) {
      setError(err.message || 'Could not load pizzas from the server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPizzas();
  }, []);

  const categories = ['All', ...new Set(pizzas.map((pizza) => pizza.category).filter(Boolean))];

  const filteredPizzas =
    selectedCategory === 'All'
      ? pizzas
      : pizzas.filter((pizza) => pizza.category === selectedCategory);

  const getPizzaKey = (pizza, index) => pizza._id || pizza.id || index;

  const getSelectedSizeIndex = (pizza, index) => {
    const key = getPizzaKey(pizza, index);
    if (selectedSizes[key] !== undefined) {
      return selectedSizes[key];
    }
    return pizza.sizes?.length > 1 ? 1 : 0;
  };

  const handleSizeChange = (key, sizeIndex) => {
    setSelectedSizes((prev) => ({
      ...prev,
      [key]: sizeIndex,
    }));
  };

  const handleOrderNow = (pizza, chosenSize) => {
    console.log('Ordering:', {
      id: pizza._id || pizza.id,
      name: pizza.name,
      size: chosenSize?.size,
      price: chosenSize?.price,
    });

    setOrderedToast(
      `${pizza.name}${chosenSize?.size ? ` (${chosenSize.size})` : ''} added to your order!`
    );
    setTimeout(() => setOrderedToast(null), 3000);
  };

  return (
    <section className="bg-stone-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Fresh From The Oven
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Explore Our Pizza Menu
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-500 sm:text-base">
            Pick your favorite crust, select your size, and order hot straight to your door.
          </p>
        </div>

        {!loading && !error && categories.length > 1 && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-orange-600 text-white shadow-sm'
                    : 'border border-gray-200 bg-white text-gray-700 hover:border-orange-300 hover:text-orange-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {orderedToast && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl bg-stone-900 px-4 py-3 text-sm font-medium text-white shadow-lg">
            <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
            {orderedToast}
          </div>
        )}

        {loading && (
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-96 animate-pulse rounded-2xl border border-gray-200 bg-white p-6"
              >
                <div className="mb-4 h-44 rounded-xl bg-stone-200" />
                <div className="mb-2 h-5 w-2/3 rounded bg-stone-200" />
                <div className="h-4 w-full rounded bg-stone-100" />
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="text-sm font-semibold text-red-700">{error}</p>
            <p className="mt-1 text-xs text-red-600">
              Check that your backend server is running and CORS is enabled for your Next.js origin.
            </p>
            <button
              type="button"
              onClick={fetchPizzas}
              className="mt-4 rounded-xl bg-orange-600 px-4 py-2 text-sm font-bold text-white hover:bg-orange-500"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && filteredPizzas.length === 0 && (
          <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-10 text-center text-sm text-gray-500">
            No pizzas found in this category.
          </div>
        )}

        {!loading && !error && filteredPizzas.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPizzas.map((pizza, index) => {
              const pizzaKey = getPizzaKey(pizza, index);
              const sizes = Array.isArray(pizza.sizes) && pizza.sizes.length > 0 ? pizza.sizes : null;
              const activeSizeIdx = sizes ? getSelectedSizeIndex(pizza, index) : 0;
              const activeSize = sizes ? sizes[activeSizeIdx] : null;
              const displayPrice = activeSize
                ? Number(activeSize.price).toFixed(2)
                : Number(pizza.price || 0).toFixed(2);
              const isAvailable = pizza.available !== false;

              return (
                <div
                  key={pizzaKey}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-stone-200">
                    <img
                      src={pizza.image}
                      alt={pizza.alt || pizza.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {pizza.category && (
                      <span className="absolute left-3 top-3 rounded-full bg-stone-900/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                        {pizza.category}
                      </span>
                    )}

                    <div className="absolute right-3 top-3 flex gap-1.5">
                      {pizza.dietary?.includes('Vegetarian') && (
                        <span className="rounded-full bg-emerald-600/90 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                          Veg
                        </span>
                      )}
                      {pizza.spicyLevel > 0 && (
                        <span className="rounded-full bg-red-600/90 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                          {'🌶️'.repeat(pizza.spicyLevel)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold text-gray-900">
                        {pizza.name}
                      </h3>
                      {pizza.crust && (
                        <span className="shrink-0 rounded-md bg-orange-50 px-2 py-0.5 text-xs font-medium text-orange-700">
                          {pizza.crust}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-500">
                      {pizza.description}
                    </p>

                    {Array.isArray(pizza.toppings) && pizza.toppings.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {pizza.toppings.slice(0, 4).map((topping) => (
                          <span
                            key={topping}
                            className="rounded-md bg-stone-100 px-2 py-0.5 text-xs text-stone-600"
                          >
                            {topping}
                          </span>
                        ))}
                        {pizza.toppings.length > 4 && (
                          <span className="rounded-md bg-stone-100 px-2 py-0.5 text-xs text-stone-500">
                            +{pizza.toppings.length - 4} more
                          </span>
                        )}
                      </div>
                    )}

                    <div className="mt-auto pt-6">
                      {sizes && (
                        <div className="mb-4">
                          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Select Size
                          </span>
                          <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-stone-100 p-1">
                            {sizes.map((s, idx) => (
                              <button
                                key={s.size || idx}
                                type="button"
                                onClick={() => handleSizeChange(pizzaKey, idx)}
                                className={`rounded-lg py-1.5 text-xs font-semibold transition-all ${
                                  activeSizeIdx === idx
                                    ? 'bg-white text-orange-600 shadow-sm'
                                    : 'text-gray-600 hover:text-gray-900'
                                }`}
                              >
                                {s.size ? s.size.split(' ')[0] : `Option ${idx + 1}`}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                        <div>
                          {activeSize?.size && (
                            <span className="block text-xs text-gray-400">
                              {activeSize.size}
                            </span>
                          )}
                          <span className="text-xl font-extrabold text-gray-900">
                            ${displayPrice}
                          </span>
                        </div>

                        <button
                          type="button"
                          disabled={!isAvailable}
                          onClick={() => handleOrderNow(pizza, activeSize)}
                          className="inline-flex items-center justify-center rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 disabled:cursor-not-allowed disabled:bg-gray-300"
                        >
                          {isAvailable ? 'Order Now' : 'Sold Out'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}