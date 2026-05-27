import React, { useState, useEffect, useRef, useCallback } from 'react';
import api from '../utils/api';
import PixelCard from '../components/PixelCard';

const WELCOME = "Welcome, dear soul. 🌙 This is your safe space — there's no pressure here. You can share how you're feeling, what's been on your mind, or just a quiet thought. How are you feeling right now?";

export default function Chat() {
  const [messages, setMessages] = useState([{ role:'assistant', content: WELCOME, id: 0 }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [memoryItems, setMemoryItems] = useState([
    'You can share anything here — past patterns are remembered across sessions.',
    'Your emotional trends from recent diary entries inform my responses.',
    'I never diagnose or give medical advice — I hold space and reflect.',
  ]);
  const bottomRef = useRef();
  const inputRef = useRef();

  const fetchHistory = useCallback(async () => {
    try {
      const res = await api.get('/chat/messages');
      if (res.data.messages.length > 0) {
        setMessages([
          { role:'assistant', content: WELCOME, id: -1 },
          ...res.data.messages.map((m,i) => ({...m, id:i}))
        ]);
      }
    } catch {}
  }, []);

  useEffect(() => { fetchHistory(); }, [fetchHistory]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }); }, [messages]);

  const sendMessage = async () => {
    const msg = input.trim();
    if (!msg || loading) return;
    setInput('');
    const userMsg = { role:'user', content:msg, id: Date.now() };
    setMessages(p => [...p, userMsg]);
    setLoading(true);
    try {
      const res = await api.post('/chat/send', { message: msg });
      setMessages(p => [...p, { role:'assistant', content: res.data.response, id: Date.now()+1 }]);
    } catch {
      setMessages(p => [...p, { role:'assistant', content:"I'm here with you. Something went gently wrong — shall we try again? 💜", id: Date.now()+1 }]);
    } finally { setLoading(false); inputRef.current?.focus(); }
  };

  const clearMemory = async () => {
    if (!window.confirm('Clear all chat memory?')) return;
    try {
      await api.delete('/chat/clear');
      setMessages([{ role:'assistant', content: WELCOME, id: 0 }]);
      setMemoryItems(['Memory cleared. Starting fresh. ✦']);
    } catch {}
  };

  return (
    <div style={{maxWidth:900,margin:'0 auto',padding:'24px 16px 160px'}}>
      <h1 style={{fontFamily:"'Press Start 2P',monospace",fontSize:11,color:'#C4AAFF',marginBottom:8}}>✦ Context-Aware Chat</h1>
      <div style={{background:'rgba(26,10,46,0.8)',border:'2px solid #FFE88A',padding:'10px 14px',
        fontFamily:"'VT323',monospace",fontSize:14,color:'#FFE88A',lineHeight:1.5,marginBottom:16}}>
        <strong style={{color:'#fff'}}>⚠ </strong>
        I'm your emotional companion, not a therapist. I hold space and reflect — I never diagnose or give medical advice.
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 280px',gap:16,alignItems:'start'}}>
        <PixelCard style={{padding:0,overflow:'hidden'}} glow>
          <div style={{background:'rgba(26,10,46,0.6)',padding:'12px 16px',borderBottom:'2px solid #3D1A6E',
            display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <span style={{fontFamily:"'VT323',monospace",fontSize:18,color:'#FF9ED6'}}>✦ PulseBot</span>
            <span style={{fontFamily:"'VT323',monospace",fontSize:14,color:'#5EFFD3'}}>● Online</span>
          </div>

          <div style={{height:380,overflowY:'auto',padding:16,display:'flex',flexDirection:'column',gap:12}}>
            {messages.map(m => (
              <div key={m.id} style={{
                maxWidth:'82%',padding:'12px 16px',fontSize:14,lineHeight:1.5,
                alignSelf: m.role==='user' ? 'flex-end' : 'flex-start',
                background: m.role==='user' ? '#5A3E9B' : 'rgba(45,20,87,0.8)',
                border: m.role==='user' ? '2px solid #9D7BFF' : '2px solid #FF9ED6',
                boxShadow:'3px 3px 0 rgba(0,0,0,0.3)',color:'#EEE8FF'
              }}>
                {m.role==='assistant' && (
                  <div style={{fontFamily:"'Press Start 2P',monospace",fontSize:7,color:'#FF9ED6',marginBottom:6}}>✦ PULSEBOT</div>
                )}
                <span style={{whiteSpace:'pre-wrap'}}>{m.content}</span>
              </div>
            ))}
            {loading && (
              <div style={{alignSelf:'flex-start',padding:'12px 16px',border:'2px solid #FF9ED6',
                background:'rgba(45,20,87,0.8)',fontFamily:"'VT323',monospace",fontSize:20,color:'#FF9ED6'}}>
                ✦ PULSEBOT<br/>
                <span>.</span><span style={{animationDelay:'0.2s'}}>.</span><span style={{animationDelay:'0.4s'}}>.</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div style={{display:'flex',gap:10,padding:'12px 16px',borderTop:'2px solid #3D1A6E'}}>
            <input ref={inputRef} value={input} onChange={e=>setInput(e.target.value)}
              onKeyDown={e=>e.key==='Enter'&&!e.shiftKey&&sendMessage()}
              placeholder="Share what's on your mind..."
              style={{flex:1,background:'rgba(26,10,46,0.8)',border:'2px solid #5A3E9B',
                color:'#EEE8FF',fontFamily:'Nunito',fontSize:14,padding:'10px 12px',outline:'none'}} />
            <button onClick={sendMessage} disabled={loading}
              style={{fontFamily:"'Press Start 2P',monospace",fontSize:8,padding:'10px 14px',
                border:'2px solid #9D7BFF',background: loading ? '#3D1A6E' : '#5A3E9B',
                color:'#fff',cursor: loading ? 'wait' : 'pointer'}}>
              ▶
            </button>
          </div>
        </PixelCard>

        <div>
          <PixelCard style={{marginBottom:16}}>
            <h2 style={{fontFamily:"'VT323',monospace",fontSize:18,color:'#FF9ED6',marginBottom:10}}>🧠 Memory</h2>
            <div style={{fontSize:13,color:'#C4AAFF',lineHeight:1.9}}>
              {memoryItems.map((item,i) => <div key={i}>• {item}</div>)}
            </div>
            <div style={{borderTop:'2px dashed #3D1A6E',marginTop:12,paddingTop:12}}>
              <button onClick={clearMemory}
                style={{fontFamily:"'Press Start 2P',monospace",fontSize:7,padding:'9px 12px',
                  border:'2px solid #FF9ED6',background:'transparent',color:'#FF9ED6',cursor:'pointer',width:'100%'}}>
                Clear Memory ✕
              </button>
            </div>
          </PixelCard>
          <PixelCard>
            <h2 style={{fontFamily:"'VT323',monospace",fontSize:18,color:'#FF9ED6',marginBottom:8}}>💜 Reminders</h2>
            <div style={{fontSize:12,color:'#9D7BFF',lineHeight:1.9}}>
              <div>✦ I never diagnose</div>
              <div>✦ No medical advice</div>
              <div>✦ I remember gently</div>
              <div>✦ You can say anything</div>
              <div>✦ Your privacy is safe</div>
            </div>
          </PixelCard>
        </div>
      </div>
    </div>
  );
}
