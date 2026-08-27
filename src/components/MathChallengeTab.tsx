import React, { useState, useEffect } from 'react';
import { Timer, CheckCircle2, XCircle, Trophy, RotateCcw, Volume2, Star, Zap, Flame, ChevronRight } from 'lucide-react';
import { UserState } from '../types';
import { soundManager } from '../services/audio';
import { speakText } from '../services/speech';
import { fireConfetti } from './ConfettiEffect';

interface ChallengeQuestion {
  id: number;
  categoryEn: string;
  categoryKn: string;
  questionEn: string;
  questionKn: string;
  subEn: string;
  subKn: string;
  options: string[];
  correctAnswer: string;
  explanationEn: string;
  explanationKn: string;
}

const CHALLENGE_QUESTIONS: ChallengeQuestion[] = [
  {
    id: 1,
    categoryEn: 'BETWEEN NUMBER',
    categoryKn: 'ನಡುವಿನ ಸಂಖ್ಯೆ',
    questionEn: '87 , ____ , 89',
    questionKn: '87 , ____ , 89',
    subEn: 'What number comes between 87 and 89?',
    subKn: '87 ಮತ್ತು 89 ರ ನಡುವೆ ಬರುವ ಸಂಖ್ಯೆ ಯಾವುದು?',
    options: ['91', '88', '93', '85'],
    correctAnswer: '88',
    explanationEn: '88 is between 87 and 89.',
    explanationKn: '87 ಮತ್ತು 89 ರ ನಡುವೆ 88 ಬರುತ್ತದೆ.',
  },
  {
    id: 2,
    categoryEn: 'IDENTIFY NUMBER',
    categoryKn: 'ಸಂಖ್ಯೆಯನ್ನು ಗುರುತಿಸಿ',
    questionEn: '69',
    questionKn: '69',
    subEn: 'Pick the correct number shown above:',
    subKn: 'ಮೇಲೆ ನೀಡಲಾದ ಸಂಖ್ಯೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ:',
    options: ['83', '65', '60', '69'],
    correctAnswer: '69',
    explanationEn: '69 is sixty-nine.',
    explanationKn: '69 ಅರವತ್ತೊಂಬತ್ತು.',
  },
  {
    id: 3,
    categoryEn: '2D SHAPES',
    categoryKn: '2D ಆಕಾರಗಳು',
    questionEn: '🔺 Triangle',
    questionKn: '🔺 ತ್ರಿಭುಜ',
    subEn: 'How many vertices (corners) does a triangle have?',
    subKn: 'ತ್ರಿಭುಜಕ್ಕೆ ಎಷ್ಟು ಮೂಲೆಗಳು (ಶೃಂಗಗಳು) ಇರುತ್ತವೆ?',
    options: ['4', '3', '5', '0'],
    correctAnswer: '3',
    explanationEn: 'A triangle has 3 corners and 3 sides.',
    explanationKn: 'ತ್ರಿಭುಜಕ್ಕೆ 3 ಮೂಲೆಗಳು ಮತ್ತು 3 ಬಾಹುಗಳು ಇರುತ್ತವೆ.',
  },
  {
    id: 4,
    categoryEn: 'GREATER THAN / LESS THAN',
    categoryKn: 'ದೊಡ್ಡದು / ಚಿಕ್ಕದು',
    questionEn: '92 [ ? ] 79',
    questionKn: '92 [ ? ] 79',
    subEn: 'Which comparison symbol is correct?',
    subKn: 'ಯಾವ ಹೋಲಿಕೆ ಚಿಹ್ನೆ ಸರಿಯಾಗಿದೆ?',
    options: ['>', '<', '=', '+'],
    correctAnswer: '>',
    explanationEn: '92 is greater than 79.',
    explanationKn: '92 ಯು 79 ಕ್ಕಿಂತ ದೊಡ್ಡದಾಗಿದೆ (92 > 79).',
  },
  {
    id: 5,
    categoryEn: 'ADDITION',
    categoryKn: 'ಸಂಕಲನ',
    questionEn: '48 + 25 = ?',
    questionKn: '48 + 25 = ?',
    subEn: 'Calculate the total sum:',
    subKn: 'ಒಟ್ಟು ಮೊತ್ತವನ್ನು ಲೆಕ್ಕ ಮಾಡಿ:',
    options: ['63', '73', '83', '72'],
    correctAnswer: '73',
    explanationEn: '48 + 25 = 73.',
    explanationKn: '48 + 25 = 73 ಆಗಿದೆ.',
  },
  {
    id: 6,
    categoryEn: 'SUBTRACTION',
    categoryKn: 'ವ್ಯವಕಲನ',
    questionEn: '75 - 38 = ?',
    questionKn: '75 - 38 = ?',
    subEn: 'Calculate the difference:',
    subKn: 'ವ್ಯತ್ಯಾಸವನ್ನು ಲೆಕ್ಕ ಮಾಡಿ:',
    options: ['47', '37', '33', '43'],
    correctAnswer: '37',
    explanationEn: '75 - 38 = 37.',
    explanationKn: '75 - 38 = 37.',
  },
  {
    id: 7,
    categoryEn: 'MULTIPLICATION',
    categoryKn: 'ಗುಣಾಕಾರ',
    questionEn: '9 × 6 = ?',
    questionKn: '9 × 6 = ?',
    subEn: 'What is 9 multiplied by 6?',
    subKn: '9 ನ್ನು 6 ರಿಂದ ಗುಣಿಸಿದಾಗ ಬರುವ ಗುಣಲಬ್ಧ ಎಷ್ಟು?',
    options: ['54', '56', '63', '45'],
    correctAnswer: '54',
    explanationEn: '9 × 6 = 54.',
    explanationKn: '9 × 6 = 54 (ಒಂಬತ್ತು ಆರಲಿ 54).',
  },
  {
    id: 8,
    categoryEn: 'DIVISION',
    categoryKn: 'ಭಾಗಾಕಾರ',
    questionEn: '42 ÷ 6 = ?',
    questionKn: '42 ÷ 6 = ?',
    subEn: 'Divide 42 equally into 6 parts:',
    subKn: '42 ನ್ನು 6 ರಿಂದ ಭಾಗಿಸಿದಾಗ ಬರುವ ಉತ್ತರ:',
    options: ['6', '7', '8', '9'],
    correctAnswer: '7',
    explanationEn: '42 ÷ 6 = 7.',
    explanationKn: '42 ÷ 6 = 7 (ಆರು ಏಳಲಿ 42).',
  },
  {
    id: 9,
    categoryEn: 'INDIAN MONEY',
    categoryKn: 'ಭಾರತೀಯ ಹಣ',
    questionEn: '₹100 - ₹65 = ?',
    questionKn: '₹100 - ₹65 = ?',
    subEn: 'Change back from ₹100 note after spending ₹65:',
    subKn: '₹100 ನೋಟಿನಲ್ಲಿ ₹65 ಖರ್ಚು ಮಾಡಿದ ನಂತರ ಉಳಿಯುವ ಹಣ:',
    options: ['₹45', '₹35', '₹25', '₹40'],
    correctAnswer: '₹35',
    explanationEn: '₹100 - ₹65 = ₹35.',
    explanationKn: '₹100 - ₹65 = ₹35 ಉಳಿಯುತ್ತದೆ.',
  },
  {
    id: 10,
    categoryEn: 'CLOCK & TIME',
    categoryKn: 'ಗಡಿಯಾರ ಮತ್ತು ಸಮಯ',
    questionEn: 'Hour Hand at 7, Minute Hand at 12',
    questionKn: 'ಗಂಟೆ ಮುಳ್ಳು 7, ನಿಮಿಷದ ಮುಳ್ಳು 12',
    subEn: 'What is the exact time on the clock?',
    subKn: 'ಗಡಿಯಾರದಲ್ಲಿ ಸರಿಯಾದ ಸಮಯ ಎಷ್ಟು?',
    options: ['7:00', '12:07', '7:12', '12:35'],
    correctAnswer: '7:00',
    explanationEn: 'When minute hand is at 12, the time is 7:00 sharp.',
    explanationKn: 'ನಿಮಿಷದ ಮುಳ್ಳು 12 ರ ಮೇಲಿದ್ದಾಗ ಸಮಯ 7:00 ಗಂಟೆ.',
  },
];

interface MathChallengeTabProps {
  state: UserState;
  onCompleteChallenge: (score: number, total: number, starsEarned: number, xpEarned: number) => void;
}

export const MathChallengeTab: React.FC<MathChallengeTabProps> = ({
  state,
  onCompleteChallenge,
}) => {
  const { language } = state;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(80);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, { selected: string; isCorrect: boolean }>>({});
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = CHALLENGE_QUESTIONS[currentIndex];

  // Countdown timer
  useEffect(() => {
    if (!isTimerRunning || isFinished) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isTimerRunning, isFinished]);

  const handleSelectOption = (opt: string) => {
    if (selectedOption !== null || isFinished) return;
    setSelectedOption(opt);
    const isCorrect = opt === currentQ.correctAnswer;

    if (isCorrect) {
      soundManager.playSuccessChime();
    } else {
      soundManager.playErrorBuzz();
    }

    setUserAnswers((prev) => ({
      ...prev,
      [currentIndex]: { selected: opt, isCorrect },
    }));

    // Move to next after short delay
    setTimeout(() => {
      if (currentIndex < CHALLENGE_QUESTIONS.length - 1) {
        setCurrentIndex((prev) => prev + 1);
        setSelectedOption(null);
      } else {
        handleFinish();
      }
    }, 800);
  };

  const handleFinish = () => {
    setIsTimerRunning(false);
    setIsFinished(true);

    const answersList = Object.values(userAnswers) as { selected: string; isCorrect: boolean }[];
    const correctCount = answersList.filter((a) => a.isCorrect).length;
    const starsAwarded = Math.max(1, Math.round((correctCount / CHALLENGE_QUESTIONS.length) * 5));
    const xpAwarded = correctCount * 15 + 20;

    fireConfetti();
    soundManager.playFanfare();
    onCompleteChallenge(correctCount, CHALLENGE_QUESTIONS.length, starsAwarded, xpAwarded);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setTimeLeft(80);
    setIsTimerRunning(true);
    setSelectedOption(null);
    setUserAnswers({});
    setIsFinished(false);
  };

  const answersList = Object.values(userAnswers) as { selected: string; isCorrect: boolean }[];
  const correctAnswersCount = answersList.filter((a) => a.isCorrect).length;
  const progressPercent = Math.round(((currentIndex + 1) / CHALLENGE_QUESTIONS.length) * 100);

  if (isFinished) {
    return (
      <div className="max-w-2xl mx-auto py-8 space-y-6 animate-fade-in">
        <div className="bg-white rounded-3xl border-2 border-amber-400 p-6 sm:p-8 text-center shadow-lg space-y-5">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 text-white flex items-center justify-center text-4xl shadow-md">
            🏆
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
            {language === 'kn' ? 'ಗಣಿತ ಸವಾಲು ಪೂರ್ಣಗೊಂಡಿದೆ! 🎉' : 'Math Challenge Completed! 🎉'}
          </h2>

          <p className="text-sm font-semibold text-gray-600">
            {language === 'kn'
              ? `ನೀವು 10 ರಲ್ಲಿ ${correctAnswersCount} ಪ್ರಶ್ನೆಗಳಿಗೆ ಸರಿಯಾಗಿ ಉತ್ತರಿಸಿದ್ದೀರಿ!`
              : `You scored ${correctAnswersCount} out of 10 questions correctly!`}
          </p>

          {/* Stats Breakdown */}
          <div className="grid grid-cols-3 gap-3 py-2">
            <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200">
              <div className="text-xl font-black text-amber-900">{correctAnswersCount}/10</div>
              <div className="text-xs text-amber-700 font-bold">{language === 'kn' ? 'ಸರಿ ಉತ್ತರ' : 'Score'}</div>
            </div>
            <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200">
              <div className="text-xl font-black text-emerald-900">+{Math.max(1, Math.round((correctAnswersCount / 10) * 5))} ⭐</div>
              <div className="text-xs text-emerald-700 font-bold">{language === 'kn' ? 'ನಕ್ಷತ್ರಗಳು' : 'Stars Earned'}</div>
            </div>
            <div className="p-3 bg-indigo-50 rounded-2xl border border-indigo-200">
              <div className="text-xl font-black text-indigo-900">+{correctAnswersCount * 15 + 20} ⚡</div>
              <div className="text-xs text-indigo-700 font-bold">Math XP</div>
            </div>
          </div>

          <button
            id="btn-restart-challenge"
            type="button"
            onClick={handleRestart}
            className="w-full py-3.5 px-6 rounded-2xl bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-black text-base shadow-md shadow-amber-500/30 flex items-center justify-center gap-2 transition-all active:scale-95 min-h-[50px]"
          >
            <RotateCcw className="w-5 h-5" />
            <span>{language === 'kn' ? 'ಮತ್ತೊಮ್ಮೆ ಆಡಿ (Play Again)' : 'Play Again'}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5 pb-12">
      {/* Top Header Card with Question Counter & Timer (Screenshot 5) */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-xs flex items-center justify-between gap-3">
        <div className="flex-1 space-y-1">
          <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-pink-600">
            <span>QUESTION {currentIndex + 1} / {CHALLENGE_QUESTIONS.length}</span>
            <span>{progressPercent}%</span>
          </div>
          {/* Progress Bar */}
          <div className="w-full h-2.5 bg-pink-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-rose-500 transition-all duration-300 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Timer Pill */}
        <div className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-black text-sm border ${
          timeLeft <= 15 ? 'bg-rose-100 text-rose-800 border-rose-300 animate-pulse' : 'bg-pink-50 text-pink-700 border-pink-200'
        }`}>
          <Timer className="w-4 h-4" />
          <span>⏱ {timeLeft}s</span>
        </div>
      </div>

      {/* Main Pink-Bordered Question Card (Screenshot 5) */}
      <div className="bg-white rounded-3xl border-2 border-pink-400 p-6 sm:p-8 shadow-sm space-y-6">
        {/* Category Pill */}
        <div className="flex items-center justify-between">
          <span className="px-3.5 py-1 rounded-full bg-pink-100 text-pink-900 font-extrabold text-xs uppercase tracking-wider border border-pink-300">
            {language === 'kn' ? currentQ.categoryKn : currentQ.categoryEn}
          </span>
          <button
            type="button"
            onClick={() => speakText(language === 'kn' ? currentQ.subKn : currentQ.subEn, language)}
            className="p-2 rounded-xl bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 transition-all"
            title="Read Question"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        {/* Large Math Display */}
        <div className="text-center py-4 space-y-2">
          <div className="text-3xl sm:text-5xl font-black text-gray-900 tracking-wider">
            {language === 'kn' ? currentQ.questionKn : currentQ.questionEn}
          </div>
          <p className="text-sm sm:text-base font-semibold text-gray-600 pt-1">
            {language === 'kn' ? currentQ.subKn : currentQ.subEn}
          </p>
        </div>

        {/* 4 Large Answer Buttons (Screenshot 5) */}
        <div className="grid grid-cols-2 gap-3.5 pt-2">
          {currentQ.options.map((opt, idx) => {
            const isSelected = selectedOption === opt;
            const isCorrect = opt === currentQ.correctAnswer;
            let btnClass = 'bg-gray-50 hover:bg-pink-50 border-gray-200 text-gray-900 hover:border-pink-400';

            if (selectedOption !== null) {
              if (isCorrect) {
                btnClass = 'bg-emerald-500 border-emerald-600 text-white shadow-md';
              } else if (isSelected && !isCorrect) {
                btnClass = 'bg-rose-500 border-rose-600 text-white';
              } else {
                btnClass = 'bg-gray-100 border-gray-200 text-gray-400 opacity-60';
              }
            }

            return (
              <button
                key={idx}
                id={`challenge-opt-${idx}`}
                type="button"
                disabled={selectedOption !== null}
                onClick={() => handleSelectOption(opt)}
                className={`py-4 px-5 rounded-2xl border-2 font-black text-xl sm:text-2xl transition-all flex items-center justify-center min-h-[64px] active:scale-98 shadow-xs ${btnClass}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
