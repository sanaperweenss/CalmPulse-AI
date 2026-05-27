import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const TABS = [
  { path: '/diary', label: 'Diary' },
  { path: '/chat', label: 'Chat' },
  { path: '/analytics', label: 'Analytics' },
  { path: '/toolkit', label: 'Toolkit' },
  { path: '/privacy', label: 'Privacy' },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, user } = useAuth();

  return (
    <nav style={{
      display:'flex',alignItems:'center',justifyContent:'space-between',
      padding:'12px 20px',background:'rgba(29,8,60,0.9)',
      borderBottom:'2px solid #5A3E9B',backdropFilter:'blur(8px)',
      position:'sticky',top:0,zIndex:100,flexWrap:'wrap',gap:8
    }}>
      <div style={{fontFamily:"'Press Start 2P',monospace",fontSize:10,color:'#C4AAFF',
        textShadow:'0 0 10px #9D7BFF',letterSpacing:1,cursor:'pointer'}}
        onClick={() => navigate('/diary')}>
        ✦ CalmPulse AI ✦
      </div>
      <div style={{display:'flex',gap:4,flexWrap:'wrap',alignItems:'center'}}>
        {TABS.map(t => (
          <button key={t.path}
            onClick={() => navigate(t.path)}
            style={{
              fontFamily:"'VT323',monospace",fontSize:16,padding:'4px 12px',
              background: location.pathname === t.path ? '#5A3E9B' : 'transparent',
              border: location.pathname === t.path ? '2px solid #9D7BFF' : '2px solid transparent',
              color: location.pathname === t.path ? '#fff' : '#C4AAFF',
              cursor:'pointer',
              boxShadow: location.pathname === t.path ? '0 0 8px #9D7BFF' : 'none',
              transition:'all 0.2s'
            }}>
            {t.label}
          </button>
        ))}
        {user && (
          <span style={{fontFamily:"'VT323',monospace",fontSize:14,color:'#9D7BFF',margin:'0 8px'}}>
            {user.username}
          </span>
        )}
        <button onClick={logout} style={{
          fontFamily:"'Press Start 2P',monospace",fontSize:7,padding:'6px 10px',
          background:'transparent',border:'2px solid #FF9ED6',color:'#FF9ED6',cursor:'pointer'
        }}>Logout</button>
      </div>
    </nav>
  );
}
