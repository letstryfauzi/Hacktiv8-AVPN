export default function Navbar({ totalItems, onCartToggle }) {
  return (
    <nav className="fixed w-full z-40 bg-florist-cream/80 backdrop-blur-md border-b border-florist-sage/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="font-serif text-2xl font-bold tracking-tight">
          Little Florist<span className="text-florist-sage">.</span>
        </a>

        <div className="hidden md:flex space-x-8 font-medium text-xs uppercase tracking-widest">
          <a href="#koleksi" className="hover:text-florist-sage transition">Koleksi</a>
          <a href="#tentang" className="hover:text-florist-sage transition">Tentang Kami</a>
          <a href="#kontak" className="hover:text-florist-sage transition">Kontak</a>
        </div>

        <button
          onClick={onCartToggle}
          className="relative p-2 hover:bg-florist-sage/10 rounded-full transition flex items-center gap-2"
        >
          <i className="fa-solid fa-bag-shopping text-xl"></i>
          <span className="absolute -top-1 -right-1 bg-florist-sage text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
            {totalItems}
          </span>
        </button>
      </div>
    </nav>
  )
}
