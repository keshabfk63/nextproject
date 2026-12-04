import pant from "@/public/pant-cloth.jpg";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
export default function CartPage() {
  const subtotal = 4500;
  const shipping = 150;
  const total = subtotal + shipping;
  const cartItems = [
    {
      id: 1,
      name: "Levi's Premium jeans pant for men",
      size: 32,
      price: 4500,
      originalPrice: 6000,
      discount: "25% off",
      quantity: 1,
      image: pant,
    },
  ];
  return (
    <>
      <div className="w-full min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8 ">
        <div className="max-w-6xl mx-auto ">
          <h1 className="text-2xl font-bold text-gray-900 mb-8">
            Shopping Cart
          </h1>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/**left side for items details */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white border rounded-xl shadow-sm gap-4"
                >
                  {" "}
                  {/**Image and details */}
                  <div className="flex gap-4 w-full sm:w-auto">
                    <div className="w-24 h-28 relative  border rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image}
                        fill
                        alt={item.name}
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-1 flex-1">
                      <h2 className="font-bold text-grey-900 text-sm sm:text-base line-clamp-2">
                        {item.name}
                      </h2>
                      <p className="font-medium text-xs text-grey-900">
                        Size:<span>{item.size}</span>{" "}
                      </p>
                      {/**price for mobile view */}
                      <div className="flex items-baseline gap-2 sm:hidden  pt-1">
                        <span className="text-sm font-black text-emerald-600">
                          Rs.{item.price.toLocaleString()}
                        </span>
                        <span className="text-xs bg-red-50 text-red-600 font-bold px-1.5 py-0.5 rounded">
                          {item.discount}
                        </span>
                      </div>
                    </div>
                  </div>
                  {/**Desktop right side view */}
                  <div className="flex sm:flex-col justify-between items-end w-full sm:w-auto sm:h-20 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                    <div className="hidden sm:block text-right">
                      <p className=" font-black text-base text-emerald-600">
                        Rs.{item.price.toLocaleString()}
                      </p>
                      <p className="text-xs line-through text-gray-400">
                        Rs.{item.originalPrice.toLocaleString()}
                      </p>
                    </div>
                    {/**Quantity and delete control */}
                    <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                      {/**quantity selector */}
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                        <button className="px-2 py-1 hover:bg-gray-200 text-gray-600 transition-colors">
                          <Icon icon="fa6-solid:minus" className="w-4 h-4" />
                        </button>
                        <span className="px-3 text-sm font-bold text-gray-800">
                          {item.quantity}
                        </span>
                        <button className="px-2 py-1 hover:bg-gray-200 text-gray-600 transition-colors">
                          <Icon icon="fa6-solid:plus" className="w-4 h-4" />
                        </button>
                      </div>
                      {/**delete button */}
                      <button className="text-gray-400 hover:text-red-600 p-2 transitions-colors cursor-pointer">
                        <Icon icon="fa6-solid:trash-can" className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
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
                    Rs:{subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping Fee</span>
                  <span className="font-bold text-gray-900">
                    Rs:{shipping.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-baseline border-t pt-3">
                  <span className="text-base font-bold text-grey-900">
                    Total
                  </span>
                  <span className="text-xl font-black text-emerald-600">
                    Rs:{total}
                  </span>
                </div>
              </div>
              <Link href="/checkout" className="block w-full">
                <button className="w-full text-center cursor-pointer flex items-center justify-center -2gap bg-black text-white font-bold py-3.5 rounded-xl hover:bg-grey-800 shadow-sm transition-colors">
                  Procced to checkout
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
