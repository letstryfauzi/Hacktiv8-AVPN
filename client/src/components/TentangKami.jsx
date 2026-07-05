export default function TentangKami() {
  return (
    <section id="tentang" className="bg-florist-pink py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <img
            src="/asset/cindy-chan-1D_QE7gj4-4-unsplash.jpg"
            alt="Florist Studio"
            className="rounded-3xl shadow-lg w-full object-cover h-[450px]"
          />
        </div>
        <div className="space-y-6">
          <span className="text-xs uppercase tracking-widest text-florist-sage font-bold block">
            Our Philosophy
          </span>
          <h2 className="font-serif text-4xl font-bold leading-tight">
            Merangkai Emosi Lewat Bahasa Bunga
          </h2>
          <p className="text-florist-dark/85 leading-relaxed">
            Ada momen-momen dalam hidup yang terlalu dalam untuk dirangkum dalam sepatah kata — saat
            air mata bahagia mengalir di hari pernikahan, saat seseorang yang kita sayangi pergi untuk
            selamanya, atau saat kita ingin berbisik <em>"aku mencintaimu"</em> tanpa suara. Di situlah
            bunga berbicara. Little Florist lahir dari keyakinan bahwa setiap tangkai menyimpan
            perasaan yang tak sanggup diucapkan, namun selalu mampu dirasakan.
          </p>
          <p className="text-florist-dark/85 leading-relaxed">
            Setiap rangkaian kami dibuat dengan tangan, menggunakan bunga segar pilihan yang dipanen
            langsung dari kebun terpercaya. Kami percaya bahwa keindahan sejati lahir dari perhatian
            pada detail — dari warna yang saling melengkapi, tekstur yang memadu padu, hingga aroma
            yang tertinggal di ingatan.
          </p>
        </div>
      </div>
    </section>
  )
}
