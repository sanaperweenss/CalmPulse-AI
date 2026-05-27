import React from 'react';

export default function PixelCard({ children, style = {}, glow = false }) {
  return (
    <div style={{
      background:'rgba(45,20,87,0.75)',
      border:`2px solid ${glow ? '#9D7BFF' : '#7B5CC7'}`,
      padding:20,
      boxShadow: glow
        ? '4px 4px 0 rgba(93,62,155,0.5), 0 0 30px rgba(157,123,255,0.25)'
        : '4px 4px 0 rgba(93,62,155,0.4)',
      backdropFilter:'blur(4px)',
      position:'relative',
      overflow:'hidden',
      ...style
    }}>
      <div style={{position:'absolute',top:0,left:0,right:0,height:2,
        background:'linear-gradient(90deg,transparent,#9D7BFF,transparent)'}} />
      {children}
    </div>
  );
}
