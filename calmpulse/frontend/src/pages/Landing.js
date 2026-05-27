import React from 'react';
import { useNavigate } from 'react-router-dom';
import PixelCard from '../components/PixelCard';

const FEATURES = [
  { icon:'📓', name:'Emotional Diary', desc:'Write, track, and reflect on your daily emotional journey with gentle insights.' },
  { icon:'🤖', name:'Context-Aware Chat', desc:'A gentle AI that remembers your emotional continuity across sessions.' },
  { icon:'📊', name:'Mood Analytics', desc:'Visualize emotional trends, sleep patterns, and anxiety cycles.' },
  { icon:'🌿', name:'Calm Toolkit', desc:'Breathing, grounding, journaling prompts as collectible pixel cards.' },
  { icon:'🔒', name:'Privacy First', desc:'You fully control your memories, data, and context at all times.' },
  { icon:'💜', name:'CareConnect', desc:'Optional trusted contacts for gentle wellness check-ins.' },
];

export default function Landing() {
  const navigate = useNavigate();
  return (
    <div style={{maxWidth:960,margin:'0 auto',padding:'40px 20px 160px'}}>
      <div style={{textAlign:'center',padding:'60px 20px 40px'}}>
        <h1 style={{fontFamily:"'Press Start 2P',monospace",fontSize:'clamp(18px,4vw,30px)',
          color:'#fff',textShadow:'4px 4px 0 #3D1A6E, 0 0 30px #9D7BFF',
          marginBottom:14,lineHeight:1.6}}>
          Calm<span style={{color:'#C4AAFF'}}>Pulse</span> AI
        </h1>
        <p style={{fontFamily:"'VT323',monospace",fontSize:22,color:'#FF9ED6',
          marginBottom:32,letterSpacing:2}}>
          ✦ An AI-assisted emotional wellness companion ✦
        </p>
        <div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}}>
          <button onClick={() => navigate('/register')} style={{
            fontFamily:"'Press Start 2P',monospace",fontSize:9,padding:'14px 24px',
            border:'2px solid #9D7BFF',background:'#5A3E9B',color:'#fff',cursor:'pointer',
            boxShadow:'4px 4px 0 #2D1457',transition:'all 0.2s'
          }} onMouseOver={e=>{e.currentTarget.style.background='#9D7BFF';e.currentTarget.style.color='#1A0A2E'}}
            onMouseOut={e=>{e.currentTarget.style.background='#5A3E9B';e.currentTarget.style.color='#fff'}}>
            Begin Journey ▶
          </button>
          <button onClick={() => navigate('/login')} style={{
            fontFamily:"'Press Start 2P',monospace",fontSize:9,padding:'14px 24px',
            border:'2px solid #FF9ED6',background:'transparent',color:'#FF9ED6',cursor:'pointer',
            boxShadow:'4px 4px 0 #2D1457',transition:'all 0.2s'
          }} onMouseOver={e=>{e.currentTarget.style.background='#FF9ED6';e.currentTarget.style.color='#1A0A2E'}}
            onMouseOut={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='#FF9ED6'}}>
            Sign In ◆
          </button>
        </div>
      </div>

      <div style={{background:'rgba(26,10,46,0.8)',border:'2px solid #FFE88A',
        padding:'14px 18px',fontFamily:"'VT323',monospace",fontSize:15,color:'#FFE88A',lineHeight:1.5,marginBottom:24}}>
        <strong style={{color:'#fff'}}>⚠ Gentle Reminder: </strong>
        CalmPulse AI is an emotional wellness support tool and not a replacement for professional mental health care.
      </div>

      <PixelCard style={{marginBottom:24}}>
        <h2 style={{fontFamily:"'Press Start 2P',monospace",fontSize:10,color:'#C4AAFF',marginBottom:16}}>
          ✦ What is CalmPulse AI
        </h2>
        <p style={{fontSize:15,lineHeight:1.8,color:'#C4AAFF',marginBottom:20}}>
          CalmPulse AI is a dreamy emotional companion that helps you understand your feelings,
          track emotional patterns, and find calm — in a safe, private, non-clinical space.
          Like a pixel-art sanctuary for your mind.
        </p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:14}}>
          {FEATURES.map(f => (
            <div key={f.name} style={{border:'2px solid #5A3E9B',padding:14,textAlign:'center',
              transition:'all 0.2s',cursor:'default'}}
              onMouseOver={e=>{e.currentTarget.style.borderColor='#9D7BFF';e.currentTarget.style.boxShadow='0 0 16px rgba(157,123,255,0.4)'}}
              onMouseOut={e=>{e.currentTarget.style.borderColor='#5A3E9B';e.currentTarget.style.boxShadow='none'}}>
              <span style={{fontSize:28,display:'block',marginBottom:8}}>{f.icon}</span>
              <div style={{fontFamily:"'Press Start 2P',monospace",fontSize:7,color:'#C4AAFF',marginBottom:6,lineHeight:1.6}}>{f.name}</div>
              <div style={{fontSize:12,color:'#9D7BFF',lineHeight:1.4}}>{f.desc}</div>
            </div>
          ))}
        </div>
      </PixelCard>
    </div>
  );
}
