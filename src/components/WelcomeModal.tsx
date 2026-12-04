import React, { useEffect, useState } from 'react';
import { PixelGopher } from './PixelIcons';

interface WelcomeModalProps {
  onSubmitName: (name: string) => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({ onSubmitName }) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSubmitName('Gopher');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onSubmitName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter an adventurer name (or continue as Gopher).');
      return;
    }
    onSubmitName(trimmed);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070A12]/80 px-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
    >
      <div className="rpg-card w-full max-w-md rounded-xl p-6 sm:p-7">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 border-[#00ADD8]/50 bg-[#0B101B]">
            <PixelGopher className="h-10 w-10" />
          </div>
          <div>
            <p className="font-pixel text-xs text-[#00ADD8]">Code-Wild // Go</p>
            <h2 id="welcome-modal-title" className="font-pixel mt-1 text-lg text-white">
              Welcome, Adventurer!
            </h2>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
          Before entering Gopheria, enter your name to save your XP, quest progress, and
          badges in this browser.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="welcome-name-input"
              className="block text-xs font-semibold text-[#CBD5E1]"
            >
              Adventurer Name
            </label>
            <input
              id="welcome-name-input"
              type="text"
              autoFocus
              maxLength={24}
              placeholder="e.g. GopherHero"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border-2 border-[#232F4B] bg-[#0B101B] px-3.5 py-2 text-sm text-white placeholder-[#64748B] focus:border-[#00ADD8] focus:outline-none"
            />
            {error && <p className="mt-1.5 text-xs text-[#FB7185]">{error}</p>}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onSubmitName('Gopher')}
              className="min-h-[44px] rounded-lg border border-[#232F4B] px-4 py-2 text-xs font-semibold text-[#94A3B8] hover:border-[#00ADD8] hover:text-white"
            >
              Continue as Gopher
            </button>
            <button
              type="submit"
              className="rpg-btn min-h-[44px] rounded-lg bg-[#00ADD8] px-5 py-2 text-xs font-bold text-[#071018] hover:bg-[#22C1EA]"
            >
              Start Adventure
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
