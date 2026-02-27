import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition transform hover:-translate-y-1">
      <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
      <p className="text-gray-500 mb-1">Category: {product.category}</p>
      <p className="text-gray-700 font-medium mb-4">${product.price}</p>
      <Link
        to={`/products/${product.id}`}
        className="inline-block bg-gray-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-800 transition"
      >
        View Details
      </Link>
    </div>
  );
}

export default ProductCard;
