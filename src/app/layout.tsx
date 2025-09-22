import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "DailyLens",
  description: "Capture every moment beautifully - DailyLens",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        <header className="bg-white shadow-md sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto flex justify-between items-center p-4">
            <h1 className="text-2xl font-bold text-blue-600">DailyLens</h1>
            <ul className="flex gap-6">
              <li>
                <Link href="/" className="hover:text-blue-500 font-medium">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-500 font-medium">About</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-500 font-medium">Contact</Link>
              </li>
            </ul>
          </nav>
        </header>
        <main className="max-w-6xl mx-auto p-6">{children}</main>
        <footer className="bg-gray-100 text-center p-4 mt-10 text-sm text-gray-600">
          © {new Date().getFullYear()} DailyLens. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
