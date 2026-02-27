import { Outlet } from "react-router-dom";

function ProductsLayout() {
  return (
    <div className="max-w-7xl mx-auto px-4 mt-12">
      <h1 className="text-3xl font-bold mb-2 text-gray-900">Products</h1>
      <p className="text-gray-600 mb-6">
        Explore our amazing products below. Click on any product to view
        details.
      </p>
      <Outlet />
    </div>
  );
}

export default ProductsLayout;
