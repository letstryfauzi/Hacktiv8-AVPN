import { useState, useRef, useEffect } from 'react'

function markdownToHtml(text) {
  return text
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/__(.+?)__/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/_(.+?)_/g, '<em>$1</em>')
    .replace(/^[\*\-] (.+)/gm, '<li>$1</li>')
    .replace(/(<li>[\s\S]+?<\/li>)(?!\s*<li>)/g, '<ul class="list-disc list-inside space-y-1 mt-1">$1</ul>')
    .replace(/\n/g, '<br>')
}

export default function Chatbot({ cartOpen }) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'model', text: 'Halo! 👋 Saya <strong>Flora</strong>, asisten virtual Little Florist. Ada yang bisa saya bantu hari ini? 🌸' }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [history, setHistory] = useState([])
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (open) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing, open])

  function toggleChatbot() {
    setOpen(o => !o)
  }

  async function sendMessage() {
    const message = input.trim()
    if (!message) return

    setInput('')
    setMessages(prev => [...prev, { role: 'user', text: message }])
    setHistory(prev => [...prev, { role: 'user', text: message }])
    setTyping(true)

    try {
      const res = await fetch('/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history }),
      })
      const data = await res.json()
      const reply = data.reply || data.error || 'Maaf, terjadi kesalahan.'
      setTyping(false)
      setMessages(prev => [...prev, { role: 'model', text: reply }])
      setHistory(prev => [...prev, { role: 'model', text: reply }])
    } catch {
      setTyping(false)
      setMessages(prev => [...prev, { role: 'model', text: 'Maaf, saya tidak dapat terhubung saat ini. Silakan coba lagi.' }])
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') sendMessage()
  }

  if (cartOpen) return null

  return (
    <>
      {/* FAB Button */}
      <button
        onClick={toggleChatbot}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 bg-florist-dark hover:bg-florist-sage text-white rounded-full shadow-xl flex items-center justify-center transition-all duration-300 ${open ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <i className="fa-solid fa-comments text-xl"></i>
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'}`}
        style={{ height: '520px' }}
      >
        {/* Header */}
        <div className="bg-florist-dark px-5 py-4 flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-full bg-florist-sage flex items-center justify-center">
            <i className="fa-solid fa-seedling text-white text-sm"></i>
          </div>
          <div className="flex-1">
            <p className="text-white font-semibold text-sm leading-tight">Flora – Asisten Little Florist</p>
            <p className="text-florist-pink/60 text-xs">Powered by Gemini AI</p>
          </div>
          <button onClick={toggleChatbot} className="text-florist-pink/50 hover:text-white transition">
            <i className="fa-solid fa-xmark text-base"></i>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-florist-cream/30">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-2 items-end ${msg.role === 'user' ? 'justify-end' : ''}`}>
              {msg.role !== 'user' && (
                <div className="w-7 h-7 rounded-full bg-florist-sage flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-seedling text-white text-[10px]"></i>
                </div>
              )}
              <div
                className={msg.role === 'user'
                  ? 'bg-florist-sage text-white text-sm px-4 py-3 rounded-2xl rounded-br-none shadow-sm max-w-[80%] leading-relaxed'
                  : 'bg-white text-florist-dark text-sm px-4 py-3 rounded-2xl rounded-bl-none shadow-sm max-w-[80%] leading-relaxed border border-florist-sage/10'
                }
                dangerouslySetInnerHTML={{ __html: markdownToHtml(msg.text) }}
              />
            </div>
          ))}

          {typing && (
            <div className="flex gap-2 items-end">
              <div className="w-7 h-7 rounded-full bg-florist-sage flex items-center justify-center shrink-0">
                <i className="fa-solid fa-seedling text-white text-[10px]"></i>
              </div>
              <div className="bg-white text-florist-dark text-sm px-4 py-3 rounded-2xl rounded-bl-none shadow-sm border border-florist-sage/10 flex items-center gap-1">
                <span className="w-2 h-2 bg-florist-sage rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
                <span className="w-2 h-2 bg-florist-sage rounded-full animate-bounce" style={{ animationDelay: '.15s' }}></span>
                <span className="w-2 h-2 bg-florist-sage rounded-full animate-bounce" style={{ animationDelay: '.3s' }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-t border-slate-100 flex gap-2 shrink-0 bg-white">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tanyakan seputar bunga..."
            className="flex-1 text-sm border border-slate-200 rounded-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-florist-sage/30 bg-florist-cream/40"
          />
          <button
            onClick={sendMessage}
            className="w-10 h-10 bg-florist-sage hover:bg-florist-dark text-white rounded-full flex items-center justify-center transition shrink-0"
          >
            <i className="fa-solid fa-paper-plane text-sm"></i>
          </button>
        </div>
      </div>
    </>
  )
}
