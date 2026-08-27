import React from 'react';
import { TabType, Language } from '../types';
import { soundManager } from '../services/audio';

interface FooterProps {
  language: Language;
  onSelectTab: (tab: TabType) => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onSelectTab }) => {
  const handleNav = (tab: TabType) => {
    soundManager.playClickSound();
    onSelectTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="fln-maths-footer" className="bg-[#0b1329] text-white pt-10 pb-8 px-4 sm:px-6 border-t border-slate-800 font-sans">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center space-y-6">
        {/* 1. Main Title with Star Badges matching screenshot */}
        <div className="flex items-center justify-center gap-2">
          <span className="text-xl sm:text-2xl text-amber-400">🌟</span>
          <h2 className="text-lg sm:text-2xl font-black tracking-wider text-white uppercase">
            FLN MATHS BY B.I.JANAMATTI SIR
          </h2>
          <span className="text-xl sm:text-2xl text-amber-400">🌟</span>
        </div>

        {/* 2. Slogan in Yellow */}
        <p className="text-sm sm:text-base font-black text-amber-400 tracking-wide">
          &ldquo;ಆಡಿ - ಕಲಿಯಿರಿ - ಗಣಿತದಲ್ಲಿ ಗೆಲ್ಲಿರಿ&rdquo;
        </p>

        {/* 3. Rounded Info Container Box */}
        <div className="w-full max-w-3xl bg-[#111c3a] border border-slate-700/80 rounded-2xl p-5 sm:p-6 shadow-inner space-y-2.5 text-center">
          <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">
            {language === 'kn'
              ? 'ಮಕ್ಕಳಲ್ಲಿ ಗಣಿತದ ಮೂಲಭೂತ ಕೌಶಲ್ಯಗಳನ್ನು ಬೆಳೆಸಲು, ಗಣಿತದ ಭಯವನ್ನು ಹೋಗಲಾಡಿಸಿ ಆಟದ ಮೂಲಕ ಗಣಿತ ಕಲಿಯಲು ಈ ತಾಣವನ್ನು ರೂಪಿಸಲಾಗಿದೆ.'
              : 'Designed to cultivate foundational numeracy skills in children, eliminate math fear, and enable joyful gamified learning.'}
          </p>
          <p className="text-xs sm:text-sm font-bold text-amber-400 pt-1">
            ❤️ ಸಂತಸದ ಕಲಿಕೆಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ - <span className="text-white font-extrabold">FLN Maths by B.I.Janamatti Sir (PMSHRI KPS Jodakurli)</span>
          </p>
        </div>

        {/* 4. Quick Nav Links row with dots */}
        <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-3 text-xs sm:text-sm font-bold text-slate-300">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="hover:text-amber-300 transition-colors cursor-pointer"
          >
            ಮುಖಪುಟ (Home)
          </button>
          <span className="text-slate-600">▪</span>

          <button
            type="button"
            onClick={() => handleNav('challenge')}
            className="hover:text-amber-300 transition-colors cursor-pointer"
          >
            ಗಣಿತ ಸವಾಲು (Quiz)
          </button>
          <span className="text-slate-600">▪</span>

          <button
            type="button"
            onClick={() => handleNav('shop')}
            className="hover:text-amber-300 transition-colors cursor-pointer"
          >
            ಚಿಣ್ಣರ ಅಂಗಡಿ (Mini Shop)
          </button>
          <span className="text-slate-600">▪</span>

          <button
            type="button"
            onClick={() => handleNav('progress')}
            className="hover:text-amber-300 transition-colors cursor-pointer"
          >
            ಪ್ರಗತಿ ವರದಿ (Progress Report)
          </button>
          <span className="text-slate-600">▪</span>

          <button
            type="button"
            onClick={() => handleNav('teacher')}
            className="hover:text-amber-300 transition-colors cursor-pointer"
          >
            ಶಿಕ್ಷಕರ ವಿಭಾಗ (Teacher Section)
          </button>
        </div>

        {/* 5. Copyright Notice */}
        <p className="text-[11px] sm:text-xs text-slate-400 font-medium">
          © 2026 FLN Maths by B.I.Janamatti Sir. PMSHRI KPS Jodakurli. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
