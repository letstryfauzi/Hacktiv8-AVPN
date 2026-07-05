export default function Hero() {
  return (
    <header className="relative h-screen flex items-center justify-center text-center text-white hero-bg">
      <div className="max-w-3xl px-6">
        <span className="uppercase tracking-[0.4em] text-xs font-semibold mb-4 block text-florist-pink">
          Premium Handcrafted Bouquets
        </span>
        <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Keindahan Abadi di Setiap Rangkaian
        </h1>
        <p className="text-lg md:text-xl mb-8 font-light text-white/90 max-w-xl mx-auto">
          Dirangkai dengan penuh perasaan menggunakan bunga segar pilihan demi momen terbaik Anda.
        </p>
        <a
          href="#koleksi"
          className="inline-block bg-florist-sage hover:bg-florist-dark text-white px-10 py-4 rounded-full transition duration-300 shadow-lg"
        >
          Jelajahi Koleksi
        </a>
      </div>
    </header>
  )
}
