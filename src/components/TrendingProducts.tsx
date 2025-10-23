import { TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import React from "react";

interface TrendingProductsProps {
  onProductClick: (productName: string) => void;
}

const trendingProducts = [
  {
    id: 1,
    name: "Samsung Galaxy S25 Ultra",
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/2501/gallery/in-galaxy-s25-s938-sm-s938bztbins-544702947?imbypass=true",
  },
  {
    id: 2,
    name: "Apple iPhone 17 Pro Max",
    image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-17-pro-finish-select-202509-6-9inch-cosmicorange_AV3?wid=5120&hei=2880&fmt=webp&qlt=90&.v=NUNzdzNKR0FJbmhKWm5YamRHb05tUzkyK3hWak1ybHhtWDkwUXVINFc0RnVrUzFnTVVSUnNLVnZUWUMxNTBGaEdVOXBJM0tlanRWNXp5VTBpa2p2TUtyeklvaXVkOCtBWFpMeWRrK0lya3dQSjVrSzRsUkk3OGQ3bDdIU2QzMFcwVXBHN1VwVDFQMXVHeENDaE4zSmdn&traceId=1"
  },
  {
    id: 3,
    name: "Samsung Galaxy Z Fold 7",
    image: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=100,height=100,quality=75/product/Samsung-galaxy-z-flip7-5g-blue-shadow-12gb-256gb-Full-View.png",
  },
  {
    id: 4,
    name: "Google Pixel 10 Pro",
    image: "https://smpl-prod-app-v2.gumlet.io/product_img/19533/1755767621_ZJp.jpg",
  },
];

const TrendingProducts = ({ onProductClick }: TrendingProductsProps) => {
  return (
    <section className="py-12 px-4 bg-muted/30">
      <div className="container max-w-6xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Trending Products</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trendingProducts.map((product, index) => (
            <Card
              key={product.id}
              onClick={() => onProductClick(product.name)}
              className="group cursor-pointer overflow-hidden border-border bg-card hover:shadow-card-hover transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-medium text-sm text-foreground group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;
