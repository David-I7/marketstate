import type { Metadata } from "next";
import "./globals.css";
import Header from "@/layout/Header";
import Footer from "@/layout/Footer";
import FabSmall from "@/components/buttons/FabSmall";
import { NavContextProvider } from "@/context/NavContext";

export const metadata: Metadata = {
  title: "MarketState",
  description:
    "MarketState: MarketState provides accurate cryptocurrency data and help distil its complexies",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="">
        <NavContextProvider>
          <Header />
          {children}
          <FabSmall />
          <Footer />
        </NavContextProvider>
      </body>
    </html>
  );
}
