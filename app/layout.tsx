import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";
import Footer from "@/components/Footer";
import Sky from "@/components/Sky";
import ShootingStars from "@/components/ShootingStars";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "Built with Next.js and Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
  <html lang="en" className="scroll-smooth" suppressHydrationWarning>
    <body className="relative bg-white text-slate-900 dark:bg-slate-950 ...">
      <ThemeProvider>
        <div className="hidden dark:block fixed inset-0 pointer-events-none z-0 opacity-30">
          <Sky numberOfStar={200} />
          <ShootingStars count={5} />
        </div>

        <div className="relative z-10">
          <Navbar />
          <main className="pt-16">{children}</main>
          <Footer />
        </div>
      </ThemeProvider>
    </body>
  </html>
);
}
