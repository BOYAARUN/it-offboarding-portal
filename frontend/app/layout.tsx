import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import AuthSessionProvider from "@/components/auth/SessionProvider";

export const metadata = {
  title: "OffBoard Pro",
  description: "Enterprise Microsoft 365 Offboarding Portal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-100">
        <AuthSessionProvider>
          <div className="flex min-h-screen">
            <Sidebar />

            <div className="flex flex-1 flex-col">
              <Header />

              <main className="flex-1 p-8">{children}</main>
            </div>
          </div>
        </AuthSessionProvider>
      </body>
    </html>
  );
}