import React, { useState, useEffect } from 'react';
import { UserState, TabType, Language, SkillLevel, RewardCelebration, LeaderboardEntry, Badge } from './types';
import { loadState, saveState, getDefaultState } from './services/storage';
import { Header } from './components/Header';
import { TopNavigation } from './components/TopNavigation';
import { HomeTab } from './components/HomeTab';
import { TopicPracticeView } from './components/TopicPracticeView';
import { MathChallengeTab } from './components/MathChallengeTab';
import { TeacherDashboardTab } from './components/TeacherDashboardTab';
import { ShopTab } from './components/ShopTab';
import { ProgressTab } from './components/ProgressTab';
import { LeaderboardTab } from './components/LeaderboardTab';
import { DiagnosticTab } from './components/DiagnosticTab';
import { RewardModal } from './components/RewardModal';
import { ProfileEditModal } from './components/ProfileEditModal';
import { RoleLoginModal } from './components/RoleLoginModal';
import { Footer } from './components/Footer';
import { soundManager } from './services/audio';
import { calculateLevel } from './data/rewardsData';
import { FLN_TOPICS } from './data/topicsData';

export default function App() {
  const [state, setState] = useState<UserState>(() => loadState());
  const [activeCelebration, setActiveCelebration] = useState<RewardCelebration | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);

  // Save to localStorage on any state change
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Sync audio mute state
  useEffect(() => {
    soundManager.setMuted(!state.profile.soundEnabled);
  }, [state.profile.soundEnabled]);

  // Tab switching
  const handleSelectTab = (tab: TabType) => {
    setState((prev) => ({
      ...prev,
      activeTab: tab,
      selectedTopicId: null,
      selectedMissionId: null,
    }));
  };

  // Language toggle or set
  const handleToggleLanguage = () => {
    setState((prev) => ({
      ...prev,
      language: prev.language === 'kn' ? 'en' : 'kn',
    }));
  };

  const handleSetLanguage = (lang: Language) => {
    setState((prev) => ({
      ...prev,
      language: lang,
    }));
  };

  // Sound toggle
  const handleToggleSound = () => {
    setState((prev) => {
      const nextSound = !prev.profile.soundEnabled;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          soundEnabled: nextSound,
        },
      };
    });
  };

  // Open Topic
  const handleOpenTopic = (topicId: string) => {
    setState((prev) => ({
      ...prev,
      selectedTopicId: topicId,
      activeTab: 'topic_play',
    }));
  };

  const handleBackToTopics = () => {
    setState((prev) => ({
      ...prev,
      selectedTopicId: null,
      activeTab: 'home',
    }));
  };

  // Helper to trigger celebration modal and sound
  const triggerCelebration = (celebration: Omit<RewardCelebration, 'show'>) => {
    setActiveCelebration({
      ...celebration,
      show: true,
    });
    soundManager.playFanfare();
  };

  // Answer question inside Topic Practice
  const handleAnswerTopicQuestion = (isCorrect: boolean, starsGained: number, xpGained: number) => {
    setState((prev) => {
      const nextAttempted = prev.stats.questionsAttempted + 1;
      const nextCorrect = prev.stats.correctAnswers + (isCorrect ? 1 : 0);
      const nextStarsEarned = prev.stats.starsEarned + starsGained;
      const nextAccuracy = Math.round((nextCorrect / Math.max(1, nextAttempted)) * 100);

      const nextXp = (prev.profile.xp || 10) + xpGained;
      const prevLevel = calculateLevel(prev.profile.xp || 10).level;
      const nextLevelInfo = calculateLevel(nextXp);

      if (nextLevelInfo.level > prevLevel) {
        triggerCelebration({
          levelUp: true,
          titleKn: `ಹಂತ ${nextLevelInfo.level} ಕ್ಕೆ ಏರಿದ್ದೀರಿ! 🎉`,
          titleEn: `Leveled Up to Level ${nextLevelInfo.level}! 🎉`,
          subtitleKn: `ಅಭಿನಂದನೆಗಳು! ನೀವು "${nextLevelInfo.titleKn}" ಗೌರವವನ್ನು ಪಡೆದಿದ್ದೀರಿ.`,
          subtitleEn: `Congratulations! You unlocked "${nextLevelInfo.titleEn}".`,
          xpEarned: xpGained,
          starsEarned: starsGained,
          newLevel: nextLevelInfo.level,
        });
      }

      return {
        ...prev,
        stats: {
          questionsAttempted: nextAttempted,
          correctAnswers: nextCorrect,
          starsEarned: nextStarsEarned,
          accuracy: nextAccuracy,
        },
        profile: {
          ...prev.profile,
          stars: prev.profile.stars + starsGained,
          xp: nextXp,
        },
      };
    });
  };

  const handleUpdateTopicStars = (topicId: string, stars: number) => {
    setState((prev) => ({
      ...prev,
      topicStars: {
        ...prev.topicStars,
        [topicId]: stars,
      },
    }));
  };

  // Math Challenge Completion
  const handleCompleteChallenge = (
    score: number,
    total: number,
    starsEarned: number,
    xpEarned: number
  ) => {
    setState((prev) => {
      const nextAttempted = prev.stats.questionsAttempted + total;
      const nextCorrect = prev.stats.correctAnswers + score;
      const nextStarsEarned = prev.stats.starsEarned + starsEarned;
      const nextAccuracy = Math.round((nextCorrect / Math.max(1, nextAttempted)) * 100);

      const nextBadges = { ...prev.badges };
      if (score >= 8 && nextBadges.quiz_master && !nextBadges.quiz_master.unlocked) {
        nextBadges.quiz_master = {
          ...nextBadges.quiz_master,
          unlocked: true,
          unlockedAt: new Date().toISOString().split('T')[0],
        };
      }

      return {
        ...prev,
        badges: nextBadges,
        stats: {
          questionsAttempted: nextAttempted,
          correctAnswers: nextCorrect,
          starsEarned: nextStarsEarned,
          accuracy: nextAccuracy,
        },
        profile: {
          ...prev.profile,
          stars: prev.profile.stars + starsEarned,
          xp: (prev.profile.xp || 10) + xpEarned,
          streak: prev.profile.streak + 1,
        },
      };
    });
  };

  // Shop Purchases & Change Challenge
  const handlePurchaseItems = (
    purchasedItems: Record<string, number>,
    starsBonus: number,
    badgeId?: string
  ) => {
    setState((prev) => {
      const nextInventory = { ...prev.inventory };
      Object.entries(purchasedItems).forEach(([id, qty]) => {
        nextInventory[id] = (nextInventory[id] || 0) + qty;
      });

      const xpEarned = 50;
      const nextXp = (prev.profile.xp || 10) + xpEarned;

      const nextBadges = { ...prev.badges };
      if (badgeId && nextBadges[badgeId]) {
        nextBadges[badgeId] = {
          ...nextBadges[badgeId],
          unlocked: true,
          unlockedAt: new Date().toISOString().split('T')[0],
        };
      }

      triggerCelebration({
        titleKn: 'ಮಕ್ಕಳ ಮಿನಿ ಅಂಗಡಿ ಲೆಕ್ಕ ಯಶಸ್ವಿ! 🛍️',
        titleEn: 'Kids Mini Shop Purchase Completed! 🛍️',
        subtitleKn: `ಚಿಲ್ಲರೆ ಲೆಕ್ಕಾಚಾರ ಪೂರ್ಣಗೊಂಡಿದೆ! +${xpEarned} XP & +${starsBonus} ನಕ್ಷತ್ರಗಳು ಲಭಿಸಿವೆ.`,
        subtitleEn: `Budget and change calculated accurately! Earned +${xpEarned} XP & +${starsBonus} Stars.`,
        xpEarned,
        starsEarned: starsBonus,
        badgeId,
      });

      return {
        ...prev,
        inventory: nextInventory,
        badges: nextBadges,
        profile: {
          ...prev.profile,
          stars: prev.profile.stars + starsBonus,
          xp: nextXp,
        },
      };
    });
  };

  // Login as Student
  const handleLoginStudent = (studentData: {
    name: string;
    grade: '8' | '9' | '10';
    schoolName: string;
    avatar: string;
  }) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        name: studentData.name,
        grade: studentData.grade,
        schoolName: studentData.schoolName,
        avatar: studentData.avatar,
        role: 'student',
        isLoggedIn: true,
      },
      activeTab: 'home',
    }));
    setIsLoginModalOpen(false);
  };

  // Login as Teacher (B.I.Janamatti Sir)
  const handleLoginTeacher = () => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        name: 'B.I.Janamatti Sir',
        schoolName: 'PMSHRI KPS Jodakurli',
        role: 'teacher',
        isLoggedIn: true,
      },
      activeTab: 'teacher',
    }));
    setIsLoginModalOpen(false);
  };

  // Reset Progress Data
  const handleResetData = () => {
    const fresh = getDefaultState();
    setState(fresh);
    saveState(fresh);
  };

  // Update Profile Name / Logo
  const handleUpdateProfile = (updatedProfile: Partial<UserState['profile']>) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...updatedProfile,
      },
    }));
  };

  const selectedTopic = FLN_TOPICS.find((t) => t.id === state.selectedTopicId) || FLN_TOPICS[0];

  return (
    <div className="min-h-screen bg-amber-50/30 text-gray-900 font-sans flex flex-col antialiased selection:bg-amber-200 selection:text-amber-900">
      {/* 1. Header (Matching Screenshots 1 & 5) */}
      <Header
        state={state}
        onToggleLanguage={handleToggleLanguage}
        onSetLanguage={handleSetLanguage}
        onToggleSound={handleToggleSound}
        onSelectTab={handleSelectTab}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
      />

      {/* 2. Top Navigation Tabs Bar */}
      <TopNavigation
        activeTab={state.activeTab}
        onSelectTab={(tab) => {
          if (tab === 'teacher' && state.profile.role !== 'teacher') {
            setIsLoginModalOpen(true);
          } else {
            handleSelectTab(tab);
          }
        }}
        language={state.language}
      />

      {/* 3. Main Views Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 pt-5 pb-16">
        {state.activeTab === 'topic_play' ? (
          <TopicPracticeView
            topic={selectedTopic}
            state={state}
            onBack={handleBackToTopics}
            onAnswerQuestion={handleAnswerTopicQuestion}
            onUpdateTopicStars={handleUpdateTopicStars}
          />
        ) : (
          <>
            {state.activeTab === 'home' && (
              <HomeTab
                state={state}
                onSelectTab={handleSelectTab}
                onOpenTopic={handleOpenTopic}
              />
            )}

            {state.activeTab === 'challenge' && (
              <MathChallengeTab
                state={state}
                onCompleteChallenge={handleCompleteChallenge}
              />
            )}

            {state.activeTab === 'shop' && (
              <ShopTab state={state} onPurchaseItems={handlePurchaseItems} />
            )}

            {state.activeTab === 'progress' && (
              <ProgressTab
                state={state}
                onResetData={handleResetData}
                onOpenProfileModal={() => setIsProfileModalOpen(true)}
              />
            )}

            {state.activeTab === 'teacher' && (
              <TeacherDashboardTab state={state} />
            )}

            {state.activeTab === 'leaderboard' && (
              <LeaderboardTab
                state={state}
                onAddPeer={() => {}}
                onSelectTab={handleSelectTab}
              />
            )}

            {state.activeTab === 'diagnostic' && (
              <DiagnosticTab
                state={state}
                onFinishDiagnostic={() => {}}
                onOpenMission={() => {}}
              />
            )}
          </>
        )}
      </main>

      {/* 4. Official FLN Maths Footer (Matching User Screenshot 1) */}
      <Footer language={state.language} onSelectTab={handleSelectTab} />

      {/* 5. Celebratory Reward Modal */}
      <RewardModal
        celebration={activeCelebration}
        language={state.language}
        onClose={() => setActiveCelebration(null)}
      />

      {/* 6. Profile & Mascot Logo Edit Modal */}
      <ProfileEditModal
        isOpen={isProfileModalOpen}
        profile={state.profile}
        language={state.language}
        onSave={handleUpdateProfile}
        onClose={() => setIsProfileModalOpen(false)}
      />

      {/* 7. Student vs Teacher Role Login Modal */}
      <RoleLoginModal
        isOpen={isLoginModalOpen}
        language={state.language}
        currentProfile={state.profile}
        onLoginStudent={handleLoginStudent}
        onLoginTeacher={handleLoginTeacher}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </div>
  );
}
