import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevCraft Studio | Digital Product Agency",
  description:
    "A boutique team of developers turning complex ideas into clean, high-performance, scalable software solutions.",
  keywords: [
    "web development",
    "digital agency",
    "full-stack",
    "devops",
    "react",
    "next.js",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
