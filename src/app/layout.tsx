import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Learnify",
  description: "Empowering learning for everyone, everywhere",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Navbar */}
        <header className="w-full bg-white shadow-sm border-b">
          <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4 text-sm">
            <h1 className="font-bold text-xl text-indigo-600">Learnify</h1>
            <div className="flex gap-6 text-gray-600">
              <Link href="/" className="hover:text-indigo-600">Home</Link>
            </div>
          </nav>
        </header>

        {/* Page Content */}
        {children}
      </body>
    </html>
  );
}
