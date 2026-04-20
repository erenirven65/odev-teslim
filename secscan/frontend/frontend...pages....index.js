import { useState } from 'react';

export default function Home() {
  const [target, setTarget] = useState('');
  const [res, setRes] = useState(null);
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const scan = async (e) => {
    e.preventDefault();
    setErr(''); setRes(null); setLoading(true);
    try {
      const r = await fetch('http://localhost:8080/scan', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ target })
      });
      const d = await r.json();
      if(!r.ok) setErr(d.error); else setRes(d);
    } catch(e) { setErr('Backend (Go) servisine bağlanılamadı. Port 8080 açık mı?'); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen text-slate-200 font-sans p-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400">
            SecScan Framework
          </h1>
          <p className="text-slate-400 text-lg">Modern Web Vulnerability Scanner</p>
        </div>
        
        <form onSubmit={scan} className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-2xl blur-md opacity-25 group-hover:opacity-40 transition duration-500"></div>
          <div className="relative flex gap-3 bg-slate-900/80 backdrop-blur-xl p-3 rounded-2xl border border-slate-800 shadow-2xl">
            <input type="text" value={target} onChange={e => setTarget(e.target.value)}
              placeholder="https://example.com" 
              className="flex-1 bg-transparent px-4 py-2 outline-none text-lg placeholder:text-slate-600" required />
            <button disabled={loading} className="bg-indigo-600 px-8 py-3 rounded-xl font-bold hover:bg-indigo-500 disabled:opacity-50 transition-all shadow-lg shadow-indigo-600/20">
              {loading ? 'Taranıyor...' : 'Taramayı Başlat'}
            </button>
          </div>
        </form>

        {err && <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl backdrop-blur-sm text-center font-medium">🚨 {err}</div>}
        
        {res && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl backdrop-blur-md">
              <h3 className="font-bold text-lg mb-4 text-emerald-400">Hedef Bilgisi</h3>
              <p className="text-slate-400">Hedef: <span className="text-white">{res.target}</span></p>
              <p className="text-slate-400">IP Adresi: <span className="text-white font-mono">{res.ip}</span></p>
              <div className="mt-4 pt-4 border-t border-slate-800">
                <p className="text-sm text-slate-500 mb-2">Açık Portlar</p>
                <div className="flex gap-2">
                    {res.openPorts.length ? res.openPorts.map(p => <span key={p} className="bg-slate-800 px-3 py-1 rounded-md text-sm font-mono">{p}</span>) : <span className="text-slate-500">Bulunamadı</span>}
                </div>
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl backdrop-blur-md">
              <h3 className="font-bold text-lg mb-4 text-blue-400">Güvenlik Başlıkları</h3>
              <div className="space-y-3 font-mono text-sm">
                {Object.entries(res.headers).map(([k, v]) => (
                    <div key={k} className="flex justify-between items-center border-b border-slate-800 pb-2">
                        <span className="text-slate-400 truncate mr-2">{k}</span>
                        <span className={`px-2 py-1 rounded-md ${v === 'Bulundu' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>{v}</span>
                    </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl backdrop-blur-md col-span-1 md:col-span-2">
              <h3 className="font-bold text-lg mb-4 text-purple-400">Zafiyet Analizi (Fuzzer & TLS)</h3>
              <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                      <p className="text-sm text-slate-500 mb-1">TLS/SSL Durumu</p>
                      <p className={`font-medium ${res.tls_valid ? 'text-emerald-400' : 'text-red-400'}`}>{res.tls_valid ? 'Geçerli Sertifika' : 'Güvensiz / Geçersiz'}</p>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                      <p className="text-sm text-slate-500 mb-1">SQLi/XSS Fuzzer Simülasyonu</p>
                      <p className="text-slate-300 text-sm">{res.fuzzer}</p>
                  </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
