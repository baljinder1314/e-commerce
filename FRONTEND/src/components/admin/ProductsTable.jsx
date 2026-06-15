import { Link } from "react-router-dom";
import { adminDeleteProduct } from "../../features/admin/adminProductApi";
import { useDispatch } from "react-redux";
import { deleteAdminProduct } from "../../features/admin/adminProductSlice";

function ProductsTable({ products }) {
  const dispatch = useDispatch();
  const setDeleteTarget = async (productId) => {
    const res = await adminDeleteProduct(productId);
    dispatch(deleteAdminProduct(res.data));
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden">
      <div className="px-6 py-5 border-b border-stone-100 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-stone-800">Products</h2>
          <p className="text-sm text-stone-500 mt-1">
            Manage all your products
          </p>
        </div>

        <Link
          to="/admin/add-product"
          className="bg-stone-900 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-stone-700 transition"
        >
          + Add Product
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-stone-50 text-left">
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-stone-500">
                Product
              </th>

              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-stone-500">
                Category
              </th>

              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-stone-500">
                Price
              </th>

              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-stone-500">
                Stock
              </th>

              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-stone-500">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {products?.length > 0 ? (
              products.map((product) => (
                <tr
                  key={product._id}
                  className="border-b border-stone-100 hover:bg-stone-50 transition-all duration-200"
                >
                  {/* Product */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={product.image?.[0]?.url}
                        alt={product.name}
                        className="w-16 h-16 rounded-2xl object-cover border border-stone-200"
                      />

                      <div>
                        <h3 className="font-semibold text-stone-800">
                          {product.name}
                        </h3>

                        <p className="text-xs text-stone-500 mt-1 max-w-xs truncate">
                          {product.description}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                      {product.cetagory}
                    </span>
                  </td>

                  {/* Price */}
                  <td className="px-6 py-4 font-semibold text-stone-800">
                    ₹{product.price?.toLocaleString("en-IN")}
                  </td>

                  {/* Stock */}
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        product.stock > 10
                          ? "bg-green-50 text-green-700"
                          : product.stock > 0
                            ? "bg-yellow-50 text-yellow-700"
                            : "bg-red-50 text-red-700"
                      }`}
                    >
                      {product.stock} in stock
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/admin/edit-product/${product._id}`}
                        className="px-4 py-2 rounded-xl bg-blue-50 text-blue-600 text-sm font-medium hover:bg-blue-100 transition"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => setDeleteTarget(product?._id)}
                        className="px-4 py-2 rounded-xl bg-red-50 text-red-600 text-sm font-medium hover:bg-red-100 transition"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-16 text-center text-stone-400">
                  No Products Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductsTable;
