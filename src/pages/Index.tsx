import { useState, useEffect } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import TrendingProducts from "@/components/TrendingProducts";
import StoreCard from "@/components/StoreCard";
import FilterSort from "@/components/FilterSort";
import ProductDetailsModal from "@/components/ProductDetailsModal";
import LowestPriceBar from "@/components/LowestPriceBar";
import { productsDatabase, ProductName } from "@/data/productsData";
import { toast } from "sonner";
import ProductSearch from "@/components/ProductSearch";

const Index = () => {
  const location = useLocation(); // For route-aware rendering
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<ProductName | null>(null);
  const [sortBy, setSortBy] = useState("price-low");
  const [selectedStores, setSelectedStores] = useState<string[]>([]);
  const [selectedStoreForModal, setSelectedStoreForModal] = useState<number | null>(null);

  // Load product from URL search param
  useEffect(() => {
    const searchFromUrl = searchParams.get("search");
    if (searchFromUrl) {
      handleProductClick(searchFromUrl);
    }
  }, [searchParams]);

  const handleProductClick = (productName: string) => {
    setSearchQuery(productName);

    // Use exact match to avoid unintended matches
    const productKey = Object.keys(productsDatabase).find(
      (key) => key.toLowerCase() === productName.toLowerCase()
    ) as ProductName | undefined;

    if (productKey) {
      setActiveProduct(productKey);
      toast.success(`Showing prices for ${productKey}`);
    } else {
      setActiveProduct(null);
    }
  };

  const currentProduct = activeProduct ? productsDatabase[activeProduct] : null;

  // Sorting and filtering stores
  const getSortedAndFilteredStores = () => {
    if (!currentProduct) return [];
    let stores = [...currentProduct.stores];
    if (selectedStores.length > 0) {
      stores = stores.filter((store) => selectedStores.includes(store.name));
    }
    switch (sortBy) {
      case "price-low":
        stores.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        stores.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        stores.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
    }
    return stores;
  };

  const sortedStores = getSortedAndFilteredStores();
  const lowestPrice =
    currentProduct?.stores.length > 0
      ? Math.min(...currentProduct.stores.map((s) => s.price))
      : 0;
  const lowestPriceStore = currentProduct?.stores.find((s) => s.price === lowestPrice);
  const availableStores = currentProduct
    ? Array.from(new Set(currentProduct.stores.map((s) => s.name)))
    : [];

  const handleStoreToggle = (store: string) => {
    setSelectedStores((prev) =>
      prev.includes(store) ? prev.filter((s) => s !== store) : [...prev, store]
    );
  };

  // Route-based rendering
  if (location.pathname === "/about") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">About Page</h1>
      </div>
    );
  }

  if (location.pathname === "/contact") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">Contact Page</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-['Inter',system-ui,sans-serif] relative">
      {/* Home Search Section */}
      {!activeProduct && (
        <div className="relative z-0">
          <div className="max-w-6xl mx-auto px-4">
            <ProductSearch />
          </div>
        </div>
      )}

      {/* Trending Products - Only on Home */}
      {!activeProduct && (
        <div className="relative z-0 mt-12">
          <div className="max-w-6xl mx-auto px-4">
            <TrendingProducts onProductClick={handleProductClick} />
          </div>
        </div>
      )}

      {/* Product Prices Section */}
      {activeProduct && currentProduct && (
        <main className="py-8 px-4">
          <div className="container max-w-6xl mx-auto">
            {/* Product Info */}
            <div className="mb-8 animate-fade-in">
              <div className="flex items-start gap-6 mb-6">
                <div className="w-32 h-32 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                  <img
                    src={currentProduct.image}
                    alt={currentProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    {currentProduct.name}
                  </h1>
                  <p className="text-muted-foreground mb-4">{currentProduct.description}</p>
                  <button
                    onClick={() => {
                      setActiveProduct(null);
                      setSearchQuery("");
                    }}
                    className="text-primary hover:text-primary-hover text-sm font-medium"
                  >
                    ← Back to search
                  </button>
                </div>
              </div>

              {/* Filters & Sorting */}
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="text-sm text-muted-foreground">
                  Found {sortedStores.length} {sortedStores.length === 1 ? "store" : "stores"}
                </div>
                <FilterSort
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  selectedStores={selectedStores}
                  onStoreToggle={handleStoreToggle}
                  availableStores={availableStores}
                />
              </div>
            </div>

            {/* Product Cards */}
            <div className="grid gap-4 md:grid-cols-2">
              {sortedStores.map((store, index) => (
                <div
                  key={`${store.name}-${store.price}-${index}`}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <StoreCard
                    store={store}
                    isLowestPrice={store.price === lowestPrice}
                    onClick={() => setSelectedStoreForModal(index)}
                  />
                </div>
              ))}
            </div>

            {sortedStores.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  No stores match your filter. Try adjusting your selection.
                </p>
              </div>
            )}
          </div>
        </main>
      )}

      {/* Lowest Price Bar */}
      {lowestPriceStore && activeProduct && (
        <LowestPriceBar
          storeName={lowestPriceStore.name}
          price={lowestPriceStore.price}
          isVisible={activeProduct !== null}
        />
      )}

      {/* Store Modal */}
      {selectedStoreForModal !== null && currentProduct && (
        <ProductDetailsModal
          isOpen={selectedStoreForModal !== null}
          onClose={() => setSelectedStoreForModal(null)}
          product={currentProduct}
          stores={currentProduct.stores}
        />
      )}

      {/* Tailwind Animations */}
      <style>{`
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 15s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default Index;
