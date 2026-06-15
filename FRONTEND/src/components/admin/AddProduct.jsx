import { useState } from "react";
import { adminAddProduct } from "../../features/admin/adminProductApi";
import { useDispatch } from "react-redux";
import { addAdminProduct } from "../../features/admin/adminProductSlice";
import { useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";

export default function AddProduct() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    cetagory: "",
    stock: "",
    image: [],
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    setFormData({
      ...formData,
      image: [...e.target.files],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await adminAddProduct(formData);
    dispatch(addAdminProduct(res.data));
    setLoading(false);
    navigate("/admin/manage-product");

    // call api here
  };

  return (
    <div className="min-h-screen bg-stone-50 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg border border-stone-200">
        {/* Header */}
        <div className="border-b p-6">
          <h1 className="text-3xl font-bold text-stone-800">Add Product</h1>
          <p className="text-stone-500 mt-1">
            Create a new product for your store
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Product Name */}
          <div>
            <label className="block mb-2 font-medium">Product Name</label>

            <input
              required
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
              className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-stone-400 outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block mb-2 font-medium">Description</label>

            <textarea
              rows="4"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Product description"
              className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-stone-400 outline-none"
            />
          </div>

          {/* Price & Stock */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 font-medium">Price</label>

              <input
                required
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="₹ Price"
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-stone-400 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Stock</label>

              <input
                required
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                placeholder="Stock Quantity"
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-stone-400 outline-none"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block mb-2 font-medium">Category</label>

            <select
              name="cetagory"
              value={formData.cetagory}
              onChange={handleChange}
              className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-stone-400 outline-none"
            >
              <option value="">Select Category</option>
              <option value="Electronics">Electronics</option>
              <option value="Home Appliance">Home Appliance</option>
              <option value="Fashion">Fashion</option>
              <option value="Sports">Sports</option>
            </select>
          </div>

          {/* Images */}
          <div>
            <label className="block mb-2 font-medium">Product Images</label>

            <input
              required
              type="file"
              multiple
              accept="image/*"
              onChange={handleImage}
              className="w-full border rounded-xl p-3"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-2xl font-bold text-lg transition shadow-lg cursor-pointer"
          >
            {loading ? <ClipLoader size={50} /> : "  Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
}
