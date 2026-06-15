import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-20">
      {/* Top */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-4">ShopSphere</h2>

          <p className="text-sm leading-6 text-stone-400">
            Modern ecommerce experience with premium products, secure checkout,
            and fast delivery.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>

          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/" className="hover:text-white transition">
                Home
              </Link>
            </li>

            <li>
              <Link to="/product" className="hover:text-white transition">
                Products
              </Link>
            </li>

        

            <li>
              <Link to="/profile" className="hover:text-white transition">
                Profile
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Categories</h3>

          <ul className="space-y-3 text-sm">
            <li className="hover:text-white transition cursor-pointer">
              Footwear
            </li>

            <li className="hover:text-white transition cursor-pointer">Tops</li>

            <li className="hover:text-white transition cursor-pointer">
              Bottoms
            </li>

            <li className="hover:text-white transition cursor-pointer">
              Accessories
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Subscribe</h3>

          <p className="text-sm text-stone-400 mb-4">
            Get updates about new arrivals and offers.
          </p>

          <form className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-3 rounded-xl bg-stone-800 border border-stone-700 outline-none text-sm"
            />

            <button className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-xl transition">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-stone-500">
            © 2026 ShopSphere. All rights reserved.
          </p>

          <div className="flex items-center gap-5 text-sm">
            <a href="#" className="hover:text-white transition">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-white transition">
              Terms
            </a>

            <a href="#" className="hover:text-white transition">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
