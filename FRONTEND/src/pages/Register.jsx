import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { registerUser } from "../features/user/userApi";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";
import { useDispatch } from "react-redux";
import { addUser } from "../features/user/userSlice";

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await registerUser(data);
      dispatch(addUser(res.data));
    } catch (error) {
      toast.error(
        error.response?.data?.message || error.response?.data?.message[0],
      );
      setLoading(false);
      return navigate(`/signUp`);
    }
    navigate("/product");
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] flex items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-amber-300 opacity-20 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-300 opacity-20 blur-3xl rounded-full" />

      <div className="relative w-full max-w-6xl grid lg:grid-cols-2 bg-white/80 backdrop-blur-lg rounded-[40px] shadow-2xl overflow-hidden">
        {/* Left Side */}
        <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-amber-500 to-orange-500 text-white p-14">
          <h1 className="text-5xl font-black leading-tight mb-6">
            Join With Us 🚀
          </h1>

          <p className="text-lg opacity-90 leading-8">
            Create your account and explore premium fashion, gadgets, and
            lifestyle products.
          </p>

          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200"
            alt="register"
            className="mt-10 rounded-3xl object-cover h-[300px]"
          />
        </div>

        {/* Right Side */}
        <div className="p-8 lg:p-14 overflow-y-auto">
          <h2 className="text-4xl font-black text-gray-900 mb-3">Register</h2>

          <p className="text-gray-500 mb-10">Create your new account</p>

          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            {/* Name */}
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">
                Full Name
              </label>

              <input
                required
                {...register("name")}
                type="text"
                placeholder="Enter full name"
                className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-amber-500 outline-none px-5 py-4 rounded-2xl transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">
                Email Address
              </label>

              <input
                required
                {...register("email")}
                type="email"
                placeholder="Enter email"
                className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-amber-500 outline-none px-5 py-4 rounded-2xl transition"
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">
                Password
              </label>

              <input
                required
                {...register("password")}
                type="password"
                placeholder="Minimum 6 characters"
                className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-amber-500 outline-none px-5 py-4 rounded-2xl transition"
              />
            </div>

            {/* Role */}
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">
                Role
              </label>

              <select
                className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-amber-500 outline-none px-5 py-4 rounded-2xl transition"
                {...register("role")}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {/* Avatar */}
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">
                Avatar
              </label>

              <input
                required
                {...register("avatar")}
                type="file"
                className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-amber-500 outline-none px-5 py-4 rounded-2xl transition"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-2xl font-bold text-lg transition shadow-lg cursor-pointer"
            >
              {loading ? <ClipLoader size={50} /> : "   Create Account"}
            </button>
          </form>

          <p className="text-center text-gray-500 mt-8">
            Already have an account?{" "}
            <Link to="/login" className="text-amber-600 font-bold">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
