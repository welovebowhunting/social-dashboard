import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "SocialHub — Quản lý mạng xã hội",
  description:
    "Dashboard quản lý kênh, bài đăng và thống kê các kênh mạng xã hội. Tích hợp Shopify.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="min-h-screen flex">
        <Sidebar />
        <main className="flex-1 p-6 md:p-10">{children}</main>
      </body>
    </html>
  );
}
