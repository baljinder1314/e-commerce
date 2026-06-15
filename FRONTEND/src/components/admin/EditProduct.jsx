import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { adminUpdateProduct } from "../../features/admin/adminProductApi";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";

function EditProduct({ onUpdate }) {
  const products = useSelector((state) => state.adminProductSlice?.products);
  const { id } = useParams();
  const navigate = useNavigate();
  const [image, setImage] = useState([]);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    cetagory: "",
    stock: "",
  });

  useEffect(() => {
    const product = products.find((p) => p._id === id);

    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price,
        cetagory: product.cetagory,
        stock: product.stock,
      });
    }
  }, [id, products]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    try {
      const res = await adminUpdateProduct({
        _id: id,
        ...formData,
        image,
      });

      toast.success("Product updated successfully");

      navigate("/admin/manage-product");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update product");
    }

    setLoading(false);
  };
  return (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-sm border border-stone-200 p-8">
      <h1 className="text-3xl font-bold text-stone-800 mb-8">Edit Product</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-2">Product Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Description</label>
          <textarea
            rows="4"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3"
          />
        </div>

        <div className="grid grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium mb-2">Price</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Stock</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Product Image
          </label>

          <input
            required
            type="file"
            multiple
            onChange={(e) => setImage([...e.target.files])}
            className="w-full border rounded-xl px-4 py-3"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Category</label>

          <select
            name="cetagory"
            value={formData.cetagory}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3"
          >
            <option>Home Appliance</option>
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Furniture</option>
          </select>
        </div>

        <div className="flex gap-3 pt-4">
         <button
            type="submit"
            className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-2xl font-bold text-lg transition shadow-lg cursor-pointer"
          >
            {loading ? <ClipLoader size={50} /> : "  Update Product"}
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="border px-6 py-3 rounded-xl"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditProduct;
