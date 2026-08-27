import { UserState, StudentProfile, SkillProgress, MissionProgress, UserStats } from '../types';
import { allMissions } from '../data/missionsData';
import { initialBadgesCatalog } from '../data/rewardsData';
import { FLN_TOPICS } from '../data/topicsData';

const STORAGE_KEY = 'fln_maths_janamatti_sir_state_v1';

const initialProfile: StudentProfile = {
  name: 'Sankalp Patil',
  grade: '8',
  schoolName: 'PMSHRI KPS Jodakurli',
  avatar: '🐯',
  stars: 1,
  xp: 10,
  streak: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  soundEnabled: true,
  speechRate: 1,
  role: 'student',
  isLoggedIn: true,
};

const initialStats: UserStats = {
  questionsAttempted: 1,
  correctAnswers: 1,
  starsEarned: 1,
  accuracy: 100,
};

const initialTopicStars: Record<string, number> = {};
FLN_TOPICS.forEach((t) => {
  initialTopicStars[t.id] = t.starsDefault || 0;
});

const initialSkills: Record<string, SkillProgress> = {
  numbers: {
    skillId: 'numbers',
    nameEn: 'Number Sense & Place Value',
    nameKn: 'ಸಂಖ್ಯಾ ಜ್ಞಾನ ಮತ್ತು ಸ್ಥಾನಬೆಲೆ',
    category: 'numbers',
    status: 'developing',
    scorePercent: 75,
  },
  operations: {
    skillId: 'operations',
    nameEn: 'Core Arithmetic Operations (+, -, ×, ÷)',
    nameKn: 'ಮೂಲ ಗಣಿತ ಕ್ರಿಯೆಗಳು',
    category: 'operations',
    status: 'developing',
    scorePercent: 70,
  },
  fractions: {
    skillId: 'fractions',
    nameEn: 'Fractions & Decimals',
    nameKn: 'ಭಿನ್ನರಾಶಿಗಳು ಮತ್ತು ದಶಮಾಂಶಗಳು',
    category: 'fractions',
    status: 'support',
    scorePercent: 45,
  },
  algebra: {
    skillId: 'algebra',
    nameEn: 'Integers & Simple Equations',
    nameKn: 'ಪೂರ್ಣಾಂಕಗಳು ಮತ್ತು ಸಮೀಕರಣಗಳು',
    category: 'algebra',
    status: 'support',
    scorePercent: 40,
  },
  geometry: {
    skillId: 'geometry',
    nameEn: 'Perimeter, Area & Shapes',
    nameKn: 'ಸುತ್ತಳತೆ, ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಆಕಾರಗಳು',
    category: 'geometry',
    status: 'developing',
    scorePercent: 65,
  },
  applied: {
    skillId: 'applied',
    nameEn: 'Everyday Market Math & Budgeting',
    nameKn: 'ದೈನಂದಿನ ಮಾರುಕಟ್ಟೆ ಲೆಕ್ಕ',
    category: 'applied',
    status: 'strong',
    scorePercent: 85,
  },
};

const initialMissions: Record<number, MissionProgress> = {};
allMissions.forEach((m) => {
  initialMissions[m.id] = {
    id: m.id,
    stars: m.id === 1 ? 1 : 0,
    unlocked: m.id <= 3,
    completed: m.id === 1,
    score: m.id === 1 ? 100 : 0,
    stageProgress: m.id === 1 ? 5 : 1,
  };
});

export const getDefaultState = (): UserState => ({
  language: 'en', // Default to English with easy toggle to Kannada matching screenshot
  profile: initialProfile,
  activeTab: 'home',
  selectedTopicId: null,
  selectedMissionId: null,
  stats: initialStats,
  topicStars: initialTopicStars,
  skills: initialSkills,
  missions: initialMissions,
  badges: { ...initialBadgesCatalog },
  inventory: {
    item_notebook: 1,
    item_gel_pen_set: 1,
  },
  diagnosticCompleted: false,
  diagnosticScores: {},
  dailyChallengeCompleted: false,
  dailyChallengeDate: new Date().toISOString().split('T')[0],
});

export const loadState = (): UserState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);

    // Merge with defaults in case of missing keys
    const defaults = getDefaultState();
    return {
      ...defaults,
      ...parsed,
      profile: { ...defaults.profile, ...(parsed.profile || {}) },
      stats: { ...defaults.stats, ...(parsed.stats || {}) },
      topicStars: { ...defaults.topicStars, ...(parsed.topicStars || {}) },
      skills: { ...defaults.skills, ...(parsed.skills || {}) },
      missions: { ...defaults.missions, ...(parsed.missions || {}) },
      badges: { ...defaults.badges, ...(parsed.badges || {}) },
      inventory: { ...defaults.inventory, ...(parsed.inventory || {}) },
    };
  } catch {
    return getDefaultState();
  }
};

export const saveState = (state: UserState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
};

