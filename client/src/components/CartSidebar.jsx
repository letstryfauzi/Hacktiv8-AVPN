const WHATSAPP_NUMBER = '6281234567890'

export default function CartSidebar({ cart, open, onClose, onRemove, onChangeQty }) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  function checkoutToWhatsApp() {
    if (cart.length === 0) {
      alert('Keranjang Anda masih kosong. Silakan pilih buket terlebih dahulu!')
      return
    }

    let text = 'Halo Little Florist, saya ingin memesan buket bunga berikut:\n\n'
    let total = 0

    cart.forEach((item, index) => {
      const subtotal = item.price * item.quantity
      total += subtotal
      text += `${index + 1}. *${item.name}* (x${item.quantity}) - Rp ${subtotal.toLocaleString('id-ID')}\n`
    })

    text += `\n*Total Estimasi:* Rp ${total.toLocaleString('id-ID')}\n\nMohon informasi ketersediaan stock dan kelanjutan proses pembayarannya. Terima kasih!`
    window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden transition-all duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
    >
      {/* Overlay */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer */}
      <div
        className={`absolute right-0 top-0 h-full w-full sm:w-[400px] bg-white shadow-2xl flex flex-col justify-between p-6 transform transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div>
          <div className="flex justify-between items-center pb-6 border-b border-slate-100">
            <h3 className="font-serif text-xl font-bold flex items-center gap-2">
              <i className="fa-solid fa-bag-shopping text-florist-sage"></i> Keranjang Belanja
            </h3>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>
          </div>

          <div className="mt-6 space-y-4 max-h-[60vh] overflow-y-auto pr-2">
            {cart.length === 0 ? (
              <p className="text-sm text-slate-400 italic text-center py-8">
                Keranjang Anda masih kosong.
              </p>
            ) : (
              cart.map(item => (
                <div
                  key={item.name}
                  className="flex justify-between items-center bg-florist-cream/40 p-4 rounded-2xl border border-slate-100"
                >
                  <div>
                    <h4 className="font-serif font-bold text-sm text-florist-dark">{item.name}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Rp {item.price.toLocaleString('id-ID')}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-slate-200 rounded-full bg-white px-2 py-1">
                      <button
                        onClick={() => onChangeQty(item.name, -1)}
                        className="text-xs px-1 text-slate-400 hover:text-slate-600"
                      >
                        -
                      </button>
                      <span className="text-xs mx-2 font-medium w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => onChangeQty(item.name, 1)}
                        className="text-xs px-1 text-slate-400 hover:text-slate-600"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => onRemove(item.name)}
                      className="text-slate-300 hover:text-rose-500 transition"
                    >
                      <i className="fa-solid fa-trash-can text-sm"></i>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="border-t border-slate-100 pt-6 space-y-4">
          <div className="flex justify-between font-semibold text-lg">
            <span>Total Estimasi:</span>
            <span className="text-florist-dark">Rp {totalPrice.toLocaleString('id-ID')}</span>
          </div>
          <button
            onClick={checkoutToWhatsApp}
            className="w-full bg-florist-dark hover:bg-florist-sage text-white font-medium py-4 rounded-full transition flex items-center justify-center gap-3 shadow-md"
          >
            <i className="fa-brands fa-whatsapp text-xl"></i> Pesan via WhatsApp
          </button>
        </div>
      </div>
    </div>
  )
}
