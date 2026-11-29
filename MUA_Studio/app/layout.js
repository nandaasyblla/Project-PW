// app/layout.js

import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata = {
  title: 'MUA Studio | Professional Makeup Artist',
  description: 'Portfolio dan layanan makeup artist MUA Studio.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[#fff9f8] text-slate-800">

        <Navbar />

        <main className="mx-auto min-h-[80vh] max-w-6xl px-6 py-8">
          {children}
        </main>

        <footer className="border-t border-pink-100 bg-white px-6 py-6 text-center text-sm text-slate-500">
          © 2026 MUA Studio. All Rights Reserved.
        </footer>

      </body>
    </html>
  );
}