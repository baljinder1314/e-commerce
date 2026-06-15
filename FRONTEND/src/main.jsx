import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/layout/Navbar";
import ProductList from "./pages/ProductList";
import { Provider, useDispatch } from "react-redux";
import store from "./app/store";
import Footer from "./components/layout/Footer";
import ProductDetail from "./pages/ProductDetail";
import Register from "./pages/Register";
import Login from "./pages/Login";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import { me } from "./features/user/userApi";
import { addUser } from "./features/user/userSlice";
import AdminDashboard from "./components/admin/AdminDashboard";
import AdmitValidation from "./components/admin/AdmitValidation";
import ManageProducts from "./components/admin/ManageProducts";
import AddProduct from "./components/admin/AddProduct";
import EditProduct from "./components/admin/EditProduct";
import ManageOrders from "./components/admin/ManageOrders";
import OrdersPage from "./pages/OrdersPage";
import OrderDetailPage from "./pages/OrderDetailPage";
import UserProfilePage from "./pages/UserProfilePage";

// Suppress noisy extension/script error about redefining `window.location`.
// This avoids the recurring console error when a browser extension tries
// to patch `window.location` (the real fix is to remove/disable the extension).
window.addEventListener("error", (ev) => {
  try {
    const msg = ev?.message || (ev.error && ev.error.message) || "";
    if (
      typeof msg === "string" &&
      msg.includes("Cannot redefine property: location")
    ) {
      ev.preventDefault();
    }
  } catch (e) {
    // keep default behavior if anything goes wrong here
  }
});

// Create a Layout component to serve as a wrapper
const RootLayout = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const user = async () => {
      const res = await me();
      dispatch(addUser(res.data));
    };
    user();
  }, []);
  return (
    <div>
      <Navbar />
      <ToastContainer />
      <Outlet />
      <Footer />
    </div>
  );
};

// Define routes with createBrowserRouter
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <div>Oops! Page not found.</div>,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "Product",
        element: <ProductList />,
      },
      {
        path: "Product/:search",
        element: <ProductList />,
      },

      {
        path: "product-in-detail/:id",
        element: <ProductDetail />,
      },
      {
        path: "signUp",
        element: <Register />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "orders",
        element: <OrdersPage />,
      },
      {
        path: "orders/:id",
        element: <OrderDetailPage />,
      },
      {
        path: "profile",
        element: <UserProfilePage />,
      },
    ],
  },

  {
    path: "/admin",
    element: <AdmitValidation />,
    errorElement: <div>Oops! Page not found.</div>,
    children: [
      {
        index: true,
        element: <AdminDashboard />,
      },
      {
        path: "/admin/manage-product",
        element: <ManageProducts />,
      },
      {
        path: "/admin/add-product",
        element: <AddProduct />,
      },
      {
        path: "/admin/edit-product/:id",
        element: <EditProduct />,
      },
      {
        path: "/admin/orders",
        element: <ManageOrders />,
      },
    ],
  },
]);

// Render the application
ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>,
);
