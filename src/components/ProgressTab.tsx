import React, { useState } from 'react';
import {
  Award,
  Crown,
  Flame,
  CheckCircle2,
  Printer,
  RotateCcw,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Star,
  Zap,
  Target,
  GraduationCap,
  ShoppingBag,
  Lock,
  Edit3,
  User,
} from 'lucide-react';
import { UserState, SkillLevel, SkillProgress, MissionProgress, Badge } from '../types';
import { getTranslation } from '../services/translations';
import { AudioSpeakerButton } from './AudioSpeakerButton';
import { soundManager } from '../services/audio';
import { calculateLevel, LEVEL_TIERS } from '../data/rewardsData';
import { BadgeDetailModal } from './BadgeDetailModal';

interface ProgressTabProps {
  state: UserState;
  onResetData: () => void;
  onOpenProfileModal?: () => void;
}

export const ProgressTab: React.FC<ProgressTabProps> = ({ state, onResetData, onOpenProfileModal }) => {
  const { language, profile, skills, badges, missions } = state;
  const t = getTranslation(language);
  const progText = t.progress;

  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);
  const [badgeCategoryFilter, setBadgeCategoryFilter] = useState<string>('all');

  const levelInfo = calculateLevel(profile.xp || 420);

  // Compute total completed missions and overall readiness
  const totalMissions = Object.keys(missions).length;
  const completedMissions = (Object.values(missions) as MissionProgress[]).filter((m) => m.completed).length;

  const skillEntries = Object.values(skills) as SkillProgress[];
  const avgSkillScore =
    skillEntries.length > 0
      ? Math.round(
          skillEntries.reduce((sum: number, s: SkillProgress) => sum + s.scorePercent, 0) / skillEntries.length
        )
      : 70;

  const handlePrint = () => {
    soundManager.playClickSound();
    window.print();
  };

  const getStatusBadge = (status: SkillLevel) => {
    switch (status) {
      case 'strong':
        return (
          <span className="text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-300">
            🟢 {language === 'kn' ? 'ಪ್ರಬಲ (Strong)' : 'Strong'}
          </span>
        );
      case 'developing':
        return (
          <span className="text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300">
            🟡 {language === 'kn' ? 'ಬೆಳೆಯುತ್ತಿದೆ (Developing)' : 'Developing'}
          </span>
        );
      case 'support':
        return (
          <span className="text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-rose-100 text-rose-900 border border-rose-300">
            🔴 {language === 'kn' ? 'ಬೆಂಬಲ ಬೇಕು (Support)' : 'Support'}
          </span>
        );
    }
  };

  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Crown':
        return <Crown className="w-6 h-6 text-amber-500" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-orange-500" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-6 h-6 text-indigo-500" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-6 h-6 text-amber-600" />;
      case 'Target':
        return <Target className="w-6 h-6 text-rose-500" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-purple-500" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6 text-blue-500" />;
      default:
        return <Award className="w-6 h-6 text-emerald-500" />;
    }
  };

  const badgeList = Object.values(badges) as Badge[];
  const filteredBadges = badgeCategoryFilter === 'all'
    ? badgeList
    : badgeList.filter((b) => b.category.toLowerCase() === badgeCategoryFilter.toLowerCase());

  return (
    <div id="progress-dashboard-view" className="space-y-5 pb-10">
      {/* Title Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-gray-900">
            {progText.title}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-medium mt-0.5">
            {progText.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <AudioSpeakerButton
            textKn="ನಿಮ್ಮ ಗಣಿತ ಪ್ರಗತಿ, ಲೆವೆಲ್ ಹಂತಗಳು ಮತ್ತು ಸಾಧನಾ ಪದಕಗಳ ವರದಿ ಇಲ್ಲಿದೆ."
            textEn="Your math progress, level tiers, and achievement badges report."
            lang={language}
            size="sm"
          />
        </div>
      </div>

      {/* Student Profile Identity Card */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white border-2 border-amber-300 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center text-3xl shadow-xs shrink-0">
            {profile.avatar}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-black text-lg sm:text-xl text-gray-900 leading-tight">
                {profile.name}
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-black">
                Class {profile.grade}th
              </span>
            </div>
            <p className="text-xs text-gray-500 font-semibold mt-0.5">
              🏫 {profile.schoolName || 'Govt High School'}
            </p>
          </div>
        </div>

        {onOpenProfileModal && (
          <button
            type="button"
            onClick={() => {
              soundManager.playClickSound();
              onOpenProfileModal();
            }}
            className="px-4 py-2.5 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-xs self-start sm:self-auto"
          >
            <Edit3 className="w-4 h-4" />
            <span>{language === 'kn' ? 'ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ (Edit)' : 'Edit Profile & Logo ✏️'}</span>
          </button>
        )}
      </div>

      {/* Overall Score Overview Card */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-800 text-white shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl shadow-inner">
              {levelInfo.badgeIcon}
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-200">
                {language === 'kn' ? `ಹಂತ ${levelInfo.level} • ${levelInfo.titleKn}` : `Level ${levelInfo.level} • ${levelInfo.titleEn}`}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black">{profile.xp || 420} Math XP</h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs border border-white/30 backdrop-blur-xs flex items-center gap-1.5 transition-all active:scale-95 min-h-[44px]"
            >
              <Printer className="w-4 h-4" />
              <span>{progText.printReport}</span>
            </button>
          </div>
        </div>

        {/* 4 Metric counters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-white/20 text-center">
          <div className="bg-white/10 rounded-2xl p-2.5 backdrop-blur-xs">
            <div className="text-lg sm:text-xl font-black text-amber-300">{profile.stars} ⭐️</div>
            <div className="text-[11px] text-purple-100 font-semibold">{t.header.stars}</div>
          </div>
          <div className="bg-white/10 rounded-2xl p-2.5 backdrop-blur-xs">
            <div className="text-lg sm:text-xl font-black text-orange-300">{profile.streak} 🔥</div>
            <div className="text-[11px] text-purple-100 font-semibold">{t.header.streak}</div>
          </div>
          <div className="bg-white/10 rounded-2xl p-2.5 backdrop-blur-xs">
            <div className="text-lg sm:text-xl font-black text-emerald-300">
              {completedMissions} / {totalMissions}
            </div>
            <div className="text-[11px] text-purple-100 font-semibold">{t.home.unlockedMissions}</div>
          </div>
          <div className="bg-white/10 rounded-2xl p-2.5 backdrop-blur-xs">
            <div className="text-lg sm:text-xl font-black text-yellow-300">
              {badgeList.filter((b) => b.unlocked).length} 🏆
            </div>
            <div className="text-[11px] text-purple-100 font-semibold">{progText.totalBadges}</div>
          </div>
        </div>
      </div>

      {/* Level Roadmap Card */}
      <div className="p-5 rounded-3xl bg-white border-2 border-gray-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-600" />
            <span>{language === 'kn' ? 'ಗಣಿತ ಶ್ರೇಣಿ ಹಂತಗಳ ಮಾರ್ಗಸೂಚಿ (Level Roadmap)' : 'Math Mastery Level Roadmap'}</span>
          </h3>
          <span className="text-xs font-black text-indigo-600">
            {language === 'kn' ? `ಪ್ರಸ್ತುತ: ಹಂತ ${levelInfo.level}` : `Current: Level ${levelInfo.level}`}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {LEVEL_TIERS.map((tier) => {
            const isAchieved = (profile.xp || 420) >= tier.minXp;
            const isCurrent = levelInfo.level === tier.level;

            return (
              <div
                key={tier.level}
                className={`p-3.5 rounded-2xl border-2 transition-all space-y-2 ${
                  isCurrent
                    ? 'bg-indigo-50/80 border-indigo-500 shadow-xs ring-2 ring-indigo-200'
                    : isAchieved
                    ? 'bg-emerald-50/50 border-emerald-300'
                    : 'bg-gray-50 border-gray-200 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{tier.badgeIcon}</span>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                        Level {tier.level}
                      </div>
                      <h4 className="font-extrabold text-xs sm:text-sm text-gray-900 leading-tight">
                        {language === 'kn' ? tier.titleKn : tier.titleEn}
                      </h4>
                    </div>
                  </div>
                  {isCurrent ? (
                    <span className="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-black uppercase">
                      {language === 'kn' ? 'ಪ್ರಸ್ತುತ' : 'Active'}
                    </span>
                  ) : isAchieved ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Lock className="w-4 h-4 text-gray-400" />
                  )}
                </div>

                <div className="text-[11px] text-gray-600 font-medium">
                  {language === 'kn' ? tier.perkKn : tier.perkEn}
                </div>

                <div className="text-[10px] font-bold text-gray-500 pt-1 border-t border-gray-200 flex justify-between">
                  <span>{tier.minXp} XP</span>
                  <span>{tier.maxXp} XP</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Foundational Skill Matrix */}
      <div className="p-5 rounded-3xl bg-white border-2 border-gray-200 shadow-xs space-y-3">
        <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-indigo-600" />
          <span>{progText.skillBreakdown}</span>
        </h3>

        <div className="space-y-3 pt-1">
          {skillEntries.map((skill) => (
            <div
              key={skill.skillId}
              className="p-3.5 rounded-2xl bg-gray-50/80 border border-gray-200 hover:border-indigo-300 transition-all space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-extrabold text-sm text-gray-900">
                  {language === 'kn' ? skill.nameKn : skill.nameEn}
                </span>
                {getStatusBadge(skill.status)}
              </div>

              {/* Progress bar */}
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-gray-200 rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`h-2.5 rounded-full transition-all ${
                      skill.status === 'strong'
                        ? 'bg-emerald-500'
                        : skill.status === 'developing'
                        ? 'bg-amber-500'
                        : 'bg-rose-500'
                    }`}
                    style={{ width: `${skill.scorePercent}%` }}
                  />
                </div>
                <span className="text-xs font-mono font-bold text-gray-700 w-10 text-right">
                  {skill.scorePercent}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievement Badges Showcase */}
      <div className="p-5 rounded-3xl bg-white border-2 border-gray-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              <span>{progText.badgesTitle}</span>
            </h3>
            <p className="text-xs text-gray-500 font-medium">
              {language === 'kn'
                ? 'ವಿವರಗಳನ್ನು ನೋಡಲು ಯಾವುದೇ ಪದಕವನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ'
                : 'Click any badge to view unlock criteria and XP reward'}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 flex-wrap">
            {['all', 'Mastery', 'Diagnostic', 'Challenge', 'Habit'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  soundManager.playClickSound();
                  setBadgeCategoryFilter(cat);
                }}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all ${
                  badgeCategoryFilter === cat
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat === 'all' ? (language === 'kn' ? 'ಎಲ್ಲಾ' : 'All') : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredBadges.map((badge) => (
            <div
              key={badge.id}
              onClick={() => {
                soundManager.playClickSound();
                setSelectedBadge(badge);
              }}
              className={`p-3.5 rounded-2xl border-2 transition-all flex items-start gap-3 cursor-pointer group ${
                badge.unlocked
                  ? 'bg-amber-50/70 border-amber-300 hover:border-amber-500 shadow-2xs hover:scale-[1.02]'
                  : 'bg-gray-50 border-gray-200 opacity-60 hover:opacity-90'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-xl transition-transform group-hover:scale-105 ${
                  badge.unlocked ? 'bg-amber-100 border border-amber-300' : 'bg-gray-200 text-gray-400'
                }`}
              >
                {getBadgeIcon(badge.icon)}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="font-black text-xs sm:text-sm text-gray-900 leading-snug truncate">
                    {language === 'kn' ? badge.nameKn : badge.nameEn}
                  </h4>
                  <span className="text-[10px] font-bold text-amber-700 shrink-0">+50 XP</span>
                </div>
                <p className="text-[11px] text-gray-600 font-medium mt-0.5 line-clamp-2">
                  {language === 'kn' ? badge.descKn : badge.descEn}
                </p>
                <div className="flex items-center justify-between mt-1">
                  <span
                    className={`text-[10px] font-bold ${
                      badge.unlocked ? 'text-emerald-700 font-black' : 'text-gray-400'
                    }`}
                  >
                    {badge.unlocked ? '✓ Unlocked' : '🔒 Locked'}
                  </span>
                  <span className="text-[10px] text-gray-400 group-hover:text-amber-600 font-semibold">
                    {language === 'kn' ? 'ವಿವರ ನೋಡಿ ➔' : 'Inspect ➔'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reset Progress Section */}
      <div className="pt-2 flex justify-end">
        <button
          type="button"
          onClick={() => {
            if (window.confirm(progText.resetConfirm)) {
              soundManager.playClickSound();
              onResetData();
            }
          }}
          className="text-xs text-rose-600 hover:text-rose-700 font-bold hover:underline flex items-center gap-1 p-2"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{progText.resetData}</span>
        </button>
      </div>

      {/* Badge Detail Inspection Modal */}
      <BadgeDetailModal
        badge={selectedBadge}
        language={language}
        onClose={() => setSelectedBadge(null)}
      />
    </div>
  );
};
