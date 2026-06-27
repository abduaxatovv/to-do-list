import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vazifalar ro'yxati",
  description: "Local storage, dark/light tema va uch tilli to-do list — Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}
