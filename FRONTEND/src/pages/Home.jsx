import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { me } from "../features/user/userApi";
import { useSelector } from "react-redux";

function Home() {
  const navigate = useNavigate()
  const user = useSelector(state =>state.userSlice?.user)
  if(user?.user?.role === 'admin'){
    navigate('/admin')
  }

  return (
    <div className="bg-[#fafaf8] min-h-screen">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-white to-orange-100 opacity-80" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-14 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block bg-amber-200 text-amber-800 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              New Collection 2026
            </span>

            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-tight mb-6">
              Upgrade Your <br />
              Style Everyday
            </h1>

            <p className="text-lg text-gray-600 leading-8 mb-8 max-w-xl">
              Discover premium fashion, gadgets, accessories, and lifestyle
              essentials crafted for modern living.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link
                to="/product"
                className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-2xl font-semibold transition shadow-lg"
              >
                Shop Now
              </Link>

              <button className="border border-gray-300 hover:bg-white px-8 py-4 rounded-2xl font-semibold transition">
                Explore More
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-10 mt-14 flex-wrap">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">10K+</h2>

                <p className="text-gray-500">Happy Customers</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900">500+</h2>

                <p className="text-gray-500">Premium Products</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900">4.9★</h2>

                <p className="text-gray-500">Customer Rating</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-72 h-72 bg-amber-300 rounded-full blur-3xl opacity-30" />

            <div className="absolute bottom-0 right-0 w-72 h-72 bg-orange-300 rounded-full blur-3xl opacity-30" />

            <img
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200"
              alt="Hero"
              className="relative rounded-3xl shadow-2xl w-full object-cover h-[650px]"
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: "Free Shipping",
              desc: "Free delivery on all orders above ₹999",
              icon: "🚚",
            },

            {
              title: "Secure Payment",
              desc: "100% secure online payment methods",
              icon: "🔒",
            },

            {
              title: "Easy Returns",
              desc: "7-day easy return and refund policy",
              icon: "↩️",
            },

            {
              title: "24/7 Support",
              desc: "We are always here to help you",
              icon: "💬",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition"
            >
              <div className="text-5xl mb-5">{item.icon}</div>

              <h2 className="text-xl font-bold text-gray-800 mb-3">
                {item.title}
              </h2>

              <p className="text-gray-500 leading-7">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-3">
              Shop By Category
            </h2>

            <p className="text-gray-500">
              Find products from your favorite category
            </p>
          </div>

          <Link to="/product" className="text-amber-600 font-semibold">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              name: "Mobiles",
              image:
                "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1000",
            },

            {
              name: "Fashion",
              image:
                "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000",
            },

            {
              name: "Shoes",
              image:
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000",
            },

            {
              name: "Accessories",
              image:
                "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=1000",
            },
          ].map((category) => (
            <Link to={`/product?search=${category?.name}`} key={category.name}>
              <div className="relative rounded-3xl overflow-hidden group cursor-pointer h-[350px]">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-black/40 flex items-end p-6">
                  <h2 className="text-white text-2xl font-bold">
                    {category.name}
                  </h2>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto bg-gradient-to-r from-amber-500 to-orange-500 rounded-[40px] p-14 text-center text-white">
          <h2 className="text-5xl font-black mb-6">Big Sale is Live 🔥</h2>

          <p className="text-lg opacity-90 mb-8">
            Get up to 50% discount on selected products.
          </p>

          <Link
            to="/product"
            className="inline-block bg-white text-amber-600 px-8 py-4 rounded-2xl font-bold hover:bg-gray-100 transition"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
