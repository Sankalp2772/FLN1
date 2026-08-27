import React from 'react';
import { Award, CheckCircle2, Lock, Star, Zap, X, Crown, ShoppingBag, Flame, Target, Sparkles, GraduationCap } from 'lucide-react';
import { Badge, Language } from '../types';
import { soundManager } from '../services/audio';

interface BadgeDetailModalProps {
  badge: Badge | null;
  language: Language;
  onClose: () => void;
}

export const BadgeDetailModal: React.FC<BadgeDetailModalProps> = ({
  badge,
  language,
  onClose,
}) => {
  if (!badge) return null;

  const renderBadgeIcon = (iconName: string, isUnlocked: boolean) => {
    const iconClass = isUnlocked ? 'w-10 h-10 text-amber-600' : 'w-10 h-10 text-gray-400';
    switch (iconName) {
      case 'Crown':
        return <Crown className={iconClass} />;
      case 'ShoppingBag':
        return <ShoppingBag className={iconClass} />;
      case 'Flame':
        return <Flame className={iconClass} />;
      case 'Target':
        return <Target className={iconClass} />;
      case 'Sparkles':
        return <Sparkles className={iconClass} />;
      case 'GraduationCap':
        return <GraduationCap className={iconClass} />;
      case 'CheckCircle2':
        return <CheckCircle2 className={iconClass} />;
      default:
        return <Award className={iconClass} />;
    }
  };

  return (
    <div
      id="badge-detail-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-gray-200 text-center overflow-hidden">
        {/* Close Button */}
        <button
          id="btn-close-badge-modal"
          type="button"
          onClick={() => {
            soundManager.playClickSound();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Badge Icon Canvas */}
        <div
          className={`mx-auto mb-4 w-24 h-24 rounded-3xl flex items-center justify-center shadow-lg transition-transform ${
            badge.unlocked
              ? 'bg-gradient-to-tr from-amber-100 via-amber-200 to-yellow-100 border-2 border-amber-400 shadow-amber-500/20'
              : 'bg-gray-100 border-2 border-dashed border-gray-300 opacity-80'
          }`}
        >
          {badge.unlocked ? (
            renderBadgeIcon(badge.icon, true)
          ) : (
            <div className="relative">
              {renderBadgeIcon(badge.icon, false)}
              <Lock className="w-5 h-5 text-gray-500 absolute -bottom-1 -right-1" />
            </div>
          )}
        </div>

        {/* Category Pill */}
        <div className="inline-block px-3 py-1 mb-2 rounded-full bg-gray-100 text-gray-700 text-xs font-bold uppercase tracking-wider">
          {badge.category}
        </div>

        {/* Title */}
        <h3 className="text-xl font-extrabold text-gray-900 mb-2">
          {language === 'kn' ? badge.nameKn : badge.nameEn}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-6 font-medium leading-relaxed">
          {language === 'kn' ? badge.descKn : badge.descEn}
        </p>

        {/* Status Box */}
        <div
          className={`p-3.5 rounded-2xl mb-6 flex items-center justify-between border ${
            badge.unlocked
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          <div className="flex items-center gap-2 text-left">
            {badge.unlocked ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <Lock className="w-5 h-5 text-amber-600 shrink-0" />
            )}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider">
                {badge.unlocked
                  ? language === 'kn'
                    ? 'ಅನ್‌ಲಾಕ್ ಆಗಿದೆ (Unlocked)'
                    : 'Unlocked & Earned'
                  : language === 'kn'
                  ? 'ಲಾಕ್ ಆಗಿದೆ (Locked)'
                  : 'Currently Locked'}
              </div>
              {badge.unlockedAt && (
                <div className="text-[11px] text-gray-500">
                  {language === 'kn' ? `ದಿನಾಂಕ: ${badge.unlockedAt}` : `Earned on: ${badge.unlockedAt}`}
                </div>
              )}
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-amber-700">+50 XP</span>
          </div>
        </div>

        {/* Dismiss Button */}
        <button
          id="btn-badge-modal-done"
          type="button"
          onClick={() => {
            soundManager.playClickSound();
            onClose();
          }}
          className="w-full py-3 px-4 rounded-xl bg-gray-900 hover:bg-gray-800 text-white font-bold text-sm shadow-md transition-transform active:scale-95 min-h-[48px]"
        >
          {language === 'kn' ? 'ಸರಿ (Close)' : 'Done'}
        </button>
      </div>
    </div>
  );
};
