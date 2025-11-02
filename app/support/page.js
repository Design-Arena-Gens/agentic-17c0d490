"use client";
import TopBar from "../../components/TopBar";
import BottomNav from "../../components/BottomNav";
import { useState } from "react";

const BOT_REPLIES = [
  "Hello! How can I help you today?",
  "I've checked your account. Everything looks good.",
  "For card freeze, go to the Cards tab and tap Freeze.",
  "A support specialist will follow up via email.",
];

export default function SupportPage() {
  const [messages, setMessages] = useState([{ from: 'bot', text: BOT_REPLIES[0] }]);
  const [input, setInput] = useState('');

  function sendMessage(e) {
    e.preventDefault();
    if (!input.trim()) return;
    const userText = input.trim();
    setInput('');
    setMessages(m => [...m, { from: 'user', text: userText }]);
    setTimeout(() => {
      const reply = BOT_REPLIES[(Math.floor(Math.random() * (BOT_REPLIES.length - 1)) + 1) % BOT_REPLIES.length];
      setMessages(m => [...m, { from: 'bot', text: reply }]);
    }, 600);
  }

  return (
    <div className="col" style={{ gap: 16 }}>
      <TopBar title="Support" />

      <div className="card" style={{ minHeight: 320, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto', maxHeight: 420 }}>
          {messages.map((m, idx) => (
            <div key={idx} style={{ display: 'flex', justifyContent: m.from === 'user' ? 'flex-end' : 'flex-start' }}>
              <div className="badge" style={{ background: m.from === 'user' ? '#274178' : '#1f2a44' }}>{m.text}</div>
            </div>
          ))}
        </div>
        <form onSubmit={sendMessage} className="row" style={{ gap: 8 }}>
          <input className="input" placeholder="Type a message" value={input} onChange={e=>setInput(e.target.value)} />
          <button className="btn">Send</button>
        </form>
      </div>

      <BottomNav />
    </div>
  );
}
