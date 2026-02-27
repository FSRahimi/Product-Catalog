function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center mt-16 px-4">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
        Welcome to MyStore
      </h1>
      <p className="text-lg md:text-xl text-gray-600 max-w-xl">
        Discover our exclusive products in electronics, fashion, and
        accessories. Shop easily and enjoy a modern shopping experience.
      </p>
      <a
        href="/products"
        className="mt-6 inline-block bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold shadow hover:bg-yellow-300 transition"
      >
        Browse Products
      </a>
    </div>
  );
}

export default Home;
