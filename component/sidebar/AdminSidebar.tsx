"use client";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useState } from "react";
import { SidebarMultiple, SidebarSingle } from "./SidebarComponent";
export default function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isProductOpen, setProductOpen] = useState<boolean>(false);
  const [activeToggle, setActiveToggle] = useState<string | null>(null);
  const handleNavlink = () => {
    setIsOpen(false);
  };
  const toggleHandle = (menuName: string) => {
    setActiveToggle(activeToggle === menuName ? null : menuName);
  };
  return (
    <>
      <button
        onClick={() => {
          setIsOpen(!isOpen);
        }}
        aria-label="toggle sidebar"
        className="md:hidden fixed top-4 left-4 z-50 bg-indigo-600 text-white rounded-md shadow-md p-4 "
      >
        {isOpen ? (
          <Icon icon="lucide:x" className="w-6 h-6" />
        ) : (
          <Icon icon="lucide:menu" className="w-6 h-6" />
        )}
      </button>

      {isOpen && (
        <div
          className="md:hidden w-full fixed inset-0 z-30 px-5 pb-5 pt-2"
          onClick={() => {
            setIsOpen(false);
          }}
        ></div>
      )}
      <aside
        className={`w-60 min-h-screen flex flex-col justify-between bg-slate-100 border-r border-slate-200/80  items-center  fixed md:sticky top-0 left-0 z-40 transition-transform duration-300 ease-in-out  gap-4  ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } `}
      >
        <div className="w-full">
          <div className="text-center font-bold px-2  py-4 border-b">
            <span className="tracking-wider text-xl text-indigo-500">
              Admin Logo
            </span>
          </div>
          <nav className="mt-6 space-y-1 w-full px-2">
            <SidebarSingle
              href=""
              onClick={handleNavlink}
              icon="lucide:layout-dashboard"
              label="Dashboard"
            />
            <SidebarSingle
              href=""
              onClick={handleNavlink}
              icon="lucide:user"
              label="Users"
            />
            <SidebarSingle
              href=""
              onClick={handleNavlink}
              icon="lucide:settings"
              label="Setting"
            />

            <button
              onClick={() => {
                setProductOpen(!isProductOpen);
              }}
              className="space-x-4 px-3 w-full py-2 font-medium bg-indigo-600/10 transition flex items-center justify-between"
            >
              <div className="space-x-4 flex items-center">
                <Icon icon="lucide:package" className="w-5 h-5" />
                <span>Manage Product</span>
              </div>
              <Icon
                icon="lucide:chevron-down"
                className={`w-5 h-5 transition-transform duration-300 ${
                  isProductOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* <SidebarMultiple
              onClick={() => toggleHandle("orders")}
              isOpen={activeToggle === "orders"}
              icon="lucide:shopping-cart"
              label="Order & Sales"
              className="w-full"
              subMenu={[
                {
                  label: "All orders",
                  href: "/admin/orders",
                  onClick: handleNavlink,
                  icon: "lucide:list-ordered",
                },
                {
                  label: "Refund Request",
                  href: "/admin/orders/refunds",
                  onClick: handleNavlink,
                  icon: "lucide:refresh-cw",
                },
              ]}
            /> */}

            {isProductOpen && (
              <div className="flex flex-col gap-4 ">
                <Link
                  href=""
                  onClick={handleNavlink}
                  className="flex items-center space-x-4 px-3 py-1.5 text-sm font-medium hover:underline"
                >
                  <Icon icon="lucide:plus" className="w-5 h-5" />
                  <span>Add product</span>
                </Link>

                <Link
                  href=""
                  onClick={handleNavlink}
                  className="flex items-center space-x-4 px-3 py-1.5 text-sm font-medium hover:underline"
                >
                  <Icon icon="lucide:edit-3" className="w-5 h-5" />
                  <span>Update product</span>
                </Link>
                <Link
                  href=""
                  onClick={handleNavlink}
                  className="text-sm font-medium px-3 py-1.5 flex items-center space-x-4 hover:underline"
                >
                  <Icon icon="lucide:trash-2" className="w-5 h-5" />
                  <span>Delete product</span>
                </Link>
              </div>
            )}

            <SidebarMultiple
              onClick={() => toggleHandle("people")}
              isOpen={activeToggle === "people"}
              label="Order & Sales"
              icon="lucide:package"
              className="w-full"
              onItemClick={handleNavlink}
              subMenu={[
                {
                  label: "All Orders",
                  href: "",
                  onClick: handleNavlink,
                  icon: "lucide:list-ordered",
                },
                {
                  label: "Refund Requests",
                  href: "",
                  onClick: handleNavlink,
                  icon: "lucide:refresh-cw",
                },
              ]}
            />
            {/* <SidebarMultiple
              onClick={() => {
                toggleHandle("object");
              }}
              icon="lucide:plus"
              label="object"
              onItemClick={handleNavlink}
              isOpen={activeToggle === "object"}
              subMenu={[
                {
                  label: "add object",
                  href: "",
                  icon: "lucide:plus",
                  onClick: handleNavlink,
                },
              ]}
            /> */}
          </nav>
        </div>
        <div className="w-full border-t border-slate-800 pt-4">
          <div className="flex items-center px-2 space-x-4">
            <div className="w-10 h-10 flex items-center justify-center border rounded-full">
              A
            </div>
            <div>
              <p className="tracking-tight font-semibold border-b">
                Admin-keshab
              </p>
              <Link
                href=""
                className="tracking-tight font-semibold hover:underline"
              >
                LogOut
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
