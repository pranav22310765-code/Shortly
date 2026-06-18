import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import localFont from "next/font/local";



const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Shortly -  Ur Trusted URL Shortener",
  description: "shortly helps you shorten your long URLs into easy-to-remember links. With our user-friendly interface and powerful features, you can create custom short links, track click analytics, and manage your URLs effortlessly. Say goodbye to long and cumbersome links, and hello to shortly - your trusted URL shortener.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={` ${geistMono.variable} h-full antialiased bg-purple-50`}
    >
      <Navbar />
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
