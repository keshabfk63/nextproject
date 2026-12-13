"use client";
import { useCart } from "@/lib/hook/cart";
import { Icon } from "@iconify/react";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import axiosClient from "@/lib/http/apiConfig";
import { getImageUrl } from "@/lib/Utils";
export default function CartPage() {
  const { cart, loading, getCart } = useCart();
  const [updatingProduct, setUpdatingProduct] = useState<string | null>(null);
  const [removingProduct, setRemovingProduct] = useState<string | null>(null);
  const [clearingCart, setClearingCart] = useState<boolean>(false);

  const subtotal =
    cart?.items.reduce((total, item) => {
      const price = item.product.afterDiscount ?? item.product.price;
      return total + price * item.quantity;
    }, 0) ?? 0;

  // const shipping = 150;
  const total = subtotal;

  const handleQuantityChange = async (productId: string, quantity: number) => {
    if (quantity < 1) return;
    try {
      setUpdatingProduct(productId);
      await axiosClient.patch(`cart/update/${productId}`, {
        quantity,
      });
      await getCart();
    } catch (error) {
      console.log("Failed to update quantity:", error);
    } finally {
      setUpdatingProduct(null);
    }
  };
  const handleRemoveProduct = async (productId: string) => {
    try {
      setRemovingProduct(productId);
      await axiosClient.delete(`cart/remove/${productId}`);
      await getCart();
    } catch (error) {
      console.log("Failed to remove products:", error);
    } finally {
      setRemovingProduct(null);
    }
  };
  const handleClearCart = async () => {
    try {
      setClearingCart(true);
      await axiosClient.delete("cart/clear");
      await getCart();
    } catch (error) {
      console.log("Failed to clear cart:", error);
    } finally {
      setClearingCart(false);
    }
  };

  if (loading) {
    return (
      <>
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
          <p className="text-gray-600">Loading your cart...</p>
        </div>
      </>
    );
  }

  if (!cart?.items.length) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
        <Icon
          icon="lucide:shopping-cart"
          className="mb-4 w-20 h-20 text-gray-300"
        />
        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          {" "}
          Your cart is empty
        </h1>
        <p className="mb-6 text-sm text-gray-500">
          Looks like you have not added any products yet.
        </p>
        <Link
          href="/products"
          className="rounded-xl bg-black px-5 py-3 font-bold text-white transition-colors hover:bg-gray-800"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="w-full min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8 ">
        <div className="max-w-6xl mx-auto ">
          <div className="mb-8 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900 mb-8">
              Shopping Cart
            </h1>
            <button
              type="button"
              onClick={handleClearCart}
              disabled={clearingCart}
              className="text-sm font-semibold text-red-500 hover:text-red-700 disabled:opacity-50"
            >
              {clearingCart ? "Clearing..." : "Clear Cart"}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/**left side for items details */}
            <div className="lg:col-span-2 space-y-4">
              {cart.items.map((item) => {
                const product = item.product;
                const price = product.afterDiscount ?? product.price;
                const originalPrice = product.price;
                const imageUrl =
                  product.images?.[0]?.url || product.images?.[0]?.path;
                const discount = product.discount ?? 0;
                const isUpdating = updatingProduct === product._id;
                const isRemoving = removingProduct === product._id;

                return (
                  <div
                    key={product._id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white border rounded-xl shadow-sm gap-4"
                  >
                    {/**Image and details */}
                    <div className="flex gap-4 w-full sm:w-auto">
                      <div className="w-24 h-28 relative  border rounded-lg overflow-hidden shrink">
                        {imageUrl ? (
                          <Image
                            src={getImageUrl(imageUrl)}
                            fill
                            alt={product.name}
                            className="object-cover"
                            unoptimized
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-gray-400">
                            <Icon icon="lucide:image-off" className="w-6 h-6" />
                          </div>
                        )}
                      </div>
                      <div className="space-y-1 flex-1">
                        <h2 className="font-bold text-gray-900 text-sm sm:text-base line-clamp-2">
                          {product.name}
                        </h2>
                        {product.category && (
                          <p className=" font-medium text-xs text-gray-500">
                            Category:{product.category}
                          </p>
                        )}
                        {product.brand && (
                          <p className="font-medium text-xs text-gray-900">
                            Brand:{product.brand}
                          </p>
                        )}

                        {/**price for mobile view */}
                        <div className="flex items-baseline gap-2 sm:hidden  pt-1">
                          <span className="text-sm font-black text-emerald-600">
                            Rs.{(price / 100).toLocaleString()}
                          </span>
                          {discount > 0 && (
                            <span className="text-xs bg-red-50 text-red-600 font-bold px-1.5 py-0.5 rounded">
                              {discount}% off
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/**Desktop right side view */}
                    <div className="flex sm:flex-col justify-between items-end w-full sm:w-auto sm:h-20 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                      <div className="hidden sm:block text-right">
                        <p className=" font-black text-base text-emerald-600">
                          Rs.{(price / 100).toLocaleString()}
                        </p>
                        {discount > 0 && (
                          <p className="text-xs line-through text-gray-400">
                            Rs.{(originalPrice / 100).toLocaleString()}
                          </p>
                        )}
                      </div>
                      {/**Quantity and delete control */}
                      <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                        {/**quantity selector */}
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                          <button
                            type="button"
                            onClick={() =>
                              handleQuantityChange(
                                product._id,
                                item.quantity - 1,
                              )
                            }
                            disabled={isUpdating || item.quantity <= 1}
                            className="px-2 py-1 hover:bg-gray-200 text-gray-600 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Decrease quantity"
                          >
                            <Icon icon="fa6-solid:minus" className="w-4 h-4" />
                          </button>
                          <span className="min-w-10 text-center px-3 text-sm font-bold text-gray-800">
                            {isUpdating ? "..." : item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleQuantityChange(
                                product._id,
                                item.quantity + 1,
                              )
                            }
                            disabled={isUpdating}
                            className="px-2 py-1 hover:bg-gray-200 text-gray-600 transition-colors disabled:opacity-40"
                            aria-label="Increase quantity"
                          >
                            <Icon icon="fa6-solid:plus" className="w-4 h-4" />
                          </button>
                        </div>
                        {/**delete button */}
                        <button
                          type="button"
                          onClick={() => handleRemoveProduct(product._id)}
                          disabled={isRemoving}
                          className="text-gray-400 hover:text-red-600 p-2 transition-colors cursor-pointer disabled:opacity-40"
                          aria-label="Remove product"
                        >
                          <Icon
                            icon="fa6-solid:trash-can"
                            className="w-4 h-4"
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {/**right side for Order summary */}
            <div className="bg-white border rounded-lg border-gray-600 p-6 shadow-sm space-y-6 lg:sticky lg:top-4">
              <h2 className="text-lg font-bold pb-3 text-gray-900 border-b">
                Order Summary
              </h2>
              <div className="text-sm space-y-3 ">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900">
                    Rs:{(subtotal / 100).toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className="font-semibold text-emerald-600">
                    Free(Local city)
                  </span>
                </div>

                <div className="flex justify-between items-baseline border-t pt-3">
                  <span className="text-base font-bold text-gray-900">
                    Total
                  </span>
                  <span className="text-xl font-black text-emerald-600">
                    Rs:{(total / 100).toLocaleString()}
                  </span>
                </div>
              </div>
              <Link href="/checkout" className="block w-full">
                <button className="w-full text-center cursor-pointer flex items-center justify-center gap-2 bg-black text-white font-bold py-3.5 rounded-xl hover:bg-gray-800 shadow-sm transition-colors">
                  Proceed to checkout
                  <Icon icon="fa6-solid:arrow-right" className="w-4 h-4" />
                </button>
              </Link>
              <Link
                href="/products"
                className="block text-xs text-center text-indigo-600 font-bold hover:text-indigo-800 transition-colors"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
