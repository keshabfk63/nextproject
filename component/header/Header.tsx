"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import { useAuth } from "@/lib/hook/auth";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/hook/cart";
import { getImageUrl } from "@/lib/Utils";

export default function Header() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const { loggedInUser, logout } = useAuth();
  console.log("session data:", session, "Status:", status);
  const isLoggedIn = status === "authenticated" || Boolean(loggedInUser);
  const userImage = session?.user?.image || loggedInUser?.img?.url || "";
  const userName = session?.user?.name || loggedInUser?.name || "U";

  // Separate states for desktop dropdown and mobile drawer menu toggles
  const [isDesktopUserOpen, setIsDesktopUserOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileUserOpen, setIsMobileUserOpen] = useState(false);

  const { cartCount } = useCart();

  const handleSignOut = async () => {
    setIsDesktopUserOpen(false);
    setIsMobileUserOpen(false);
    setIsMobileMenuOpen(false);
    if (loggedInUser) {
      await logout();
    }
    if (status === "authenticated") {
      await signOut({ callbackUrl: "/" });
    } else {
      router.push("/");
      router.refresh();
    }
  };

  return (
    <header className="bg-red-500 w-full h-12 flex items-center sticky top-0  z-50 shadow-md text-white">
      <div className="flex flex-row justify-between items-center w-full py-3 px-5">
        {/* ======================================================== */}
        {/* LEFT SIDE: LOGO & DESKTOP NAVIGATION                     */}
        {/* ======================================================== */}
        <div className="flex items-center gap-8">
          <Link href="/" className="font-bold tracking-tight">
            Main logo
          </Link>

          <nav className="hidden md:block">
            <ul className="flex gap-4 font-medium">
              <li>
                <Link href="/" className="hover:underline decoration-2">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:underline decoration-2">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:underline decoration-2">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:underline decoration-2">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline decoration-2">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* ======================================================== */}
        {/* RIGHT SIDE: UTILITIES (SEARCH, CART, AUTH TOGGLES)       */}
        {/* ======================================================== */}
        <div className="flex flex-row justify-between gap-4 md:gap-6 items-center">
          {/* Desktop Search Bar */}
          {/* <div className="hidden md:flex border border-white/40 rounded bg-white px-2 py-1.5 items-center">
            <form className="flex items-center">
              <input
                type="search"
                placeholder="search product"
                className="outline-none text-sm px-1 w-40 text-black lg:w-48 bg-transparent"
              />
              <button
                type="submit"
                className="text-gray-500 hover:text-black px-1 cursor-pointer"
              >
                <Icon icon="lucide:search" className="w-4 h-4" />
              </button>
            </form>
          </div> */}

          {/* Desktop Utilities Navigation */}
          <nav className="hidden md:flex flex-row gap-6 items-center">
            <Link
              href={isLoggedIn ? "/wishlist" : "/login?callbackUrl=/wishlist"}
              className="hover:text-gray-200 flex items-center gap-1"
              aria-label="WishList"
            >
              <Icon icon="lucide:heart" className="w-5 h-5" />
            </Link>
            <Link
              href={isLoggedIn ? "/cart" : "/login?callbackUrl=/cart"}
              className="hover:text-gray-200 flex items-center gap-1 relative"
              aria-label="Shopping Cart"
            >
              <Icon icon="lucide:shopping-cart" className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Desktop Authentication Panel */}
            {isLoggedIn ? (
              <div className="relative flex items-center">
                <button
                  onClick={() => setIsDesktopUserOpen(!isDesktopUserOpen)}
                  className="cursor-pointer focus:outline-none"
                >
                  {userImage ? (
                    <Image
                      src={getImageUrl(userImage)}
                      alt="User Profile"
                      width={32}
                      height={32}
                      unoptimized
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full border-2 border-white object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full border-2 border-white font-bold tracking-tight flex items-center justify-center">
                      {userName.charAt(0).toUpperCase()}
                    </div>
                  )}
                </button>

                {isDesktopUserOpen && (
                  <div className="w-48 bg-white text-black rounded-md absolute top-full right-0 border mt-2 p-2 shadow-xl z-50 flex flex-col gap-1 text-sm font-medium">
                    <h1 className="text-center font-bold border-b pb-1 text-gray-500 mb-1">
                      My Account
                    </h1>
                    <Link
                      href="/profile"
                      onClick={() => setIsDesktopUserOpen(false)}
                      className="flex items-center gap-3 px-2 py-1.5 rounded-md hover:bg-gray-100 transition-colors"
                    >
                      <Icon
                        icon="lucide:user"
                        className="w-4 h-4 text-gray-500"
                      />{" "}
                      Profile
                    </Link>
                    <Link
                      href="/settings"
                      onClick={() => setIsDesktopUserOpen(false)}
                      className="flex items-center gap-3 px-2 py-1.5 rounded-md hover:bg-gray-100 transition-colors"
                    >
                      <Icon
                        icon="lucide:settings"
                        className="w-4 h-4 text-gray-500"
                      />{" "}
                      Settings
                    </Link>
                    <button
                      onClick={() => {
                        setIsDesktopUserOpen(false);
                        handleSignOut();
                      }}
                      className="w-full flex items-center gap-3 px-2 py-1.5 rounded-md border-t mt-1 text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <Icon icon="lucide:log-out" className="w-4 h-4" /> Log out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="hover:text-gray-200 text-sm font-semibold"
              >
                Login
              </Link>
            )}
          </nav>

          {/* ======================================================== */}
          {/* MOBILE TOGGLE BUTTON (HAMBURGER / X)                      */}
          {/* ======================================================== */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="block md:hidden focus:outline-none p-2 text-white rounded-md transition cursor-pointer"
            aria-label="Toggle Menu"
          >
            <Icon
              icon={isMobileMenuOpen ? "lucide:x" : "lucide:menu"}
              className="w-6 h-6"
            />
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* MOBILE DRAWER EXTENSION PANEL (Injected inline)          */}
      {/* ======================================================== */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-red-600 w-full px-5 pb-5 pt-2 border-t border-red-400 absolute top-full left-0 z-50 flex flex-col gap-5 shadow-lg text-white">
          <nav>
            <ul className="flex flex-col gap-3 font-medium">
              <li>
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-1 hover:underline"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-1 hover:underline"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-1 hover:underline"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-1 hover:underline"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-1 hover:underline"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          {/* Mobile Search Bar (hidden on small tablet width viewports)
          <div className="block sm:hidden border border-white/40 rounded bg-white px-2 py-1.5">
            <form className="flex items-center justify-between">
              <input
                type="search"
                placeholder="Search product"
                className="outline-none text-sm px-1 text-black w-full"
              />
              <button
                type="submit"
                className="text-gray-500 hover:text-black px-1 cursor-pointer"
              >
                <Icon icon="lucide:search" className="w-4 h-4" />
              </button>
            </form>
          </div> */}

          {/* Mobile Utilities & Auth Management Footer Grid */}
          <div className="flex flex-col gap-4 pt-3 border-t border-red-400/50">
            <Link
              href={isLoggedIn ? "/wishlist" : "/login?callbackUrl=/wishlist"}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 hover:underline py-1"
            >
              <Icon icon="lucide:heart" className="w-5 h-5" />
              <span>Wishlist</span>
            </Link>

            <Link
              href={isLoggedIn ? "/cart" : "/login?callbackUrl=/cart"}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 hover:underline py-1 relative"
            >
              <Icon icon="lucide:shopping-cart" className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                  {cartCount}
                </span>
              )}
              <span>Cart</span>
            </Link>

            {/* Mobile Authentication Handler Block */}
            {isLoggedIn ? (
              <div className="flex flex-col gap-2 pt-2 border-t border-red-400/30">
                <button
                  onClick={() => setIsMobileUserOpen(!isMobileUserOpen)}
                  className="flex items-center gap-3 w-full py-1 text-left cursor-pointer focus:outline-none"
                >
                  {userImage ? (
                    <Image
                      src={userImage}
                      alt="User"
                      width={28}
                      height={28}
                      unoptimized
                      className="w-7 h-7 rounded-full border border-white object-cover"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full border border-white font-bold text-xs flex items-center justify-center bg-black/20">
                      {userName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="font-semibold flex-1">My Account</span>
                  <Icon
                    icon={
                      isMobileUserOpen
                        ? "lucide:chevron-up"
                        : "lucide:chevron-down"
                    }
                    className="w-4 h-4"
                  />
                </button>

                {isMobileUserOpen && (
                  <div className="flex flex-col gap-2 pl-10 text-sm text-red-100 transition-all">
                    <Link
                      href="/profile"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="hover:text-white py-1 flex items-center gap-2"
                    >
                      <Icon icon="lucide:user" className="w-4 h-4" /> Profile
                    </Link>
                    <Link
                      href="/settings"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="hover:text-white py-1 flex items-center gap-2"
                    >
                      <Icon icon="lucide:settings" className="w-4 h-4" />{" "}
                      Settings
                    </Link>
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        handleSignOut();
                      }}
                      className="text-left text-white font-bold py-1 mt-1 flex items-center gap-2 cursor-pointer"
                    >
                      <Icon icon="lucide:log-out" className="w-4 h-4" /> Log out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                }}
              >
                <button className="text-black bg-white font-semibold rounded-md px-4 py-2 hover:bg-gray-100 transition text-center w-full mt-1 cursor-pointer">
                  Login
                </button>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
