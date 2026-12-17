
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WHAT IF LAB | 일상 의사결정 시뮬레이터",
  description:
    "만약 다른 선택을 했다면? 여행, 소비, 시간 관리 등 일상의 다양한 선택을 직접 시뮬레이션하고 결과를 비교해 보세요.",
  applicationName: "WHAT IF LAB",
  keywords: [
    "WHAT IF LAB",
    "의사결정 시뮬레이터",
    "여행 계획",
    "소비 계획",
    "시간 관리",
    "선택 시뮬레이션",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}