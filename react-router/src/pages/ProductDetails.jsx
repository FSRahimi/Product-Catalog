import { useParams, useNavigate, Link } from "react-router-dom";
import { products } from "../data/products";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="text-center mt-16">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link
          to="/products"
          className="text-white bg-gray-900 px-4 py-2 rounded-lg hover:bg-gray-800 transition"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-8 mt-8">
      <h2 className="text-3xl font-bold mb-4">{product.name}</h2>
      <p className="text-gray-600 mb-2">
        <strong>Category:</strong> {product.category}
      </p>
      <p className="text-gray-700 mb-2">
        <strong>Price:</strong> ${product.price}
      </p>
      <p className="text-gray-700 mb-4">
        <strong>Description:</strong> {product.description}
      </p>
      <button
        onClick={() => navigate(-1)}
        className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
      >
        Back to Products
      </button>
    </div>
  );
}

export default ProductDetails;
