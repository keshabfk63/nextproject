"use client";

import { useAuth } from "@/lib/hook/auth";
import { useCart } from "@/lib/hook/cart";
import axiosClient from "@/lib/http/apiConfig";
import { CheckoutFormValues, checkoutSchema } from "@/lib/types/CheckoutSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import handleBackendFormError from "../utilities/FormErrorHandler";
import FormLabel from "../ui/formUi/FormLabel";
import FormInput from "../ui/formUi/FormInput";
import Image from "next/image";
import { getImageUrl } from "@/lib/Utils";
interface EsewaPaymentData {
  gatewayUrl: string;
  formData: Record<string, string>;
}
interface OrderResponse {
  data?: {
    order: {
      _id: string;
    };
    payment: EsewaPaymentData;
  };
  message?: string;
  meta: null;
}
export default function CheckoutPage() {
  const { loggedInUser } = useAuth();
  const { cart, loading, getCart } = useCart();
  const router = useRouter();

  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      district: "",
      paymentMethod: "cod",
    },
  });

  useEffect(() => {
    if (!loggedInUser) return;
    reset({
      name: loggedInUser.name ?? "",
      email: loggedInUser.email ?? "",
      phone: loggedInUser.phone ?? "",
      address: loggedInUser.address ?? "",
      city: "",
      district: "",
      paymentMethod: "cod",
    });
  }, [loggedInUser, reset]);

  const paymentMethod = useWatch({ control, name: "paymentMethod" });

  const subtotal =
    cart?.items.reduce((total, item) => {
      const price = item.product.afterDiscount ?? item.product.price;
      return total + price * item.quantity;
    }, 0) ?? 0;
  const deliveryCharge = subtotal > 0 ? 50000 : 0;
  const total = subtotal + deliveryCharge;

  const onSubmit = async (data: CheckoutFormValues) => {
    try {
      if (!cart?.items.length) return;
      const payload = {
        ...data,
        items: cart.items.map((item) => ({
          product: item.product._id,
          quantity: item.quantity,
        })),
      };
      const response = (await axiosClient.post(
        "order/create",
        payload,
      )) as OrderResponse;
      console.log("order created:", response);

      if (data.paymentMethod === "esewa") {
        const payment = response.data?.payment;
        if (!payment?.gatewayUrl || !payment?.formData) {
          setError("root.server", {
            message:
              "order created, but the eSewa payment details were not return.",
          });
          return;
        }
        const form = document.createElement("form");
        form.method = "POST";
        form.action = payment.gatewayUrl;
        Object.entries(payment.formData).forEach(([key, value]) => {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = value;
          form.appendChild(input);
        });
        document.body.appendChild(form);
        form.submit();
        return;
      }
      //cash on devlivery
      await getCart();
      router.push("/orders");
    } catch (exception) {
      console.error("Checkout Error:", exception);
      handleBackendFormError(exception as Record<string, string>, setError);
    }
  };

  if (loading) {
    return (
      <>
        <div className="flex min-h-screen items-center bg-gray-50 justify-center">
          <p className="text-gray-600">Loading checkout...</p>
        </div>
      </>
    );
  }
  if (!loggedInUser) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <h2 className="text-xl text-gray-900 font-bold">
          Please log in to continue
        </h2>
        <Link
          href="/login?callbackUrl=/checkout"
          className="rounded-lg bg-black px-6 py-3 font-semibold text-white transition-colors"
        >
          Login
        </Link>
      </div>
    );
  }
  if (!cart?.items.length) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <Icon icon="lucide:shopping-cart" className="w-16 h-16 text-gray-300" />
        <h2 className="text-xl font-bold">Your cart is empty</h2>
        <Link
          href="/products"
          className="rounded-lg bg-black px-6 py-3 text-white"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
        {/**for heading and info about the page*/}
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-grey-900">Checkout</h1>
            <p className="mt-1 text-sm text-gray-500">
              Complete your information to place your order.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
              {/* LEFT SIDE */}
              <div className="space-y-6 lg:col-span-2">
                {/* Contact Information */}
                <div className="space-y-4 rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm">
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">
                      Contact Information
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Your details are prefilled from your profile. You can edit
                      them before ordering.
                    </p>
                  </div>

                  {/* Name */}
                  <div className="flex flex-col gap-1.5">
                    <FormLabel htmlFor="name">Full Name</FormLabel>

                    <FormInput
                      type="text"
                      id="name"
                      name="name"
                      control={control}
                      errorMsg={errors.name?.message}
                    />
                  </div>

                  {/* Email and phone */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <FormLabel htmlFor="email">Email Address</FormLabel>
                      <FormInput
                        id="email"
                        name="email"
                        control={control}
                        errorMsg={errors.email?.message}
                        type="email"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <FormLabel htmlFor="phone">Phone Number</FormLabel>
                      <FormInput
                        type="tel"
                        id="phone"
                        name="phone"
                        control={control}
                        errorMsg={errors.phone?.message}
                      />
                    </div>
                  </div>
                  {/**Address to deliver */}
                  <div className="space-y-4 rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm">
                    <div>
                      <h2 className="text-lg font-bold text-slate-800">
                        Delivery Address
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">
                        where should we deliver your order?
                      </p>
                    </div>
                    {/**street address */}
                    <div className="flex flex-col gap-1.5">
                      <FormLabel htmlFor="address">
                        Street Address /Tole
                      </FormLabel>
                      <textarea
                        id="address"
                        rows={3}
                        placeholder="Enter your complete delivery address and nearby landmark"
                        {...register("address")}
                        className="w-full resize-none rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-black"
                      />
                      {errors.address?.message && (
                        <p className="text-xs font-medium text-red-500">
                          {errors.address.message}
                        </p>
                      )}
                    </div>
                    {/**City and district */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="flex flex-col gap-1.5">
                        <FormLabel htmlFor="city">
                          City / Municipality
                        </FormLabel>
                        <FormInput
                          type="text"
                          id="city"
                          name="city"
                          control={control}
                          errorMsg={errors?.city?.message}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <FormLabel htmlFor="district">District</FormLabel>
                        <FormInput
                          type="text"
                          id="district"
                          name="district"
                          control={control}
                          errorMsg={errors?.district?.message}
                        />
                      </div>
                    </div>
                  </div>
                  {/**Payment method */}
                  <div className="space-y-4 rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-slate-800">
                      Payment Method
                    </h2>
                    {/**cash on delivery */}
                    <label
                      className={`flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-colors ${
                        paymentMethod === "cod"
                          ? "border-black bg-gray-50"
                          : "border-gray-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon
                          icon="lucide:banknote"
                          className="h-6 w-6 text-gray-700"
                        />
                        <div>
                          <p className="text-sm font-bold text-gray-900">
                            Cash on Delivery
                          </p>
                          <p className="text-xs text-gray-500">
                            Pay with your cash when your order arrives
                          </p>
                        </div>
                      </div>
                      <input
                        type="radio"
                        value="cod"
                        {...register("paymentMethod")}
                        className="h-4 w-4 accent-black"
                      />
                    </label>
                    {/**esewa */}
                    <label
                      className={`flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-colors ${
                        paymentMethod === "esewa"
                          ? "border-black bg-gray-50"
                          : "border-gray-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon
                          icon="lucide:wallet"
                          className="text-gray-700 h-6 w-6"
                        />
                        <div>
                          <p className="text-sm font-bold-text-gray-900">
                            eSewa
                          </p>
                          <p className="text-sm text-gray-500">
                            Pay online using esewa
                          </p>
                        </div>
                      </div>
                      <input
                        type="radio"
                        value="esewa"
                        {...register("paymentMethod")}
                        className="accent-black w-4 h-4"
                      />
                    </label>
                    {errors.paymentMethod?.message && (
                      <p className="text-xs font-medium text-red-500">
                        {errors.paymentMethod.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/**Right side order summary */}
              <div className="space-y-5 lg:sticky lg:top-4">
                <div className="space-y-5 rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm">
                  <h2 className="border-b pb-3 text-lg font-bold text-gray-900">
                    Order Summary
                  </h2>
                  {/**cart items */}
                  <div className="max-h-72 space-y-4 overflow-y-auto">
                    {cart.items.map((item) => {
                      const product = item.product;
                      const price = product.afterDiscount ?? product.price;
                      const imageUrl =
                        product.images?.[0]?.url ||
                        product.images?.[0].path ||
                        "";
                      return (
                        <div key={product._id} className="flex gap-3">
                          <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-md border">
                            {imageUrl && (
                              <Image
                                src={getImageUrl(imageUrl)}
                                alt={product.name}
                                fill
                                className="object-cover"
                                unoptimized
                              />
                            )}
                          </div>
                          <div className="min-0 flex-1">
                            <p className="line-clamp-2 text-sm font-semibold text-gray-900">
                              {product.name}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              Quantity: {item.quantity}
                            </p>
                          </div>
                          <p className="mt-1 text-xs text-gray-500">
                            Price:Rs.
                            {((price * item.quantity) / 100).toLocaleString()}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/** Price summary*/}
                  <div className="space-y-3 border-t pt-4 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>

                      <span className="font-bold text-gray-900">
                        Rs. {(subtotal / 100).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex justify-between text-gray-600">
                      <span>Delivery Charge</span>

                      <span className="font-bold text-gray-900">
                        Rs. {(deliveryCharge / 100).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex justify-between border-t pt-3">
                      <span className="font-bold text-gray-900">
                        Grand Total
                      </span>

                      <span className="text-xl font-black text-emerald-600">
                        Rs. {(total / 100).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  {/**Backend errors */}
                  {errors.root?.server?.message && (
                    <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                      {errors.root.server.message}
                    </p>
                  )}

                  {/* Place Order */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-black py-3.5 font-bold text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? "Processing" : "Place Order"}
                    {!isSubmitting && (
                      <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                    )}
                  </button>
                  <p className="text-center text-xs text-gray-400">
                    Your order information will be submitted securely.
                  </p>
                </div>
                <Link
                  href="/cart"
                  className="flex items-center justify-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                >
                  <Icon icon="lucide:arrow-left" />
                  Return to Cart
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
