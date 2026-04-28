import { useEffect, useRef, useState } from 'react'

type Msg = { id: string; from: 'bella' | 'you'; text: string }

const OPENING: Msg = {
  id: '0',
  from: 'bella',
  text: "Hi love! I'm Bella — here for anything about your dream booth. What are you celebrating? 💕",
}

function replyFor(input: string): string {
  const t = input.toLowerCase()
  if (t.includes('price') || t.includes('cost') || t.includes('package'))
    return "I'd be thrilled to walk you through packages — most couples book our full evening with prints and a guest book. Want me to have someone lovely reach out with a quote?"
  if (t.includes('date') || t.includes('book') || t.includes('available'))
    return "Dates fill up fast for spring and fall — tell me your month and I'll check what we can do for you, sweetheart."
  if (t.includes('thank'))
    return "Anytime, darling. Your day is going to be magic. ✨"
  if (t.includes('hi') || t.includes('hello') || t.includes('hey'))
    return "Hello, beautiful! Tell me a little about your wedding — I'm all ears."
  return "That sounds wonderful. We can customize backdrops, props, and templates so everything feels *so* you. What else is on your mind?"
}

export function BellaChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([])
  const [draft, setDraft] = useState('')
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    setMessages((m) => (m.length ? m : [OPENING]))
  }, [open])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, open])

  function send() {
    const text = draft.trim()
    if (!text) return
    const you: Msg = { id: crypto.randomUUID(), from: 'you', text }
    setMessages((m) => [...m, you])
    setDraft('')
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), from: 'bella', text: replyFor(text) },
      ])
    }, 600)
  }

  return (
    <div className="bella-wrap" aria-live="polite">
      {open && (
        <div id="bella-panel" className="bella-panel" role="dialog" aria-label="Chat with Bella">
          <header className="bella-head">
            <div className="bella-avatar" aria-hidden>
              <span>B</span>
            </div>
            <div>
              <strong>Bella</strong>
              <span className="bella-sub">Your booth bestie</span>
            </div>
            <button
              type="button"
              className="bella-close"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </header>
          <div className="bella-msgs" ref={listRef}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={msg.from === 'bella' ? 'bella-bubble bella-them' : 'bella-bubble bella-you'}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <form
            className="bella-form"
            onSubmit={(e) => {
              e.preventDefault()
              send()
            }}
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask me anything, love…"
              aria-label="Message Bella"
            />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
      <button
        type="button"
        className="bella-fab"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="bella-panel"
      >
        {open ? 'Close' : 'Chat with Bella'}
      </button>
    </div>
  )
}
