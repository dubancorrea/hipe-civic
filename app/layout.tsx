import './globals.css';
import { Inter } from 'next/font/google';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-white antialiased`}>
        <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100 px-8 py-5 flex justify-between items-center">
          <Link href="/" className="text-3xl font-black text-blue-600 italic tracking-tighter">HIPE CIVIC</Link>
          <div className="hidden md:flex gap-10 font-bold text-xs uppercase tracking-widest text-gray-400">
            <Link href="/volunteer" className="hover:text-blue-600 transition">Volunteerism</Link>
            <Link href="/campus-advocacy" className="hover:text-blue-600 transition">Advocacy</Link>
          </div>
          <div className="flex gap-4">
            <Link href="/login-registration">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg shadow-blue-100 hover:bg-blue-700 transition">
                Get Involved
              </button>
            </Link>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}