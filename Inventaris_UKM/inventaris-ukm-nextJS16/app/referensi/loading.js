export default function LoadingReferensi() {
  return (
    <section>
      <h1 style={{fontSize:26,fontWeight:800,marginBottom:8}}>Referensi Peralatan</h1>
      <p style={{color:"#667085",marginBottom:18}}>Sedang mengambil data produk dari API publik...</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:16}}>
        {[1,2,3,4].map((n)=><div key={n} className="card" style={{height:240,background:"#e9edf4",animation:"pulse 1.5s infinite"}} />)}
      </div>
    </section>
  );
}