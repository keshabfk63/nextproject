"use client";
import Image from "next/image";
import { Icon } from "@iconify/react";
import Product from "@/lib/types/ProductTypes";
import { useEffect, useState } from "react";
import axiosClient from "@/lib/http/apiConfig";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/hook/auth";
import {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
} from "@/lib/api/wishlistApi";
import { useCart } from "@/lib/hook/cart";
import { getImageUrl } from "@/lib/Utils";

interface IProductDetailsProps {
  slug: string;
}
interface IapiError {
  data?: {
    message?: string;
  };
  message?: string;
}
interface IWishlistProduct {
  _id: string;
}

export default function ProductDetails({ slug }: IProductDetailsProps) {
  const router = useRouter();
  const pathName = usePathname();
  const { loggedInUser } = useAuth();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [wishlistLoading, setWishlistLoading] = useState<boolean>(false);
  const [wishlistMessage, setWishlistMessage] = useState<string>("");
  const [isWishlisted, setIsWishlisted] = useState<boolean>(false);
  const [wishlistChecking, setWishlistChecking] = useState<boolean>(false);

  const { addToCart } = useCart();
  const [cartLoading, setCartLoading] = useState<boolean>(false);
  const [cartMessage, setCartMessage] = useState<string>("");
  useEffect(() => {
    const getProductDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axiosClient.get(`product/${slug}/detail`);
        setProduct(response.data);
      } catch (error: unknown) {
        console.error("failed to fetch product details", error);
        const apiError = error as IapiError;
        setError(
          apiError?.data?.message ||
            apiError?.message ||
            "failed to load product details",
        );
      } finally {
        setLoading(false);
      }
    };
    getProductDetails();
  }, [slug]);

  useEffect(() => {
    if (!product || !loggedInUser) {
      return;
    }
    let isMounted = true;
    const checkWishlist = async () => {
      try {
        setWishlistChecking(true);
        const response = await getWishlist();
        const wishlistItems: IWishlistProduct[] = Array.isArray(response?.data)
          ? response.data
          : [];
        const exits = wishlistItems.some((item) => item._id === product._id);
        if (isMounted) {
          setIsWishlisted(exits);
        }
      } catch (error) {
        console.error("Failed to check wishlist:", error);
        if (isMounted) setIsWishlisted(false);
      } finally {
        if (isMounted) setWishlistChecking(false);
      }
    };
    checkWishlist();
    return () => {
      isMounted = false;
    };
  }, [product, loggedInUser]);

  const handleAddToCart = async () => {
    if (!loggedInUser) {
      router.push(`/login?callbackUrl=${encodeURIComponent(pathName)}`);
      return;
    }
    try {
      setCartLoading(true);
      setCartMessage("");
      await addToCart(product!._id, 1);
      setCartMessage("Products added to the cart sucessfully");
    } catch (err: unknown) {
      console.error("Faild to add the products to cart", err);
      const apiError = err as IapiError;
      setCartMessage(
        apiError?.data?.message ||
          apiError?.message ||
          "Failed to add products to the cart",
      );
    } finally {
      setCartLoading(false);
    }
  };
  const handleAddToWishlist = async () => {
    if (!loggedInUser) {
      router.push(`/login?callbackUrl=${encodeURIComponent(pathName)}`);
      return;
    }
    if (!product || wishlistLoading) return;
    try {
      setWishlistLoading(true);
      setWishlistMessage("");
      if (isWishlisted) {
        await removeFromWishlist(product._id);
        setIsWishlisted(false);
        setWishlistMessage("Product removed from wishlist!");
      } else {
        await addToWishlist(product._id);
        setIsWishlisted(true);
        setWishlistMessage("Product added to the wishlist!");
      }
    } catch (error: unknown) {
      console.error("Wishlist operation failed:", error);
      const apiError = error as IapiError;
      setWishlistMessage(
        apiError?.data?.message ||
          apiError?.message ||
          "Wishlist operation failed",
      );
    } finally {
      setWishlistLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading product details...
      </div>
    );
  }
  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-xl font-bold">Product not found</h1>
        <p className="text-gray-500 mt-2">
          {error || "The request product does not exists"}
        </p>
      </div>
    );
  }
  const imgSrc = product.images?.[0]?.url || product.images?.[0]?.path;
  const originalPrice = Number(product.price) / 100;
  const finalPrice = Number(product.afterDiscount ?? product.price) / 100;

  return (
    <>
      <div className="flex flex-col p-3  md:flex-row w-full min-h-screen gap-5">
        {/**left side for image */}
        <div className="w-full h-100 md:h-150 border relative p-3">
          {imgSrc ? (
            <Image
              src={getImageUrl(imgSrc)}
              fill
              unoptimized
              alt={`${product.name} visual preview`}
              className="object-contain"
              priority
            />
          ) : (
            <div className="h-full flex items-center justify-center text-gray-400">
              No image available
            </div>
          )}
        </div>
        {/**right side for description */}
        <div className="w-full text-center md:text-left pt-2 space-y-6">
          {/**title and rating */}
          <div className="space-y-2">
            <h1 className="font-extrabold text-2xl capitalize">
              {product.name}
            </h1>
            {product.brand && (
              <p className="text-sm text-gray-500">{product.brand}</p>
            )}
          </div>
          {/**pricing component */}
          <div className="px-3 py-3 border-y">
            <div className="flex  items-baseline justify-center md:justify-start gap-3 ">
              <span className="text-xl font-black text-emerald-600">
                Rs.{finalPrice.toLocaleString()}
              </span>
              {product.discount > 0 && (
                <>
                  <span className="text-sm text-gray-500 line-through">
                    Rs.{originalPrice.toLocaleString()}
                  </span>
                  <span className="text-xs bg-red-100 text-red-700 font-bold px-2 py-0.5">
                    {product.discount}% off
                  </span>
                </>
              )}
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Inclusive of all local sales taxes.
            </p>
          </div>
          {/**Prouduct category */}
          <div className="text-left space-y-1">
            <h2 className="text-sm font-bold text-gray-900">Category</h2>
            <p className="text-sm text-gray-600">{product.category}</p>
          </div>
          {/**Product description */}
          <div className="space-y-1 text-left">
            <h2 className="text-sm font-bold text-gray-900">
              Product highlights
            </h2>
            <p className="text-sm leading-relaxed text-gray-600">
              {product.description}
            </p>
          </div>
          {/** add to cart */}
          <div className="pt-2 md:max-w-md flex gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={cartLoading}
              className="w-full flex items-center justify-center gap-2 bg-black text-white font-bold rounded-lg hover:bg-gray-800 shadow-sm cursor-pointer transition-colors py-3"
            >
              <Icon icon="fa6-solid:cart-shopping" className="w-4 h-4" />
              {cartLoading ? "Adding..." : "Add to Cart"}
            </button>

            <button
              type="button"
              onClick={handleAddToWishlist}
              disabled={wishlistLoading || wishlistChecking}
              title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              aria-label={
                isWishlisted ? "Remove from wishlist" : "Add to wishlist"
              }
              className={`w-14 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-red-50 hover:border-red-500 cursor-pointer hover:text-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                isWishlisted
                  ? "border-red-500 bg-red-50 text-red-500"
                  : "border-gray-300 hover:bg-red-50 hover:border-red-500 hover:text-red-500"
              }`}
            >
              {wishlistLoading || wishlistChecking ? (
                <Icon icon="eos-icons:loading" className="w-6 h-6" />
              ) : (
                <Icon
                  icon={isWishlisted ? "mdi:heart" : "mdi:heart-outline"}
                  className="w-6 h-6"
                />
              )}
            </button>
          </div>
          {cartMessage && (
            <p className="text-sm text-center md:text-left text-emarald-600">
              {cartMessage}
            </p>
          )}
          {wishlistMessage && (
            <p className="text-sm text-center text-gray-600">
              {wishlistMessage}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
