import React, { useState } from 'react';
import api from '../utils/api';
import { useAuth } from '../hooks/useAuth';
import PixelCard from '../components/PixelCard';

function Toggle({ on, onChange }) {
  return (
    <div onClick={() => onChange(!on)} style={{
      width:44,height:24,background: on ? '#5A3E9B' : '#2D1457',
      border:`2px solid ${on ? '#9D7BFF' : '#3D1A6E'}`,
      cursor:'pointer',position:'relative',transition:'all 0.2s',flexShrink:0
    }}>
      <div style={{
        position:'absolute',top:2,left: on ? 22 : 2,width:16,height:16,
        background: on ? '#FFE88A' : '#5A3E9B',transition:'left 0.2s'
      }} />
    </div>
  );
}

export default function Privacy() {
  const { user, updateUser } = useAuth();
  const [memory, setMemory] = useState(user?.memory_enabled ?? true);
  const [careConnect, setCareConnect] = useState(user?.care_connect_enabled ?? false);
  const [contactName, setContactName] = useState(user?.trusted_contact_name || '');
  const [contactInfo, setContactInfo] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const saveSettings = async () => {
    setSaving(true);
    try {
      const res = await api.put('/auth/settings', {
        memory_enabled: memory,
        care_connect_enabled: careConnect,
        trusted_contact_name: contactName,
        trusted_contact_info: contactInfo
      });
      updateUser(res.data.user);
      setSaved(true); setTimeout(() => setSaved(false), 2000);
    } catch {} finally { setSaving(false); }
  };

  const clearMemory = async () => {
    if (!window.confirm('Clear all chat memory?')) return;
    try { await api.delete('/chat/clear'); alert('Memory cleared ✦'); } catch {}
  };

  const inputStyle = {width:'100%',background:'rgba(26,10,46,0.8)',border:'2px solid #5A3E9B',
    color:'#EEE8FF',fontFamily:'Nunito',fontSize:14,padding:'9px 12px',outline:'none',marginTop:4};

  return (
    <div style={{maxWidth:900,margin:'0 auto',padding:'24px 16px 160px'}}>
      <h1 style={{fontFamily:"'Press Start 2P',monospace",fontSize:11,color:'#C4AAFF',marginBottom:16}}>✦ Privacy & Memory Controls</h1>
      <div style={{background:'rgba(26,10,46,0.8)',border:'2px solid #FFE88A',padding:'12px 16px',
        fontFamily:"'VT323',monospace",fontSize:15,color:'#FFE88A',marginBottom:20}}>
        <strong style={{color:'#fff'}}>Your data is yours.</strong> CalmPulse AI is built around consent, privacy, and your right to be forgotten.
      </div>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:16}}>
        <PixelCard>
          <h2 style={{fontFamily:"'VT323',monospace",fontSize:20,color:'#FF9ED6',marginBottom:14}}>🧠 Memory Controls</h2>
          {[
            {label:'Contextual Memory', val:memory, set:setMemory},
          ].map(item => (
            <div key={item.label} style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
              <span style={{fontFamily:"'VT323',monospace",fontSize:18,color:'#C4AAFF'}}>{item.label}</span>
              <Toggle on={item.val} onChange={item.set} />
            </div>
          ))}
          <div style={{borderTop:'2px dashed #3D1A6E',paddingTop:14,display:'flex',flexDirection:'column',gap:10}}>
            <button onClick={clearMemory}
              style={{fontFamily:"'Press Start 2P',monospace",fontSize:7,padding:'10px',
                border:'2px solid #FF9ED6',background:'transparent',color:'#FF9ED6',cursor:'pointer',width:'100%'}}>
              Delete Chat Memory ✕
            </button>
            <button style={{fontFamily:"'Press Start 2P',monospace",fontSize:7,padding:'10px',
              border:'2px solid #9D7BFF',background:'#3D1A6E',color:'#fff',cursor:'pointer',width:'100%'}}>
              Export Journal History ↓
            </button>
          </div>
        </PixelCard>

        <PixelCard>
          <h2 style={{fontFamily:"'VT323',monospace",fontSize:20,color:'#FF9ED6',marginBottom:14}}>💜 CareConnect</h2>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
            <span style={{fontFamily:"'VT323',monospace",fontSize:18,color:'#C4AAFF'}}>Enable CareConnect</span>
            <Toggle on={careConnect} onChange={setCareConnect} />
          </div>
          {careConnect && (
            <div style={{marginBottom:14}}>
              <label style={{fontFamily:"'VT323',monospace",fontSize:15,color:'#FF9ED6'}}>Trusted Contact Name</label>
              <input value={contactName} onChange={e=>setContactName(e.target.value)}
                placeholder="Their name..." style={inputStyle} />
              <label style={{fontFamily:"'VT323',monospace",fontSize:15,color:'#FF9ED6',display:'block',marginTop:10}}>Contact Email or Phone</label>
              <input value={contactInfo} onChange={e=>setContactInfo(e.target.value)}
                placeholder="Their contact info..." style={inputStyle} />
              <p style={{fontSize:11,color:'#5A3E9B',marginTop:8}}>
                Only sends gentle check-in prompts. Your diary content is NEVER shared.
              </p>
            </div>
          )}
          <button onClick={saveSettings} disabled={saving}
            style={{fontFamily:"'Press Start 2P',monospace",fontSize:7,padding:'10px',
              border:'2px solid #9D7BFF',background: saving ? '#3D1A6E' : '#5A3E9B',
              color:'#fff',cursor: saving ? 'wait' : 'pointer',width:'100%'}}>
            {saving ? 'Saving...' : 'Save Settings ✦'}
          </button>
          {saved && <div style={{fontFamily:"'VT323',monospace",fontSize:17,color:'#5EFFD3',marginTop:10,textAlign:'center'}}>✦ Settings saved ✦</div>}
        </PixelCard>

        <PixelCard>
          <h2 style={{fontFamily:"'VT323',monospace",fontSize:20,color:'#FF9ED6',marginBottom:12}}>🔒 Data Principles</h2>
          {[
            'All data stored locally on your device by default',
            'No diary content is ever shared with trusted contacts',
            'AI context is fully deleteable at any time',
            'Export or delete your full history whenever you wish',
            'No advertising, no data selling, ever',
            'You own every word you write here'
          ].map((item,i) => (
            <div key={i} style={{fontFamily:"'VT323',monospace",fontSize:16,color:'#C4AAFF',
              padding:'8px 0',borderBottom:'1px solid #2D1457',lineHeight:1.4}}>
              ✦ {item}
            </div>
          ))}
        </PixelCard>
      </div>
    </div>
  );
}
