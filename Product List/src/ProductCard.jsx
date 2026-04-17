import React from 'react';

export default function ProductCard({ title, price, image }) {
  return (
    <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <img
        src={image}
        alt={title}
        className="h-40 w-full object-contain"
      />

      <h1 className="text-sm font-semibold text-center text-gray-800">
        {title.length > 20 ? `${title.slice(0, 20)}...` : title}
      </h1>

      <p className="text-base font-medium text-gray-700">Price: ${price}</p>

      <button className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
        Add to cart
      </button>
    </div>
  );
}