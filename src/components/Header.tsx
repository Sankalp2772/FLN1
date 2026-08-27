import React from 'react';
import { Sparkles, Flame, Star, Volume2, VolumeX, Globe2, Trophy, Zap, Edit3 } from 'lucide-react';
import { UserState } from '../types';
import { soundManager } from '../services/audio';
import { speakText } from '../services/speech';

interface HeaderProps {
  state: UserState;
  onToggleLanguage: () => void;
  onSetLanguage: (lang: 'en' | 'kn') => void;
  onToggleSound: () => void;
  onSelectTab: (tab: any) => void;
  onOpenProfileModal: () => void;
  onOpenLoginModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  state,
  onToggleLanguage,
  onSetLanguage,
  onToggleSound,
  onSelectTab,
  onOpenProfileModal,
  onOpenLoginModal,
}) => {
  const { language, profile } = state;

  const handleSpeakerClick = () => {
    soundManager.playClickSound();
    const welcomeMsg = language === 'kn'
      ? `ನಮಸ್ಕಾರ ${profile.name}! ಗಣಿತ ಎಫ್ ಎಲ್ ಎನ್ (FLN Maths by B.I.Janamatti Sir, PMSHRI KPS Jodakurli) ಪೋರ್ಟಲ್ ಗೆ ಸುಸ್ವಾಗತ.`
      : `Hello ${profile.name}! Welcome to FLN Maths by B.I.Janamatti Sir, PMSHRI KPS Jodakurli. Play, Learn, and Win in Maths!`;
    speakText(welcomeMsg, language);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-amber-200 shadow-xs font-sans">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        {/* Brand & Logo Matching Screenshot 2 */}
        <div
          id="brand-header"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2 sm:gap-3 cursor-pointer select-none group"
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-amber-400 via-orange-500 to-yellow-400 flex items-center justify-center text-white text-xl shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform shrink-0">
            🌟
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-amber-500 text-xs sm:text-sm font-black">🌟</span>
              <h1 className="font-black text-xs sm:text-base tracking-tight text-slate-900 leading-none uppercase">
                FLN MATHS BY B.I.JANAMATTI SIR
              </h1>
              <span className="text-amber-500 text-xs sm:text-sm font-black">🌟</span>
            </div>
            <p className="text-[11px] sm:text-xs text-amber-700 font-extrabold mt-0.5 tracking-wide">
              Play - Learn - Win in Maths &bull; <span className="text-slate-500 font-semibold hidden md:inline">PMSHRI KPS Jodakurli</span>
            </p>
          </div>
        </div>

        {/* Right Stats & Controls Bar */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Gold Stats Pill: ⭐ 1 | 🏆 10 | 🔥 1d */}
          <div
            id="header-stats-pill"
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-300/80 text-gray-900 font-black text-xs sm:text-sm shadow-xs"
          >
            <span className="flex items-center gap-1 text-amber-900">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              {profile.stars}
            </span>
            <span className="text-amber-300">|</span>
            <span className="flex items-center gap-1 text-orange-900">
              <Trophy className="w-4 h-4 text-orange-500" />
              {profile.xp}
            </span>
            <span className="text-amber-300">|</span>
            <span className="flex items-center gap-1 text-red-600">
              <Flame className="w-4 h-4 fill-red-500 text-red-500" />
              {profile.streak}d
            </span>
          </div>

          {/* Bilingual Switcher Pill: IN English | ಕನ್ನಡ */}
          <div className="flex items-center p-0.5 rounded-full bg-indigo-50 border border-indigo-200">
            <button
              type="button"
              onClick={() => {
                soundManager.playClickSound();
                onSetLanguage('en');
              }}
              className={`px-2.5 py-1 rounded-full text-xs font-black transition-all ${
                language === 'en'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-indigo-900 hover:text-indigo-700'
              }`}
            >
              IN English
            </button>
            <button
              type="button"
              onClick={() => {
                soundManager.playClickSound();
                onSetLanguage('kn');
              }}
              className={`px-2.5 py-1 rounded-full text-xs font-black transition-all ${
                language === 'kn'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-indigo-900 hover:text-indigo-700'
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>

          {/* Audio Speaker Circle Button */}
          <button
            id="btn-header-speaker"
            type="button"
            onClick={handleSpeakerClick}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-700 flex items-center justify-center transition-transform active:scale-95 shadow-xs"
            title="Listen to portal audio"
          >
            <Volume2 className="w-4 h-4" />
          </button>

          {/* Login / Role Switcher Button */}
          <button
            id="btn-header-role-login"
            type="button"
            onClick={() => {
              soundManager.playClickSound();
              onOpenLoginModal();
            }}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full text-white font-black text-xs sm:text-sm shadow-xs transition-transform active:scale-95 group ${
              profile.role === 'teacher'
                ? 'bg-gradient-to-r from-indigo-700 to-purple-700 hover:from-indigo-800 hover:to-purple-800'
                : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600'
            }`}
            title="Click to Switch between Student & Teacher Login"
          >
            <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-sm group-hover:scale-110 transition-transform">
              {profile.role === 'teacher' ? '👨‍🏫' : profile.avatar}
            </span>
            <span className="hidden sm:inline font-bold">
              {profile.role === 'teacher' ? 'B.I.Janamatti Sir' : profile.name}
            </span>
            <Edit3 className="w-3 h-3 text-amber-100 opacity-80 group-hover:opacity-100" />
          </button>
        </div>
      </div>
    </header>
  );
};
