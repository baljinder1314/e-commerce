import React from "react";

function Product({ product }) {
  return (
    <div className="w-[300px] bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer">

      {/* Product Image */}
      <div className="overflow-hidden aspect-[3/4] bg-gray-100">

        <img
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={product?.image?.[0]?.url}
          alt={product?.name}
        />

      </div>

      {/* Content */}
      <div className="p-5 flex flex-col justify-between min-h-[220px]">

        {/* Category */}
        <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">
          {product?.category}
        </p>

        {/* Name */}
        <h2 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">
          {product?.name}
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-500 line-clamp-3 mb-4">
          {product?.description}
        </p>

        {/* Bottom */}
        <div className="flex items-center justify-between mt-auto">

          {/* Price */}
          <span className="text-xl font-bold text-amber-600">
            ₹{product?.price}
          </span>

          {/* Stock */}
          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full ${
              product?.stock > 0
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {product?.stock > 0
              ? `${product.stock} In Stock`
              : "Out Of Stock"}
          </span>

        </div>
      </div>
    </div>
  );
}

export default Product;