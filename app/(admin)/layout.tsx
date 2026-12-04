import "@/app/globals.css";
import AdminSidebar from "@/component/sidebar/AdminSidebar";
export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="flex flex-col md:flex-row  bg-slate-50 min-h-screen w-full">
          <AdminSidebar />
          <main className="flex-1 w-full md:m-0 p-4 md:p-4 min-h-screen transition-all duration-300">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
