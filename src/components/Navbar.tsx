import React from 'react';
import { getLevelInfo } from '../data/curriculum';
import type { PlayerProgress } from '../types';
import { PixelGopher } from './PixelIcons';

export type AppView = 'map' | 'learn' | 'sandbox' | 'profile';

interface NavbarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  progress: PlayerProgress;
  compilerOk: boolean | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onNavigate,
  progress