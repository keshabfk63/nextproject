import Image from "next/image";
import herobg from "@/public/herobg.jpg";
import Link from "next/link";
export default function Hero() {
  return (
    <>
      <section>
        <div
          className="w-full h-[65vh] sm:h-[80vh] md:h-[90vh]  relative flex items-center justify-center"
          style={{ clipPath: "inset(0 0 0 0)" }}
        >
          <Image
            src={herobg}
            alt="E-commerce hero-banner background"
            fill
            priority
            placeholder="blur"
            className="fixed! object-cover opacity-50"
          />
          <div className="relative z-10 text-center px-4 max-w-sm sm:max-w-xl md:max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold  uppercase">
              The summer drop
            </h1>
            <p className="mt-4 text-sm sm:text-base md:text-xl">
              Discover clean styles and premium textiles designed for daily
              comfort.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-5">
              <button className="p-6 border bg-orange-500 hover:bg-orange-800 hover:cursor-pointer hover:text-white rounded-md border-none text-sm sm:text-base">
                Shop New Arrivals
              </button>
              <Link href="/products">
                <button className="border p-6 bg-blue-500 hover:bg-blue-400 hover:cursor-pointer hover:text-white font-medium border-none transitions-colors duration-500 ease-in-out text-sm sm:text-base rounded-md">
                  {" "}
                  View Products
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
