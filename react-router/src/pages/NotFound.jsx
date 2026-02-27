import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="text-center mt-32">
      <h1 className="text-5xl font-bold mb-6 text-gray-900">404</h1>
      <p className="text-gray-600 mb-6">Oops! Page not found.</p>
      <Link
        to="/"
        className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
      >
        Go Home
      </Link>
    </div>
  );
}

export default NotFound;
