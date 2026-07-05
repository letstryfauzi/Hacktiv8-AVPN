const products = [
  { name: 'Blushing Romance', desc: 'Mawar Putih, Hortensia Biru, & Krisan Putih', price: 350000, img: '/asset/jessie-daniella-aiNU4cA4UzQ-unsplash.jpg' },
  { name: 'Pink Blossom Bouquet', desc: 'Mawar Pink, Krisan Putih, & Statice', price: 480000, img: '/asset/jessie-daniella-QLuleNy8LMM-unsplash.jpg' },
  { name: 'Autumn Sunset', desc: 'Bunga Matahari, Krisan, & Dried Foliage', price: 299000, img: '/asset/carrie-beth-williams-s3AFTBZ3cnc-unsplash.jpg' },
  { name: 'Pink Carnation', desc: 'Carnation Pink & Eucalyptus Segar', price: 320000, img: '/asset/meng-he-hPcxvCecdPI-unsplash.jpg' },
  { name: 'Scarlet Passion', desc: "Mawar Merah, Baby's Breath, & Daun Ruscus", price: 420000, img: '/asset/mohsen-ameri-7K6bBe6eIIQ-unsplash.jpg' },
  { name: 'Pastel Garden', desc: 'Mawar Pink, Peony, & Lisianthus', price: 375000, img: '/asset/olga-shashkina-Zk453U_xIuA-unsplash.jpg' },
  { name: 'Red Tulip Wrap', desc: 'Tulip Merah & Daun Tulip', price: 395000, img: '/asset/slava-6-12MRO2ru0-unsplash.jpg' },
  { name: 'Crimson Bridal', desc: 'Dahlia Merah, Mawar Pink, & Blackberry', price: 510000, img: '/asset/thomas-ae-295NLwGdrKM-unsplash.jpg' },
  { name: 'Peach Harmony', desc: 'Carnation Peach, Mawar Krem, & Daun Tropis', price: 445000, img: '/asset/xinyu-li-BqYoSL76lGo-unsplash.jpg' },
]

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-florist-sage/5 flex flex-col justify-between group">
      <div className="relative overflow-hidden aspect-[4/5]">
        <img
          src={product.img}
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <h3 className="font-serif text-xl font-bold mb-1">{product.name}</h3>
        <p className="text-xs text-slate-400 mb-4 italic">{product.desc}</p>
        <div className="flex justify-between items-center mt-4">
          <span className="font-semibold text-base">
            Rp {product.price.toLocaleString('id-ID')}
          </span>
          <button
            onClick={() => onAddToCart(product.name, product.price)}
            className="bg-florist-pink hover:bg-florist-sage hover:text-white text-florist-dark px-4 py-2 rounded-full text-xs font-semibold transition flex items-center gap-2"
          >
            <i className="fa-solid fa-plus text-[10px]"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Koleksi({ onAddToCart }) {
  return (
    <section id="koleksi" className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-xs uppercase tracking-[0.3em] text-florist-sage font-semibold block mb-2">
          Our Signature
        </span>
        <h2 className="font-serif text-4xl font-bold">Koleksi Buket Terfavorit</h2>
        <div className="h-[2px] w-12 bg-florist-sage mx-auto mt-4"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {products.map(product => (
          <ProductCard key={product.name} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  )
}
