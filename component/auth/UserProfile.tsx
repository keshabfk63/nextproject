"use client";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { useAuth } from "@/lib/hook/auth";
import { useSession } from "next-auth/react";
import { useEffect } from "react";

export default function UserProfile() {
  const { loggedInUser, getLoggedInUser } = useAuth();
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "loading") return;
    if (!loggedInUser && !session?.user) {
      getLoggedInUser();
    }
  }, [status, loggedInUser, getLoggedInUser, session]);

  return (
    <>
      <div className="w-full min-h-screen bg-cyan-300 pb-6">
        <div className="px-5 pt-6">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
            My Profile
          </h1>
          <p className="text-sm md:text-base text-gray-700 mt-1">
            view your account information
          </p>
        </div>
        <div className="flex flex-col md:flex-row m-5">
          <div className=" flex flex-col w-full md:w-1/3 h-80  bg-white border-b md:border-b-0 md:border-r justify-center items-center">
            <div className=" size-48 rounded-full overflow-hidden  ">
              <Image
                src={
                  loggedInUser?.img?.url ||
                  session?.user?.image ||
                  "https://placehold.co/250x250"
                }
                loading="eager"
                alt="Profile avatar"
                width={192}
                height={192}
                unoptimized
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover "
              />
            </div>
            <div className="flex flex-col justify-center items-center">
              <p className="text-xl font-semibold text-gray-900">
                {loggedInUser?.name || session?.user?.name || "Guest User"}
              </p>
              <p className="text-sm font-normal text-gray-500 mt-0.5">
                {loggedInUser?.email ||
                  session?.user?.email ||
                  "Email not Provided"}
              </p>
            </div>
          </div>
          <div className="w-full md:flex-1  p-6 bg-white border-t md:border-t-0 ">
            <div>
              <h1 className="text-lg font-semibold text-gray-900 mb-4">
                Account Details
              </h1>
            </div>
            <div className="flex flex-col   gap-2">
              <div className="flex items-center gap-3">
                <div>
                  <Icon icon="lucide:user" className="w-9 h-11" />
                </div>
                <div>
                  <p>Full Name</p>
                  <p>
                    {loggedInUser?.name ||
                      session?.user?.name ||
                      "Name not provided"}
                  </p>
                </div>
              </div>
              <div className="flex items-center  gap-3">
                <div>
                  <Icon icon="lucide:mail" className="w-9 h-11" />
                </div>
                <div>
                  <p>Email</p>
                  <p>
                    {loggedInUser?.email ||
                      session?.user?.email ||
                      "Email not provided"}
                  </p>
                </div>
              </div>
              <div className="flex items-center  gap-3">
                <div>
                  <Icon icon="lucide:phone" className="w-9 h-11" />
                </div>
                <div>
                  <p>Phone</p>
                  <p>
                    {loggedInUser?.phone ||
                      "Not provided" ||
                      "phone not provided"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div>
                  <Icon icon="lucide:map-pin" className="w-9 h-11" />
                </div>
                <div>
                  <p>Location</p>
                  <p>{loggedInUser?.address || "Not provided"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
