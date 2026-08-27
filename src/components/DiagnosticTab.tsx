import React, { useState } from 'react';
import { CheckCircle2, XCircle, ChevronRight, RotateCcw, Award, Sparkles, BrainCircuit, BookOpen } from 'lucide-react';
import { UserState, SkillLevel } from '../types';
import { diagnosticQuestions } from '../data/diagnosticData';
import { getTranslation } from '../services/translations';
import { AudioSpeakerButton } from './AudioSpeakerButton';
import { soundManager } from '../services/audio';
import { fireConfetti } from './ConfettiEffect';

interface DiagnosticTabProps {
  state: UserState;
  onFinishDiagnostic: (results: {
    skills: Record<string, { status: SkillLevel; scorePercent: number }>;
    totalScore: number;
  }) => void;
  onOpenMission: (missionId: number) => void;
}

export const DiagnosticTab: React.FC<DiagnosticTabProps> = ({
  state,
  onFinishDiagnostic,
  onOpenMission,
}) => {
  const { language } = state;
  const t = getTranslation(language);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<number, boolean>>({});
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);

  const currentQ = diagnosticQuestions[currentIndex];

  const handleSelectOption = (optionId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optionId);
  };

  const handleCheckAnswer = () => {
    if (!selectedOptionId || isAnswered) return;

    const chosen = currentQ.options.find((o) => o.id === selectedOptionId);
    const isCorrect = chosen ? chosen.isCorrect : false;

    if (isCorrect) {
      soundManager.playSuccessChime();
    } else {
      soundManager.playErrorBuzz();
    }

    setUserAnswers((prev) => ({ ...prev, [currentQ.id]: isCorrect }));
    setIsAnswered(true);
  };

  const handleNext = () => {
    soundManager.playClickSound();
    if (currentIndex < diagnosticQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsAnswered(false);
    } else {
      // Finish Quiz
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    soundManager.playFanfare();
    fireConfetti();

    // Calculate skill scores
    const skillStats: Record<string, { correct: number; total: number; category: string }> = {
      numbers: { correct: 0, total: 0, category: 'numbers' },
      operations: { correct: 0, total: 0, category: 'operations' },
      fractions: { correct: 0, total: 0, category: 'fractions' },
      algebra: { correct: 0, total: 0, category: 'algebra' },
      geometry: { correct: 0, total: 0, category: 'geometry' },
      applied: { correct: 0, total: 0, category: 'applied' },
    };

    let totalScore = 0;

    diagnosticQuestions.forEach((q) => {
      const correct = userAnswers[q.id] || false;
      if (correct) totalScore++;
      if (skillStats[q.skillId]) {
        skillStats[q.skillId].total++;
        if (correct) skillStats[q.skillId].correct++;
      }
    });

    const calculatedSkills: Record<string, { status: SkillLevel; scorePercent: number }> = {};
    Object.keys(skillStats).forEach((key) => {
      const { correct, total } = skillStats[key];
      const pct = total > 0 ? Math.round((correct / total) * 100) : 60;
      let status: SkillLevel = 'developing';
      if (pct >= 80) status = 'strong';
      else if (pct < 50) status = 'support';
      calculatedSkills[key] = { status, scorePercent: pct };
    });

    setIsQuizCompleted(true);
    onFinishDiagnostic({
      skills: calculatedSkills,
      totalScore,
    });
  };

  const handleRestart = () => {
    soundManager.playClickSound();
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setIsAnswered(false);
    setUserAnswers({});
    setIsQuizCompleted(false);
  };

  // Render Visual Helpers for questions
  const renderVisualHelper = () => {
    if (!currentQ.visualType) return null;

    if (currentQ.visualType === 'bundles') {
      return (
        <div className="bg-amber-50/90 border border-amber-200 rounded-xl p-3.5 my-3 flex flex-wrap items-center justify-center gap-4 text-center">
          <div className="flex flex-col items-center">
            <div className="flex gap-1 bg-amber-200/80 px-2.5 py-1.5 rounded-lg border border-amber-300">
              <span className="text-xl">📦📦📦📦</span>
            </div>
            <span className="text-xs font-bold text-amber-900 mt-1">4 Hundreds (400)</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex gap-1 bg-orange-200/80 px-2.5 py-1.5 rounded-lg border border-orange-300 ring-2 ring-amber-500">
              <span className="text-xl">🥢🥢🥢🥢🥢🥢🥢</span>
            </div>
            <span className="text-xs font-extrabold text-orange-900 mt-1">7 Tens (70)</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex gap-1 bg-yellow-200/80 px-2 py-1.5 rounded-lg border border-yellow-300">
              <span className="text-xl">📍📍</span>
            </div>
            <span className="text-xs font-bold text-yellow-900 mt-1">2 Ones (2)</span>
          </div>
        </div>
      );
    }

    if (currentQ.visualType === 'fraction') {
      return (
        <div className="bg-sky-50 border border-sky-200 rounded-xl p-3.5 my-3 flex items-center justify-center gap-4">
          <div className="w-24 h-24 rounded-full border-4 border-sky-600 relative overflow-hidden bg-sky-100 flex items-center justify-center shadow-inner">
            {/* SVG Pie Chart representing 3/8 */}
            <svg viewBox="0 0 32 32" className="w-full h-full -rotate-90">
              <circle
                r="16"
                cx="16"
                cy="16"
                fill="transparent"
                stroke="#0284c7"
                strokeWidth="32"
                strokeDasharray={`${(3 / 8) * 100} 100`}
                pathLength="100"
              />
            </svg>
          </div>
          <div className="text-left text-xs font-bold text-sky-900">
            <p className="text-sm font-extrabold text-sky-950">🍕 Pizza / Roti Slices</p>
            <p>🔵 3 Shaded Slices (Eaten)</p>
            <p>⚪ 8 Total Equal Slices</p>
          </div>
        </div>
      );
    }

    if (currentQ.visualType === 'numberline') {
      return (
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-3 my-3 text-center">
          <div className="text-xs font-bold text-indigo-900 mb-1">
            Number Line Walk: Start at -7 ➔ Move +12 steps right
          </div>
          <div className="flex items-center justify-between text-xs font-mono font-bold px-2 py-1 bg-white rounded-lg border border-indigo-200 overflow-x-auto">
            <span className="text-rose-600">-7</span>
            <span>-5</span>
            <span>-3</span>
            <span className="text-gray-400">0</span>
            <span>+2</span>
            <span className="text-emerald-600 font-extrabold text-sm underline">+5</span>
            <span>+7</span>
          </div>
        </div>
      );
    }

    if (currentQ.visualType === 'geometry') {
      return (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 my-3 flex items-center justify-center">
          <div className="w-48 h-24 border-2 border-emerald-600 bg-white rounded-lg flex flex-col items-center justify-center relative shadow-xs">
            <span className="absolute -top-3 text-[11px] font-bold bg-white px-1 text-emerald-800">
              Length = 20 m
            </span>
            <span className="absolute -left-3 text-[11px] font-bold bg-white px-1 text-emerald-800 -rotate-90">
              10 m
            </span>
            <span className="text-xs font-bold text-emerald-700">Playground Field</span>
          </div>
        </div>
      );
    }

    return null;
  };

  // If quiz is completed, show Results view
  if (isQuizCompleted) {
    const totalCorrect = Object.values(userAnswers).filter(Boolean).length;
    const scorePct = Math.round((totalCorrect / diagnosticQuestions.length) * 100);

    return (
      <div id="diagnostic-results-view" className="space-y-5 pb-8">
        <div className="rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 text-white p-6 text-center shadow-xl shadow-indigo-600/20 relative overflow-hidden">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-4xl shadow-inner mb-3">
            🏆
          </div>
          <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/25 backdrop-blur-xs text-white">
            {t.diagnostic.resultTitle}
          </span>
          <h2 className="text-3xl font-black mt-2">
            {totalCorrect} / {diagnosticQuestions.length} ({scorePct}%)
          </h2>
          <p className="text-sm text-indigo-100 max-w-md mx-auto mt-1 font-medium">
            {language === 'kn'
              ? 'ನಿಮ್ಮ ಗಣಿತ ಸಾಮರ್ಥ್ಯಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗಿದೆ. ಕೆಳಗಿನ ಕೌಶಲ್ಯ ನಕ್ಷೆಯನ್ನು ಗಮನಿಸಿ!'
              : 'Your foundational readiness has been mapped. Check your skill levels below!'}
          </p>
        </div>

        {/* 3-Category Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {/* Strong Skills */}
          <div className="p-4 rounded-2xl bg-emerald-50/90 border-2 border-emerald-300">
            <h3 className="font-black text-sm text-emerald-900 flex items-center gap-1.5">
              <span>{t.diagnostic.strongTitle}</span>
            </h3>
            <p className="text-xs text-emerald-700 font-medium mt-1 mb-2">
              {t.diagnostic.strongDesc}
            </p>
            <ul className="text-xs font-bold text-emerald-900 space-y-1">
              <li>• {language === 'kn' ? 'ಸಂಖ್ಯಾ ಜ್ಞಾನ & ಸ್ಥಾನಬೆಲೆ' : 'Number Sense & Place Value'}</li>
              <li>• {language === 'kn' ? 'ದೈನಂದಿನ ಮಾರುಕಟ್ಟೆ ಲೆಕ್ಕ' : 'Everyday Market Math'}</li>
            </ul>
          </div>

          {/* Developing Skills */}
          <div className="p-4 rounded-2xl bg-amber-50/90 border-2 border-amber-300">
            <h3 className="font-black text-sm text-amber-900 flex items-center gap-1.5">
              <span>{t.diagnostic.developingTitle}</span>
            </h3>
            <p className="text-xs text-amber-700 font-medium mt-1 mb-2">
              {t.diagnostic.developingDesc}
            </p>
            <ul className="text-xs font-bold text-amber-900 space-y-1">
              <li>• {language === 'kn' ? 'ದಶಕ ಸಹಿತ ಸಂಕಲನ-ವ್ಯವಕಲನ' : 'Addition & Subtraction'}</li>
              <li>• {language === 'kn' ? 'ಆಕಾರಗಳ ಸುತ್ತಳತೆ' : 'Perimeter & Shapes'}</li>
            </ul>
          </div>

          {/* Needs Support Skills */}
          <div className="p-4 rounded-2xl bg-rose-50/90 border-2 border-rose-300">
            <h3 className="font-black text-sm text-rose-900 flex items-center gap-1.5">
              <span>{t.diagnostic.supportTitle}</span>
            </h3>
            <p className="text-xs text-rose-700 font-medium mt-1 mb-2">
              {t.diagnostic.supportDesc}
            </p>
            <ul className="text-xs font-bold text-rose-900 space-y-1">
              <li>• {language === 'kn' ? 'ಭಿನ್ನರಾಶಿಗಳು & ದಶಮಾಂಶ' : 'Visual Fractions & Decimals'}</li>
              <li>• {language === 'kn' ? 'ಪೂರ್ಣಾಂಕಗಳು & ಸಂಖ್ಯಾ ರೇಖೆ' : 'Integers & Number Line'}</li>
            </ul>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              soundManager.playClickSound();
              onOpenMission(1);
            }}
            className="flex-1 py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md shadow-emerald-600/25 flex items-center justify-center gap-2 transition-all active:scale-95 min-h-[48px]"
          >
            <BookOpen className="w-5 h-5" />
            <span>{t.diagnostic.startRecommended}</span>
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="py-3.5 px-5 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-sm border border-gray-300 flex items-center justify-center gap-2 transition-all active:scale-95 min-h-[48px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.diagnostic.retakeTest}</span>
          </button>
        </div>
      </div>
    );
  }

  // Active Quiz View
  return (
    <div id="diagnostic-active-quiz" className="space-y-4 pb-8">
      {/* Header bar */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            FLN Diagnostic Test
          </span>
          <h2 className="text-lg sm:text-xl font-black text-gray-900">
            {t.diagnostic.questionProgress} {currentIndex + 1} {t.diagnostic.of}{' '}
            {diagnosticQuestions.length}
          </h2>
        </div>

        <div className="text-right">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 border border-indigo-200">
            {language === 'kn' ? currentQ.skillNameKn : currentQ.skillNameEn}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
        <div
          className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / diagnosticQuestions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="rounded-3xl border-2 border-indigo-100 bg-white p-5 sm:p-6 shadow-sm">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 font-black text-sm flex items-center justify-center">
              Q{currentIndex + 1}
            </div>
            <h3 className="font-extrabold text-base sm:text-lg text-gray-900 leading-snug">
              {language === 'kn' ? currentQ.questionKn : currentQ.questionEn}
            </h3>
          </div>

          <AudioSpeakerButton
            textKn={currentQ.speechKn}
            textEn={currentQ.speechEn}
            lang={language}
            size="md"
          />
        </div>

        {/* Visual Helper if any */}
        {renderVisualHelper()}

        {/* Multiple Choice Options */}
        <div className="space-y-2.5 mt-4">
          {currentQ.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            let btnStyle = 'border-gray-200 hover:border-indigo-400 bg-gray-50/60 text-gray-900';

            if (isAnswered) {
              if (opt.isCorrect) {
                btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-400';
              } else if (isSelected && !opt.isCorrect) {
                btnStyle = 'border-rose-500 bg-rose-50 text-rose-950 ring-2 ring-rose-400';
              } else {
                btnStyle = 'border-gray-200 opacity-50 bg-gray-50 text-gray-600';
              }
            } else if (isSelected) {
              btnStyle = 'border-indigo-600 bg-indigo-50 text-indigo-950 ring-2 ring-indigo-400';
            }

            return (
              <button
                key={opt.id}
                id={`diag-opt-${opt.id}`}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(opt.id)}
                className={`w-full p-4 rounded-2xl border-2 font-bold text-sm sm:text-base text-left transition-all flex items-center justify-between gap-3 min-h-[52px] ${btnStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-xl bg-white border border-current flex items-center justify-center text-xs font-black shrink-0">
                    {opt.id.toUpperCase()}
                  </span>
                  <span>{language === 'kn' ? opt.textKn : opt.textEn}</span>
                </div>

                {isAnswered && opt.isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                )}
                {isAnswered && isSelected && !opt.isCorrect && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation Box when Answered */}
        {isAnswered && (
          <div
            className={`mt-4 p-3.5 rounded-2xl text-xs sm:text-sm font-medium border ${
              userAnswers[currentQ.id]
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            <p className="font-bold mb-0.5">
              {userAnswers[currentQ.id] ? t.diagnostic.correct : t.diagnostic.incorrect}
            </p>
            <p>{language === 'kn' ? currentQ.explanationKn : currentQ.explanationEn}</p>
          </div>
        )}

        {/* Action Button: Check / Next */}
        <div className="mt-5 pt-3 border-t border-gray-100 flex justify-end">
          {!isAnswered ? (
            <button
              id="btn-check-diag"
              type="button"
              disabled={!selectedOptionId}
              onClick={handleCheckAnswer}
              className={`py-3.5 px-6 rounded-2xl font-black text-sm shadow-md transition-all min-h-[48px] flex items-center gap-2 ${
                selectedOptionId
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/25 active:scale-95 cursor-pointer'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <span>{t.diagnostic.submitAnswer}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              id="btn-next-diag"
              type="button"
              onClick={handleNext}
              className="py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md shadow-emerald-600/25 active:scale-95 transition-all min-h-[48px] flex items-center gap-2"
            >
              <span>
                {currentIndex < diagnosticQuestions.length - 1
                  ? t.diagnostic.nextQuestion
                  : t.diagnostic.finishQuiz}
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
