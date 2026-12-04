import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Inventaris UKM",
  description: "Aplikasi manajemen inventaris Unit Kegiatan Mahasiswa"
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <header style={{background:"#172b55", color:"white"}}>
          <div className="container" style={{minHeight:72,display:"flex",alignItems:"center",justifyContent:"space-between",gap:20,flexWrap:"wrap"}}>
            <Link href="/" style={{fontSize:21,fontWeight:800,color:"white",textDecoration:"none"}}>INVENTARIS<span style={{color:"#8fb3ff"}}>UKM.</span></Link>
            <nav style={{display:"flex",gap:22,alignItems:"center"}}>
              <Link className="nav-link" href="/">Dashboard</Link>
              <Link className="nav-link" href="/referensi">Referensi Barang</Link>
            </nav>
          </div>
        </header>
        <main className="container" style={{paddingTop:34,paddingBottom:60}}>{children}</main>
        <footer style={{textAlign:"center",padding:24,color:"#718096",fontSize:13}}>Inventaris UKM · Praktikum Web · Next.js 16</footer>
      </body>
    </html>
  );
}