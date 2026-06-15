import React, { useEffect } from "react";

import Product from "../components/product/Product";

import { allProducts } from "../features/products/productApi";

import { useDispatch, useSelector } from "react-redux";

import { addProducts } from "../features/products/productSlice";

import { Link, useSearchParams } from "react-router-dom";

function ProductList() {
  const data = useSelector((state) => state.productSlice);

  const dispatch = useDispatch();

  // URL Params
  const [searchParams, setSearchParams] = useSearchParams();

  let searchItemUrl = searchParams.get("search");

  // Current page from URL
  const currPage = Number(searchParams.get("page")) || 1;

  // Fetch products
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await allProducts(currPage, searchItemUrl);

        dispatch(addProducts(response));
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, [currPage, searchItemUrl]);

  // Next Page
  const handleNext = () => {
    const params = {};
    if (searchItemUrl) params.search = searchItemUrl;
    params.page = currPage + 1;
    setSearchParams(params);
  };

  // Previous Page
  const handlePrev = () => {
    if (currPage > 1) {
      const params = {};
      if (searchItemUrl) params.search = searchItemUrl;
      params.page = currPage - 1;
      setSearchParams(params);
    }
  };

  return (
    <div>
      {/* Products */}
      <div className="flex justify-center gap-5 my-10 w-full items-center flex-wrap">
        {data?.products?.data?.products?.map((product) => (
          <Link key={product?._id} to={`/product-in-detail/${product?._id}`}>
            <Product product={product} />
          </Link>
        ))}
      </div>

      {/* Pagination */}
      <div className="mx-10 flex justify-center items-center gap-5 mb-10">
        {/* Prev */}
        <button
          disabled={currPage === 1}
          onClick={handlePrev}
          className={`font-semibold px-5 py-2 rounded text-lg border transition ${
            currPage === 1
              ? "bg-gray-200 cursor-not-allowed"
              : "hover:bg-gray-700 hover:text-white"
          }`}
        >
          Prev
        </button>

        {/* Current Page */}
        <span className="text-xl font-bold">Page {currPage}</span>

        {/* Next */}
        <button
          disabled={data?.products?.data?.products?.length === 0}
          onClick={handleNext}
          className="font-semibold px-5 py-2 rounded text-lg border hover:bg-gray-700 hover:text-white transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default ProductList;
