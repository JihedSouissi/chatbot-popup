import { useEffect, useRef, useState } from 'react'
import './ChatPopup.css'

const nowTime = () => {
  const d = new Date()
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function Message({ m }) {
  return (
    <div className={`message ${m.from === 'bot' ? 'bot' : 'user'}`}>
      {m.from === 'bot' && (
        <div className="avatar-wrap">
          <img src="/images/image (6).png" alt="bot" />
        </div>
      )}
      <div className="bubble-wrap">
        <div className="bubble">{m.text}
          {m.from === 'bot' && (
            <div className="bubble-actions">
              <button className="action" title="reply"><img src="/images/reply.png" alt="reply" /></button>
              <button className="action" title="like"><img src="/images/social.png" alt="like" /></button>
              <button className="action" title="dislike"><img src="/images/social (1).png" alt="dislike" /></button>
            </div>
          )}
        </div>
        <div className="meta">
          <span className="time">{m.time}</span>
          {m.read && <span className="check">✓</span>}
        </div>
      </div>
    </div>
  )
}

export default function ChatPopup() {
  const [open, setOpen] = useState(true)
  const [messages, setMessages] = useState([
    { id: 1, from: 'user', text: 'Minimum text check, Hide check icon', time: nowTime(), read: false },
    { id: 2, from: 'bot', text: 'Rapidly build stunning Web Apps with Frest 🚀\nDeveloper friendly, Highly customizable & Carefully crafted HTML Admin Dashboard Template.', time: nowTime(), read: true },
    { id: 3, from: 'user', text: 'More no. of lines text and showing complete list of features like time stamp + check icon READ', time: nowTime(), read: false },
    { id: 4, from: 'bot', text: 'Rapidly build stunning Web Apps with Frest 🚀\nDeveloper friendly, Highly customizable & Carefully crafted HTML Admin Dashboard Template.', time: nowTime(), read: true }
  ])
  const [text, setText] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = () => {
    if (!text.trim()) return
    const m = { id: Date.now(), from: 'user', text: text.trim(), time: nowTime(), read: false }
    setMessages(prev => [...prev, m])
    setText('')
    // fake bot response
    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now()+1, from: 'bot', text: 'Thanks! I got that.', time: nowTime(), read: true }])
    }, 800)
  }

  if (!open) return (
    <div className="chat-minimized" onClick={() => setOpen(true)}>
      <div className="mini-logo">
        <img src="/images/communication (1).png" alt="bot" />
      </div>
    </div>
  )

  return (
    <div className="chat-popup">
      <div className="chat-header">
        <div className="left">
          <img className="logo" src="/images/image (6).png" alt="ai logo" />
          <div className="title-area">
            <div className="title">AI Assistant</div>
            <div className="status"><span className="dot"/>Online</div>
          </div>
        </div>
        <button className="min-btn" onClick={() => setOpen(false)}>−</button>
      </div>

      <div className="chat-body">
        {messages.map(m => <Message key={m.id} m={m} />)}
        <div ref={bottomRef} />
      </div>

      <div className="chat-input">
        <input
          placeholder="Type your message here..."
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
        />
        <button className="send-btn" onClick={send}>
          <img src="/images/send.png" alt="send" />
        </button>
      </div>
    </div>
  )
}
