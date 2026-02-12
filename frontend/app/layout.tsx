import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { AppStoreProvider } from "@/lib/store";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "JORA - Luxury Clothing Brand",
  description: "Premium fashion and luxury clothing for the modern individual",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AppStoreProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </AppStoreProvider>
      </body>
    </html>
  );
}
