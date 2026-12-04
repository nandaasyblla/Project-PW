 "use client";

import { useEffect, useMemo, useState } from "react";

const FORM_AWAL = { nama: "", kategori: "Elektronik", jumlah: "1", kondisi: "Baik" };

export default function InventarisClient() {
  const [barang, setBarang] = useState([]);
  const [form, setForm] = useState(FORM_AWAL);
  const [editId, setEditId] = useState(null);
  const [cari, setCari] = useState("");
  const [filter, setFilter] = useState("Semua");
  const [loading, setLoading] = useState(true);
  const [pesan, setPesan] = useState("");
  const [error, setError] = useState("");

  async function muatBarang() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/barang");
      const json = await res.json();
      if (!res.ok) throw new Error(json.pesan || "Gagal mengambil data barang.");
      setBarang(json.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { muatBarang(); }, []);

  const barangTampil = useMemo(() => barang.filter((item) => {
    const cocokNama = item.nama.toLowerCase().includes(cari.toLowerCase());
    const cocokKategori = filter === "Semua" || item.kategori === filter;
    return cocokNama && cocokKategori;
  }), [barang, cari, filter]);

  function ubahForm(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function simpan(e) {
    e.preventDefault();
    setPesan("");
    setError("");
    const url = editId ? `/api/barang/${editId}` : "/api/barang";
    const method = editId ? "PATCH" : "POST";
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, jumlah: Number(form.jumlah) })
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.pesan || "Permintaan gagal.");
      setPesan(json.pesan);
      setForm(FORM_AWAL);
      setEditId(null);
      await muatBarang();
    } catch (err) {
      setError(err.message);
    }
  }

  function mulaiEdit(item) {
    setEditId(item.id);
    setForm({ nama: item.nama, kategori: item.kategori, jumlah: String(item.jumlah), kondisi: item.kondisi });
    setPesan("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function batalEdit() {
    setEditId(null);
    setForm(FORM_AWAL);
    setError("");
    setPesan("");
  }

  async function hapusBarang(id) {
    if (!window.confirm("Yakin ingin menghapus barang ini?")) return;
    setPesan("");
    setError("");
    try {
      const res = await fetch(`/api/barang/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.pesan || "Gagal menghapus barang.");
      setPesan(json.pesan);
      await muatBarang();
    } catch (err) {
      setError(err.message);
    }
  }

  const totalUnit = barang.reduce((total, item) => total + item.jumlah, 0);
  const kondisiBaik = barang.filter((item) => item.kondisi === "Baik").length;

  return (
    <div>
      <section style={{background:"linear-gradient(120deg,#172b55,#3156c8)",borderRadius:20,padding:"30px 28px",color:"white",marginBottom:24}}>
        <p style={{fontSize:13,letterSpacing:2,fontWeight:700,color:"#c7d8ff"}}>SISTEM INFORMASI UNIT KEGIATAN MAHASISWA</p>
        <h1 style={{fontSize:32,fontWeight:800,margin:"9px 0"}}>Manajemen Inventaris UKM</h1>
        <p style={{color:"#e1eaff",maxWidth:620,lineHeight:1.6}}>Kelola dan pantau perlengkapan kegiatan UKM dengan lebih mudah. Tambah, ubah, cari, dan hapus data inventaris melalui satu dashboard.</p>
      </section>

      <section style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:14,marginBottom:24}}>
        <div className="card" style={{padding:20}}><p className="small" style={{color:"#667085"}}>Jenis Barang</p><strong style={{fontSize:28}}>{barang.length}</strong></div>
        <div className="card" style={{padding:20}}><p className="small" style={{color:"#667085"}}>Total Unit</p><strong style={{fontSize:28}}>{totalUnit}</strong></div>
        <div className="card" style={{padding:20}}><p className="small" style={{color:"#667085"}}>Barang Kondisi Baik</p><strong style={{fontSize:28}}>{kondisiBaik}</strong></div>
      </section>

      <section className="card" style={{padding:22,marginBottom:24}}>
        <h2 style={{fontSize:19,fontWeight:800,marginBottom:16}}>{editId ? "Edit Data Barang" : "Tambah Barang Baru"}</h2>
        <form onSubmit={simpan} style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12}}>
          <label className="small">Nama Barang<input className="field" name="nama" value={form.nama} onChange={ubahForm} placeholder="Contoh: Laptop" /></label>
          <label className="small">Kategori<select className="field" name="kategori" value={form.kategori} onChange={ubahForm}><option>Elektronik</option><option>Perlengkapan</option><option>Furniture</option><option>Lainnya</option></select></label>
          <label className="small">Jumlah Unit<input className="field" type="number" min="0" name="jumlah" value={form.jumlah} onChange={ubahForm} /></label>
          <label className="small">Kondisi<select className="field" name="kondisi" value={form.kondisi} onChange={ubahForm}><option>Baik</option><option>Perlu Perbaikan</option><option>Rusak</option></select></label>
          <div style={{display:"flex",gap:8,alignItems:"end"}}>
            <button className="btn btn-primary" type="submit">{editId ? "Simpan Perubahan" : "Tambah Barang"}</button>
            {editId && <button className="btn btn-muted" type="button" onClick={batalEdit}>Batal</button>}
          </div>
        </form>
        {pesan && <p style={{color:"#16834a",marginTop:12,fontSize:13}}>{pesan}</p>}
        {error && <p style={{color:"#c73535",marginTop:12,fontSize:13}}>{error}</p>}
      </section>

      <section className="card" style={{padding:22}}>
        <div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap",alignItems:"center",marginBottom:16}}>
          <div><h2 style={{fontSize:19,fontWeight:800}}>Daftar Inventaris</h2><p className="small" style={{color:"#667085",marginTop:4}}>Data dikelola melalui API internal /api/barang</p></div>
          <button className="btn btn-muted" onClick={muatBarang}>↻ Muat Ulang</button>
        </div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:16}}>
          <input className="field" style={{maxWidth:320}} placeholder="Cari nama barang..." value={cari} onChange={(e)=>setCari(e.target.value)} />
          <select className="field" style={{maxWidth:210}} value={filter} onChange={(e)=>setFilter(e.target.value)}><option>Semua</option><option>Elektronik</option><option>Perlengkapan</option><option>Furniture</option><option>Lainnya</option></select>
        </div>
        {loading ? <p style={{padding:24,textAlign:"center"}}>Memuat data inventaris...</p> : error ? <p style={{color:"#c73535"}}>{error}</p> : barangTampil.length === 0 ? <p style={{padding:24,textAlign:"center",color:"#667085"}}>Data barang tidak ditemukan.</p> : (
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:14,minWidth:650}}>
              <thead><tr style={{background:"#f3f6fb",textAlign:"left"}}>{["ID","Nama Barang","Kategori","Jumlah","Kondisi","Aksi"].map(x=><th key={x} style={{padding:13}}>{x}</th>)}</tr></thead>
              <tbody>{barangTampil.map(item=><tr key={item.id} style={{borderBottom:"1px solid #edf0f5"}}>
                <td style={{padding:13}}>{item.id}</td><td style={{padding:13,fontWeight:700}}>{item.nama}</td><td style={{padding:13}}>{item.kategori}</td><td style={{padding:13}}>{item.jumlah} unit</td>
                <td style={{padding:13}}><span style={{background:item.kondisi==="Baik"?"#e8f7ee":"#fff2df",color:item.kondisi==="Baik"?"#187342":"#9a5a12",padding:"5px 9px",borderRadius:20,fontSize:12,fontWeight:700}}>{item.kondisi}</span></td>
                <td style={{padding:13,whiteSpace:"nowrap"}}><button className="btn btn-muted small" onClick={()=>mulaiEdit(item)}>Edit</button> <button className="btn btn-danger small" onClick={()=>hapusBarang(item.id)}>Hapus</button></td>
              </tr>)}</tbody>
            </table>
          </div>
        )}
      </section>
      <p className="small" style={{color:"#7b8495",marginTop:14}}>Catatan: data contoh disimpan sementara di memori server (globalThis), sehingga dapat kembali ke data awal ketika server dimulai ulang.</p>
    </div>
  );
}