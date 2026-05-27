import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import PixelCard from '../components/PixelCard';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await login(email, password);
      navigate('/diary');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
      <PixelCard style={{width:'100%',maxWidth:420}} glow>
        <h1 style={{fontFamily:"'Press Start 2P',monospace",fontSize:12,color:'#C4AAFF',
          marginBottom:8,textAlign:'center'}}>✦ Welcome Back ✦</h1>
        <p style={{fontFamily:"'VT323',monospace",fontSize:18,color:'#FF9ED6',
          textAlign:'center',marginBottom:24}}>Your sanctuary awaits</p>
        {error && <div style={{background:'rgba(255,107,157,0.15)',border:'2px solid #FF6B9D',
          padding:'10px 14px',marginBottom:16,fontFamily:"'VT323',monospace",fontSize:16,color:'#FF6B9D'}}>{error}</div>}
        <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:14}}>
          <div>
            <label style={{fontFamily:"'VT323',monospace",fontSize:16,color:'#FF9ED6',display:'block',marginBottom:4}}>Email</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required
              placeholder="your@email.com"
              style={{width:'100%',background:'rgba(26,10,46,0.8)',border:'2px solid #5A3E9B',
                color:'#EEE8FF',fontFamily:'Nunito',fontSize:14,padding:'10px 12px',outline:'none'}} />
          </div>
          <div>
            <label style={{fontFamily:"'VT323',monospace",fontSize:16,color:'#FF9ED6',display:'block',marginBottom:4}}>Password</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required
              placeholder="••••••••"
              style={{width:'100%',background:'rgba(26,10,46,0.8)',border:'2px solid #5A3E9B',
                color:'#EEE8FF',fontFamily:'Nunito',fontSize:14,padding:'10px 12px',outline:'none'}} />
          </div>
          <button type="submit" disabled={loading}
            style={{fontFamily:"'Press Start 2P',monospace",fontSize:9,padding:'13px',
              border:'2px solid #9D7BFF',background: loading ? '#3D1A6E' : '#5A3E9B',
              color:'#fff',cursor: loading ? 'wait' : 'pointer',
              boxShadow:'3px 3px 0 #1A0A2E',marginTop:4}}>
            {loading ? 'Entering...' : 'Enter Sanctuary ✦'}
          </button>
        </form>
        <p style={{textAlign:'center',marginTop:18,fontFamily:"'VT323',monospace",fontSize:16,color:'#9D7BFF'}}>
          New here? <Link to="/register" style={{color:'#FF9ED6'}}>Create your space ✦</Link>
        </p>
      </PixelCard>
    </div>
  );
}
