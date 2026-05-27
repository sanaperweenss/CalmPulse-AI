import React, { useState, useEffect, useCallback } from 'react';
import api from '../utils/api';
import PixelCard from '../components/PixelCard';
import EthicalNotice from '../components/EthicalNotice';

const MOODS = ['😌 Calm','😔 Sad','😰 Anxious','😤 Stressed','🥺 Overwhelmed','✨ Hopeful','😶 Numb','🌙 Reflective'];
const TAG_OPTIONS = ['loneliness','burnout','social overwhelm','gratitude','restlessness','peace','anger','hope'];

const SEV_COLOR = { stable:'#5EFFD3', mild_distress:'#FFE88A', elevated_distress:'#FF9ED6', high_strain:'#FF6B9D' };
const SEV_LABEL = { stable:'Stable', mild_distress:'Mild Distress', elevated_distress:'Elevated Distress', high_strain:'High Strain' };

export default function Diary() {
  const [entries, setEntries] = useState([]);
  const [search, setSearch] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('');
  const [tags, setTags] = useState([]);
  const [anx, setAnx] = useState(5);
  const [energy, setEnergy] = useState(6);
  const [sleep, setSleep] = useState(7);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [editId, setEditId] = useState(null);

  const fetchEntries = useCallback(async () => {
    try {
      const res = await api.get('/diary/', { params: { search, per_page: 30 } });
      setEntries(res.data.entries);
    } catch {}
  }, [search]);

  useEffect(() => { fetchEntries(); }, [fetchEntries]);

  const toggleTag = t => setTags(p => p.includes(t) ? p.filter(x=>x!==t) : [...p, t]);

  const handleSave = async () => {
    if (!content.trim()) { setError('Please write something first. ✦'); return; }
    setSaving(true); setError('');
    try {
      const payload = { content, mood, tags, anxiety_level: anx, energy_level: energy, sleep_quality: sleep };
      if (editId) {
        await api.put(`/diary/${editId}`, payload);
        setEditId(null);
      } else {
        await api.post('/diary/', payload);
      }
      setContent(''); setMood(''); setTags([]); setAnx(5); setEnergy(6); setSleep(7);
      setSaved(true); setTimeout(() => setSaved(false), 2500);
      fetchEntries();
    } catch (err) {
      setError(err.response?.data?.error || 'Could not save entry.');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this entry?')) return;
    try { await api.delete(`/diary/${id}`); fetchEntries(); } catch {}
  };

  const handleEdit = (e) => {
    setContent(e.content); setMood(e.mood); setTags(e.tags);
    setAnx(e.anxiety_level); setEnergy(e.energy_level); setSleep(e.sleep_quality);
    setEditId(e.id); window.scrollTo(0,0);
  };

  const sliderStyle = {width:'100%',height:6,appearance:'none',background:'#3D1A6E',
    border:'1px solid #5A3E9B',outline:'none',cursor:'pointer'};

  return (
    <div style={{maxWidth:960,margin:'0 auto',padding:'24px 16px 160px'}}>
      <h1 style={{fontFamily:"'Press Start 2P',monospace",fontSize:11,color:'#C4AAFF',marginBottom:16}}>✦ Emotional Diary</h1>
      <EthicalNotice compact />
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:20}}>

        {/* ENTRY FORM */}
        <PixelCard glow>
          <h2 style={{fontFamily:"'VT323',monospace",fontSize:20,color:'#FF9ED6',marginBottom:14}}>
            {editId ? '✏ Edit Entry' : '✍ New Entry'}
          </h2>
          {error && <div style={{border:'2px solid #FF6B9D',padding:'8px 12px',marginBottom:12,
            fontFamily:"'VT323',monospace",fontSize:15,color:'#FF6B9D'}}>{error}</div>}
          <textarea value={content} onChange={e=>setContent(e.target.value)}
            placeholder="How are you feeling right now? There are no wrong answers here..."
            style={{width:'100%',background:'rgba(26,10,46,0.8)',border:'2px solid #5A3E9B',
              color:'#EEE8FF',fontFamily:'Nunito',fontSize:14,padding:12,
              resize:'vertical',minHeight:120,outline:'none',lineHeight:1.6,marginBottom:14}} />

          <div style={{fontFamily:"'VT323',monospace",fontSize:18,color:'#FF9ED6',marginBottom:8}}>Mood</div>
          <div style={{display:'flex',flexWrap:'wrap',gap:8,marginBottom:14}}>
            {MOODS.map(m => (
              <button key={m} onClick={() => setMood(mood===m?'':m)}
                style={{fontFamily:"'VT323',monospace",fontSize:16,padding:'6px 12px',
                  background: mood===m ? '#5A3E9B' : 'rgba(45,20,87,0.7)',
                  border: mood===m ? '2px solid #9D7BFF' : '2px solid #5A3E9B',
                  color: mood===m ? '#fff' : '#C4AAFF', cursor:'pointer',
                  boxShadow: mood===m ? '0 0 8px #9D7BFF' : 'none'}}>
                {m}
              </button>
            ))}
          </div>

          {[['Anxiety',anx,setAnx],['Energy',energy,setEnergy],['Sleep Quality',sleep,setSleep]].map(([label,val,setter])=>(
            <div key={label} style={{marginBottom:12}}>
              <div style={{display:'flex',justifyContent:'space-between',fontFamily:"'VT323',monospace",fontSize:15,color:'#FF9ED6',marginBottom:3}}>
                <span>{label}</span><span>{val}/10</span>
              </div>
              <input type="range" min={1} max={10} value={val} onChange={e=>setter(Number(e.target.value))}
                style={sliderStyle} />
            </div>
          ))}

          <div style={{fontFamily:"'VT323',monospace",fontSize:18,color:'#FF9ED6',marginBottom:8}}>Emotion Tags</div>
          <div style={{display:'flex',flexWrap:'wrap',gap:8,marginBottom:16}}>
            {TAG_OPTIONS.map(t => (
              <button key={t} onClick={() => toggleTag(t)}
                style={{fontFamily:"'VT323',monospace",fontSize:15,padding:'4px 10px',
                  background: tags.includes(t) ? '#5A3E9B' : 'rgba(45,20,87,0.7)',
                  border: tags.includes(t) ? '2px solid #9D7BFF' : '2px solid #5A3E9B',
                  color: tags.includes(t) ? '#fff' : '#C4AAFF', cursor:'pointer'}}>
                {t}
              </button>
            ))}
          </div>

          <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
            <button onClick={handleSave} disabled={saving}
              style={{fontFamily:"'Press Start 2P',monospace",fontSize:8,padding:'11px 18px',
                border:'2px solid #9D7BFF',background: saving ? '#3D1A6E' : '#5A3E9B',
                color:'#fff',cursor: saving ? 'wait' : 'pointer',boxShadow:'3px 3px 0 #1A0A2E'}}>
              {saving ? 'Saving...' : editId ? 'Update ✦' : 'Save Entry ✦'}
            </button>
            {editId && <button onClick={() => {setEditId(null);setContent('');setMood('');setTags([]);}}
              style={{fontFamily:"'Press Start 2P',monospace",fontSize:8,padding:'11px 18px',
                border:'2px solid #FF9ED6',background:'transparent',color:'#FF9ED6',cursor:'pointer'}}>
              Cancel
            </button>}
          </div>
          {saved && <div style={{fontFamily:"'VT323',monospace",fontSize:18,color:'#5EFFD3',marginTop:12}}>✦ Entry saved with care ✦</div>}
        </PixelCard>

        {/* ENTRY LIST */}
        <PixelCard>
          <h2 style={{fontFamily:"'VT323',monospace",fontSize:20,color:'#FF9ED6',marginBottom:12}}>📖 Past Entries</h2>
          <input value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Search entries..."
            style={{width:'100%',background:'rgba(26,10,46,0.8)',border:'2px solid #5A3E9B',
              color:'#EEE8FF',fontFamily:'Nunito',fontSize:13,padding:'9px 12px',outline:'none',marginBottom:12}} />
          <div style={{maxHeight:440,overflowY:'auto'}}>
            {entries.length === 0 && <p style={{color:'#5A3E9B',fontFamily:"'VT323',monospace",fontSize:16}}>No entries yet. Start writing! 🌙</p>}
            {entries.map(e => (
              <div key={e.id} style={{border:'2px solid #3D1A6E',padding:12,marginBottom:10,
                background:'rgba(26,10,46,0.4)',transition:'border-color 0.2s'}}
                onMouseOver={ev=>ev.currentTarget.style.borderColor='#7B5CC7'}
                onMouseOut={ev=>ev.currentTarget.style.borderColor='#3D1A6E'}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:4}}>
                  <span style={{fontFamily:"'VT323',monospace",fontSize:14,color:'#FFE88A'}}>
                    {new Date(e.created_at).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})} — {e.mood}
                  </span>
                  <span style={{fontFamily:"'VT323',monospace",fontSize:13,
                    color: SEV_COLOR[e.severity] || '#C4AAFF',
                    border:`1px solid ${SEV_COLOR[e.severity] || '#5A3E9B'}`,padding:'1px 6px'}}>
                    {SEV_LABEL[e.severity] || e.severity}
                  </span>
                </div>
                <p style={{fontSize:13,color:'#C4AAFF',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis',marginBottom:6}}>
                  {e.content}
                </p>
                <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:8}}>
                  {e.tags.map(t => (
                    <span key={t} style={{fontFamily:"'VT323',monospace",fontSize:13,padding:'1px 8px',
                      border:'1px solid #9D7BFF',color:'#C4AAFF',background:'rgba(93,62,155,0.3)'}}>{t}</span>
                  ))}
                </div>
                <div style={{display:'flex',gap:8}}>
                  <button onClick={() => handleEdit(e)}
                    style={{fontFamily:"'VT323',monospace",fontSize:14,padding:'3px 10px',
                      border:'1px solid #9D7BFF',background:'transparent',color:'#9D7BFF',cursor:'pointer'}}>Edit</button>
                  <button onClick={() => handleDelete(e.id)}
                    style={{fontFamily:"'VT323',monospace",fontSize:14,padding:'3px 10px',
                      border:'1px solid #FF6B9D',background:'transparent',color:'#FF6B9D',cursor:'pointer'}}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </PixelCard>
      </div>
    </div>
  );
}
