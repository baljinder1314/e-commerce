import React, { useEffect, useState } from "react";
import { productInDetail } from "../features/products/productApi";
import PlaceOrderForm from "../components/orders/PlaceOrderForm";
import { useParams } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [showOrderForm, setShowOrderForm] = useState(false);

  useEffect(() => {
    const productInDetailIs = async () => {
      const res = await productInDetail(id);
      setProduct(res.data);
    };
    productInDetailIs();
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Product Image */}
        <div className="bg-gray-100 flex items-center justify-center p-8">
          <img
            src={product?.image?.[0]?.url}
            alt={product?.name}
            className="w-full max-w-md object-cover rounded-2xl"
          />
        </div>

        {/* Product Info */}
        <div className="p-8 flex flex-col justify-center">
          {/* Category */}
          <p className="uppercase tracking-widest text-sm text-amber-600 font-semibold mb-3">
            {product?.cetagory}
          </p>

          {/* Name */}
          <h1 className="text-4xl font-bold text-gray-800 mb-5">
            {product?.name}
          </h1>

          {/* Description */}
          <p className="text-gray-600 leading-7 mb-8 text-lg">
            {product?.description}
          </p>

          {/* Price */}
          <div className="mb-6">
            <span className="text-4xl font-bold text-amber-600">
              ₹{product?.price}
            </span>
          </div>

          {/* Stock */}
          <div className="mb-8">
            <span
              className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                product?.stock > 0
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {product?.stock > 0
                ? `${product?.stock} In Stock`
                : "Out Of Stock"}
            </span>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-xl font-semibold transition">
              Add To Cart
            </button>

            <button
              onClick={() => setShowOrderForm(true)}
              className="border border-gray-300 hover:bg-gray-100 px-8 py-3 rounded-xl font-semibold transition"
            >
              Buy Now
            </button>
          </div>

          {showOrderForm && (
            <div className="mt-6">
              <PlaceOrderForm
                product={product}
                onSuccess={() => setShowOrderForm(false)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
