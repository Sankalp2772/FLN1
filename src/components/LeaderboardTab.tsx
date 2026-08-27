import React, { useState, useMemo } from 'react';
import {
  Trophy,
  Medal,
  Star,
  Flame,
  Zap,
  Award,
  UserPlus,
  Filter,
  Search,
  School,
  Sparkles,
  ChevronRight,
  Volume2,
  VolumeX,
  X,
  CheckCircle2,
} from 'lucide-react';
import { UserState, Language, LeaderboardEntry } from '../types';
import { getTranslation } from '../services/translations';
import { soundManager } from '../services/audio';
import { defaultLeaderboardPeers, calculateLevel } from '../data/rewardsData';

interface LeaderboardTabProps {
  state: UserState;
  onNavigateToMissions: () => void;
  onNavigateToDiagnostic: () => void;
  onAddCustomPeer: (peer: LeaderboardEntry) => void;
}

export const LeaderboardTab: React.FC<LeaderboardTabProps> = ({
  state,
  onNavigateToMissions,
  onNavigateToDiagnostic,
  onAddCustomPeer,
}) => {
  const { language, profile, badges, leaderboardCustomPeers } = state;
  const t = getTranslation(language);

  const [filterGrade, setFilterGrade] = useState<'all' | 'mySchool' | '8' | '9' | '10'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newPeerName, setNewPeerName] = useState('');
  const [newPeerSchool, setNewPeerSchool] = useState(profile.schoolName);
  const [newPeerGrade, setNewPeerGrade] = useState<'8' | '9' | '10'>(profile.grade);
  const [newPeerXp, setNewPeerXp] = useState<number>(300);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Count unlocked badges
  const unlockedBadgesCount = useMemo(() => {
    return (Object.values(badges) as { unlocked: boolean }[]).filter((b) => b.unlocked).length;
  }, [badges]);

  // Combine default peers, custom added peers, and ensure current user's live values are synced
  const allEntries: LeaderboardEntry[] = useMemo(() => {
    const customList = leaderboardCustomPeers || [];
    const baseList = [...defaultLeaderboardPeers, ...customList];

    // Remove old copy of current user and inject current live profile
    const listWithoutCurrent = baseList.filter((p) => !p.isCurrentUser && p.name !== profile.name);

    const currentUserEntry: LeaderboardEntry = {
      id: 'current-user-live',
      name: profile.name,
      schoolName: profile.schoolName,
      grade: profile.grade,
      avatar: profile.avatar,
      xp: profile.xp || 420,
      stars: profile.stars,
      streak: profile.streak,
      badgesCount: unlockedBadgesCount,
      isCurrentUser: true,
    };

    const combined = [...listWithoutCurrent, currentUserEntry];

    // Sort descending by XP, then stars
    return combined.sort((a, b) => b.xp - a.xp || b.stars - a.stars);
  }, [profile, unlockedBadgesCount, leaderboardCustomPeers]);

  // Filtered leaderboard entries
  const filteredEntries = useMemo(() => {
    return allEntries.filter((item) => {
      // Grade / School filter
      if (filterGrade === 'mySchool' && !item.schoolName.toLowerCase().includes(profile.schoolName.toLowerCase().split(',')[0].trim())) {
        if (!item.isCurrentUser) return false;
      } else if (filterGrade === '8' && item.grade !== '8') {
        return false;
      } else if (filterGrade === '9' && item.grade !== '9') {
        return false;
      } else if (filterGrade === '10' && item.grade !== '10') {
        return false;
      }

      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.schoolName.toLowerCase().includes(q) ||
          item.grade.includes(q)
        );
      }

      return true;
    });
  }, [allEntries, filterGrade, searchQuery, profile.schoolName]);

  // Determine current user rank
  const currentUserOverallRank = useMemo(() => {
    const index = allEntries.findIndex((e) => e.isCurrentUser);
    return index >= 0 ? index + 1 : 1;
  }, [allEntries]);

  // Determine next rival student to pass
  const nextRival = useMemo(() => {
    const userIndex = allEntries.findIndex((e) => e.isCurrentUser);
    if (userIndex > 0) {
      return {
        peer: allEntries[userIndex - 1],
        xpNeeded: allEntries[userIndex - 1].xp - (profile.xp || 420) + 10,
      };
    }
    return null;
  }, [allEntries, profile.xp]);

  // Audio prompt reader
  const handleReadPrompt = () => {
    if (isSpeaking) {
      soundManager.stopSpeech();
      setIsSpeaking(false);
      return;
    }
    const textToSpeak =
      language === 'kn'
        ? `ರಾಜ್ಯ ಹಾಗೂ ಶಾಲಾ ಲೀಡರ್‌ಬೋರ್ಡ್. ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಶ್ರೇಣಿ ${currentUserOverallRank}. ನೀವು ${profile.xp || 420} XP ಮತ್ತು ${profile.stars} ನಕ್ಷತ್ರಗಳನ್ನು ಗಳಿಸಿದ್ದೀರಿ.`
        : `State and School Leaderboard. Your current rank is number ${currentUserOverallRank}. You have earned ${profile.xp || 420} Math XP and ${profile.stars} stars.`;

    setIsSpeaking(true);
    soundManager.speak(textToSpeak, language, () => setIsSpeaking(false));
  };

  const handleAddClassmate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPeerName.trim()) return;

    const newPeer: LeaderboardEntry = {
      id: `custom-peer-${Date.now()}`,
      name: newPeerName.trim(),
      schoolName: newPeerSchool.trim() || profile.schoolName,
      grade: newPeerGrade,
      avatar: newPeerGrade === '8' ? '👦' : newPeerGrade === '9' ? '👩‍🎓' : '🧑‍🎓',
      xp: Number(newPeerXp) || 300,
      stars: Math.floor(Number(newPeerXp) / 10),
      streak: 2,
      badgesCount: 2,
    };

    onAddCustomPeer(newPeer);
    soundManager.playSuccessChime();
    setNewPeerName('');
    setIsAddModalOpen(false);
  };

  return (
    <div id="leaderboard-tab-root" className="space-y-6 animate-in fade-in duration-200 pb-12">
      {/* Top Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 p-6 sm:p-8 text-white shadow-lg shadow-orange-500/20">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5" />
                {language === 'kn' ? 'ಗಣಿತ ಚಾಂಪಿಯನ್ಸ್' : 'Math Champions'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight mb-2">
              {t.leaderboard.title}
            </h2>
            <p className="text-amber-100 text-sm sm:text-base font-medium">
              {t.leaderboard.subtitle}
            </p>
          </div>

          {/* Quick Audio & Add Peer Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              id="btn-speak-leaderboard"
              type="button"
              onClick={handleReadPrompt}
              className={`p-3 rounded-2xl border backdrop-blur-md transition-all active:scale-95 flex items-center gap-2 font-bold text-xs sm:text-sm min-h-[48px] ${
                isSpeaking
                  ? 'bg-white text-amber-700 border-white'
                  : 'bg-white/20 hover:bg-white/30 text-white border-white/30'
              }`}
              title={language === 'kn' ? 'ಶ್ರೇಣಿ ವಿವರ ಆಲಿಸಿ' : 'Listen to Leaderboard'}
            >
              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isSpeaking ? (language === 'kn' ? 'ನಿಲ್ಲಿಸಿ' : 'Stop') : (language === 'kn' ? 'ಆಲಿಸಿ' : 'Listen')}</span>
            </button>

            <button
              id="btn-open-add-classmate"
              type="button"
              onClick={() => {
                soundManager.playClickSound();
                setIsAddModalOpen(true);
              }}
              className="px-4 py-3 rounded-2xl bg-white hover:bg-amber-50 text-amber-900 font-extrabold text-xs sm:text-sm shadow-md transition-all active:scale-95 flex items-center gap-1.5 min-h-[48px]"
            >
              <UserPlus className="w-4 h-4 text-amber-600" />
              <span>{t.leaderboard.addClassmateBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Your Personal Rank Card */}
      <div
        id="user-rank-spotlight-card"
        className="rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 text-white p-5 sm:p-6 shadow-xl border-2 border-indigo-400/40 relative overflow-hidden"
      >
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-3xl shadow-inner">
                {profile.avatar}
              </div>
              <div className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 font-black text-xs border-2 border-indigo-900 shadow-xs">
                #{currentUserOverallRank}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-lg sm:text-xl text-white">
                  {profile.name}
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-xs font-bold">
                  {language === 'kn' ? 'ನೀವು (You)' : 'You'}
                </span>
              </div>
              <p className="text-xs text-indigo-200 mt-0.5 flex items-center gap-1">
                <School className="w-3.5 h-3.5 text-indigo-300" />
                {profile.schoolName} • Class {profile.grade}
              </p>
            </div>
          </div>

          {/* Stats Badges */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-center min-w-[70px]">
              <div className="text-[10px] text-indigo-200 uppercase font-bold tracking-wider">
                {language === 'kn' ? 'ಗಣಿತ XP' : 'Math XP'}
              </div>
              <div className="text-lg font-black text-amber-300 flex items-center justify-center gap-1">
                <Zap className="w-4 h-4 fill-amber-300" />
                {profile.xp || 420}
              </div>
            </div>

            <div className="px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-center min-w-[70px]">
              <div className="text-[10px] text-indigo-200 uppercase font-bold tracking-wider">
                {language === 'kn' ? 'ನಕ್ಷತ್ರಗಳು' : 'Stars'}
              </div>
              <div className="text-lg font-black text-yellow-300 flex items-center justify-center gap-1">
                <Star className="w-4 h-4 fill-yellow-300" />
                {profile.stars}
              </div>
            </div>

            <div className="px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-center min-w-[70px]">
              <div className="text-[10px] text-indigo-200 uppercase font-bold tracking-wider">
                {language === 'kn' ? 'ಪದಕಗಳು' : 'Badges'}
              </div>
              <div className="text-lg font-black text-emerald-300 flex items-center justify-center gap-1">
                <Award className="w-4 h-4" />
                {unlockedBadgesCount}
              </div>
            </div>
          </div>
        </div>

        {/* Rival Progress Gap Callout */}
        {nextRival && (
          <div className="mt-4 pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-indigo-100">
              <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
              <span>
                {language === 'kn'
                  ? `ಮುಂದಿನ ಶ್ರೇಣಿಗೆ (${nextRival.peer.name}): ಇನ್ನೂ ${nextRival.xpNeeded} XP ಗಳಿಸಿ ಮುನ್ನಡೆಯಿರಿ!`
                  : `Next rank ahead is ${nextRival.peer.name}: Earn ${nextRival.xpNeeded} more XP to overtake!`}
              </span>
            </div>
            <button
              id="btn-rank-climb-action"
              type="button"
              onClick={() => {
                soundManager.playClickSound();
                onNavigateToDiagnostic();
              }}
              className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-amber-950 font-bold text-xs self-start sm:self-auto transition-transform active:scale-95"
            >
              {language === 'kn' ? 'ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ (+100 XP)' : 'Take Quiz (+100 XP)'}
            </button>
          </div>
        )}
      </div>

      {/* Top 3 Podium Champions */}
      <div id="podium-section" className="space-y-3">
        <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          {t.leaderboard.topPerformers}
        </h3>

        <div className="grid grid-cols-3 gap-2 sm:gap-4 items-end pt-6">
          {/* Silver - 2nd Place */}
          {allEntries[1] && (
            <div
              id="podium-rank-2"
              className={`rounded-2xl p-3 sm:p-4 text-center border transition-all ${
                allEntries[1].isCurrentUser
                  ? 'bg-indigo-50 border-indigo-300 ring-2 ring-indigo-400 shadow-md'
                  : 'bg-white border-gray-200 shadow-xs'
              }`}
            >
              <div className="relative inline-block mb-2">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-slate-100 border-2 border-slate-300 flex items-center justify-center text-2xl sm:text-3xl mx-auto">
                  {allEntries[1].avatar}
                </div>
                <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-slate-200 border-2 border-white text-slate-700 font-black text-xs flex items-center justify-center shadow-xs">
                  2
                </span>
              </div>
              <h4 className="font-extrabold text-xs sm:text-sm text-gray-900 truncate">
                {allEntries[1].name}
              </h4>
              <p className="text-[10px] text-gray-500 truncate">{allEntries[1].schoolName}</p>
              <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-slate-100 text-slate-800 text-[11px] font-bold">
                <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
                {allEntries[1].xp} XP
              </div>
            </div>
          )}

          {/* Gold - 1st Place */}
          {allEntries[0] && (
            <div
              id="podium-rank-1"
              className={`rounded-2xl p-3.5 sm:p-5 text-center border-2 -mt-4 transition-all ${
                allEntries[0].isCurrentUser
                  ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-400 shadow-lg'
                  : 'bg-gradient-to-b from-amber-50 to-white border-amber-300 shadow-md'
              }`}
            >
              <div className="relative inline-block mb-2">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-amber-100 border-4 border-amber-400 flex items-center justify-center text-3xl sm:text-4xl mx-auto shadow-md">
                  {allEntries[0].avatar}
                </div>
                <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-amber-400 border-2 border-white text-amber-950 font-black text-sm flex items-center justify-center shadow-xs">
                  🥇
                </span>
              </div>
              <h4 className="font-black text-xs sm:text-base text-gray-900 truncate">
                {allEntries[0].name}
              </h4>
              <p className="text-[11px] text-amber-800 font-medium truncate">
                {allEntries[0].schoolName}
              </p>
              <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-200 text-amber-900 text-xs font-black shadow-xs">
                <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
                {allEntries[0].xp} XP
              </div>
            </div>
          )}

          {/* Bronze - 3rd Place */}
          {allEntries[2] && (
            <div
              id="podium-rank-3"
              className={`rounded-2xl p-3 sm:p-4 text-center border transition-all ${
                allEntries[2].isCurrentUser
                  ? 'bg-indigo-50 border-indigo-300 ring-2 ring-indigo-400 shadow-md'
                  : 'bg-white border-gray-200 shadow-xs'
              }`}
            >
              <div className="relative inline-block mb-2">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-orange-50 border-2 border-orange-300 flex items-center justify-center text-2xl sm:text-3xl mx-auto">
                  {allEntries[2].avatar}
                </div>
                <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-orange-200 border-2 border-white text-orange-800 font-black text-xs flex items-center justify-center shadow-xs">
                  3
                </span>
              </div>
              <h4 className="font-extrabold text-xs sm:text-sm text-gray-900 truncate">
                {allEntries[2].name}
              </h4>
              <p className="text-[10px] text-gray-500 truncate">{allEntries[2].schoolName}</p>
              <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-orange-100 text-orange-800 text-[11px] font-bold">
                <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
                {allEntries[2].xp} XP
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Filter Toolbar & Search */}
      <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Grade Filters */}
          <div className="flex items-center gap-1.5 flex-wrap w-full sm:w-auto">
            <button
              id="filter-all"
              type="button"
              onClick={() => {
                soundManager.playClickSound();
                setFilterGrade('all');
              }}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs sm:text-sm transition-all min-h-[40px] ${
                filterGrade === 'all'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t.leaderboard.filterAll}
            </button>

            <button
              id="filter-my-school"
              type="button"
              onClick={() => {
                soundManager.playClickSound();
                setFilterGrade('mySchool');
              }}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs sm:text-sm transition-all min-h-[40px] ${
                filterGrade === 'mySchool'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t.leaderboard.filterMySchool}
            </button>

            <button
              id="filter-grade-8"
              type="button"
              onClick={() => {
                soundManager.playClickSound();
                setFilterGrade('8');
              }}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs sm:text-sm transition-all min-h-[40px] ${
                filterGrade === '8'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t.leaderboard.filterGrade8}
            </button>

            <button
              id="filter-grade-9"
              type="button"
              onClick={() => {
                soundManager.playClickSound();
                setFilterGrade('9');
              }}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs sm:text-sm transition-all min-h-[40px] ${
                filterGrade === '9'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t.leaderboard.filterGrade9}
            </button>

            <button
              id="filter-grade-10"
              type="button"
              onClick={() => {
                soundManager.playClickSound();
                setFilterGrade('10');
              }}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs sm:text-sm transition-all min-h-[40px] ${
                filterGrade === '10'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t.leaderboard.filterGrade10}
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="input-search-leaderboard"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'kn' ? 'ವಿದ್ಯಾರ್ಥಿ / ಶಾಲೆ ಹುಡುಕಿ...' : 'Search student or school...'}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>
      </div>

      {/* Roster List Table */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="divide-y divide-gray-100">
          {filteredEntries.map((student, idx) => {
            const overallRank = allEntries.findIndex((e) => e.id === student.id) + 1;
            const isUser = student.isCurrentUser;

            return (
              <div
                key={student.id}
                id={`leaderboard-row-${student.id}`}
                className={`p-3.5 sm:p-4.5 flex items-center justify-between gap-3 transition-colors ${
                  isUser
                    ? 'bg-amber-50/70 hover:bg-amber-100/60 font-semibold border-l-4 border-amber-500'
                    : 'hover:bg-gray-50'
                }`}
              >
                {/* Left: Rank & Avatar & Info */}
                <div className="flex items-center gap-3 min-w-0">
                  {/* Rank Indicator */}
                  <div className="w-7 sm:w-8 text-center shrink-0">
                    {overallRank === 1 ? (
                      <span className="text-lg">🥇</span>
                    ) : overallRank === 2 ? (
                      <span className="text-lg">🥈</span>
                    ) : overallRank === 3 ? (
                      <span className="text-lg">🥉</span>
                    ) : (
                      <span className="font-bold text-sm text-gray-500">#{overallRank}</span>
                    )}
                  </div>

                  {/* Student Avatar */}
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gray-100 border border-gray-200 flex items-center justify-center text-xl sm:text-2xl shrink-0 shadow-xs">
                    {student.avatar}
                  </div>

                  {/* Name & School Details */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-sm sm:text-base text-gray-900 truncate">
                        {student.name}
                      </span>
                      {isUser && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-black uppercase tracking-wider">
                          {language === 'kn' ? 'ನೀವು' : 'You'}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 truncate">
                      {student.schoolName} • Class {student.grade}
                    </p>
                  </div>
                </div>

                {/* Right: Scores & Badges */}
                <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                  {/* Badges won */}
                  <div className="hidden sm:flex items-center gap-1 text-xs text-gray-600">
                    <Award className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{student.badgesCount}</span>
                  </div>

                  {/* Stars balance */}
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-bold text-xs sm:text-sm">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                    <span>{student.stars}</span>
                  </div>

                  {/* XP points */}
                  <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 font-black text-xs sm:text-sm min-w-[75px] justify-center shadow-xs">
                    <Zap className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
                    <span>{student.xp} XP</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Classmate / Lab Peer Modal */}
      {isAddModalOpen && (
        <div
          id="add-peer-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-200 overflow-hidden">
            {/* Close Button */}
            <button
              id="btn-close-peer-modal"
              type="button"
              onClick={() => {
                soundManager.playClickSound();
                setIsAddModalOpen(false);
              }}
              className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2 text-amber-600 font-extrabold text-xs uppercase tracking-wider">
              <UserPlus className="w-4 h-4" />
              <span>{t.leaderboard.addClassmateBtn}</span>
            </div>

            <h3 className="text-xl font-black text-gray-900 mb-1">
              {t.leaderboard.modalTitle}
            </h3>
            <p className="text-xs text-gray-600 mb-5">
              {t.leaderboard.modalSub}
            </p>

            <form onSubmit={handleAddClassmate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {language === 'kn' ? 'ಸಹಪಾಠಿಯ ಹೆಸರು' : 'Classmate Name'} *
                </label>
                <input
                  type="text"
                  required
                  value={newPeerName}
                  onChange={(e) => setNewPeerName(e.target.value)}
                  placeholder={t.leaderboard.namePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {language === 'kn' ? 'ಶಾಲೆಯ ಹೆಸರು' : 'School Name'}
                </label>
                <input
                  type="text"
                  value={newPeerSchool}
                  onChange={(e) => setNewPeerSchool(e.target.value)}
                  placeholder={t.leaderboard.schoolPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {language === 'kn' ? 'ತರಗತಿ' : 'Class / Grade'}
                  </label>
                  <select
                    value={newPeerGrade}
                    onChange={(e) => setNewPeerGrade(e.target.value as '8' | '9' | '10')}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none text-sm bg-white"
                  >
                    <option value="8">Class 8 (8 ನೇ ತರಗತಿ)</option>
                    <option value="9">Class 9 (9 ನೇ ತರಗತಿ)</option>
                    <option value="10">Class 10 (10 ನೇ ತರಗತಿ)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {language === 'kn' ? 'ಆರಂಭಿಕ XP ಅಂಕಗಳು' : 'Initial Math XP'}
                  </label>
                  <input
                    type="number"
                    min="50"
                    max="3000"
                    step="10"
                    value={newPeerXp}
                    onChange={(e) => setNewPeerXp(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none text-sm"
                  />
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-3 rounded-xl border border-gray-300 text-gray-700 font-bold text-sm hover:bg-gray-50 min-h-[48px]"
                >
                  {t.leaderboard.close}
                </button>
                <button
                  id="btn-submit-add-peer"
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-extrabold text-sm shadow-md shadow-amber-500/20 hover:from-amber-600 hover:to-orange-600 transition-transform active:scale-95 min-h-[48px]"
                >
                  {language === 'kn' ? 'ಲೀಡರ್‌ಬೋರ್ಡ್‌ಗೆ ಸೇರಿಸಿ' : 'Add to Leaderboard'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
