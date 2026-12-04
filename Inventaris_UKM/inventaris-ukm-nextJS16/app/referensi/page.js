import Link from "next/link";

export default async function ReferensiPage() {
  const res = await fetch("https://dummyjson.com/products?limit=8", { cache: "no-store" });
  if (!res.ok) throw new Error("Gagal mengambil data referensi dari DummyJSON.");
  const hasil = await res.json();

  return (
    <section>
      <div style={{marginBottom:22}}>
        <p style={{color:"#3156c8",fontWeight:800,fontSize:12,letterSpacing:2}}>DATA FETCHING · SERVER COMPONENT</p>
        <h1 style={{fontSize:30,fontWeight:800,margin:"8px 0"}}>Referensi Peralatan</h1>
        <p style={{color:"#667085",lineHeight:1.6}}>Contoh data produk dari API publik gratis DummyJSON. Data diambil menggunakan fetch() dan async/await pada Server Component.</p>
        <Link href="/" style={{color:"#3156c8",fontWeight:700,fontSize:14}}>← Kembali ke Dashboard</Link>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:16}}>
        {hasil.products.map((produk)=>(
          <article key={produk.id} className="card" style={{padding:16}}>
            <div style={{height:150,background:"#f4f6fa",borderRadius:12,display:"grid",placeItems:"center",marginBottom:14,overflow:"hidden"}}>
              <img src={produk.thumbnail} alt={produk.title} style={{width:"100%",height:"100%",objectFit:"contain"}} />
            </div>
            <p className="small" style={{color:"#3156c8",fontWeight:700,textTransform:"capitalize"}}>{produk.category}</p>
            <h2 style={{fontWeight:800,margin:"5px 0"}}>{produk.title}</h2>
            <p style={{fontSize:14,color:"#667085"}}>Harga referensi: ${produk.price}</p>
            <p className="small" style={{color:"#667085",marginTop:6}}>Rating: {produk.rating} / 5</p>
          </article>
        ))}
      </div>
      <p className="small" style={{color:"#7b8495",marginTop:18}}>Sumber API: https://dummyjson.com/products?limit=8</p>
    </section>
  );
}