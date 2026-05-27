import React, { useState, useEffect, useCallback } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';
import api from '../utils/api';
import PixelCard from '../components/PixelCard';

const SWATCH = { stable:'#5EFFD3', mild_distress:'#FFE88A', elevated_distress:'#FF9ED6', high_strain:'#FF6B9D' };

export default function Analytics() {
  const [trends, setTrends] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [t, s] = await Promise.all([api.get('/analytics/trends'), api.get('/analytics/summary')]);
      setTrends(t.data.trends);
      setSummary(s.data);
    } catch {} finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const tooltipStyle = { background:'#2D1457', border:'1px solid #9D7BFF', color:'#C4AAFF', fontFamily:'Nunito', fontSize:12 };

  if (loading) return (
    <div style={{textAlign:'center',padding:80,fontFamily:"'Press Start 2P',monospace",fontSize:10,color:'#9D7BFF'}}>
      Loading your emotional story... ✦
    </div>
  );

  const emotionData = summary ? Object.entries(summary.emotion_distribution).map(([k,v]) => ({name:k,count:v})) : [];
  const tagData = summary ? Object.entries(summary.top_tags).map(([k,v]) => ({name:k,count:v})) : [];

  return (
    <div style={{maxWidth:960,margin:'0 auto',padding:'24px 16px 160px'}}>
      <h1 style={{fontFamily:"'Press Start 2P',monospace",fontSize:11,color:'#C4AAFF',marginBottom:20}}>✦ Emotional Analytics</h1>

      {summary && (
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(120px,1fr))',gap:12,marginBottom:20}}>
          {[
            {label:'Total Entries',value:summary.total_entries,color:'#C4AAFF'},
            {label:'Top Emotion',value:emotionData.sort((a,b)=>b.count-a.count)[0]?.name||'—',color:'#FF9ED6'},
            {label:'Top Tag',value:tagData.sort((a,b)=>b.count-a.count)[0]?.name||'—',color:'#FFE88A'},
          ].map(item => (
            <PixelCard key={item.label} style={{textAlign:'center',padding:14}}>
              <div style={{fontFamily:"'Press Start 2P',monospace",fontSize:14,color:item.color,marginBottom:6}}>
                {item.value}
              </div>
              <div style={{fontFamily:"'VT323',monospace",fontSize:14,color:'#9D7BFF'}}>{item.label}</div>
            </PixelCard>
          ))}
        </div>
      )}

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:16,marginBottom:20}}>
        <PixelCard>
          <h2 style={{fontFamily:"'VT323',monospace",fontSize:18,color:'#FF9ED6',marginBottom:12}}>📈 7-Day Mood Trend</h2>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={trends} margin={{top:5,right:10,bottom:5,left:-20}}>
              <CartesianGrid strokeDasharray="3 3" stroke="#3D1A6E" />
              <XAxis dataKey="day" tick={{fill:'#9D7BFF',fontSize:11,fontFamily:'VT323'}} />
              <YAxis domain={[0,10]} tick={{fill:'#9D7BFF',fontSize:11}} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="mood" stroke="#9D7BFF" strokeWidth={2} dot={{fill:'#C4AAFF',r:3}} />
            </LineChart>
          </ResponsiveContainer>
        </PixelCard>

        <PixelCard>
          <h2 style={{fontFamily:"'VT323',monospace",fontSize:18,color:'#FF9ED6',marginBottom:12}}>😰 Anxiety Levels</h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={trends} margin={{top:5,right:10,bottom:5,left:-20}}>
              <CartesianGrid strokeDasharray="3 3" stroke="#3D1A6E" />
              <XAxis dataKey="day" tick={{fill:'#9D7BFF',fontSize:11,fontFamily:'VT323'}} />
              <YAxis domain={[0,10]} tick={{fill:'#9D7BFF',fontSize:11}} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="anxiety" fill="#FF9ED6" radius={[2,2,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </PixelCard>

        <PixelCard>
          <h2 style={{fontFamily:"'VT323',monospace",fontSize:18,color:'#FF9ED6',marginBottom:12}}>🌙 Sleep vs Energy</h2>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={trends} margin={{top:5,right:10,bottom:5,left:-20}}>
              <CartesianGrid strokeDasharray="3 3" stroke="#3D1A6E" />
              <XAxis dataKey="day" tick={{fill:'#9D7BFF',fontSize:11,fontFamily:'VT323'}} />
              <YAxis domain={[0,10]} tick={{fill:'#9D7BFF',fontSize:11}} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="sleep" stroke="#FFE88A" strokeWidth={2} dot={{fill:'#FFE88A',r:3}} name="Sleep" />
              <Line type="monotone" dataKey="energy" stroke="#5EFFD3" strokeWidth={2} dot={{fill:'#5EFFD3',r:3}} name="Energy" />
            </LineChart>
          </ResponsiveContainer>
        </PixelCard>

        <PixelCard>
          <h2 style={{fontFamily:"'VT323',monospace",fontSize:18,color:'#FF9ED6',marginBottom:12}}>💜 Emotion Distribution</h2>
          {emotionData.length === 0 ? (
            <p style={{color:'#5A3E9B',fontFamily:"'VT323',monospace",fontSize:15}}>Write some entries to see your emotional distribution! ✦</p>
          ) : (
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={emotionData} margin={{top:5,right:10,bottom:5,left:-20}}>
                <CartesianGrid strokeDasharray="3 3" stroke="#3D1A6E" />
                <XAxis dataKey="name" tick={{fill:'#9D7BFF',fontSize:10,fontFamily:'VT323'}} />
                <YAxis tick={{fill:'#9D7BFF',fontSize:11}} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="count" fill="#7B5CC7" radius={[2,2,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </PixelCard>
      </div>

      {summary?.patterns?.length > 0 && (
        <PixelCard>
          <h2 style={{fontFamily:"'Press Start 2P',monospace",fontSize:9,color:'#C4AAFF',marginBottom:14}}>✦ Pattern Insights (ML)</h2>
          <div style={{display:'flex',flexWrap:'wrap',gap:10}}>
            {summary.patterns.map((p,i) => {
              const color = p.type==='positive' ? '#5EFFD3' : p.type==='warning' ? '#FF9ED6' : '#FFE88A';
              return (
                <div key={i} style={{border:`2px solid ${color}`,padding:'8px 14px',
                  color, background:`rgba(${p.type==='positive'?'94,255,211':p.type==='warning'?'255,158,214':'255,232,138'},.08)`,
                  fontFamily:"'VT323',monospace",fontSize:16}}>
                  ◆ {p.text}
                </div>
              );
            })}
          </div>
        </PixelCard>
      )}
    </div>
  );
}
