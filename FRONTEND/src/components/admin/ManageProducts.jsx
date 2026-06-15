import React, { useEffect } from "react";
import ProductsTable from "./ProductsTable";
import { adminAllProductsIs } from "../../features/admin/adminProductApi";
import { useDispatch, useSelector } from "react-redux";
import { setAdminProducts } from "../../features/admin/adminProductSlice";

function ManageProducts() {
  const product = useSelector(state =>state.adminProductSlice?.products)
  const dispatch = useDispatch();

  useEffect(() => {
    adminAllProductsIs()
      .then((data) => {
        dispatch(setAdminProducts(data));
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <>
      <ProductsTable products={product} />
    </>
  );
}

export default ManageProducts;
