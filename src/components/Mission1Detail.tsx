import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Clock,
  Sparkles,
  ChevronRight,
  RotateCcw,
  Award,
  Layers,
  Eye,
  BookOpen,
  Plus,
  Minus,
  Check,
  Crown,
} from 'lucide-react';
import { UserState } from '../types';
import { getTranslation } from '../services/translations';
import {
  mission1PracticeQuestions,
  mission1MasteryQuestions,
} from '../data/missionsData';
import { AudioSpeakerButton } from './AudioSpeakerButton';
import { soundManager } from '../services/audio';
import { fireConfetti } from './ConfettiEffect';

interface Mission1DetailProps {
  state: UserState;
  onBack: () => void;
  onCompleteMission: (starsEarned: number, badgeId?: string) => void;
}

export const Mission1Detail: React.FC<Mission1DetailProps> = ({
  state,
  onBack,
  onCompleteMission,
}) => {
  const { language } = state;
  const t = getTranslation(language);
  const m1Text = t.mission1;

  // Active Stage 1 to 5
  const [stage, setStage] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Stage 1 Discover State
  const [discoverBundleCount, setDiscoverBundleCount] = useState(2);
  const [discoverStickCount, setDiscoverStickCount] = useState(4);

  // Stage 2 See It Live Counter State
  const [hundreds, setHundreds] = useState(2);
  const [tens, setTens] = useState(4);
  const [ones, setOnes] = useState(5);
  const [customInput, setCustomInput] = useState('');

  // Stage 3 Try With Me State
  const [stepIndex, setStepIndex] = useState(0); // 0, 1, 2
  const [stepSelected, setStepSelected] = useState<string | null>(null);
  const [stepFeedback, setStepFeedback] = useState<string | null>(null);
  const [stepSuccess, setStepSuccess] = useState(false);

  // Stage 4 Practice State
  const [practiceLevelIndex, setPracticeLevelIndex] = useState(0);
  const [practiceSelectedOption, setPracticeSelectedOption] = useState<string | null>(null);
  const [practiceIsAnswered, setPracticeIsAnswered] = useState(false);
  const [unlockedHintTier, setUnlockedHintTier] = useState<0 | 1 | 2 | 3>(0);
  const [practiceScore, setPracticeScore] = useState(0);

  // Stage 5 Mastery Test State
  const [testQuestionIndex, setTestQuestionIndex] = useState(0);
  const [testSelectedOption, setTestSelectedOption] = useState<string | null>(null);
  const [testAnswers, setTestAnswers] = useState<Record<number, boolean>>({});
  const [testCompleted, setTestCompleted] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(120);
  const [timerActive, setTimerActive] = useState(false);

  // Timer effect for Mastery Test
  useEffect(() => {
    let interval: any = null;
    if (stage === 5 && timerActive && timerSeconds > 0 && !testCompleted) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0 && stage === 5 && !testCompleted) {
      handleFinishMasteryTest();
    }
    return () => clearInterval(interval);
  }, [stage, timerActive, timerSeconds, testCompleted]);

  // Stage 2 Helpers
  const totalLiveNumber = hundreds * 100 + tens * 10 + ones;

  const handleBuildCustomNumber = () => {
    const num = parseInt(customInput, 10);
    if (!isNaN(num) && num >= 0 && num <= 999) {
      soundManager.playClickSound();
      setHundreds(Math.floor(num / 100));
      setTens(Math.floor((num % 100) / 10));
      setOnes(num % 10);
    }
  };

  // Stage 3 Steps Logic
  const stepChallenges = [
    {
      titleEn: m1Text.tryWithMe.step1,
      titleKn: m1Text.tryWithMe.step1,
      speechEn: 'How many tens bundles are needed for thirty six?',
      speechKn: '36 ಸಂಖ್ಯೆಗೆ ಎಷ್ಟು ಹತ್ತರ ಕಟ್ಟುಗಳು ಬೇಕು?',
      options: [
        { id: 'a', val: '2', isCorrect: false },
        { id: 'b', val: '3 (30)', isCorrect: true },
        { id: 'c', val: '6', isCorrect: false },
        { id: 'd', val: '10', isCorrect: false },
      ],
      correctMsgEn: m1Text.tryWithMe.coachCorrect1,
      correctMsgKn: m1Text.tryWithMe.coachCorrect1,
    },
    {
      titleEn: m1Text.tryWithMe.step2,
      titleKn: m1Text.tryWithMe.step2,
      speechEn: 'How many loose single sticks are needed for thirty six?',
      speechKn: '36 ಸಂಖ್ಯೆಗೆ ಎಷ್ಟು ಬಿಡಿ ಕಡ್ಡಿಗಳು ಬೇಕು?',
      options: [
        { id: 'a', val: '3', isCorrect: false },
        { id: 'b', val: '6', isCorrect: true },
        { id: 'c', val: '0', isCorrect: false },
        { id: 'd', val: '9', isCorrect: false },
      ],
      correctMsgEn: m1Text.tryWithMe.coachCorrect2,
      correctMsgKn: m1Text.tryWithMe.coachCorrect2,
    },
    {
      titleEn: m1Text.tryWithMe.step3,
      titleKn: m1Text.tryWithMe.step3,
      speechEn: 'What is the expanded addition form for thirty six?',
      speechKn: '36 ರ ವಿಸ್ತೃತ ಸಂಕಲನ ರೂಪ ಯಾವುದು?',
      options: [
        { id: 'a', val: '30 + 6', isCorrect: true },
        { id: 'b', val: '3 + 6', isCorrect: false },
        { id: 'c', val: '300 + 6', isCorrect: false },
        { id: 'd', val: '30 + 60', isCorrect: false },
      ],
      correctMsgEn: m1Text.tryWithMe.coachCorrect3,
      correctMsgKn: m1Text.tryWithMe.coachCorrect3,
    },
  ];

  const handleStepSubmit = (optionId: string, isCorrect: boolean) => {
    setStepSelected(optionId);
    if (isCorrect) {
      soundManager.playSuccessChime();
      const currentCh = stepChallenges[stepIndex];
      setStepFeedback(language === 'kn' ? currentCh.correctMsgKn : currentCh.correctMsgEn);
      setStepSuccess(true);
    } else {
      soundManager.playErrorBuzz();
      setStepFeedback(
        language === 'kn'
          ? 'ಮತ್ತೊಮ್ಮೆ ಯೋಚಿಸಿ: 36 ರಲ್ಲಿ 3 ಹತ್ತುಗಳು (30) ಮತ್ತು 6 ಬಿಡಿಗಳಿವೆ.'
          : 'Think again: In 36, there are 3 tens (30) and 6 ones.'
      );
      setStepSuccess(false);
    }
  };

  const handleNextStep = () => {
    soundManager.playClickSound();
    if (stepIndex < stepChallenges.length - 1) {
      setStepIndex((prev) => prev + 1);
      setStepSelected(null);
      setStepFeedback(null);
      setStepSuccess(false);
    }
  };

  // Stage 4 Practice Logic
  const currentPracticeQ = mission1PracticeQuestions[practiceLevelIndex];

  const handleCheckPracticeAnswer = () => {
    if (!practiceSelectedOption || practiceIsAnswered) return;

    const chosen = currentPracticeQ.options.find((o) => o.id === practiceSelectedOption);
    const isCorrect = chosen ? chosen.isCorrect : false;

    if (isCorrect) {
      soundManager.playSuccessChime();
      setPracticeScore((prev) => prev + 1);
    } else {
      soundManager.playErrorBuzz();
    }
    setPracticeIsAnswered(true);
  };

  const handleNextPracticeLevel = () => {
    soundManager.playClickSound();
    if (practiceLevelIndex < mission1PracticeQuestions.length - 1) {
      setPracticeLevelIndex((prev) => prev + 1);
      setPracticeSelectedOption(null);
      setPracticeIsAnswered(false);
      setUnlockedHintTier(0);
    }
  };

  // Stage 5 Mastery Test Logic
  const currentTestQ = mission1MasteryQuestions[testQuestionIndex];

  const handleTestOptionSelect = (optionId: string) => {
    setTestSelectedOption(optionId);
  };

  const handleTestNextQuestion = () => {
    if (!testSelectedOption) return;

    const isCorrect = currentTestQ.options.find((o) => o.id === testSelectedOption)?.isCorrect || false;
    if (isCorrect) soundManager.playSuccessChime();
    else soundManager.playErrorBuzz();

    const updatedAnswers = { ...testAnswers, [currentTestQ.id]: isCorrect };
    setTestAnswers(updatedAnswers);

    if (testQuestionIndex < mission1MasteryQuestions.length - 1) {
      setTestQuestionIndex((prev) => prev + 1);
      setTestSelectedOption(null);
    } else {
      handleFinishMasteryTest(updatedAnswers);
    }
  };

  const handleFinishMasteryTest = (finalAnswers = testAnswers) => {
    setTestCompleted(true);
    setTimerActive(false);

    let correctCount = 0;
    Object.values(finalAnswers).forEach((isCorr) => {
      if (isCorr) correctCount++;
    });

    const passed = correctCount >= 4; // 80%+
    if (passed) {
      soundManager.playFanfare();
      fireConfetti();
      onCompleteMission(50, 'number_master');
    } else {
      soundManager.playSuccessChime();
      onCompleteMission(25);
    }
  };

  return (
    <div id="mission1-pedagogy-view" className="space-y-4 pb-10">
      {/* Top Breadcrumb & Stage Navigation Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          id="btn-back-missions"
          type="button"
          onClick={() => {
            soundManager.playClickSound();
            onBack();
          }}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs sm:text-sm border border-gray-300 transition-all min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.missions.backToMissions}</span>
        </button>

        <div className="flex items-center gap-1">
          <AudioSpeakerButton
            textKn="ಮಿಷನ್ 1: ಸಂಖ್ಯಾ ಜ್ಞಾನ ಮತ್ತು ಸ್ಥಾನಬೆಲೆ. ಹತ್ತರ ಕಟ್ಟುಗಳು ಮತ್ತು ಬಿಡಿ ಕಡ್ಡಿಗಳ ಮೂಲಕ ಗಣಿತ ಕಲಿಯಿರಿ."
            textEn="Mission 1: Number Basics and Place Value. Learn math through tens bundles and units."
            lang={language}
            size="sm"
            label={language === 'kn' ? 'ಮಿಷನ್ ಧ್ವನಿ' : 'Audio'}
          />
        </div>
      </div>

      {/* Mission Banner */}
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white shadow-md">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/20 text-white">
            Mission 01
          </span>
          <span className="text-xs text-emerald-100 font-semibold">
            {language === 'kn' ? 'ಮೂಲ ಸಂಖ್ಯಾ ಜ್ಞಾನ' : 'FLN Core Number Sense'}
          </span>
        </div>
        <h2 className="text-lg sm:text-2xl font-black">
          {language === 'kn' ? m1Text.kannadaTitle : m1Text.title}
        </h2>
        <p className="text-xs sm:text-sm text-emerald-100 font-medium mt-1">
          {m1Text.desc}
        </p>

        {/* 5 Stage Step Tabs */}
        <div className="grid grid-cols-5 gap-1 sm:gap-2 mt-4 pt-3 border-t border-white/20">
          {[
            { id: 1, labelEn: '1. Discover', labelKn: '೧. ಕಲಿಯಿರಿ' },
            { id: 2, labelEn: '2. See It', labelKn: '೨. ನೋಡಿ' },
            { id: 3, labelEn: '3. Try With Me', labelKn: '೩. ಪ್ರಯತ್ನಿಸಿ' },
            { id: 4, labelEn: '4. Practice', labelKn: '೪. ಅಭ್ಯಾಸ' },
            { id: 5, labelEn: '5. Mastery', labelKn: '೫. ಪರೀಕ್ಷೆ' },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                soundManager.playClickSound();
                setStage(s.id as any);
                if (s.id === 5 && !timerActive && !testCompleted) {
                  setTimerActive(true);
                }
              }}
              className={`py-2 px-1 rounded-xl text-center font-black text-[11px] sm:text-xs transition-all border ${
                stage === s.id
                  ? 'bg-white text-emerald-900 border-white shadow-sm scale-102'
                  : 'bg-white/10 text-emerald-100 hover:bg-white/20 border-white/20'
              }`}
            >
              <span>{language === 'kn' ? s.labelKn : s.labelEn}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* STAGE 1: DISCOVER (ಕಲಿಯಿರಿ) */}
      {/* ========================================================================= */}
      {stage === 1 && (
        <div id="stage1-discover" className="space-y-4">
          <div className="p-5 rounded-3xl bg-white border-2 border-emerald-100 shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-base sm:text-lg font-black text-gray-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-600" />
                <span>{m1Text.discover.title}</span>
              </h3>
              <AudioSpeakerButton
                textKn={
                  m1Text.discover.intro +
                  ' ' +
                  m1Text.discover.bundleExplanation +
                  ' ' +
                  m1Text.discover.exampleBody
                }
                textEn={
                  m1Text.discover.intro +
                  ' ' +
                  m1Text.discover.bundleExplanation +
                  ' ' +
                  m1Text.discover.exampleBody
                }
                lang={language}
                size="sm"
              />
            </div>

            <p className="text-xs sm:text-sm text-gray-600 font-medium mb-4">
              {m1Text.discover.intro}
            </p>

            {/* Visual Base-10 Bundling Model */}
            <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-center space-y-4">
              <div className="text-xs font-black text-amber-900 uppercase tracking-wider">
                {m1Text.discover.bundleExplanation}
              </div>

              {/* Visual 10-stick bundle demonstration */}
              <div className="flex flex-wrap items-center justify-center gap-6 py-2">
                {/* 1 Bundle of 10 */}
                <div className="flex flex-col items-center bg-white p-3 rounded-2xl border-2 border-amber-300 shadow-xs">
                  <div className="flex gap-0.5 bg-amber-100 px-3 py-2 rounded-xl border border-amber-400 relative">
                    <span className="absolute -top-2 bg-amber-600 text-white text-[10px] font-black px-1.5 rounded-full">
                      10
                    </span>
                    <span className="text-xl">🥢🥢🥢🥢🥢🥢🥢🥢🥢🥢</span>
                  </div>
                  <span className="text-xs font-extrabold text-amber-950 mt-2">
                    {language === 'kn' ? '೧ ಹತ್ತರ ಕಟ್ಟು (1 Ten = 10)' : '1 Bundle of 10 (Ten)'}
                  </span>
                </div>

                <span className="text-2xl font-black text-amber-600">+</span>

                {/* Loose units */}
                <div className="flex flex-col items-center bg-white p-3 rounded-2xl border-2 border-yellow-300 shadow-xs">
                  <div className="flex gap-1 bg-yellow-50 px-3 py-2 rounded-xl border border-yellow-300">
                    <span className="text-xl">📍📍📍📍</span>
                  </div>
                  <span className="text-xs font-extrabold text-yellow-950 mt-2">
                    {language === 'kn' ? '೪ ಬಿಡಿ ಕಡ್ಡಿಗಳು (4 Ones = 4)' : '4 Single Sticks (Ones)'}
                  </span>
                </div>

                <span className="text-2xl font-black text-emerald-600">=</span>

                {/* Result 24 */}
                <div className="flex flex-col items-center bg-emerald-100 p-3 rounded-2xl border-2 border-emerald-400 shadow-xs">
                  <span className="text-3xl font-black text-emerald-900">24</span>
                  <span className="text-xs font-bold text-emerald-800 mt-1">
                    {language === 'kn' ? 'ಇಪ್ಪತ್ತನಾಲ್ಕು (20 + 4)' : 'Twenty Four (20 + 4)'}
                  </span>
                </div>
              </div>

              {/* Interactive Inspector: Adjust Bundles & Sticks */}
              <div className="pt-3 border-t border-amber-200/80">
                <p className="text-xs font-bold text-gray-700 mb-2">
                  {language === 'kn'
                    ? 'ಕೆಳಗಿನ ಬಟನ್‌ಗಳಿಂದ ಕಟ್ಟುಗಳನ್ನು ಬದಲಾಯಿಸಿ ನೋಡಿ:'
                    : 'Try changing bundles and sticks to observe the number:'}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-gray-200">
                    <span className="text-xs font-bold">{language === 'kn' ? 'ಹತ್ತರ ಕಟ್ಟುಗಳು:' : 'Tens:'}</span>
                    <button
                      type="button"
                      onClick={() => setDiscoverBundleCount((p) => Math.max(0, p - 1))}
                      className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 font-bold"
                    >
                      -
                    </button>
                    <span className="font-extrabold text-sm">{discoverBundleCount}</span>
                    <button
                      type="button"
                      onClick={() => setDiscoverBundleCount((p) => Math.min(9, p + 1))}
                      className="w-7 h-7 rounded-lg bg-amber-200 hover:bg-amber-300 font-bold"
                    >
                      +
                    </button>
                  </div>

                  <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-gray-200">
                    <span className="text-xs font-bold">{language === 'kn' ? 'ಬಿಡಿಗಳು:' : 'Ones:'}</span>
                    <button
                      type="button"
                      onClick={() => setDiscoverStickCount((p) => Math.max(0, p - 1))}
                      className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 font-bold"
                    >
                      -
                    </button>
                    <span className="font-extrabold text-sm">{discoverStickCount}</span>
                    <button
                      type="button"
                      onClick={() => setDiscoverStickCount((p) => Math.min(9, p + 1))}
                      className="w-7 h-7 rounded-lg bg-yellow-200 hover:bg-yellow-300 font-bold"
                    >
                      +
                    </button>
                  </div>

                  <div className="px-3 py-1.5 rounded-xl bg-amber-500 text-white font-black text-sm">
                    = {discoverBundleCount * 10 + discoverStickCount}
                  </div>
                </div>
              </div>
            </div>

            {/* Next Stage Button */}
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  soundManager.playClickSound();
                  setStage(2);
                }}
                className="py-3 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md shadow-emerald-600/25 flex items-center gap-2 transition-all active:scale-95 min-h-[48px]"
              >
                <span>{m1Text.discover.nextStage}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 2: SEE IT (ನೋಡಿ ತಿಳಿಯಿರಿ - Live Interactive Block Counter) */}
      {/* ========================================================================= */}
      {stage === 2 && (
        <div id="stage2-seeit" className="space-y-4">
          <div className="p-5 rounded-3xl bg-white border-2 border-emerald-100 shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="text-base sm:text-lg font-black text-gray-900 flex items-center gap-2">
                <Eye className="w-5 h-5 text-emerald-600" />
                <span>{m1Text.seeIt.title}</span>
              </h3>
              <AudioSpeakerButton
                textKn={m1Text.seeIt.instructions}
                textEn={m1Text.seeIt.instructions}
                lang={language}
                size="sm"
              />
            </div>
            <p className="text-xs sm:text-sm text-gray-600 font-medium mb-4">
              {m1Text.seeIt.instructions}
            </p>

            {/* Big Active Display */}
            <div className="p-4 sm:p-6 rounded-3xl bg-gradient-to-br from-gray-900 to-indigo-950 text-white text-center shadow-lg space-y-4">
              <div>
                <span className="text-[11px] uppercase tracking-wider font-bold text-amber-400">
                  {m1Text.seeIt.currentNumber}
                </span>
                <div className="text-5xl sm:text-6xl font-black text-white tracking-tight mt-1">
                  {totalLiveNumber}
                </div>
              </div>

              {/* Dynamic Mathematical Expansion Formula */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/20 max-w-lg mx-auto">
                <div className="text-[11px] font-bold text-amber-200 mb-1">
                  {m1Text.seeIt.expandedForm}
                </div>
                <div className="text-base sm:text-lg font-mono font-bold text-white flex items-center justify-center flex-wrap gap-1">
                  <span>{totalLiveNumber}</span>
                  <span>=</span>
                  <span className="text-sky-300">({hundreds} × 100)</span>
                  <span>+</span>
                  <span className="text-amber-300">({tens} × 10)</span>
                  <span>+</span>
                  <span className="text-yellow-300">({ones} × 1)</span>
                </div>
                <div className="text-sm font-mono text-emerald-300 mt-0.5">
                  = {hundreds * 100} + {tens * 10} + {ones}
                </div>
              </div>

              {/* Visual Boxes Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {/* Hundreds Box */}
                <div className="bg-white/10 rounded-2xl p-3 border border-sky-400/40 flex flex-col items-center">
                  <span className="text-xs font-bold text-sky-200 mb-1">{m1Text.seeIt.hundreds}</span>
                  <div className="flex flex-wrap justify-center gap-1 min-h-[40px] items-center">
                    {hundreds === 0 ? (
                      <span className="text-xs text-gray-400 font-medium">0 Boxes</span>
                    ) : (
                      Array.from({ length: Math.min(hundreds, 9) }).map((_, i) => (
                        <span key={i} className="text-2xl" title="100 Block">
                          📦
                        </span>
                      ))
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => setHundreds((p) => Math.max(0, p - 1))}
                      className="w-8 h-8 rounded-lg bg-sky-900/80 hover:bg-sky-800 text-white font-bold"
                    >
                      -100
                    </button>
                    <span className="font-extrabold text-sm text-sky-200">{hundreds}</span>
                    <button
                      type="button"
                      onClick={() => setHundreds((p) => Math.min(9, p + 1))}
                      className="w-8 h-8 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-bold"
                    >
                      +100
                    </button>
                  </div>
                </div>

                {/* Tens Box */}
                <div className="bg-white/10 rounded-2xl p-3 border border-amber-400/40 flex flex-col items-center">
                  <span className="text-xs font-bold text-amber-200 mb-1">{m1Text.seeIt.tens}</span>
                  <div className="flex flex-wrap justify-center gap-1 min-h-[40px] items-center">
                    {tens === 0 ? (
                      <span className="text-xs text-gray-400 font-medium">0 Bundles</span>
                    ) : (
                      Array.from({ length: Math.min(tens, 9) }).map((_, i) => (
                        <span key={i} className="text-xl" title="10 Bundle">
                          🥢
                        </span>
                      ))
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => setTens((p) => Math.max(0, p - 1))}
                      className="w-8 h-8 rounded-lg bg-amber-950/80 hover:bg-amber-900 text-white font-bold"
                    >
                      -10
                    </button>
                    <span className="font-extrabold text-sm text-amber-200">{tens}</span>
                    <button
                      type="button"
                      onClick={() => setTens((p) => Math.min(9, p + 1))}
                      className="w-8 h-8 rounded-lg bg-amber-500 hover:bg-amber-400 text-white font-bold"
                    >
                      +10
                    </button>
                  </div>
                </div>

                {/* Ones Box */}
                <div className="bg-white/10 rounded-2xl p-3 border border-yellow-400/40 flex flex-col items-center">
                  <span className="text-xs font-bold text-yellow-200 mb-1">{m1Text.seeIt.ones}</span>
                  <div className="flex flex-wrap justify-center gap-1 min-h-[40px] items-center">
                    {ones === 0 ? (
                      <span className="text-xs text-gray-400 font-medium">0 Sticks</span>
                    ) : (
                      Array.from({ length: Math.min(ones, 9) }).map((_, i) => (
                        <span key={i} className="text-xl" title="1 Stick">
                          📍
                        </span>
                      ))
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => setOnes((p) => Math.max(0, p - 1))}
                      className="w-8 h-8 rounded-lg bg-yellow-950/80 hover:bg-yellow-900 text-white font-bold"
                    >
                      -1
                    </button>
                    <span className="font-extrabold text-sm text-yellow-200">{ones}</span>
                    <button
                      type="button"
                      onClick={() => setOnes((p) => Math.min(9, p + 1))}
                      className="w-8 h-8 rounded-lg bg-yellow-500 hover:bg-yellow-400 text-white font-bold"
                    >
                      +1
                    </button>
                  </div>
                </div>
              </div>

              {/* Custom Number Input */}
              <div className="flex items-center justify-center gap-2 pt-2">
                <input
                  type="number"
                  min="0"
                  max="999"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="e.g. 73"
                  className="w-28 px-3 py-2 rounded-xl bg-white/20 border border-white/30 text-white placeholder-gray-400 font-mono font-bold text-center text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <button
                  type="button"
                  onClick={handleBuildCustomNumber}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-gray-950 font-extrabold text-xs shadow-md transition-all active:scale-95"
                >
                  {m1Text.seeIt.buildNumberBtn}
                </button>
              </div>
            </div>

            {/* Next Stage Button */}
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  soundManager.playClickSound();
                  setStage(3);
                }}
                className="py-3 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md shadow-emerald-600/25 flex items-center gap-2 transition-all active:scale-95 min-h-[48px]"
              >
                <span>{m1Text.seeIt.nextStage}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 3: TRY WITH ME (ನನ್ನೊಂದಿಗೆ ಪ್ರಯತ್ನಿಸಿ - Guided Scaffolded Coach) */}
      {/* ========================================================================= */}
      {stage === 3 && (
        <div id="stage3-trywithme" className="space-y-4">
          <div className="p-5 rounded-3xl bg-white border-2 border-emerald-100 shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="text-base sm:text-lg font-black text-gray-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-600" />
                <span>{m1Text.tryWithMe.title}</span>
              </h3>
              <AudioSpeakerButton
                textKn={
                  m1Text.tryWithMe.intro +
                  ' ' +
                  (language === 'kn'
                    ? stepChallenges[stepIndex].titleKn
                    : stepChallenges[stepIndex].titleEn)
                }
                textEn={
                  m1Text.tryWithMe.intro +
                  ' ' +
                  (language === 'kn'
                    ? stepChallenges[stepIndex].titleKn
                    : stepChallenges[stepIndex].titleEn)
                }
                lang={language}
                size="sm"
              />
            </div>
            <p className="text-xs sm:text-sm text-gray-600 font-medium mb-4">
              {m1Text.tryWithMe.intro}
            </p>

            {/* Target Card */}
            <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 text-center mb-4">
              <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider">
                {m1Text.tryWithMe.targetNumber}
              </span>
              <div className="text-4xl font-black text-indigo-950 mt-0.5">36</div>
              <div className="flex items-center justify-center gap-1.5 mt-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-indigo-200 text-indigo-900">
                  Step {stepIndex + 1} of {stepChallenges.length}
                </span>
              </div>
            </div>

            {/* Step Question */}
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
              <h4 className="font-extrabold text-sm sm:text-base text-gray-900 mb-3">
                {language === 'kn'
                  ? stepChallenges[stepIndex].titleKn
                  : stepChallenges[stepIndex].titleEn}
              </h4>

              <div className="grid grid-cols-2 gap-2.5">
                {stepChallenges[stepIndex].options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleStepSubmit(opt.id, opt.isCorrect)}
                    className={`p-3.5 rounded-xl border-2 font-black text-sm sm:text-base transition-all min-h-[48px] ${
                      stepSelected === opt.id
                        ? opt.isCorrect
                          ? 'bg-emerald-500 border-emerald-600 text-white'
                          : 'bg-rose-500 border-rose-600 text-white'
                        : 'bg-white hover:bg-amber-100 border-amber-200 text-gray-900'
                    }`}
                  >
                    {opt.val}
                  </button>
                ))}
              </div>

              {stepFeedback && (
                <div
                  className={`mt-3 p-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 ${
                    stepSuccess
                      ? 'bg-emerald-100 text-emerald-950 border border-emerald-300'
                      : 'bg-rose-100 text-rose-950 border border-rose-300'
                  }`}
                >
                  {stepSuccess ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  )}
                  <span>{stepFeedback}</span>
                </div>
              )}
            </div>

            {/* Step Controls */}
            <div className="mt-5 flex justify-between items-center">
              <span className="text-xs text-gray-500 font-medium">
                {stepIndex === stepChallenges.length - 1 && stepSuccess
                  ? m1Text.tryWithMe.allStepsCompleted
                  : ''}
              </span>

              {stepIndex < stepChallenges.length - 1 ? (
                <button
                  type="button"
                  disabled={!stepSuccess}
                  onClick={handleNextStep}
                  className={`py-3 px-5 rounded-2xl font-black text-sm shadow-md transition-all flex items-center gap-2 min-h-[48px] ${
                    stepSuccess
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/25 active:scale-95 cursor-pointer'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <span>{language === 'kn' ? 'ಮುಂದಿನ ಹಂತ' : 'Next Step'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!stepSuccess}
                  onClick={() => {
                    soundManager.playClickSound();
                    setStage(4);
                  }}
                  className={`py-3 px-6 rounded-2xl font-black text-sm shadow-md transition-all flex items-center gap-2 min-h-[48px] ${
                    stepSuccess
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/25 active:scale-95 cursor-pointer'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <span>{m1Text.tryWithMe.nextStage}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 4: PRACTICE (ಅಭ್ಯಾಸ - 5 Levels + 3-Tier Progressive Hint System) */}
      {/* ========================================================================= */}
      {stage === 4 && (
        <div id="stage4-practice" className="space-y-4">
          <div className="p-5 rounded-3xl bg-white border-2 border-emerald-100 shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 font-black text-sm flex items-center justify-center">
                  L{currentPracticeQ.level}
                </span>
                <h3 className="text-base sm:text-lg font-black text-gray-900">
                  {language === 'kn'
                    ? currentPracticeQ.levelTitleKn
                    : currentPracticeQ.levelTitleEn}
                </h3>
              </div>

              <AudioSpeakerButton
                textKn={currentPracticeQ.speechKn}
                textEn={currentPracticeQ.speechEn}
                lang={language}
                size="sm"
              />
            </div>

            {/* Level Stepper Bar */}
            <div className="flex items-center gap-1.5 my-3">
              {mission1PracticeQuestions.map((_, idx) => (
                <div
                  key={idx}
                  className={`flex-1 h-2 rounded-full transition-all ${
                    idx < practiceLevelIndex
                      ? 'bg-emerald-500'
                      : idx === practiceLevelIndex
                      ? 'bg-amber-500'
                      : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>

            {/* Question Text */}
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 my-3">
              <p className="text-sm sm:text-base font-bold text-gray-900 leading-snug">
                {language === 'kn'
                  ? currentPracticeQ.questionKn
                  : currentPracticeQ.questionEn}
              </p>
            </div>

            {/* Practice Options */}
            <div className="space-y-2.5">
              {currentPracticeQ.options.map((opt) => {
                const isSelected = practiceSelectedOption === opt.id;
                let btnStyle = 'border-gray-200 hover:border-amber-400 bg-gray-50 text-gray-900';

                if (practiceIsAnswered) {
                  if (opt.isCorrect) {
                    btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-400';
                  } else if (isSelected && !opt.isCorrect) {
                    btnStyle = 'border-rose-500 bg-rose-50 text-rose-950 ring-2 ring-rose-400';
                  } else {
                    btnStyle = 'border-gray-200 opacity-50 bg-gray-50';
                  }
                } else if (isSelected) {
                  btnStyle = 'border-amber-500 bg-amber-50 text-amber-950 ring-2 ring-amber-400';
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={practiceIsAnswered}
                    onClick={() => setPracticeSelectedOption(opt.id)}
                    className={`w-full p-3.5 rounded-2xl border-2 font-bold text-sm text-left transition-all flex items-center justify-between gap-3 min-h-[48px] ${btnStyle}`}
                  >
                    <span>{language === 'kn' ? opt.textKn : opt.textEn}</span>
                    {practiceIsAnswered && opt.isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* 3-Tier Progressive Hint Accordion */}
            <div className="mt-4 pt-3 border-t border-gray-100 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-gray-700 flex items-center gap-1">
                  <HelpCircle className="w-4 h-4 text-amber-600" />
                  <span>{m1Text.practice.hintButton}</span>
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClickSound();
                      setUnlockedHintTier(1);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${
                      unlockedHintTier >= 1
                        ? 'bg-amber-500 text-white border-amber-600'
                        : 'bg-gray-100 text-gray-700 hover:bg-amber-100'
                    }`}
                  >
                    {language === 'kn' ? 'ಸುಳಿವು 1' : 'Hint 1'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClickSound();
                      setUnlockedHintTier(2);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${
                      unlockedHintTier >= 2
                        ? 'bg-amber-600 text-white border-amber-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-amber-100'
                    }`}
                  >
                    {language === 'kn' ? 'ಸುಳಿವು 2' : 'Hint 2'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClickSound();
                      setUnlockedHintTier(3);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${
                      unlockedHintTier >= 3
                        ? 'bg-amber-700 text-white border-amber-800'
                        : 'bg-gray-100 text-gray-700 hover:bg-amber-100'
                    }`}
                  >
                    {language === 'kn' ? 'ಸುಳಿವು 3 (ಪೂರ್ಣ)' : 'Hint 3 (Full)'}
                  </button>
                </div>
              </div>

              {/* Render Unlocked Hints */}
              {unlockedHintTier >= 1 && (
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-medium text-amber-950">
                  <span className="font-bold">{m1Text.practice.hintTier1}: </span>
                  {language === 'kn' ? currentPracticeQ.hint1Kn : currentPracticeQ.hint1En}
                </div>
              )}
              {unlockedHintTier >= 2 && (
                <div className="p-2.5 rounded-xl bg-orange-50 border border-orange-200 text-xs font-medium text-orange-950">
                  <span className="font-bold">{m1Text.practice.hintTier2}: </span>
                  {language === 'kn' ? currentPracticeQ.hint2Kn : currentPracticeQ.hint2En}
                </div>
              )}
              {unlockedHintTier >= 3 && (
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-300 text-xs font-medium text-emerald-950">
                  <span className="font-bold">{m1Text.practice.hintTier3}: </span>
                  {language === 'kn' ? currentPracticeQ.hint3Kn : currentPracticeQ.hint3En}
                </div>
              )}
            </div>

            {/* Answer Feedback & Solution (shown when submitted) */}
            {practiceIsAnswered && (
              <div
                className={`mt-4 p-4 rounded-2xl border-2 space-y-2 animate-fade-in ${
                  currentPracticeQ.options.find((o) => o.id === practiceSelectedOption)?.isCorrect
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-rose-50 border-rose-300 text-rose-950'
                }`}
              >
                <div className="flex items-center gap-2">
                  {currentPracticeQ.options.find((o) => o.id === practiceSelectedOption)?.isCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span className="font-black text-sm">
                        {language === 'kn' ? 'ಸರಿಯಾದ ಉತ್ತರ! 🎉' : 'Correct Answer! 🎉'}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                      <span className="font-black text-sm">
                        {language === 'kn' ? 'ತಪ್ಪಾಗಿದೆ! ಪರಿಹಾರವನ್ನು ಗಮನಿಸಿ:' : 'Incorrect! See the solution below:'}
                      </span>
                    </>
                  )}
                </div>

                {!currentPracticeQ.options.find((o) => o.id === practiceSelectedOption)?.isCorrect && (
                  <div className="p-3 rounded-xl bg-white border border-rose-200 text-rose-950 text-xs sm:text-sm font-medium">
                    <p className="font-bold text-emerald-700 mb-1">
                      {language === 'kn' ? 'ಸರಿಯಾದ ಉತ್ತರ:' : 'Correct Answer:'}{' '}
                      <span className="text-gray-900 font-extrabold">
                        {language === 'kn'
                          ? currentPracticeQ.options.find((o) => o.isCorrect)?.textKn
                          : currentPracticeQ.options.find((o) => o.isCorrect)?.textEn}
                      </span>
                    </p>
                    <p className="text-gray-700">
                      <span className="font-bold text-gray-900">{language === 'kn' ? 'ವಿವರಣೆ: ' : 'Solution: '}</span>
                      {language === 'kn' ? currentPracticeQ.hint3Kn : currentPracticeQ.hint3En}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Check / Next Controls */}
            <div className="mt-5 flex justify-end">
              {!practiceIsAnswered ? (
                <button
                  type="button"
                  disabled={!practiceSelectedOption}
                  onClick={handleCheckPracticeAnswer}
                  className={`py-3 px-6 rounded-2xl font-black text-sm shadow-md transition-all min-h-[48px] ${
                    practiceSelectedOption
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/25 active:scale-95 cursor-pointer'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {m1Text.practice.checkAnswer}
                </button>
              ) : practiceLevelIndex < mission1PracticeQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={handleNextPracticeLevel}
                  className="py-3 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md shadow-emerald-600/25 active:scale-95 transition-all min-h-[48px] flex items-center gap-2"
                >
                  <span>{m1Text.practice.nextProblem}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClickSound();
                    setStage(5);
                    setTimerActive(true);
                  }}
                  className="py-3 px-6 rounded-2xl bg-amber-500 hover:bg-amber-600 text-gray-950 font-black text-sm shadow-md shadow-amber-500/25 active:scale-95 transition-all min-h-[48px] flex items-center gap-2"
                >
                  <span>{m1Text.practice.nextStage}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 5: MASTERY TEST (ಸಾಮರ್ಥ್ಯ ಪರೀಕ್ಷೆ - 5 Questions + Badge Award) */}
      {/* ========================================================================= */}
      {stage === 5 && (
        <div id="stage5-mastery" className="space-y-4">
          {!testCompleted ? (
            <div className="p-5 rounded-3xl bg-white border-2 border-emerald-100 shadow-xs">
              {/* Header with Timer */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-emerald-700">
                    Mastery Challenge
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-gray-900">
                    Q{testQuestionIndex + 1} of {mission1MasteryQuestions.length}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-100 text-amber-900 font-mono font-black text-xs border border-amber-200">
                    <Clock className="w-3.5 h-3.5" />
                    <span>
                      {Math.floor(timerSeconds / 60)}:
                      {(timerSeconds % 60).toString().padStart(2, '0')}
                    </span>
                  </div>

                  <AudioSpeakerButton
                    textKn={currentTestQ.speechKn}
                    textEn={currentTestQ.speechEn}
                    lang={language}
                    size="sm"
                  />
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4 overflow-hidden">
                <div
                  className="bg-emerald-500 h-2 rounded-full transition-all"
                  style={{
                    width: `${((testQuestionIndex + 1) / mission1MasteryQuestions.length) * 100}%`,
                  }}
                />
              </div>

              {/* Question */}
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 mb-4">
                <h4 className="font-extrabold text-sm sm:text-base text-gray-900">
                  {language === 'kn' ? currentTestQ.questionKn : currentTestQ.questionEn}
                </h4>
              </div>

              {/* Options */}
              <div className="space-y-2.5">
                {currentTestQ.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleTestOptionSelect(opt.id)}
                    className={`w-full p-3.5 rounded-2xl border-2 font-bold text-sm text-left transition-all min-h-[48px] ${
                      testSelectedOption === opt.id
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-400'
                        : 'border-gray-200 hover:border-emerald-400 bg-gray-50'
                    }`}
                  >
                    <span>{language === 'kn' ? opt.textKn : opt.textEn}</span>
                  </button>
                ))}
              </div>

              {/* Next/Finish Button */}
              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  disabled={!testSelectedOption}
                  onClick={handleTestNextQuestion}
                  className={`py-3 px-6 rounded-2xl font-black text-sm shadow-md transition-all flex items-center gap-2 min-h-[48px] ${
                    testSelectedOption
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/25 active:scale-95 cursor-pointer'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <span>
                    {testQuestionIndex < mission1MasteryQuestions.length - 1
                      ? language === 'kn'
                        ? 'ಮುಂದಿನ ಪ್ರಶ್ನೆ'
                        : 'Next Question'
                      : m1Text.masteryTest.submitTest}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* Mastery Test Results View */
            <div className="p-6 rounded-3xl bg-white border-2 border-emerald-300 shadow-md text-center space-y-4">
              <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 to-yellow-500 text-white flex items-center justify-center text-4xl shadow-lg shadow-amber-500/25">
                👑
              </div>

              <div>
                <span className="text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
                  Mission 01 Completed
                </span>
                <h3 className="text-2xl font-black text-gray-900 mt-2">
                  {m1Text.masteryTest.congrats}: {Object.values(testAnswers).filter(Boolean).length} / 5!
                </h3>
                <p className="text-sm text-gray-600 font-medium max-w-sm mx-auto mt-1">
                  {Object.values(testAnswers).filter(Boolean).length >= 4
                    ? m1Text.masteryTest.passedText
                    : m1Text.masteryTest.tryAgainText}
                </p>
              </div>

              {/* Awarded Badge Display */}
              {Object.values(testAnswers).filter(Boolean).length >= 4 && (
                <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 inline-flex items-center gap-3 text-left max-w-md mx-auto">
                  <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center text-2xl shrink-0">
                    <Crown className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-amber-950">
                      {language === 'kn' ? 'ಸಂಖ್ಯಾ ವೀರ (Number Master)' : 'Number Master Badge'}
                    </h4>
                    <p className="text-xs text-amber-800 font-medium">
                      {language === 'kn'
                        ? 'ಸ್ಥಾನಬೆಲೆ ಮತ್ತು ಮೂಲ ಸಂಖ್ಯಾ ಜ್ಞಾನದಲ್ಲಿ ಪರಿಣತಿ ಗಳಿಸಿದ್ದೀರಿ! (+50 ⭐️)'
                        : 'Mastered place value, tens bundles, and numbers! (+50 ⭐️)'}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClickSound();
                    onBack();
                  }}
                  className="py-3 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md shadow-emerald-600/25 active:scale-95 transition-all min-h-[48px]"
                >
                  {m1Text.masteryTest.backToMissions}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClickSound();
                    setTestQuestionIndex(0);
                    setTestSelectedOption(null);
                    setTestAnswers({});
                    setTestCompleted(false);
                    setTimerSeconds(120);
                    setTimerActive(true);
                  }}
                  className="py-3 px-6 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-sm border border-gray-300 active:scale-95 transition-all min-h-[48px] flex items-center justify-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{m1Text.masteryTest.retryTest}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
