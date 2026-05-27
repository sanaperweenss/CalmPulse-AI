import React from 'react';

export default function Forest() {
  return (
    <svg style={{position:'fixed',bottom:0,left:0,width:'100%',height:'120px',zIndex:1,pointerEvents:'none'}}
      viewBox="0 0 960 120" preserveAspectRatio="xMinYMax slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="treeP" x="0" y="0" width="60" height="120" patternUnits="userSpaceOnUse">
          <rect x="26" y="90" width="8" height="30" fill="#2D1457"/>
          <rect x="16" y="60" width="28" height="36" fill="#3D1A6E"/>
          <rect x="20" y="40" width="20" height="26" fill="#5A3E9B"/>
          <rect x="24" y="24" width="12" height="20" fill="#7B5CC7"/>
          <rect x="27" y="14" width="6" height="14" fill="#9D7BFF"/>
          <rect x="29" y="16" width="2" height="6" fill="#FFE88A" opacity="0.5"/>
        </pattern>
      </defs>
      <rect width="960" height="120" fill="url(#treeP)"/>
      <rect width="960" height="8" y="112" fill="#1A0A2E"/>
    </svg>
  );
}
