import React from "react";
import { useSelector } from "react-redux";
import { Outlet, Navigate } from "react-router-dom";
import AdminNavbar from "./AdminNavbar";
import { ToastContainer } from "react-toastify";

function AdmitValidation() {
  const user = useSelector((state) => state.userSlice?.user);

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div>
      <AdminNavbar />
      <ToastContainer />
      <Outlet />
    </div>
  );
}

export default AdmitValidation;
