import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export const metadata = {
  title: "OffBoard Pro",
  description: "Enterprise Microsoft 365 Offboarding Portal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-100">

        <div className="flex">

          <Sidebar />

          <div className="flex-1">

            <Header />

            <main className="p-8">
              {children}
            </main>

          </div>

        </div>

      </body>
    </html>
  );
}