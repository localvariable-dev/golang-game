import React from 'react';
import type { Badge } from '../types';

export const PixelGopher: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    {/* Ears */}
    <rect x="3" y="1" width="2" height="2" fill="#00ADD8" />
    <rect x="11" y="1" width="2" height="2" fill="#00ADD8" />
    <rect x="3" y="2" width="1" height="1" fill="#7DD3FC" />
    <rect x="12" y="2" width="1" height="1" fill="#7DD3FC" />
    {/* Head & Body */}
    <rect x="4" y="2" width="8" height="11" fill="#00ADD8" />
    <rect x="3" y="3" width="10" height="9" fill="#00ADD8" />
    <rect x="2" y="5" width="12" height="6" fill="#00ADD8" />
    {/* Belly highlight */}
    <rect x="5" y="9" width="6" height="4" fill="#67E8F9" />
    {/* Eyes */}
    <rect x="4" y="4" width="3" height="3" fill="#FFFFFF" />
    <rect x="9" y="4" width="3" height="3" fill="#FFFFFF" />
    <rect x="5" y="5" width="2" height="2" fill="#0B101B" />
    <rect x="10" y="5" width="2" height="2" fill="#0B101B" />
    {/* Nose & Teeth */}
    <rect x="7" y="7" width="2" height="1" fill="#FDE68A" />
    <rect x="7" y="7" width="2" height="1" fill="#0B101B" />
    <rect x="7" y="8" width="1" height="2" fill="#FFFFFF" />
    <rect x="8" y="8" width="1" height="2" fill="#FFFFFF" />
    {/* Feet */}
    <rect x="4" y="13" width="3" height="2" fill="#F59E0B" />
    <rect x="9" y="13" width="3" height="2" fill="#F59E0B" />
  </svg>
);

export const BadgePixelIcon: React.FC<{
  icon: Badge['icon'];
  unlocked: boolean;
  color: string;
}> = ({ icon, unlocked, color }) => {
  const fill = unlocked ? color : '#334155';
  const accent = unlocked ? '#F1F5F9' : '#475569';

  if (icon === 'gopher') {
    return <PixelGopher className={`w-10 h-10 ${unlocked ? '' : 'opacity-40 grayscale'}`} />;
  }

  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="w-10 h-10"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {icon === 'emerald' && (
        <>
          <rect x="6" y="2" width="4" height="12" fill={fill} />
          <rect x="4" y="4" width="8" height="8" fill={fill} />
          <rect x="6" y="4" width="2" height="4" fill={accent} fillOpacity="0.5" />
        </>
      )}
      {icon === 'shield' && (
        <>
          <rect x="3" y="2" width="10" height="7" fill={fill} />
          <rect x="4" y="9" width="8" height="3" fill={fill} />
          <rect x="6" y="12" width="4" height="2" fill={fill} />
          <rect x="7" y="4" width="2" height="6" fill={accent} />
          <rect x="5" y="6" width="6" height="2" fill={accent} />
        </>
      )}
      {icon === 'anvil' && (
        <>
          <rect x="2" y="5" width="12" height="3" fill={fill} />
          <rect x="5" y="8" width="6" height="3" fill={fill} />
          <rect x="3" y="11" width="10" height="2" fill={fill} />
          <rect x="4" y="5" width="4" height="1" fill={accent} fillOpacity="0.6" />
        </>
      )}
      {icon === 'wand' && (
        <>
          <rect x="10" y="2" width="4" height="4" fill={accent} />
          <rect x="8" y="6" width="2" height="2" fill={fill} />
          <rect x="6" y="8" width="2" height="2" fill={fill} />
          <rect x="4" y="10" width="2" height="2" fill={fill} />
          <rect x="2" y="12" width="2" height="2" fill={fill} />
        </>
      )}
      {icon === 'bolt' && (
        <>
          <rect x="8" y="1" width="4" height="4" fill={fill} />
          <rect x="5" y="5" width="6" height="3" fill={fill} />
          <rect x="4" y="8" width="6" height="3" fill={fill} />
          <rect x="4" y="11" width="3" height="4" fill={fill} />
        </>
      )}
      {icon === 'bug' && (
        <>
          <rect x="5" y="4" width="6" height="8" fill={fill} />
          <rect x="3" y="6" width="2" height="2" fill={accent} />
          <rect x="11" y="6" width="2" height="2" fill={accent} />
          <rect x="3" y="10" width="2" height="2" fill={accent} />
          <rect x="11" y="10" width="2" height="2" fill={accent} />
          <rect x="6" y="2" width="1" height="2" fill={accent} />
          <rect x="9" y="2" width="1" height="2" fill={accent} />
        </>
      )}
      {icon === 'crown' && (
        <>
          <rect x="2" y="5" width="2" height="7" fill={fill} />
          <rect x="7" y="3" width="2" height="9" fill={fill} />
          <rect x="12" y="5" width="2" height="7" fill={fill} />
          <rect x="2" y="9" width="12" height="3" fill={fill} />
          <rect x="7" y="5" width="2" height="2" fill={accent} />
        </>
      )}
      {icon === 'scroll' && (
        <>
          <rect x="3" y="2" width="10" height="12" fill={fill} />
          <rect x="2" y="2" width="2" height="3" fill={accent} />
          <rect x="12" y="11" width="2" height="3" fill={accent} />
          <rect x="5" y="5" width="6" height="1" fill={accent} />
          <rect x="5" y="8" width="6" height="1" fill={accent} />
          <rect x="5" y="11" width="4" height="1" fill={accent} />
        </>
      )}
      {icon === 'layers' && (
        <>
          <rect x="4" y="2" width="8" height="3" fill={accent} />
          <rect x="3" y="6" width="10" height="3" fill={fill} />
          <rect x="2" y="10" width="12" height="3" fill={fill} />
        </>
      )}
      {icon === 'prism' && (
        <>
          <rect x="7" y="2" width="2" height="3" fill={accent} />
          <rect x="5" y="5" width="6" height="3" fill={fill} />
          <rect x="3" y="8" width="10" height="3" fill={fill} />
          <rect x="2" y="11" width="12" height="2" fill={accent} fillOpacity="0.6" />
        </>
      )}
      {icon === 'globe' && (
        <>
          <rect x="5" y="2" width="6" height="12" fill={fill} />
          <rect x="3" y="4" width="10" height="8" fill={fill} />
          <rect x="3" y="7" width="10" height="2" fill={accent} fillOpacity="0.7" />
          <rect x="7" y="2" width="2" height="12" fill={accent} fillOpacity="0.5" />
        </>
      )}
      {icon === 'filter' && (
        <>
          <rect x="2" y="3" width="12" height="2" fill={fill} />
          <rect x="4" y="5" width="8" height="3" fill={fill} />
          <rect x="6" y="8" width="4" height="5" fill={accent} />
        </>
      )}
      {icon === 'server' && (
        <>
          <rect x="3" y="2" width="10" height="3" fill={fill} />
          <rect x="3" y="6" width="10" height="3" fill={fill} />
          <rect x="3" y="10" width="10" height="3" fill={fill} />
          <rect x="4" y="3" width="2" height="1" fill={accent} />
          <rect x="4" y="7" width="2" height="1" fill={accent} />
          <rect x="4" y="11" width="2" height="1" fill={accent} />
        </>
      )}
    </svg>
  );
};
