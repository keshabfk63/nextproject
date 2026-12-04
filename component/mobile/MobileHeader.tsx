"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import Link from "next/link";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => {
          setIsOpen(!isOpen);
        }}
        className="block md:hidden focus:outline-none p-2 text-white rounded-md transition"
        aria-label="Toogle Menu"
      >
        {isOpen ? (
          <Icon icon="lucide:x" className="w-6 h-6" />
        ) : (
          <Icon icon="lucide:menu" className="w-6 h-6" />
        )}
      </button>
      {isOpen && (
        <div className="md:hidden bg-red-600 w-full px-5 pb-5 pt-2 border-t border-red-400 absolute top-full left-0 z-50 flex flex-col gap-5 shadow-lg text-white">
          <nav>
            <ul className="flex flex-col gap-3 font-medium">
              <li>
                <Link href="" className="block py-1 hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="" className="block py-1 hover:underline">
                  Feature
                </Link>
              </li>

              <li>
                <Link href="" className="block py-1 hover:underline">
                  About
                </Link>
              </li>

              <li>
                <Link href="" className="block py-1 hover:underline">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="" className="block py-1 hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="block sm:hidden border border-white/40 rounded  bg-white px-2 py-1.5">
            <form className="flex items-center justify-between">
              <input
                type="search"
                placeholder="Search product"
                className="outline-none text-sm px-1 text-black w-full"
              />
              <button
                type="submit"
                className="text-gray-500 hover:text-black px-1"
              >
                <Icon icon="lucide:search" className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="flex flex-col gap-4  pt-3 border-t border-red-400/50">
            <Link
              href=""
              className="flex items-center gap-3 hover:underline py-1"
            >
              <Icon icon="lucide:heart" className="w-5 h-5" />
            </Link>

            <Link
              href=""
              className="flex items-center gap-3 hover:underline py-1"
            >
              <Icon icon="lucide:shopping-cart" className="w-5 h-5" />
              <span>Cart</span>
            </Link>

            <Link href="/login">
              <button className="text-black bg-white font-semibold  rounded-md px-4 py-2 hover:bg-gray-100 transition text-center w-full mt-1">
                Login
              </button>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
