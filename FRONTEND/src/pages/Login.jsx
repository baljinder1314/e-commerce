import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { ClipLoader } from "react-spinners";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../features/user/userSlice";
import { loginUser } from "../features/user/userApi";

function Login() {
  const user = useSelector((state) => state.userSlice?.user);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // SUBMIT FUNCTION
  const onSubmit = async (data) => {
    try {
      setLoading(true);

      // Fake API Delay
      const login = await loginUser(data);
      dispatch(addUser(login.data));

      if (login.data?.user?.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/product");
      }
    } catch (error) {
      // ERROR TOAST
      toast.error(error?.response?.data?.message || "Something went wrong");
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.user?.role === "admin") {
      navigate("/admin");
    } else if (user?.user?.role === "user") {
      navigate("/");
    } else {
      navigate("/login");
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-[#fafaf8] flex items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-amber-300 opacity-20 blur-3xl rounded-full" />

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-300 opacity-20 blur-3xl rounded-full" />

      <div className="relative w-full max-w-5xl grid lg:grid-cols-2 bg-white/80 backdrop-blur-lg rounded-[40px] shadow-2xl overflow-hidden">
        {/* LEFT SIDE */}
        <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-amber-500 to-orange-500 text-white p-14">
          <h1 className="text-5xl font-black leading-tight mb-6">
            Welcome Back 👋
          </h1>

          <p className="text-lg opacity-90 leading-8">
            Login to continue shopping premium products and manage your account
            easily.
          </p>

          <img
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200"
            alt="login"
            className="mt-10 rounded-3xl object-cover h-[300px]"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="p-8 lg:p-14">
          <h2 className="text-4xl font-black text-gray-900 mb-3">Login</h2>

          <p className="text-gray-500 mb-10">Enter your account details</p>

          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {/* EMAIL */}
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">
                Email Address
              </label>

              <input
                {...register("email", {
                  required: "Email is required",
                })}
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-amber-500 outline-none px-5 py-4 rounded-2xl transition"
              />

              {errors.email && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">
                Password
              </label>

              <input
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters",
                  },
                })}
                type="password"
                placeholder="Enter your password"
                className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-amber-500 outline-none px-5 py-4 rounded-2xl transition"
              />

              {errors.password && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* FORGOT PASSWORD */}
            <div className="flex justify-end">
              <button
                type="button"
                className="text-sm text-amber-600 font-semibold"
              >
                Forgot Password?
              </button>
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-amber-300 text-white py-4 rounded-2xl font-bold text-lg transition shadow-lg flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <ClipLoader size={22} color="#fff" />
                </>
              ) : (
                "Login"
              )}
            </button>
          </form>

          {/* REGISTER LINK */}
          <p className="text-center text-gray-500 mt-8">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="text-amber-600 font-bold">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
