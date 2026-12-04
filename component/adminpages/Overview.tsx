import { Icon } from "@iconify/react";

export default function () {
  return (
    <>
      <div className="w-full bg-slate-300/60 min-h-screen space-y-4 p-1">
        <div className="flex flex-col">
          <h2 className="text-center font-semibold md:text-start md:font-bold text-2xl underline decoration-3">
            Dashboard Overview
          </h2>
          <p className="text-center font-light sm:font-medium md:text-start md:font-semibold tracking-tight">
            Hello keshab, Welcome back! here is your business health snapshot.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <div className="border flex justify-between items-center p-2 rounded-xl">
            <div>
              <p className="text-sm text-slate-400 font-medium">
                Total Revenue
              </p>
              <p className="text-2xl font-bold text-slate-800 mt-1">$121212</p>
            </div>
            <div className="p-1 ">
              <Icon icon="lucide:dollar-sign" className="w-6 h-6" />
            </div>
          </div>
          <div className="border rounded flex items-center p-2 rounded-xl justify-between">
            <div>
              <p className="text-sm text-slate-400 font-medium">Total user</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">1000</p>
            </div>
            <div className="p-1">
              <Icon icon="lucide:user" className="w-6 h-6" />
            </div>
          </div>
          <div className="border rounded flex items-center p-2 rounded-xl justify-between">
            <div>
              <p className="text-sm text-slate-400 font-medium">New orders</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">184</p>
            </div>
            <div className="p-1">
              <Icon icon="lucide:shopping-bag" className="w-6 h-6" />
            </div>
          </div>
          <div className="border rounded flex items-center p-2 rounded-xl justify-between">
            <div>
              <p className="text-sm text-slate-400 font-medium">
                Conversation Rate
              </p>
              <p className="text-2xl font-bold text-slate-800 mt-1">3.24%</p>
            </div>
            <div className="p-1">
              <Icon icon="lucide:percent" className="w-6 h-6" />
            </div>
          </div>
          <div className="border rounded flex items-center p-2 rounded-xl justify-between">
            <div>
              <p className="text-sm text-slate-400 font-medium">Bounce Rate</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">42.1%</p>
            </div>
            <div className="p-1">
              <Icon icon="lucide:trending-down" className="w-6 h-6" />
            </div>
          </div>
          <div className="border rounded flex items-center p-2 rounded-xl justify-between">
            <div>
              <p className="text-sm text-slate-400 font-medium">
                Avg. order rate
              </p>
              <p className="text-2xl font-bold text-slate-800 mt-1">$68.90</p>
            </div>
            <div className="p-1">
              <Icon icon="lucide:credit-card" className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
