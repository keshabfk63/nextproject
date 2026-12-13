"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Product from "@/lib/types/ProductTypes";
import axiosClient from "@/lib/http/apiConfig";
import { getImageUrl } from "@/lib/Utils";

interface ApiError {
  data?: {
    message?: string;
  };
  message?: string;
  code?: string;
}

export default function ProductPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [sortBy, setSortBy] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await axiosClient.get("product/all-products", {
          params: search ? { search } : {},
        });
        setProducts(res.data || []);
      } catch (err: unknown) {
        console.error("failed to fetch products:", err);
        const apiError = err as ApiError;
        setError(
          apiError?.data?.message ||
            apiError?.message ||
            "failed to load products",
        );
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, [search]);

  const sortedProducts = [...products].sort((a, b) => {
    const priceA = Number(a.afterDiscount ?? a.price);
    const priceB = Number(b.afterDiscount ?? b.price);

    if (sortBy === "low-price") {
      return priceA - priceB;
    }
    if (sortBy === "high-price") {
      return priceB - priceA;
    }
    if (sortBy === "Newest Arrivals") {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    return 0;
  });

  return (
    <div className="w-full min-h-screen p-3">
      <div>
        {/* Heading and Sort By */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 mb-3">
          <h1 className="text-xl font-bold tracking-tighter">All products</h1>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center  gap-2 sm:gap-3 w-full md:w-auto">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded px-2 py-1 text-sm sm:w-64 focus:ring-1 focus:ring-grey-400"
            />

            <div className="flex items-center justify-between sm:justify-start  gap-2 w-full sm:w-auto">
              <label
                htmlFor="sort"
                className="text-sm sm:text-md font-semibold whitespace-nowrap"
              >
                Sort by:
              </label>
              <select
                id="sort"
                className="border rounded px-2 py-1.5 text-sm cursor-pointer flex-1 sm:flex-initial"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="">--sort-by--</option>
                <option value="low-price">Low Price</option>
                <option value="high-price">High Price</option>
                <option value="Newest Arrivals">Newest Arrivals</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Display */}
        {loading ? (
          <div className="py-16 text-center font-semibold">
            Loading products...
          </div>
        ) : error ? (
          <div className="py-16 text-center text-red-600 font-semibold">
            {error}
          </div>
        ) : sortedProducts.length === 0 ? (
          <div className="py-16 text-center text-gray-500">
            No products found
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 border-t-2 pt-3">
            {sortedProducts.map((item) => {
              const imgSrc = item.images?.[0]?.url;
              const originalRs = Number(item.price) / 100;
              const finalRs = Number(item.afterDiscount ?? item.price) / 100;

              return (
                <div
                  key={item._id}
                  className="flex flex-col border text-md font-semibold items-center overflow-hidden hover:shadow-md transition-shadow"
                >
                  <Link
                    href={`/products/${item.slug}/productDetails`}
                    className="w-full"
                  >
                    <div className="w-full h-48 rounded-md overflow-hidden relative border-b">
                      {imgSrc && (
                        <Image
                          src={getImageUrl(imgSrc)}
                          fill
                          unoptimized
                          sizes="(max-width:640px) 100vw, (max-width:768px) 50vw, 25vw"
                          alt={`${item.name}-image`}
                          className="object-contain transition-all hover:scale-105 hover:rotate-12 cursor-pointer ease-in-out duration-500"
                        />
                      )}
                    </div>

                    {/* Details layout content */}
                    <div className="p-2 flex flex-col items-center justify-center gap-1">
                      <p className="capitalize text-center line-clamp-1">
                        Name: {item.name}
                      </p>

                      <div className="flex items-center gap-2">
                        <p className="text-green-700">Rs. {finalRs}</p>
                        {Number(item.discount) > 0 && (
                          <p className="text-xs text-gray-400 line-through">
                            Rs. {originalRs}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-500 capitalize">
                        <span>{item.category}</span>
                        {item.brand && <span>• {item.brand}</span>}
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
