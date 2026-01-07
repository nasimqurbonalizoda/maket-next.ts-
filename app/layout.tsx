import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaGoogle } from "react-icons/fa";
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
  title: "Next.js Figma Project",
  description: "Header and Footer in Layout",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen bg-white`}>
        <header className="flex items-center justify-between px-6 md:px-16 py-5 bg-white sticky top-0 z-50 shadow-sm">
          <div className="text-2xl font-bold text-gray-800 tracking-tight" >
            <Link href="/" >
            <img src="../Без названия.jpeg" alt="LOGO"
              className="w-full h-[80px]  object-cover"/>
             </Link>
          </div>
          <nav className="hidden md:flex space-x-8 text-gray-600 font-medium">
            <Link href="/hotel" className="hover:text-green-600 transition">Booking</Link>
            <Link href="/hotel" className="hover:text-green-600 transition">Facilities</Link>
            <Link href="/hotel" className="hover:text-green-600 transition">About Us</Link>
            <Link href="/hotel" className="hover:text-green-600 transition">Location</Link>
            <Link href="/hotel" className="hover:text-green-600 transition">Contact</Link>
          </nav>
          <button className="bg-[#27ae60] text-white px-7 py-2.5 rounded-full font-semibold hover:bg-green-700 transition shadow-md">
            Login
          </button>
        </header>

        <main className="grow">
          {children}
        </main>
        <footer className="bg-white pt-16 pb-10 px-6 md:px-16 border-t border-gray-100">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <p className="text-gray-500 mb-6 leading-relaxed max-w-xs">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              </p>
              <div className="flex space-x-5 text-gray-400">
                <FaFacebook className="text-xl cursor-pointer hover:text-blue-600 transition" />
                <FaInstagram className="text-xl cursor-pointer hover:text-pink-500 transition" />
                <FaGoogle className="text-xl cursor-pointer hover:text-red-500 transition" />
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-5">Home</h4>
              <ul className="space-y-3 text-gray-600">
                <li><Link href="/" className="hover:text-green-600">Booking</Link></li>
                <li><Link href="/" className="hover:text-green-600">Facilities</Link></li>
                <li><Link href="/" className="hover:text-green-600">Location</Link></li>
                <li><Link href="/" className="hover:text-green-600">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-5">Help</h4>
              <ul className="space-y-3 text-gray-600">
                <li><Link href="/" className="hover:text-green-600">About Us</Link></li>
                <li><Link href="/" className="hover:text-green-600">Help center</Link></li>
                <li><Link href="/" className="hover:text-green-600">Privacy policy</Link></li>
                <li><Link href="/" className="hover:text-green-600">FAQs</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-5">Get the app</h4>
              <ul className="space-y-3 text-gray-600">
                <li><Link href="/" className="hover:text-green-600">iOS app</Link></li>
                <li><Link href="/" className="hover:text-green-600">Android app</Link></li>
              </ul>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}