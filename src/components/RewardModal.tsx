import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Star, Trophy, Award, Zap, X } from 'lucide-react';
import { Language, RewardCelebration } from '../types';
import { soundManager } from '../services/audio';
import { calculateLevel } from '../data/rewardsData';

interface RewardModalProps {
  celebration: RewardCelebration | null;
  language: Language;
  onClose: () => void;
  onViewBadges?: () => void;
  onViewLeaderboard?: () => void;
}

export const RewardModal: React.FC<RewardModalProps> = ({
  celebration,
  language,
  onClose,
  onViewBadges,
  onViewLeaderboard,
}) => {
  useEffect(() => {
    if (celebration && celebration.show) {
      // Trigger festive confetti cannons
      soundManager.playFanfare();

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#F59E0B', '#10B981', '#6366F1', '#EC4899'],
        });
      } catch {
        // Fallback gracefully
      }
    }
  }, [celebration]);

  if (!celebration || !celebration.show) return null;

  const isLevelUp = celebration.levelUp;
  const levelData = celebration.newLevel ? calculateLevel(celebration.newLevel * 200) : null;

  return (
    <div
      id="reward-celebration-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-md bg-gradient-to-b from-white via-amber-50/50 to-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-amber-300 text-center overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute -top-16 -right-16 w-36 h-36 bg-amber-400/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-36 h-36 bg-orange-400/20 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          id="btn-close-reward-modal"
          type="button"
          onClick={() => {
            soundManager.playClickSound();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
          aria-label="Close celebration"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Celebration Icon */}
        <div className="mx-auto mb-4 w-20 h-20 rounded-3xl bg-gradient-to-tr from-amber-400 via-orange-500 to-yellow-300 flex items-center justify-center text-white shadow-xl shadow-amber-500/30 animate-bounce">
          {isLevelUp ? (
            <Trophy className="w-10 h-10" />
          ) : celebration.badgeId ? (
            <Award className="w-10 h-10" />
          ) : (
            <Sparkles className="w-10 h-10" />
          )}
        </div>

        {/* Title */}
        <div className="inline-block px-3 py-1 mb-2 rounded-full bg-amber-100 border border-amber-300 text-amber-900 font-extrabold text-xs tracking-wider uppercase">
          {isLevelUp
            ? language === 'kn'
              ? '🎉 ಹಂತ ಬಡ್ತಿ! (LEVEL UP!)'
              : '🎉 LEVEL UP ACHIEVED!'
            : language === 'kn'
            ? '🌟 ಗಣಿತ ಬಹುಮಾನ (MATH REWARD)'
            : '🌟 MATH REWARD UNLOCKED'}
        </div>

        <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-2 leading-tight">
          {language === 'kn' ? celebration.titleKn : celebration.titleEn}
        </h3>

        <p className="text-sm text-gray-600 mb-6 font-medium">
          {language === 'kn' ? celebration.subtitleKn : celebration.subtitleEn}
        </p>

        {/* Reward Pills Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {celebration.xpEarned > 0 && (
            <div className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-900 shadow-xs">
              <Zap className="w-5 h-5 text-indigo-600 fill-indigo-500" />
              <div className="text-left">
                <div className="text-xs text-indigo-600 font-bold uppercase tracking-wider">
                  {language === 'kn' ? 'ಗಳಿಸಿದ XP' : 'Math XP'}
                </div>
                <div className="text-lg font-black leading-none">+{celebration.xpEarned}</div>
              </div>
            </div>
          )}

          {celebration.starsEarned > 0 && (
            <div className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 shadow-xs">
              <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
              <div className="text-left">
                <div className="text-xs text-amber-600 font-bold uppercase tracking-wider">
                  {language === 'kn' ? 'ನಕ್ಷತ್ರಗಳು' : 'Stars'}
                </div>
                <div className="text-lg font-black leading-none">+{celebration.starsEarned} ⭐️</div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          {onViewLeaderboard && (
            <button
              id="btn-reward-view-leaderboard"
              type="button"
              onClick={() => {
                soundManager.playClickSound();
                onClose();
                onViewLeaderboard();
              }}
              className="flex-1 py-3 px-4 rounded-xl bg-white hover:bg-gray-50 border border-gray-300 text-gray-800 font-bold text-sm shadow-xs transition-transform active:scale-95 flex items-center justify-center gap-2 min-h-[48px]"
            >
              <Trophy className="w-4 h-4 text-amber-600" />
              <span>{language === 'kn' ? 'ಲೀಡರ್‌ಬೋರ್ಡ್ ನೋಡಿ' : 'Check Leaderboard'}</span>
            </button>
          )}

          <button
            id="btn-reward-continue"
            type="button"
            onClick={() => {
              soundManager.playClickSound();
              onClose();
            }}
            className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-sm shadow-md shadow-amber-500/20 transition-transform active:scale-95 flex items-center justify-center gap-2 min-h-[48px]"
          >
            <span>{language === 'kn' ? 'ಮುಂದುವರಿಸಿ ➔' : 'Awesome! Continue ➔'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
