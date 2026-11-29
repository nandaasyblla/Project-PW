// components/Navbar.jsx

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menu = [
  { href: '/', label: 'Beranda' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/layanan', label: 'Layanan' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/kontak', label: 'Kontak' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-pink-100 bg-white/95 backdrop-blur">

      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

        <Link href="/" className="text-2xl font-bold text-pink-700">
          MUA Studio
        </Link>

        <div className="flex flex-wrap items-center gap-2">

          {menu.map((item) => {
            const aktif =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  aktif
                    ? 'bg-pink-600 text-white'
                    : 'text-slate-600 hover:bg-pink-50 hover:text-pink-700'
                }`}
              >
                {item.label}
              </Link>
            );
          })}

        </div>

      </div>
    </nav>
  );
}