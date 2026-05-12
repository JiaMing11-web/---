import type { Metadata } from "next";
import { EchoShell } from "@/components/echo-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "Echo - AI 认知陪伴系统",
  description: "一个面向未来的 AI 原生认知陪伴系统概念。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <EchoShell>{children}</EchoShell>
      </body>
    </html>
  );
}
