"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { getWishlist, removeFromWishlist } from "@/lib/api/wishlistApi";
import { useCart } from "@/lib/hook/cart";
import { getImageUrl } from "@/lib/Utils";

interface WishlistProduct {
  _id: string;
  name: string;
  slug: string;
  images: {
    url?: string;
    path?: string;
    filename?: string;
    type?: string;
    size?: string;
  }[];
  price: number;
  discount: number;
  afterDiscount?: number;
  brand?: string;
  category: string;
}

export default function WishPage() {
  const [items, setItems] = useState<WishlistProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState<string | null>(null);

  const { addToCart } = useCart();

  // Fetch wishlist products
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const response = await getWishlist();

        setItems(response?.data || []);
      } catch (error) {
        console.error("Failed to fetch wishlist:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  // Remove product from wishlist
  const handleRemove = async (productId: string) => {
    const previousItems = [...items];

    // Optimistically remove from UI
    setItems((prev) => prev.filter((item) => item._id !== productId));

    setRemovingId(productId);

    try {
      await removeFromWishlist(productId);
    } catch (error) {
      // Restore previous items if API call fails
      setItems(previousItems);
      console.error("Failed to remove item:", error);
    } finally {
      setRemovingId(null);
    }
  };

  // Move to cart (implement cart API later)
  const handleMoveToCart = async (product: WishlistProduct) => {
    try {
      await addToCart(product._id, 1);
      await removeFromWishlist(product._id);
      setItems((prev) => prev.filter((item) => item._id !== product._id));
    } catch (error) {
      console.error("Failed to move product to cart:", error);
    }
    console.log("Moving to cart:", product._id);
  };

  return (
    <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10">
      {/* Responsive Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-gray-200 pb-4 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
            My Wishlist
            {!loading && (
              <span className="ml-2 text-sm sm:text-base font-normal text-gray-500">
                ({items.length} {items.length === 1 ? "item" : "items"})
              </span>
            )}
          </h1>
        </div>

        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-gray-600 hover:text-gray-900 transition self-start sm:self-auto"
        >
          <Icon icon="mdi:arrow-left" className="h-4 w-4" />
          Continue Shopping
        </Link>
      </div>

      {/* Loading Skeleton Grid */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="border border-gray-200 rounded-xl overflow-hidden bg-white animate-pulse"
            >
              <div className="aspect-square bg-gray-200" />

              <div className="p-3 sm:p-4 space-y-2.5">
                <div className="h-3 bg-gray-200 rounded w-1/3" />
                <div className="h-4 bg-gray-200 rounded w-5/6" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-9 bg-gray-200 rounded-lg mt-3" />
              </div>
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        /* Empty State */
        <div className="flex flex-col items-center justify-center py-16 sm:py-24 px-4 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200">
          <div className="p-3.5 bg-white rounded-full shadow-sm mb-4">
            <Icon
              icon="mdi:heart-outline"
              className="h-8 w-8 sm:h-10 sm:w-10 text-gray-400"
            />
          </div>

          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
            Your wishlist is empty
          </h2>

          <p className="text-xs sm:text-sm text-gray-500 max-w-sm mt-1.5 mb-6">
            Tap the heart icon on any product to save it here for later.
          </p>

          <Link
            href="/products"
            className="px-5 py-2.5 bg-black text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-gray-800 transition"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        /* Responsive Product Card Grid */
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {items.map((product) => {
            const imageUrl =
              product.images?.[0]?.url ||
              product.images?.[0]?.path ||
              "/placeholder.png";

            const finalPrice = product.afterDiscount ?? product.price;

            return (
              <article
                key={product._id}
                className="group border border-gray-200 rounded-xl overflow-hidden bg-white flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative aspect-square bg-gray-100 overflow-hidden">
                    <Link
                      href={`/products/${product.slug}/productDetails`}
                      className="block w-full h-full"
                    >
                      <Image
                        src={getImageUrl(imageUrl)}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover group-hover:scale-105 transition duration-300"
                      />
                    </Link>

                    {/* Discount Badge */}
                    {product.discount > 0 && (
                      <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-red-600 text-white text-[10px] sm:text-xs font-semibold px-1.5 sm:px-2 py-0.5 rounded">
                        -{product.discount}%
                      </span>
                    )}

                    {/* Remove Button */}
                    <button
                      type="button"
                      disabled={removingId === product._id}
                      onClick={() => handleRemove(product._id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="absolute top-2 right-2 sm:top-3 sm:right-3 p-1.5 sm:p-2 bg-white/90 hover:bg-red-50 text-gray-600 hover:text-red-600 rounded-full shadow-sm transition active:scale-95 disabled:opacity-50"
                    >
                      <Icon
                        icon="mdi:trash-can-outline"
                        className="cursor-pointer h-3.5 w-3.5 sm:h-4 sm:w-4"
                      />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="p-2.5 sm:p-4">
                    <p className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider truncate">
                      {product.brand || product.category}
                    </p>

                    <Link href={`/products/${product.slug}/productDetails`}>
                      <h2 className="text-xs sm:text-sm lg:text-base font-medium text-gray-900 mt-1 line-clamp-2 min-h-8 sm:min-h-10 hover:underline">
                        {product.name}
                      </h2>
                    </Link>

                    {/* Price */}
                    <div className="mt-1.5 sm:mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="text-sm sm:text-base lg:text-lg font-bold text-gray-900">
                        Rs. {(finalPrice / 100).toLocaleString()}
                      </span>

                      {product.discount > 0 && (
                        <span className="text-[11px] sm:text-xs text-gray-400 line-through">
                          Rs. {(product.price / 100).toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Button */}
                <div className="p-2.5 pt-0 sm:p-4 sm:pt-0">
                  <button
                    type="button"
                    onClick={() => handleMoveToCart(product)}
                    className="w-full flex items-center justify-center gap-1.5 py-2 sm:py-2.5 px-2.5 sm:px-4 bg-black text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-gray-800 active:scale-[0.99] transition"
                  >
                    <Icon
                      icon="mdi:cart-outline"
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0"
                    />
                    <span className="truncate cursor-pointer">
                      Move to Cart
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
