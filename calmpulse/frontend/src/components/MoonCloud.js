import React from 'react';

export default function MoonCloud() {
  return (
    <>
      <style>{`
        @keyframes moonGlow{0%{box-shadow:0 0 20px 8px rgba(255,232,138,.3)}100%{box-shadow:0 0 40px 16px rgba(255,232,138,.6)}}
        @keyframes cloudDrift{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        .moon-el{position:fixed;top:20px;right:80px;width:56px;height:56px;background:#FFE88A;z-index:1;pointer-events:none;animation:moonGlow 4s ease-in-out infinite alternate;}
        .cloud-el{position:fixed;top:0;width:200%;height:100px;pointer-events:none;z-index:0;animation:cloudDrift 60s linear infinite;}
      `}</style>
      <div className="moon-el" />
      <svg className="cloud-el" viewBox="0 0 1600 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        {[[50,40,16,16,'#9D7BFF',.5],[66,24,32,24,'#C4AAFF',.45],[98,32,24,16,'#FF9ED6',.4],[82,40,16,16,'#9D7BFF',.5],
          [300,20,48,32,'#9D7BFF',.4],[316,8,32,20,'#C4AAFF',.45],[600,35,40,24,'#9D7BFF',.45],[616,20,24,20,'#C4AAFF',.5],
          [900,28,48,28,'#9D7BFF',.4],[916,12,32,22,'#FF9ED6',.35],[1150,40,36,20,'#C4AAFF',.4],[1400,32,44,28,'#9D7BFF',.4],
          [800,15,28,20,'#FF9ED6',.35],[1200,25,36,24,'#9D7BFF',.45],[450,30,32,20,'#C4AAFF',.4]
        ].map(([x,y,w,h,fill,op],i) => (
          <rect key={i} x={x} y={y} width={w} height={h} fill={fill} opacity={op} />
        ))}
      </svg>
    </>
  );
}
