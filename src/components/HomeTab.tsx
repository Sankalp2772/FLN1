import React from 'react';
import { Play, Trophy, ShoppingBag, ChevronRight, Star, Award, Lock, Sparkles, BookOpen, GraduationCap } from 'lucide-react';
import { UserState, TabType, Badge } from '../types';
import { FLN_TOPICS, FLNTopic } from '../data/topicsData';
import { soundManager } from '../services/audio';

interface HomeTabProps {
  state: UserState;
  onSelectTab: (tab: TabType) => void;
  onOpenTopic: (topicId: string) => void;
  onOpenBadgeModal?: () => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  state,
  onSelectTab,
  onOpenTopic,
  onOpenBadgeModal,
}) => {
  const { language, profile, stats, topicStars, badges } = state;

  const renderTopicIcon = (type: string) => {
    switch (type) {
      case '1234':
        return <span className="font-black text-2xl">🔢</span>;
      case 'scale':
        return <span className="font-black text-2xl">⚖️</span>;
      case 'chart_up':
        return <span className="font-black text-2xl">📈</span>;
      case 'chart_down':
        return <span className="font-black text-2xl">📉</span>;
      case 'target':
        return <span className="font-black text-2xl">🎯</span>;
      case 'plus':
        return <span className="font-black text-2xl">➕</span>;
      case 'minus':
        return <span className="font-black text-2xl">➖</span>;
      case 'times':
        return <span className="font-black text-2xl">✖️</span>;
      case 'divide':
        return <span className="font-black text-2xl">➗</span>;
      case 'book':
        return <span className="font-black text-2xl">📖</span>;
      case 'ruler_triangle':
        return <span className="font-black text-2xl">📐</span>;
      case 'cube':
        return <span className="font-black text-2xl">🧊</span>;
      case 'ruler':
        return <span className="font-black text-2xl">📏</span>;
      case 'money_bag':
        return <span className="font-black text-2xl">💰</span>;
      case 'clock':
        return <span className="font-black text-2xl">⏰</span>;
      case 'calendar':
        return <span className="font-black text-2xl">📅</span>;
      case 'cart':
        return <span className="font-black text-2xl">🛒</span>;
      case 'dice':
      default:
        return <span className="font-black text-2xl">🎲</span>;
    }
  };

  const badgeList = Object.values(badges) as Badge[];

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      {/* 1. Hero Banner (Screenshot 1) */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-400 via-orange-400 to-pink-500 text-white p-6 sm:p-8 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white shadow-md flex items-center justify-center text-4xl sm:text-5xl shrink-0">
              {profile.avatar}
            </div>
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-xs font-black uppercase tracking-wider text-amber-50">
                ✨ FLN MATHS BY B.I.JANAMATTI SIR &bull; PMSHRI KPS Jodakurli
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                {language === 'kn' ? `ನಮಸ್ಕಾರ, ${profile.name}! 👋` : `Hello, ${profile.name}! 👋`}
              </h2>
              <p className="text-xs sm:text-sm text-amber-50 font-semibold max-w-xl">
                {language === 'kn'
                  ? '“ಆಡಿ - ಕಲಿಯಿರಿ - ಗಣಿತದಲ್ಲಿ ಗೆಲ್ಲಿರಿ” • ಮೂಲ ಗಣಿತವನ್ನು ಆನಂದದಿಂದ ಕಲಿಯಿರಿ! ಇಂದು ಯಾವ ವಿಷಯವನ್ನು ಅಭ್ಯಾಸ ಮಾಡಲು ಬಯಸುತ್ತೀರಿ?'
                  : '"Play - Learn - Win in Maths" • Learn foundational mathematics joyfully! Which topic would you like to master today?'}
              </p>
            </div>
          </div>

          {/* Action Quick Launch Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              id="btn-hero-start"
              type="button"
              onClick={() => {
                soundManager.playClickSound();
                onOpenTopic('number_basics');
              }}
              className="px-4 py-2.5 rounded-xl bg-white text-gray-900 hover:bg-amber-50 font-black text-xs sm:text-sm shadow-md flex items-center gap-1.5 transition-all active:scale-95 min-h-[44px]"
            >
              <Play className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>{language === 'kn' ? 'ಕಲಿಕೆ ಆರಂಭಿಸಿ' : 'Start Learning'}</span>
            </button>

            <button
              id="btn-hero-challenge"
              type="button"
              onClick={() => {
                soundManager.playClickSound();
                onSelectTab('challenge');
              }}
              className="px-4 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-black text-xs sm:text-sm shadow-md flex items-center gap-1.5 transition-all active:scale-95 min-h-[44px]"
            >
              <Trophy className="w-4 h-4" />
              <span>{language === 'kn' ? 'ಗಣಿತ ಸವಾಲು ⏱' : 'Math Challenge ⏱'}</span>
            </button>

            <button
              id="btn-hero-shop"
              type="button"
              onClick={() => {
                soundManager.playClickSound();
                onSelectTab('shop');
              }}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm shadow-md flex items-center gap-1.5 transition-all active:scale-95 min-h-[44px]"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{language === 'kn' ? 'ಮಕ್ಕಳ ಅಂಗಡಿ 🛒' : 'Kids Shop 🛒'}</span>
            </button>
          </div>
        </div>

        {/* 4 Bottom Metric Stat Boxes (Screenshot 1) */}
        <div className="mt-6 pt-4 border-t border-white/20 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="bg-white/15 backdrop-blur-xs rounded-2xl p-3 border border-white/20">
            <div className="text-xl sm:text-2xl font-black">{stats.questionsAttempted}</div>
            <div className="text-[11px] font-bold text-amber-100 uppercase tracking-wider mt-0.5">
              {language === 'kn' ? 'ಪ್ರಯತ್ನಿಸಿದ ಪ್ರಶ್ನೆಗಳು' : 'Questions Attempted'}
            </div>
          </div>

          <div className="bg-white/15 backdrop-blur-xs rounded-2xl p-3 border border-white/20">
            <div className="text-xl sm:text-2xl font-black">{stats.correctAnswers}</div>
            <div className="text-[11px] font-bold text-amber-100 uppercase tracking-wider mt-0.5">
              {language === 'kn' ? 'ಸರಿಯಾದ ಉತ್ತರಗಳು' : 'Correct Answers'}
            </div>
          </div>

          <div className="bg-white/15 backdrop-blur-xs rounded-2xl p-3 border border-white/20">
            <div className="text-xl sm:text-2xl font-black flex items-center justify-center gap-1">
              <span>⭐</span>
              <span>{profile.stars}</span>
            </div>
            <div className="text-[11px] font-bold text-amber-100 uppercase tracking-wider mt-0.5">
              {language === 'kn' ? 'ಗಳಿಸಿದ ನಕ್ಷತ್ರಗಳು' : 'Stars Earned'}
            </div>
          </div>

          <div className="bg-white/15 backdrop-blur-xs rounded-2xl p-3 border border-white/20">
            <div className="text-xl sm:text-2xl font-black">{stats.accuracy}%</div>
            <div className="text-[11px] font-bold text-amber-100 uppercase tracking-wider mt-0.5">
              {language === 'kn' ? 'ನಿಖರತೆ' : 'Accuracy'}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Two Feature Cards (Screenshot 1) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Mixed Maths Practice Card */}
        <div
          id="card-mixed-practice"
          onClick={() => {
            soundManager.playClickSound();
            onOpenTopic('mixed');
          }}
          className="rounded-3xl bg-gradient-to-br from-purple-500 to-indigo-600 text-white p-6 shadow-md flex items-center justify-between gap-4 cursor-pointer group hover:scale-[1.01] transition-all"
        >
          <div className="space-y-1">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl">
              🎲
            </div>
            <h3 className="text-lg sm:text-xl font-black mt-2">
              {language === 'kn' ? 'ಮಿಶ್ರ ಗಣಿತ ಅಭ್ಯಾಸ' : 'Mixed Maths Practice'}
            </h3>
            <p className="text-xs sm:text-sm text-purple-100 font-medium">
              {language === 'kn'
                ? 'ಎಲ್ಲಾ ವಿಷಯಗಳಿಂದ ಆಯ್ದ ಯಾದೃಚ್ಛಿಕ ಪ್ರಶ್ನೆಗಳು'
                : 'Random questions mixed from all topics for mastery'}
            </p>
          </div>
          <button
            type="button"
            className="px-4 py-2 rounded-xl bg-white text-purple-900 font-black text-xs sm:text-sm shadow-md shrink-0 group-hover:bg-purple-50 transition-colors"
          >
            {language === 'kn' ? 'ಆರಂಭಿಸಿ >' : 'Start Practice >'}
          </button>
        </div>

        {/* Teacher Hub & Worksheets Card */}
        <div
          id="card-teacher-hub"
          onClick={() => {
            soundManager.playClickSound();
            onSelectTab('teacher');
          }}
          className="rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-6 shadow-md flex items-center justify-between gap-4 cursor-pointer group hover:scale-[1.01] transition-all"
        >
          <div className="space-y-1">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl">
              🎓
            </div>
            <h3 className="text-lg sm:text-xl font-black mt-2">
              {language === 'kn' ? 'ಶಿಕ್ಷಕರ ವೇದಿಕೆ & ಕಾರ್ಯಹಾಳೆಗಳು' : 'Teacher Hub & Worksheets'}
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100 font-medium">
              {language === 'kn'
                ? 'ಮುದ್ರಿಸಬಹುದಾದ FLN ಗಣಿತ ಕಾರ್ಯಹಾಳೆಗಳು ಮತ್ತು ಮೌಲ್ಯಮಾಪನ'
                : 'Printable FLN math worksheets & student diagnostic'}
            </p>
          </div>
          <button
            type="button"
            className="px-4 py-2 rounded-xl bg-white text-emerald-900 font-black text-xs sm:text-sm shadow-md shrink-0 group-hover:bg-emerald-50 transition-colors"
          >
            {language === 'kn' ? 'ತೆರೆಯಿರಿ >' : 'Open Teacher Hub >'}
          </button>
        </div>
      </div>

      {/* 3. 18 FLN Topics Grid (Screenshots 2 & 3) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg sm:text-xl font-black text-gray-900">
            {language === 'kn' ? '🌟 FLN ಗಣಿತ ವಿಷಯಗಳು (18 Topics)' : '🌟 FLN Foundational Math Topics (1-18)'}
          </h3>
          <span className="text-xs font-bold text-gray-500">
            {language === 'kn' ? '18 ವಿಷಯಗಳು ಸಿದ್ಧವಾಗಿವೆ' : '18 Topics Ready'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FLN_TOPICS.map((topic) => {
            const earnedStars = topicStars[topic.id] || 0;
            return (
              <div
                key={topic.id}
                id={`topic-card-${topic.id}`}
                onClick={() => {
                  soundManager.playClickSound();
                  onOpenTopic(topic.id);
                }}
                className="rounded-3xl bg-white border border-gray-200 hover:border-amber-400 p-5 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  {/* Top Level Pill & Star Count */}
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-0.5 rounded-full bg-gray-100 text-gray-700 font-black text-xs uppercase tracking-wider">
                      Level {topic.level}
                    </span>
                    <span className="flex items-center gap-1 font-black text-xs text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                      <span>⭐ {earnedStars}</span>
                    </span>
                  </div>

                  {/* Icon + Title + Description */}
                  <div className="flex items-start gap-3.5">
                    <div className={`w-12 h-12 rounded-2xl ${topic.iconBg} text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform`}>
                      {renderTopicIcon(topic.iconType)}
                    </div>
                    <div>
                      <h4 className="font-black text-base text-gray-900 group-hover:text-amber-600 transition-colors leading-snug">
                        {language === 'kn' ? topic.titleKn : topic.titleEn}
                      </h4>
                      <p className="text-xs text-gray-500 font-semibold mt-0.5 line-clamp-2">
                        {language === 'kn' ? topic.descKn : topic.descEn}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Play Button */}
                <div className="mt-4 pt-3 border-t border-gray-100 flex justify-end">
                  <span className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs flex items-center gap-1 shadow-xs group-hover:bg-amber-600 transition-colors">
                    <span>{language === 'kn' ? 'ಆಡಿ' : 'Play'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Badges & Achievements Section (Screenshot 4) */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg sm:text-xl font-black text-gray-900">
              {language === 'kn' ? '🏆 ಬ್ಯಾಡ್ಜ್‌ಗಳು ಮತ್ತು ಸಾಧನೆಗಳು' : '🏆 Badges & Achievements'}
            </h3>
            <p className="text-xs text-gray-500 font-semibold">
              {language === 'kn' ? 'ವಿಷಯಗಳನ್ನು ಕಲಿಯುವ ಮೂಲಕ ಬ್ಯಾಡ್ಜ್‌ಗಳನ್ನು ಅನ್‌ಲಾಕ್ ಮಾಡಿ' : 'Unlock badges by mastering math skills'}
            </p>
          </div>

          <button
            id="btn-view-all-badges"
            type="button"
            onClick={() => {
              soundManager.playClickSound();
              onSelectTab('progress');
            }}
            className="px-3.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-black text-xs flex items-center gap-1 transition-all"
          >
            <span>{language === 'kn' ? 'ಎಲ್ಲವನ್ನೂ ನೋಡಿ' : 'View All'}</span>
            <span>➡️</span>
          </button>
        </div>

        {/* Horizontal Badges Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {badgeList.map((badge) => {
            return (
              <div
                key={badge.id}
                className={`p-3 rounded-2xl border text-center flex flex-col items-center justify-between transition-all ${
                  badge.unlocked
                    ? 'bg-amber-50/70 border-amber-300 shadow-xs'
                    : 'bg-gray-50 border-gray-200 opacity-60'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-white shadow-xs flex items-center justify-center text-2xl mb-1.5">
                  {badge.id === 'number_master' && '🥇'}
                  {badge.id === 'addition_star' && '⭐'}
                  {badge.id === 'subtraction_hero' && '🦸'}
                  {badge.id === 'multiplication_wizard' && '🧙'}
                  {badge.id === 'geometry_explorer' && '📐'}
                  {badge.id === 'money_expert' && '💰'}
                  {badge.id === 'maths_superstar' && '🏆'}
                  {badge.id === 'quiz_master' && '👑'}
                </div>

                <div className="font-black text-xs text-gray-900 leading-tight">
                  {language === 'kn' ? badge.nameKn : badge.nameEn}
                </div>

                <div className="mt-1.5">
                  {badge.unlocked ? (
                    <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      ✓ Unlocked
                    </span>
                  ) : (
                    <span className="text-[10px] font-extrabold text-gray-500 bg-gray-200 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                      <Lock className="w-2.5 h-2.5" /> Locked
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
