import React, { useState, useEffect } from 'react';
import { ArrowLeft, Volume2, Lightbulb, CheckCircle2, XCircle, RotateCcw, Award, ChevronRight, Star } from 'lucide-react';
import { FLNTopic, TopicQuestion } from '../data/topicsData';
import { Language, UserState } from '../types';
import { soundManager } from '../services/audio';
import { speakText, stopSpeaking } from '../services/speech';
import { fireConfetti } from './ConfettiEffect';

interface TopicPracticeViewProps {
  topic: FLNTopic;
  state: UserState;
  onBack: () => void;
  onAnswerQuestion: (isCorrect: boolean, starsGained: number, xpGained: number) => void;
  onUpdateTopicStars: (topicId: string, stars: number) => void;
}

export const TopicPracticeView: React.FC<TopicPracticeViewProps> = ({
  topic,
  state,
  onBack,
  onAnswerQuestion,
  onUpdateTopicStars,
}) => {
  const { language } = state;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [sessionStars, setSessionStars] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const currentQ: TopicQuestion = topic.questions[currentIndex] || topic.questions[0];

  useEffect(() => {
    // Reset on question change
    setSelectedOptionId(null);
    setIsAnswered(false);
    setIsCorrect(false);
    setShowHint(false);
  }, [currentIndex]);

  const handleSpeech = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const textToSpeak = language === 'kn'
      ? `${currentQ.categoryPillKn}. ${currentQ.questionKn}`
      : `${currentQ.categoryPillEn}. ${currentQ.questionEn}`;
    
    setIsSpeaking(true);
    speakText(textToSpeak, language, () => {
      setIsSpeaking(false);
    });
  };

  const handleSelectOption = (opt: { id: string; textEn: string; textKn: string; isCorrect: boolean }) => {
    if (isAnswered) return;
    setSelectedOptionId(opt.id);
    setIsAnswered(true);

    if (opt.isCorrect) {
      setIsCorrect(true);
      soundManager.playSuccessChime();
      fireConfetti();
      setSessionStars((prev) => prev + 1);
      onAnswerQuestion(true, 1, 15);
      onUpdateTopicStars(topic.id, (state.topicStars[topic.id] || 0) + 1);
    } else {
      setIsCorrect(false);
      soundManager.playErrorBuzz();
      onAnswerQuestion(false, 0, 2);
    }
  };

  const handleNext = () => {
    if (currentIndex < topic.questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Loop or finish
      setCurrentIndex(0);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5 pb-12">
      {/* Top Header Bar (Screenshot 6 & 7) */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-gray-200 shadow-xs">
        <button
          id="btn-back-to-topics"
          type="button"
          onClick={() => {
            soundManager.playClickSound();
            stopSpeaking();
            onBack();
          }}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-sm transition-all active:scale-95 min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'kn' ? 'ಎಲ್ಲಾ ವಿಷಯಗಳು' : 'All Topics'}</span>
        </button>

        {/* Center Topic Title */}
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg ${topic.iconBg} text-white flex items-center justify-center font-black text-sm shadow-xs`}>
            {topic.iconType === '1234' && '🔢'}
            {topic.iconType === 'scale' && '⚖️'}
            {topic.iconType === 'chart_up' && '📈'}
            {topic.iconType === 'chart_down' && '📉'}
            {topic.iconType === 'target' && '🎯'}
            {topic.iconType === 'plus' && '➕'}
            {topic.iconType === 'minus' && '➖'}
            {topic.iconType === 'times' && '✖️'}
            {topic.iconType === 'divide' && '➗'}
            {topic.iconType === 'book' && '📖'}
            {topic.iconType === 'ruler_triangle' && '📐'}
            {topic.iconType === 'cube' && '🧊'}
            {topic.iconType === 'ruler' && '📏'}
            {topic.iconType === 'money_bag' && '💰'}
            {topic.iconType === 'clock' && '⏰'}
            {topic.iconType === 'calendar' && '📅'}
            {topic.iconType === 'cart' && '🛒'}
            {topic.iconType === 'dice' && '🎲'}
          </div>
          <h2 className="text-base sm:text-lg font-black text-gray-900">
            {language === 'kn' ? topic.titleKn : topic.titleEn}
          </h2>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
            Q {currentIndex + 1}/{topic.questions.length}
          </span>
        </div>

        {/* Read Aloud Button */}
        <button
          id="btn-read-aloud"
          type="button"
          onClick={handleSpeech}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-white font-bold text-xs sm:text-sm shadow-xs transition-all active:scale-95 min-h-[44px] ${
            isSpeaking ? 'bg-amber-600 animate-pulse' : 'bg-purple-600 hover:bg-purple-700'
          }`}
        >
          <Volume2 className="w-4 h-4" />
          <span>{language === 'kn' ? 'ಓದಿ ಕೇಳಿಸಿ' : 'Read Aloud'}</span>
        </button>
      </div>

      {/* Main Yellow-Bordered Practice Card (Screenshot 6 & 7) */}
      <div className="bg-white rounded-3xl border-2 border-amber-400 p-6 sm:p-8 shadow-sm space-y-6">
        {/* Category Pill */}
        <div className="flex items-center justify-between">
          <span className="px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs uppercase tracking-wider border border-amber-300">
            {language === 'kn' ? currentQ.categoryPillKn : currentQ.categoryPillEn}
          </span>
          <div className="flex items-center gap-1 text-amber-700 font-bold text-xs">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span>+1 Star</span>
          </div>
        </div>

        {/* Question Text */}
        <div className="text-center py-2 space-y-3">
          <h3 className="text-xl sm:text-2xl font-black text-gray-900 leading-snug whitespace-pre-line">
            {language === 'kn' ? currentQ.questionKn : currentQ.questionEn}
          </h3>

          {/* Visual Render for 2D/3D shapes, clock, or numbers */}
          {currentQ.visualType === 'shape_2d' && currentQ.visualData?.shape === 'circle' && (
            <div className="flex justify-center py-4">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-red-500 shadow-md border-4 border-red-600 flex items-center justify-center text-white text-3xl font-bold animate-bounce">
                ⭕
              </div>
            </div>
          )}
        </div>

        {/* 4 Interactive Answer Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
          {currentQ.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            let btnClass = 'bg-gray-50 hover:bg-amber-50 border-gray-200 text-gray-800 hover:border-amber-400';

            if (isAnswered) {
              if (opt.isCorrect) {
                btnClass = 'bg-emerald-500 border-emerald-600 text-white shadow-md shadow-emerald-500/20';
              } else if (isSelected && !opt.isCorrect) {
                btnClass = 'bg-rose-500 border-rose-600 text-white';
              } else {
                btnClass = 'bg-gray-100 border-gray-200 text-gray-400 opacity-60';
              }
            }

            return (
              <button
                key={opt.id}
                id={`option-btn-${opt.id}`}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(opt)}
                className={`w-full py-4 px-5 rounded-2xl border-2 font-black text-lg sm:text-xl transition-all flex items-center justify-center gap-3 min-h-[58px] active:scale-98 ${btnClass}`}
              >
                {opt.icon && <span className="text-2xl">{opt.icon}</span>}
                <span>{language === 'kn' ? opt.textKn : opt.textEn}</span>
                {isAnswered && opt.isCorrect && <CheckCircle2 className="w-5 h-5 ml-auto text-white" />}
                {isAnswered && isSelected && !opt.isCorrect && <XCircle className="w-5 h-5 ml-auto text-white" />}
              </button>
            );
          })}
        </div>

        {/* Feedback Section */}
        {isAnswered && (
          <div
            className={`p-4 rounded-2xl border-2 space-y-3 animate-fade-in ${
              isCorrect ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                {isCorrect ? (
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <XCircle className="w-6 h-6" />
                  </div>
                )}
                <div>
                  <h4 className="font-black text-base">
                    {isCorrect
                      ? language === 'kn'
                        ? 'ಅದ್ಭುತ! ಸರಿಯಾದ ಉತ್ತರ! 🎉'
                        : 'Excellent! Correct Answer! 🎉'
                      : language === 'kn'
                      ? 'ತಪ್ಪಾಗಿದೆ, ಪರವಾಗಿಲ್ಲ!'
                      : 'Incorrect, but good effort!'}
                  </h4>
                  {isCorrect ? (
                    <p className="text-xs sm:text-sm font-semibold opacity-90 mt-0.5">
                      {language === 'kn' ? currentQ.explanationKn : currentQ.explanationEn}
                    </p>
                  ) : (
                    <p className="text-xs font-semibold text-rose-700 mt-0.5">
                      {language === 'kn'
                        ? 'ಕೆಳಗಿನ ಸಂಪೂರ್ಣ ಪರಿಹಾರವನ್ನು ಗಮನಿಸಿ ಮುಂದಿನ ಪ್ರಶ್ನೆಗೆ ಮುನ್ನಡೆಯಿರಿ:'
                        : 'Review the step-by-step solution below to master this concept:'}
                    </p>
                  )}
                </div>
              </div>

              <button
                id="btn-next-question"
                type="button"
                onClick={() => {
                  soundManager.playClickSound();
                  handleNext();
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-extrabold text-sm shadow-md shadow-amber-500/20 flex items-center justify-center gap-2 transition-all active:scale-95 min-h-[46px] shrink-0"
              >
                <span>{language === 'kn' ? 'ಮುಂದಿನ ಪ್ರಶ್ನೆ' : 'Next Question'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* If answered wrong, show detailed step-by-step solution box */}
            {!isCorrect && (
              <div className="mt-2 p-3.5 rounded-xl bg-white border border-rose-200 text-rose-950 shadow-xs">
                <div className="flex items-center gap-1.5 text-xs font-black text-rose-700 uppercase tracking-wider mb-1">
                  <span>📖 {language === 'kn' ? 'ಸರಿಯಾದ ಪರಿಹಾರ ಮತ್ತು ವಿವರಣೆ' : 'Step-by-Step Solution & Explanation'}</span>
                </div>
                <div className="text-sm font-bold text-gray-900 bg-amber-50/60 p-2.5 rounded-lg border border-amber-200 mb-1.5 flex items-center gap-2">
                  <span className="text-xs px-2 py-0.5 rounded bg-emerald-600 text-white font-black">
                    {language === 'kn' ? 'ಸರಿಯಾದ ಉತ್ತರ' : 'Correct Answer'}
                  </span>
                  <span>
                    {language === 'kn'
                      ? currentQ.options.find((o) => o.isCorrect)?.textKn
                      : currentQ.options.find((o) => o.isCorrect)?.textEn}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-gray-700 leading-relaxed">
                  {language === 'kn' ? currentQ.explanationKn : currentQ.explanationEn}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Collapsible Hint Drawer (Provides conceptual clue/hint, NOT direct solution) */}
        <div className="pt-2 border-t border-gray-100">
          <button
            id="btn-toggle-hint"
            type="button"
            onClick={() => {
              soundManager.playClickSound();
              setShowHint(!showHint);
            }}
            className="flex items-center gap-2 text-amber-700 hover:text-amber-800 font-bold text-sm transition-colors py-1"
          >
            <Lightbulb className="w-4 h-4 text-amber-500" />
            <span>
              {showHint
                ? language === 'kn' ? 'ಸುಳಿವು ಮರೆಮಾಡಿ (Hide Hint)' : 'Hide Hint'
                : language === 'kn' ? '💡 ಸುಳಿವು ಬೇಕೆ? (Need a Hint / Clue?)' : '💡 Need a Hint?'}
            </span>
          </button>

          {showHint && (
            <div className="mt-2.5 p-3.5 rounded-xl bg-amber-50/90 border border-amber-200 text-amber-950 text-sm font-medium animate-fade-in space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-black text-amber-800 uppercase tracking-wider">
                <span>💡 {language === 'kn' ? 'ಸುಳಿವು (Clue)' : 'Hint (Clue)'}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-amber-900 leading-relaxed">
                {language === 'kn' ? currentQ.hintKn : currentQ.hintEn}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
