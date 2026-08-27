import { Badge, LeaderboardEntry } from '../types';

export interface LevelInfo {
  level: number;
  titleEn: string;
  titleKn: string;
  minXp: number;
  maxXp: number;
  badgeIcon: string;
  perkEn: string;
  perkKn: string;
}

export const LEVEL_TIERS: LevelInfo[] = [
  {
    level: 1,
    titleEn: 'Math Beginner',
    titleKn: 'ಗಣಿತ ಆರಂಭಿಕ (Math Beginner)',
    minXp: 0,
    maxXp: 150,
    badgeIcon: '🌱',
    perkEn: 'Access to Basic Missions & Namma Angadi',
    perkKn: 'ಮೂಲ ಮಿಷನ್‌ಗಳು ಮತ್ತು ನಮ್ಮ ಅಂಗಡಿ ಪ್ರವೇಶ',
  },
  {
    level: 2,
    titleEn: 'Number Explorer',
    titleKn: 'ಸಂಖ್ಯಾ ಅನ್ವೇಷಕ (Number Explorer)',
    minXp: 150,
    maxXp: 350,
    badgeIcon: '🧭',
    perkEn: 'Unlock Mission 2 & Multiplier Streaks',
    perkKn: 'ಮಿಷನ್ 2 ಮತ್ತು ಸರಣಿ ಬೋನಸ್ ಅನ್‌ಲಾಕ್',
  },
  {
    level: 3,
    titleEn: 'Operations Pro',
    titleKn: 'ಕ್ರಿಯಾ ಚತುರ (Operations Pro)',
    minXp: 350,
    maxXp: 650,
    badgeIcon: '⚡',
    perkEn: 'Unlock Mission 3 & Advanced Shop Items',
    perkKn: 'ಮಿಷನ್ 3 ಮತ್ತು ಅಂಗಡಿಯ ಹೊಸ ವಸ್ತುಗಳು',
  },
  {
    level: 4,
    titleEn: 'Aryabhata Scholar',
    titleKn: 'ಆರ್ಯಭಟ ಶಿಷ್ಯ (Aryabhata Scholar)',
    minXp: 650,
    maxXp: 1050,
    badgeIcon: '📜',
    perkEn: 'Unlock Mission 4 & 5 + Silver Frame',
    perkKn: 'ಮಿಷನ್ 4 & 5 ಮತ್ತು ಬೆಳ್ಳಿ ಪದಕ ಚೌಕಟ್ಟು',
  },
  {
    level: 5,
    titleEn: 'Bhaskara Thinker',
    titleKn: 'ಭಾಸ್ಕರಾಚಾರ್ಯ ಗಣಿತಜ್ಞ (Bhaskara Thinker)',
    minXp: 1050,
    maxXp: 1600,
    badgeIcon: '🏛️',
    perkEn: 'Unlock All 18 Missions + Gold Frame',
    perkKn: 'ಎಲ್ಲಾ 18 ಮಿಷನ್‌ಗಳು ಮತ್ತು ಚಿನ್ನದ ಚೌಕಟ್ಟು',
  },
  {
    level: 6,
    titleEn: 'Ramanujan Prodigy',
    titleKn: 'ರಾಮಾನುಜನ್ ಪ್ರತಿಭೆ (Ramanujan Prodigy)',
    minXp: 1600,
    maxXp: 2500,
    badgeIcon: '👑',
    perkEn: 'Legendary Math Hall of Fame & Crown',
    perkKn: 'ರಾಜ್ಯ ಮಟ್ಟದ ಗಣಿತ ಕೀರ್ತಿ ಮಂದಿರ ಮತ್ತು ಕಿರೀಟ',
  },
];

export function calculateLevel(xp: number): {
  level: number;
  titleEn: string;
  titleKn: string;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
  xpToNextLevel: number;
  badgeIcon: string;
} {
  let currentTier = LEVEL_TIERS[0];
  for (let i = LEVEL_TIERS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_TIERS[i].minXp) {
      currentTier = LEVEL_TIERS[i];
      break;
    }
  }

  const isMaxLevel = currentTier.level === LEVEL_TIERS[LEVEL_TIERS.length - 1].level;
  const currentLevelXp = currentTier.minXp;
  const nextLevelXp = currentTier.maxXp;
  const xpInLevel = Math.max(0, xp - currentLevelXp);
  const totalLevelRange = Math.max(1, nextLevelXp - currentLevelXp);
  const progressPercent = isMaxLevel && xp >= nextLevelXp
    ? 100
    : Math.min(100, Math.round((xpInLevel / totalLevelRange) * 100));
  const xpToNextLevel = Math.max(0, nextLevelXp - xp);

  return {
    level: currentTier.level,
    titleEn: currentTier.titleEn,
    titleKn: currentTier.titleKn,
    currentLevelXp,
    nextLevelXp,
    progressPercent,
    xpToNextLevel,
    badgeIcon: currentTier.badgeIcon,
  };
}

export const initialBadgesCatalog: Record<string, Badge> = {
  number_master: {
    id: 'number_master',
    nameEn: 'Number Master',
    nameKn: 'ಸಂಖ್ಯಾ ವೀರ (Number Master)',
    descEn: 'Mastered place values, counting & 0-99 numbers.',
    descKn: 'ಸ್ಥಾನಬೆಲೆ, ಎಣಿಕೆ ಮತ್ತು ಸಂಖ್ಯೆಗಳಲ್ಲಿ ಪ್ರಾವೀಣ್ಯತೆ ಪಡೆದಿದ್ದೀರಿ.',
    icon: 'Medal',
    unlocked: true,
    unlockedAt: '2026-08-27',
    category: 'Mastery',
  },
  addition_star: {
    id: 'addition_star',
    nameEn: 'Addition Star',
    nameKn: 'ಸಂಕಲನ ತಾರೆ (Addition Star)',
    descEn: 'Aced 2-digit & visual addition problems.',
    descKn: 'ಎರಡಂಕಿ ಸಂಕಲನ ಮತ್ತು ದೃಶ್ಯ ಲೆಕ್ಕಗಳನ್ನು ಸರಿಯಾಗಿ ಬಿಡಿಸಿದ್ದೀರಿ.',
    icon: 'Star',
    unlocked: false,
    category: 'Operations',
  },
  subtraction_hero: {
    id: 'subtraction_hero',
    nameEn: 'Subtraction Hero',
    nameKn: 'ವ್ಯವಕಲನ ನಾಯಕ (Subtraction Hero)',
    descEn: 'Mastered take-away & subtraction with borrowing.',
    descKn: 'ದಶಕದ ವ್ಯವಕಲನ ಮತ್ತು ಕಳೆಯುವ ಲೆಕ್ಕಗಳಲ್ಲಿ ಯಶಸ್ವಿಯಾಗಿದ್ದೀರಿ.',
    icon: 'User',
    unlocked: false,
    category: 'Operations',
  },
  multiplication_wizard: {
    id: 'multiplication_wizard',
    nameEn: 'Multiplication Wizard',
    nameKn: 'ಗುಣಾಕಾರ ಮಾಂತ್ರಿಕ (Multiplication Wizard)',
    descEn: 'Mastered multiplication tables & repeated addition.',
    descKn: 'ಮಗ್ಗಿಗಳು ಮತ್ತು ಗುಣಾಕಾರ ಲೆಕ್ಕಗಳಲ್ಲಿ ಚತುರತೆ ಸಾಧಿಸಿದ್ದೀರಿ.',
    icon: 'Sparkles',
    unlocked: false,
    category: 'Operations',
  },
  geometry_explorer: {
    id: 'geometry_explorer',
    nameEn: 'Geometry Explorer',
    nameKn: 'ರೇಖಾಗಣಿತ ಪರಿಣಿತ (Geometry Explorer)',
    descEn: 'Identified 2D and 3D shapes accurately.',
    descKn: '2D ಮತ್ತು 3D ಆಕಾರಗಳನ್ನು ನಿಖರವಾಗಿ ಗುರುತಿಸಿದ್ದೀರಿ.',
    icon: 'Ruler',
    unlocked: false,
    category: 'Geometry',
  },
  money_expert: {
    id: 'money_expert',
    nameEn: 'Money Expert',
    nameKn: 'ಹಣದ ಲೆಕ್ಕಿಗ (Money Expert)',
    descEn: 'Mastered Indian rupee currency & change calculation in the shop.',
    descKn: 'ಭಾರತೀಯ ರೂಪಾಯಿ ಮತ್ತು ಚಿಲ್ಲರೆ ಲೆಕ್ಕದಲ್ಲಿ ನೈಪುಣ್ಯತೆ ಹೊಂದಿದ್ದೀರಿ.',
    icon: 'Coins',
    unlocked: false,
    category: 'Applied',
  },
  maths_superstar: {
    id: 'maths_superstar',
    nameEn: 'Maths Superstar',
    nameKn: 'ಗಣಿತ ಸೂಪರ್‌ಸ್ಟಾರ್ (Maths Superstar)',
    descEn: 'Earned 50+ stars across all foundational topics.',
    descKn: 'ಎಲ್ಲಾ ವಿಷಯಗಳಲ್ಲಿ 50 ಕ್ಕೂ ಹೆಚ್ಚು ನಕ್ಷತ್ರಗಳನ್ನು ಗಳಿಸಿದ್ದೀರಿ.',
    icon: 'Trophy',
    unlocked: false,
    category: 'Mastery',
  },
  quiz_master: {
    id: 'quiz_master',
    nameEn: 'Quiz Master',
    nameKn: 'ಕ್ವಿಜ್ ಮಾಸ್ಟರ್ (Quiz Master)',
    descEn: 'Completed a 10-question timed Math Challenge with high accuracy.',
    descKn: '10 ಪ್ರಶ್ನೆಗಳ ಗಣಿತ ಸವಾಲನ್ನು ನಿಖರತೆಯೊಂದಿಗೆ ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ.',
    icon: 'Crown',
    unlocked: false,
    category: 'Challenge',
  },
};

export const defaultLeaderboardPeers: LeaderboardEntry[] = [
  {
    id: 'peer-1',
    name: 'Ramesh N.',
    schoolName: 'GHS Kolar',
    grade: '9',
    avatar: '👨‍🎓',
    xp: 980,
    stars: 88,
    streak: 6,
    badgesCount: 6,
  },
  {
    id: 'peer-2',
    name: 'Pooja B.',
    schoolName: 'GHS Hassan',
    grade: '9',
    avatar: '👩‍🎓',
    xp: 740,
    stars: 65,
    streak: 5,
    badgesCount: 5,
  },
  {
    id: 'peer-3',
    name: 'Chethana Kumar',
    schoolName: 'GHS Malleshwaram, Bengaluru',
    grade: '9',
    avatar: '🎓',
    xp: 420,
    stars: 45,
    streak: 3,
    badgesCount: 2,
    isCurrentUser: true,
  },
  {
    id: 'peer-4',
    name: 'Kiran S.',
    schoolName: 'GHS Mandya',
    grade: '8',
    avatar: '👦',
    xp: 380,
    stars: 38,
    streak: 4,
    badgesCount: 3,
  },
  {
    id: 'peer-5',
    name: 'Deepa R.',
    schoolName: 'GHS Mysuru Rural',
    grade: '9',
    avatar: '👧',
    xp: 340,
    stars: 32,
    streak: 2,
    badgesCount: 2,
  },
  {
    id: 'peer-6',
    name: 'Manjunath K.',
    schoolName: 'GHS Tumakuru',
    grade: '10',
    avatar: '🧑‍🎓',
    xp: 310,
    stars: 30,
    streak: 2,
    badgesCount: 2,
  },
  {
    id: 'peer-7',
    name: 'Ananya P.',
    schoolName: 'GHS Dharwad',
    grade: '8',
    avatar: '🌟',
    xp: 260,
    stars: 24,
    streak: 1,
    badgesCount: 1,
  },
  {
    id: 'peer-8',
    name: 'Praveen G.',
    schoolName: 'GHS Shivamogga',
    grade: '10',
    avatar: '🚀',
    xp: 210,
    stars: 20,
    streak: 1,
    badgesCount: 1,
  },
];
