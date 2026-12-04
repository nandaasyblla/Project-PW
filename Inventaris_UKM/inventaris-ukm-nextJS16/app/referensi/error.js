 "use client";

export default function ErrorReferensi({ error, reset }) {
  return (
    <div className="card" style={{padding:28,textAlign:"center"}}>
      <h2 style={{fontSize:22,fontWeight:800,color:"#b42318"}}>Gagal Memuat Referensi</h2>
      <p style={{color:"#667085",margin:"10px 0 18px"}}>{error.message}</p>
      <button className="btn btn-primary" onClick={()=>reset()}>Coba Muat Ulang</button>
    </div>
  );
}