import { useState } from "react";
import { Card } from "@/components/ui/card";

interface Product {
  product: string;
  cateogery: string;
  price: number;
  store: string;
  url: string;
  productImage?: string;
}

interface ApiResponse {
  searchTerm: string;
  prices: Product[];
  lowestPrice: Product | null;
}

const ProductSearch = () => {
  const [inputValue, setInputValue] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [lowestPrice, setLowestPrice] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!inputValue) return;
    setLoading(true);
    setError("");
    setProducts([]);
    setLowestPrice(null);

    try {
      const res = await fetch(
        `http://localhost:9090/api/search?product=${encodeURIComponent(inputValue)}`
      );
      if (!res.ok) throw new Error("Failed to fetch data");

      const data: ApiResponse = await res.json();
      if (!data.prices || data.prices.length === 0) {
        setError("No products found for this search term");
        return;
      }

      const sorted = data.prices.sort((a, b) => a.price - b.price);
      setProducts(sorted.slice(0, 6));
      setLowestPrice(data.lowestPrice ? data.lowestPrice.price : sorted[0].price);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-['Inter',sans-serif] relative">
      {/* Compact Search Card */}
      <div className="max-w-2xl mx-auto mt-8 mb-6">
        <Card className="rounded-3xl p-6 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 shadow-lg">
          <div className="text-center mb-4">
            <h1 className="text-3xl md:text-4xl font-bold text-black">
              Search for a Product
            </h1>
            <p className="text-black/80 mt-1">
              Find the Lowest Price Instantly
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-3 justify-center">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter product name"
              className="w-full md:w-2/3 px-4 py-2 rounded-xl border border-gray-700 focus:ring-2 focus:ring-black focus:outline-none shadow-sm transition-all text-black"
            />
            <button
              onClick={handleSearch}
              className="w-full md:w-auto bg-white text-black font-semibold px-5 py-2 rounded-xl shadow-md hover:scale-105 transition-all border border-gray-700"
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </div>
          {error && <p className="text-red-500 font-medium text-center mt-3">{error}</p>}
        </Card>
      </div>

      {/* Product Cards */}
      {products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
          {products.map((p, idx) => (
            <Card
              key={idx}
              className={`p-6 rounded-2xl shadow-lg transition-transform hover:scale-105 border ${
                p.price === lowestPrice ? "border-2 border-green-500" : "border-gray-300"
              } bg-white`}
            >
              <div className="flex flex-col gap-2">
                <h3
                  className={`text-lg font-semibold ${
                    p.price === lowestPrice ? "text-green-600" : "text-gray-800"
                  }`}
                >
                  {p.store}
                </h3>
                <p className="text-gray-700 font-medium text-lg">
                  ₹{p.price.toLocaleString("en-IN")}
                </p>
                {p.productImage && (
                  <img
                    src={p.productImage}
                    alt={p.product}
                    className="w-full h-36 object-contain rounded-lg"
                  />
                )}
                <button
                  onClick={() => window.open(p.url, "_blank")}
                  className="mt-2 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:scale-105 transition-all"
                >
                  Visit Store
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductSearch;
