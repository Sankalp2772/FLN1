export type Language = 'en' | 'kn';

export type UserRole = 'student' | 'teacher';

export type TabType = 
  | 'home' 
  | 'challenge' 
  | 'shop' 
  | 'progress' 
  | 'teacher' 
  | 'diagnostic' 
  | 'missions' 
  | 'leaderboard'
  | 'topic_play';

export type SkillLevel = 'strong' | 'developing' | 'support'; // 🟢, 🟡, 🔴

export interface StudentProfile {
  name: string;
  grade: '8' | '9' | '10';
  schoolName: string;
  avatar: string;
  stars: number;
  xp: number;
  streak: number;
  lastActiveDate: string;
  soundEnabled: boolean;
  speechRate: number;
  role?: UserRole;
  isLoggedIn?: boolean;
}

export interface StudentRosterEntry {
  id: string;
  name: string;
  grade: '8' | '9' | '10';
  rollNo?: string;
  schoolName: string;
  avatar: string;
  questionsAttempted: number;
  correctAnswers: number;
  accuracy: number;
  stars: number;
  xp: number;
  streak: number;
  badgesCount: number;
  lastActive: string;
  status: 'active' | 'needs_practice' | 'excelled';
  recentTopic: string;
  quizScore: number;
  shopItemsBought: number;
  skillsMasteredCount: number;
}

export interface UserStats {
  questionsAttempted: number;
  correctAnswers: number;
  starsEarned: number;
  accuracy: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  schoolName: string;
  grade: '8' | '9' | '10';
  avatar: string;
  xp: number;
  stars: number;
  streak: number;
  badgesCount: number;
  isCurrentUser?: boolean;
}

export interface RewardCelebration {
  show: boolean;
  titleEn: string;
  titleKn: string;
  subtitleEn: string;
  subtitleKn: string;
  xpEarned: number;
  starsEarned: number;
  badgeId?: string;
  levelUp?: boolean;
  newLevel?: number;
}

export interface SkillProgress {
  skillId: string;
  nameEn: string;
  nameKn: string;
  category: 'numbers' | 'operations' | 'fractions' | 'algebra' | 'geometry' | 'applied';
  status: SkillLevel;
  scorePercent: number;
}

export interface MissionProgress {
  id: number;
  stars: number; // 0 to 3
  unlocked: boolean;
  completed: boolean;
  score: number;
  stageProgress: number; // 1 to 5
}

export interface Badge {
  id: string;
  nameEn: string;
  nameKn: string;
  descEn: string;
  descKn: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  category: string;
  xpReward?: number;
  starReward?: number;
}

export interface ShopItem {
  id: string;
  nameEn: string;
  nameKn: string;
  price: number;
  icon: string;
  category: 'stationery' | 'books' | 'sports' | 'snacks';
  descriptionEn: string;
  descriptionKn: string;
  purchasedCount: number;
}

export interface DiagnosticQuestion {
  id: number;
  skillId: string;
  skillNameEn: string;
  skillNameKn: string;
  questionEn: string;
  questionKn: string;
  speechEn: string;
  speechKn: string;
  visualType?: 'bundles' | 'fraction' | 'numberline' | 'equation' | 'geometry' | 'money';
  visualData?: any;
  options: {
    id: string;
    textEn: string;
    textKn: string;
    isCorrect: boolean;
  }[];
  explanationEn: string;
  explanationKn: string;
}

export interface Mission {
  id: number;
  code: string;
  titleEn: string;
  titleKn: string;
  descEn: string;
  descKn: string;
  category: 'numbers' | 'operations' | 'fractions' | 'algebra' | 'geometry' | 'applied';
  icon: string;
  starsRequired: number;
}

export interface UserState {
  language: Language;
  profile: StudentProfile;
  activeTab: TabType;
  selectedTopicId: string | null;
  selectedMissionId: number | null;
  stats: UserStats;
  topicStars: Record<string, number>;
  skills: Record<string, SkillProgress>;
  missions: Record<number, MissionProgress>;
  badges: Record<string, Badge>;
  inventory: Record<string, number>;
  diagnosticCompleted: boolean;
  diagnosticScores: Record<string, number>;
  dailyChallengeCompleted: boolean;
  dailyChallengeDate: string;
  leaderboardCustomPeers?: LeaderboardEntry[];
}

