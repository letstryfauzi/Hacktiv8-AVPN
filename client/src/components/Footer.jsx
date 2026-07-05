export default function Footer() {
  return (
    <footer id="kontak" className="bg-florist-dark text-florist-pink pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-florist-pink/10 pb-16">
        <div>
          <h3 className="font-serif text-3xl font-bold mb-4">
            Little Florist<span className="text-florist-sage">.</span>
          </h3>
          <p className="text-sm text-florist-pink/60 leading-relaxed max-w-sm">
            Estetika floral modern yang segar untuk melengkapi harmoni setiap momen spesial Anda.
          </p>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest font-bold mb-4">Jam Operasional</h4>
          <p className="text-sm text-florist-pink/60 leading-relaxed">
            Senin – Sabtu: 09:00 - 19:00 WIB<br />
            Minggu: Dengan Perjanjian
          </p>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest font-bold mb-4">Hubungi Kami</h4>
          <p className="text-sm text-florist-pink/60 leading-relaxed">
            <i className="fa-solid fa-location-dot mr-2 text-florist-sage"></i>
            Jl. Senopati No. 45, Kebayoran Baru, Jakarta Selatan<br />
            <i className="fa-solid fa-phone mr-2 text-florist-sage"></i>
            +62 812-3456-7890
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 pt-8 text-center text-xs text-florist-pink/30">
        <p>&copy; 2026 Little Florist Studio. Merangkai Keindahan Abadi.</p>
      </div>
    </footer>
  )
}
