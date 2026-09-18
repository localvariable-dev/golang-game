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
    <rect x="11" y="1" width="2" 