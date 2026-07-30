import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "PULSE — Synthetic Markets", description: "Provably fair synthetic crypto market game" };
export default function Layout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
