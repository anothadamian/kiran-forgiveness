import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "For Kiran · From Varen",
  description: "A navy blue apology space for Kiran, from Varen.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
