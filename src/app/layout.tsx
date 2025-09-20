import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skyline Builders",
  description: "Building Construction Company Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        {/* Navbar */}
        <header className="bg-blue-700 text-white p-4 shadow-md">
          <nav className="max-w-6xl mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">Skyline Builders</h1>
            <ul className="flex gap-6 text-lg">
              <li>
                <Link href="/" className="hover:text-yellow-300">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-yellow-300">About</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-yellow-300">Contact</Link>
              </li>
            </ul>
          </nav>
        </header>

        {/* Page Content */}
        <main className="max-w-6xl mx-auto p-8">{children}</main>

        {/* Footer */}
        <footer className="bg-blue-800 text-white text-center p-4 mt-10">
          © {new Date().getFullYear()} Skyline Builders. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
