import { Language } from '../types';
import { generateCuratedQuestions } from './topicBank';

export interface TopicQuestion {
  id: number;
  categoryPillEn: string;
  categoryPillKn: string;
  questionEn: string;
  questionKn: string;
  visualType?: 'shape_2d' | 'shape_3d' | 'clock' | 'money' | 'objects' | 'number_line' | 'bundles' | 'fraction';
  visualData?: any;
  options: {
    id: string;
    textEn: string;
    textKn: string;
    icon?: string;
    isCorrect: boolean;
  }[];
  hintEn: string;
  hintKn: string;
  explanationEn: string;
  explanationKn: string;
}

export interface FLNTopic {
  id: string;
  level: number;
  titleEn: string;
  titleKn: string;
  descEn: string;
  descKn: string;
  iconBg: string;
  iconType: string;
  starsDefault: number;
  questions: TopicQuestion[];
}

export const FLN_TOPIC_DEFINITIONS: Omit<FLNTopic, 'questions'>[] = [
  {
    id: 'number_basics',
    level: 1,
    titleEn: 'Number Basics (0-99)',
    titleKn: 'ಸಂಖ್ಯಾ ಜ್ಞಾನ (0-99)',
    descEn: 'Missing numbers, before/after, number names & place value',
    descKn: 'ಬಿಟ್ಟ ಸಂಖ್ಯೆಗಳು, ಹಿಂದಿನ/ಮುಂದಿನ ಸಂಖ್ಯೆ, ಸಂಖ್ಯಾರೂಪ ಮತ್ತು ಸ್ಥಾನಬೆಲೆ',
    iconBg: 'bg-gradient-to-br from-amber-400 to-orange-500',
    iconType: '1234',
    starsDefault: 1,
  },
  {
    id: 'number_comparison',
    level: 2,
    titleEn: 'Number Comparison (> , < , =)',
    titleKn: 'ಸಂಖ್ಯೆಗಳ ಹೋಲಿಕೆ (> , < , =)',
    descEn: 'Greater than, less than, equals, smallest & biggest numbers',
    descKn: 'ದೊಡ್ಡದು, ಚಿಕ್ಕದು, ಸಮ, ಕನಿಷ್ಠ ಮತ್ತು ಗರಿಷ್ಠ ಸಂಖ್ಯೆಗಳು',
    iconBg: 'bg-gradient-to-br from-sky-400 to-blue-600',
    iconType: 'scale',
    starsDefault: 0,
  },
  {
    id: 'ascending_descending',
    level: 3,
    titleEn: 'Ascending & Descending Order',
    titleKn: 'ಏರಿಕೆ ಮತ್ತು ಇಳಿಕೆ ಕ್ರಮ',
    descEn: 'Order numbers from least to greatest and vice versa',
    descKn: 'ಸಂಖ್ಯೆಗಳನ್ನು ಚಿಕ್ಕದರಿಂದ ದೊಡ್ಡದಕ್ಕೆ ಮತ್ತು ದೊಡ್ಡದರಿಂದ ಚಿಕ್ಕದಕ್ಕೆ ಜೋಡಿಸಿ',
    iconBg: 'bg-gradient-to-br from-emerald-400 to-teal-600',
    iconType: 'chart_up',
    starsDefault: 0,
  },
  {
    id: 'patterns_sequences',
    level: 4,
    titleEn: 'Patterns & Sequences',
    titleKn: 'ವಿನ್ಯಾಸಗಳು ಮತ್ತು ಅನುಕ್ರಮ',
    descEn: 'Skip counting by 2, 5, 10 & visual geometric patterns',
    descKn: '2, 5, 10 ರ ಜಿಗಿತದ ಎಣಿಕೆ ಮತ್ತು ಚಿತ್ರ ವಿನ್ಯಾಸಗಳು',
    iconBg: 'bg-gradient-to-br from-indigo-400 to-purple-600',
    iconType: 'target',
    starsDefault: 0,
  },
  {
    id: 'addition',
    level: 5,
    titleEn: 'Addition (+)',
    titleKn: 'ಸಂಕಲನ (+)',
    descEn: 'Single & 2-digit sums with regrouping and carrying',
    descKn: 'ದಶಕ ಸಹಿತ ಮತ್ತು ರಹಿತ 2-ಅಂಕಿಯ ಸಂಕಲನ',
    iconBg: 'bg-gradient-to-br from-pink-400 to-rose-600',
    iconType: 'plus',
    starsDefault: 0,
  },
  {
    id: 'subtraction',
    level: 6,
    titleEn: 'Subtraction (-)',
    titleKn: 'ವ್ಯವಕಲನ (-)',
    descEn: 'Subtraction with borrowing & difference calculations',
    descKn: 'ದಶಕ ಪಡೆದು ಕಳೆಯುವುದು ಮತ್ತು ವ್ಯತ್ಯಾಸ ಕಂಡುಹಿಡಿಯುವುದು',
    iconBg: 'bg-gradient-to-br from-orange-400 to-red-500',
    iconType: 'minus',
    starsDefault: 0,
  },
  {
    id: 'multiplication',
    level: 7,
    titleEn: 'Multiplication (×)',
    titleKn: 'ಗುಣಾಕಾರ (×)',
    descEn: 'Tables 1 to 10, repeated addition & visual arrays',
    descKn: '1 ರಿಂದ 10 ರ ಮಗ್ಗಿಗಳು, ಪುನರಾವರ್ತಿತ ಸಂಕಲನ ಮತ್ತು ಜಾಲರಿಗಳು',
    iconBg: 'bg-gradient-to-br from-violet-500 to-purple-700',
    iconType: 'times',
    starsDefault: 0,
  },
  {
    id: 'division',
    level: 8,
    titleEn: 'Division (÷)',
    titleKn: 'ಭಾಗಾಕಾರ (÷)',
    descEn: 'Equal distribution, sharing, quotients & remainders',
    descKn: 'ಸಮಾನ ಹಂಚಿಕೆ, ಭಾಗಲಬ್ಧ ಮತ್ತು ಶೇಷ',
    iconBg: 'bg-gradient-to-br from-teal-400 to-cyan-600',
    iconType: 'divide',
    starsDefault: 0,
  },
  {
    id: 'story_problems',
    level: 9,
    titleEn: 'Story / Word Problems',
    titleKn: 'ಕಥಾ ರೂಪದ ಲೆಕ್ಕಗಳು',
    descEn: 'Real-life narrative math problems in daily scenarios',
    descKn: 'ದೈನಂದಿನ ಜೀವನದ ಪ್ರಾಯೋಗಿಕ ಗಣಿತ ಸಮಸ್ಯೆಗಳು',
    iconBg: 'bg-gradient-to-br from-amber-500 to-yellow-600',
    iconType: 'book',
    starsDefault: 0,
  },
  {
    id: 'shapes_2d',
    level: 5,
    titleEn: '2D Shapes & Geometry',
    titleKn: '2D ಆಕಾರಗಳು ಮತ್ತು ರೇಖಾಗಣಿತ',
    descEn: 'Triangles, squares, rectangles, circles, vertices & edges',
    descKn: 'ತ್ರಿಭುಜ, ಚೌಕ, ಆಯತ, ವೃತ್ತ, ಬಾಹುಗಳು ಮತ್ತು ಶೃಂಗಗಳು',
    iconBg: 'bg-gradient-to-br from-blue-500 to-indigo-700',
    iconType: 'ruler_triangle',
    starsDefault: 0,
  },
  {
    id: 'shapes_3d',
    level: 6,
    titleEn: '3D Shapes (Solid Figures)',
    titleKn: '3D ಆಕಾರಗಳು (ಘನಾಕೃತಿಗಳು)',
    descEn: 'Cubes, cuboids, spheres, cones, cylinders, faces & edges',
    descKn: 'ಘನ, ಆಯತಘನ, ಗೋಳ, ಶಂಕು, ಸಿಲಿಂಡರ್, ಮುಖಗಳು ಮತ್ತು ಅಂಚುಗಳು',
    iconBg: 'bg-gradient-to-br from-cyan-500 to-blue-600',
    iconType: 'cube',
    starsDefault: 0,
  },
  {
    id: 'measurement',
    level: 7,
    titleEn: 'Measurement (cm, m, kg, L)',
    titleKn: 'ಅಳತೆಗಳು (ಸೆಂ.ಮೀ, ಮೀ, ಕಿ.ಗ್ರಾಂ, ಲೀ)',
    descEn: 'Length, weight, capacity units & conversion',
    descKn: 'ಉದ್ದ, ತೂಕ ಮತ್ತು ಸಾಮರ್ಥ್ಯದ ಪ್ರಮಾಣಿತ ಮೂಲಮಾನಗಳು',
    iconBg: 'bg-gradient-to-br from-emerald-500 to-green-700',
    iconType: 'ruler',
    starsDefault: 0,
  },
  {
    id: 'indian_money',
    level: 8,
    titleEn: 'Indian Money (₹ & Coins)',
    titleKn: 'ಭಾರತೀಯ ಹಣ (₹ ಮತ್ತು ನಾಣ್ಯಗಳು)',
    descEn: 'Notes, coins, shopping change & price calculations',
    descKn: 'ನೋಟುಗಳು, ನಾಣ್ಯಗಳು, ಚಿಲ್ಲರೆ ಲೆಕ್ಕ ಮತ್ತು ಬೆಲೆಪಟ್ಟಿ',
    iconBg: 'bg-gradient-to-br from-yellow-500 to-amber-600',
    iconType: 'money_bag',
    starsDefault: 0,
  },
  {
    id: 'clock_time',
    level: 9,
    titleEn: 'Clock & Time Reading',
    titleKn: 'ಗಡಿಯಾರ ಮತ್ತು ಸಮಯ',
    descEn: 'Reading analog clock hands, hours, minutes & half-past',
    descKn: 'ಗಂಟೆ, ನಿಮಿಷ, ಅರ್ಧ ಗಂಟೆ ಮತ್ತು ಕಾಲು ಗಂಟೆಯ ಸಮಯ ಓದುವುದು',
    iconBg: 'bg-gradient-to-br from-rose-500 to-pink-600',
    iconType: 'clock',
    starsDefault: 0,
  },
  {
    id: 'calendar',
    level: 9,
    titleEn: 'Calendar (Days & Months)',
    titleKn: 'ಕ್ಯಾಲೆಂಡರ್ (ದಿನಗಳು & ತಿಂಗಳುಗಳು)',
    descEn: 'Days of week, months of year, dates & number of days',
    descKn: 'ವಾರದ ದಿನಗಳು, ವರ್ಷದ 12 ತಿಂಗಳುಗಳು ಮತ್ತು ದಿನಾಂಕಗಳು',
    iconBg: 'bg-gradient-to-br from-purple-500 to-indigo-600',
    iconType: 'calendar',
    starsDefault: 0,
  },
  {
    id: 'fractions_basics',
    level: 7,
    titleEn: 'Fractions Basics (1/2, 1/4)',
    titleKn: 'ಭಿನ್ನರಾಶಿಗಳ ಪರಿಚಯ (ಅರ್ಧ, ಕಾಲು)',
    descEn: 'Half, one-fourth, three-fourths, numerators & denominators',
    descKn: 'ಅರ್ಧ (1/2), ಕಾಲು (1/4), ಮುಕ್ಕಾಲು (3/4) ಮತ್ತು ಭಾಗಗಳು',
    iconBg: 'bg-gradient-to-br from-fuchsia-500 to-pink-600',
    iconType: 'dice',
    starsDefault: 0,
  },
  {
    id: 'shop_interactive',
    level: 10,
    titleEn: 'Kids Mini Shop (Interactive)',
    titleKn: 'ಮಕ್ಕಳ ಮಿನಿ ಅಂಗಡಿ (Interactive)',
    descEn: 'Pick items from shelves & calculate bill!',
    descKn: 'ವಸ್ತುಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಬಿಲ್ ಲೆಕ್ಕ ಹಾಕಿ!',
    iconBg: 'bg-gradient-to-br from-lime-500 to-emerald-600',
    iconType: 'cart',
    starsDefault: 0,
  },
  {
    id: 'mixed',
    level: 11,
    titleEn: 'Mixed Practice (All Topics)',
    titleKn: 'ಮಿಶ್ರ ಗಣಿತ ಅಭ್ಯಾಸ (ಎಲ್ಲಾ ವಿಷಯಗಳು)',
    descEn: 'Random mixed questions from all topics for mastery',
    descKn: 'ಎಲ್ಲಾ ವಿಷಯಗಳಿಂದ ಆಯ್ದ ಯಾದೃಚ್ಛಿಕ ಪ್ರಶ್ನೆಗಳು',
    iconBg: 'bg-gradient-to-br from-purple-500 to-pink-500',
    iconType: 'dice',
    starsDefault: 0,
  },
];

export const FLN_TOPICS: FLNTopic[] = FLN_TOPIC_DEFINITIONS.map((def) => ({
  ...def,
  questions: generateCuratedQuestions(def.id),
}));
