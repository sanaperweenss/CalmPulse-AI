import React, { useState } from 'react';
import PixelCard from '../components/PixelCard';

const TOOLS = [
  { icon:'🌬', title:'Box Breathing', desc:'4-4-4-4 breath cycle for instant calm',
    detail:"Inhale for 4 counts. Hold for 4. Exhale for 4. Hold for 4. Repeat 4 times.\n\nFocus only on counting. Let your breath anchor you to this moment. This technique activates your parasympathetic nervous system and gently slows racing thoughts." },
  { icon:'🌱', title:'5-4-3-2-1 Grounding', desc:'Anchor your senses in the present',
    detail:"Name 5 things you can see.\n4 you can touch.\n3 you can hear.\n2 you can smell.\n1 you can taste.\n\nThis technique gently pulls you out of anxious thought spirals and into the present moment." },
  { icon:'📝', title:'Moonlight Prompt', desc:'A gentle journaling seed for tonight',
    detail:"Write about: What is one thing that made you feel safe today?\n\nIt doesn't have to be big. A warm drink, a quiet moment, a familiar sound — small anchors matter deeply." },
  { icon:'🧘', title:'Body Scan', desc:'Release physical tension mindfully',
    detail:"Starting from your toes, slowly notice each part of your body. Are they tense? Warm? Cold? Just notice without judgment.\n\nMove slowly upward — feet, calves, knees, thighs, belly, chest, shoulders, neck, face. Non-judgmental awareness breaks tension cycles." },
  { icon:'🏡', title:'Safe Place Visualization', desc:'Visualize your inner sanctuary',
    detail:"Close your eyes and imagine your perfect peaceful place. It could be real or imaginary — a forest clearing, a cozy library, a quiet beach at night.\n\nStay there for 5 minutes. Notice the sounds, the smells, the colors. Let it hold you." },
  { icon:'🎵', title:'Sound Sanctuary', desc:'Curated calming music suggestions',
    detail:"✦ Lofi hip-hop playlists\n✦ 432Hz healing frequencies\n✦ Rain and forest ambience\n✦ Binaural beta wave focus music\n✦ Piano covers of nostalgic songs\n✦ Nature soundscapes (ocean, fireplace, crickets)" },
  { icon:'🔄', title:'Emotional Reset', desc:'5-step micro reset ritual',
    detail:"Step 1: Put your phone down for 5 minutes.\nStep 2: Drink a full glass of water slowly.\nStep 3: Step outside or open a window.\nStep 4: Take 3 deep breaths of fresh air.\nStep 5: Name one thing you're grateful for.\n\nSmall resets create large shifts." },
  { icon:'💜', title:'Self-Compassion', desc:'A gentle reminder you deserve kindness',
    detail:"Place one hand on your heart. Feel it beating. Say gently to yourself:\n\n'I am having a difficult moment. Difficulty is part of being human. May I be kind to myself in this moment.'\n\nYou deserve the same gentleness you'd give a dear friend." },
];

export default function Toolkit() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{maxWidth:960,margin:'0 auto',padding:'24px 16px 160px'}}>
      <h1 style={{fontFamily:"'Press Start 2P',monospace",fontSize:11,color:'#C4AAFF',marginBottom:8}}>✦ Calm Toolkit</h1>
      <p style={{fontFamily:"'VT323',monospace",fontSize:18,color:'#FF9ED6',marginBottom:20}}>
        Collectible cards for your emotional reset ✦
      </p>

      {selected && (
        <PixelCard glow style={{marginBottom:20}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:12}}>
            <div>
              <span style={{fontSize:32,marginRight:12}}>{selected.icon}</span>
              <span style={{fontFamily:"'Press Start 2P',monospace",fontSize:10,color:'#FFE88A'}}>{selected.title}</span>
            </div>
            <button onClick={() => setSelected(null)} style={{fontFamily:"'VT323',monospace",fontSize:22,
              color:'#FF9ED6',background:'none',border:'none',cursor:'pointer'}}>✕</button>
          </div>
          <div style={{borderTop:'2px dashed #3D1A6E',paddingTop:14,
            fontFamily:'Nunito',fontSize:14,color:'#C4AAFF',lineHeight:1.9,whiteSpace:'pre-line'}}>
            {selected.detail}
          </div>
        </PixelCard>
      )}

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(190px,1fr))',gap:16}}>
        {TOOLS.map(t => (
          <div key={t.title} onClick={() => setSelected(selected?.title===t.title ? null : t)}
            style={{
              background: selected?.title===t.title ? 'rgba(93,62,155,0.6)' : 'rgba(45,20,87,0.7)',
              border: `2px solid ${selected?.title===t.title ? '#9D7BFF' : '#5A3E9B'}`,
              padding:20, textAlign:'center', cursor:'pointer', transition:'all 0.25s',
              boxShadow: selected?.title===t.title ? '0 0 20px rgba(157,123,255,0.4)' : 'none',
              transform: selected?.title===t.title ? 'translateY(-4px)' : 'none'
            }}
            onMouseOver={e=>{if(selected?.title!==t.title){e.currentTarget.style.borderColor='#9D7BFF';e.currentTarget.style.transform='translateY(-3px)';}}}
            onMouseOut={e=>{if(selected?.title!==t.title){e.currentTarget.style.borderColor='#5A3E9B';e.currentTarget.style.transform='none';}}}>
            <span style={{fontSize:32,display:'block',marginBottom:10,filter:'drop-shadow(0 0 6px #9D7BFF)'}}>{t.icon}</span>
            <div style={{fontFamily:"'Press Start 2P',monospace",fontSize:7,color:'#FFE88A',marginBottom:8,lineHeight:1.6}}>{t.title}</div>
            <div style={{fontSize:12,color:'#C4AAFF',lineHeight:1.4}}>{t.desc}</div>
            <div style={{fontFamily:"'VT323',monospace",fontSize:14,color:'#9D7BFF',marginTop:8}}>
              {selected?.title===t.title ? '▲ Close' : '▼ Open'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
