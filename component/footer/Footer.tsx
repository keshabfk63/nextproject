import Link from "next/link";
import { Icon } from "@iconify/react";
export default function Footer() {
  return (
    <>
      <footer className="bg-black relative z-50 text-white">
        <div className="max-w-7xl mx-auto px-5 pt-12  pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2  lg:grid-cols-4 gap-4">
            <div className="flex flex-col gap-4">
              <h2 className="font-sans text-lg font-semibold underline decoration-2">
                ShopIcon
              </h2>
              <Link href="" className="flex text-center">
                <Icon icon="lucide:phone" className="w-5 h-5" />
                977-9898989898
              </Link>
              <Link href="" className="flex text-center">
                <Icon icon="lucide:mail" className="w-5 h-5" />
                info@gmail.com
              </Link>
              <Link href="" className="flex text-center">
                <Icon icon="lucide:map-pin" className="w-5 h-5" />
                Banepa,Kavre
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="font-sans text-lg font-semibold underline decoration-2">
                Shop
              </h2>
              <Link href="" className="cursor-pointer ">
                New Arrivals
              </Link>
              <Link href="" className="cursor-pointer ">
                Best Sellers
              </Link>
              <Link href="" className="cursor-pointer ">
                Categories
              </Link>
              <Link href="" className="cursor-pointer">
                Gift Cards
              </Link>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-sans text-lg font-semibold underline decoration-2">
                Services
              </h2>
              <Link href="" className="cursor-pointer">
                FAQs
              </Link>
              <Link href="" className="cursor-pointer">
                Shipping&Returns
              </Link>
              <Link href="" className="cursor-pointer">
                Track Order
              </Link>
              <Link href="" className="cursor-pointer">
                Contact us
              </Link>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-sans text-lg font-semibold underline decoration-2">
                Company
              </h2>
              <Link href="" className="cursor-pointer">
                About us
              </Link>
              <Link href="" className="cursor-pointer">
                Career
              </Link>
              <Link href="" className="cursor-pointer">
                Press
              </Link>
              <Link href="" className="cursor-pointer">
                Privacy Policy
              </Link>
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row justify-between items-center text-center md:text-left  pt-6 gap-4">
            <div>
              <h3 className="font-sans text-lg font-semibold">
                &copy;2026 ShopIcon-keshab. All right Reserved
              </h3>
            </div>
            <div className="flex flex-col sm:flex-row  gap-4 sm:gap-6 ">
              <Link href="">
                <Icon icon="ant-design:facebook-filled" />
              </Link>
              <Link href="">
                <Icon icon="ri:twitter-x-fill" />
              </Link>
              <Link href="">
                <Icon icon="ri:instagram-fill" />
              </Link>
              <Link href="">
                <Icon icon="entypo-social:linkedin-with-circle" />
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
