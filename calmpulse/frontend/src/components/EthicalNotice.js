import React from 'react';

export default function EthicalNotice({ compact = false }) {
  return (
    <div style={{
      background:'rgba(26,10,46,0.8)',border:'2px solid #FFE88A',
      padding: compact ? '10px 14px' : '14px 18px',
      fontFamily:"'VT323',monospace",fontSize: compact ? 15 : 16,
      color:'#FFE88A',lineHeight:1.5,marginBottom:16
    }}>
      <strong style={{color:'#fff'}}>⚠ Gentle Reminder: </strong>
      CalmPulse AI is an emotional wellness support tool and not a replacement for professional mental health care.
      If you are in crisis, please reach out to a trusted person or a crisis helpline.
    </div>
  );
}
