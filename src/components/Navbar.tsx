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
  progress,
  compilerOk,
}) => {
  const { level, rank, currentLevelXp, nextLevelXp, percent } = getLevelInfo(progress.xp);

  const navItems: { id: AppView; label: string }[] = [
    { id: 'map', label: 'World Map' },
    { id: 'sandbox', label: 'Sandbox' },
    { id: 'profile', label: 'Badges' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b-2 border-[#232F4B] bg-[#0B101B]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="flex items-center gap-2.5 text-left"
            aria-label="Code-Wild Go Home"
          >
            <PixelGopher className="h-9 w-9 shrink-0" />
            <div>
              <span className="font-pixel block text-base tracking-tight text-white">
                Code-Wild
              </span>
              <span className="font-pixel block text-[11px] text-[#00ADD8]">
                Go Edition
              </span>
            </div>
          </button>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1.5 sm:flex">
            {navItems.map((item) => {
              const isActive =
                activeView === item.id || (activeView === 'learn' && item.id === 'map');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#1D2842] text-[#00ADD8] border border-[#00ADD8]/40'
                      : 'text-[#94A3B8] hover:bg-[#141C2E] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div
            className="hidden items-center gap-2 rounded-md border border-[#232F4B] bg-[#141C2E] px-2.5 py-1.5 text-xs font-medium md:flex"
            title="Local Go Compiler Status"
          >
            <span
              className={`h-2 w-2 rounded-full ${
                compilerOk === true
                  ? 'bg-[#34D399]'
                  : compilerOk === false
                  ? 'bg-[#FB7185]'
                  : 'bg-[#FBBF24]'
              }`}
            />
            <span className="text-[#CBD5E1]">
              {compilerOk === true
                ? 'Go Compiler Ready'
                : compilerOk === false
                ? 'Browser Go Mode'
                : 'Checking Go...'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="flex items-center gap-3 rounded-lg border-2 border-[#232F4B] bg-[#141C2E] px-3 py-1.5 hover:border-[#FBBF24]/50"
            aria-label={`Player level ${level}, ${progress.xp} XP`}
          >
            <div className="min-w-0 text-left">
              <div className="flex items-center gap-1.5">
                <span className="font-pixel shrink-0 text-xs text-[#FBBF24]">Lv.{level}</span>
                <span className="max-w-[110px] truncate text-xs font-semibold text-[#CBD5E1] sm:max-w-none">
                  {progress.username} · {rank}
                </span>
              </div>
              <div className="mt-1 h-1.5 w-20 overflow-hidden rounded-full bg-[#0B101B] sm:w-24">
                <div
                  className="h-full bg-[#FBBF24] transition-all duration-300"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
            <span className="font-pixel hidden text-xs text-[#94A3B8] sm:inline">
              {currentLevelXp}/{nextLevelXp} XP
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <nav
        aria-label="Mobile navigation"
        className="flex border-t border-[#232F4B] bg-[#0B101B] px-2 py-1.5 sm:hidden"
      >
        {navItems.map((item) => {
          const isActive =
            activeView === item.id || (activeView === 'learn' && item.id === 'map');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex-1 min-h-[44px] rounded-md text-xs font-semibold ${
                isActive ? 'bg-[#1D2842] text-[#00ADD8]' : 'text-[#94A3B8]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
