import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Footer from "@/layout/Footer";
import FabSmall from "@/components/buttons/FabSmall";
import { NavContextProvider } from "@/context/NavContext";
import NavRail from "@/layout/NavRail";
import NavDrawer from "@/layout/NavDrawer";
import Header from "@/layout/Header";

export const metadata: Metadata = {
  title: "MarketState",
  description:
    "MarketState: MarketState provides accurate cryptocurrency data and help distil its complexies",
};

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  variable: "--font-regular",
  subsets: ["latin"],
});
const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} font-regular`}>
        <NavContextProvider>
          <NavRail />
          <NavDrawer />
          <Header />
          {children}
          <FabSmall />
          <Footer />
        </NavContextProvider>
      </body>
    </html>
  );
}
