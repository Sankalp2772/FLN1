import React, { useState } from 'react';
import { Lock, Star, Sparkles, CheckCircle2, ChevronRight, Filter } from 'lucide-react';
import { UserState } from '../types';
import { allMissions } from '../data/missionsData';
import { getTranslation } from '../services/translations';
import { soundManager } from '../services/audio';

interface MissionsTabProps {
  state: UserState;
  onOpenMission: (missionId: number) => void;
}

export const MissionsTab: React.FC<MissionsTabProps> = ({ state, onOpenMission }) => {
  const { language, missions } = state;
  const t = getTranslation(language);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', labelEn: 'All (18)', labelKn: 'ಎಲ್ಲಾ (18)' },
    { id: 'numbers', labelEn: 'Numbers', labelKn: 'ಸಂಖ್ಯೆಗಳು' },
    { id: 'operations', labelEn: 'Arithmetic', labelKn: 'ಮೂಲ ಕ್ರಿಯೆಗಳು' },
    { id: 'fractions', labelEn: 'Fractions', labelKn: 'ಭಿನ್ನರಾಶಿಗಳು' },
    { id: 'algebra', labelEn: 'Algebra/Integers', labelKn: 'ಬೀಜಗಣಿತ' },
    { id: 'geometry', labelEn: 'Geometry', labelKn: 'ಜ್ಯಾಮಿತಿ' },
    { id: 'applied', labelEn: 'Applied Math', labelKn: 'ದೈನಂದಿನ ಲೆಕ್ಕ' },
  ];

  const filteredMissions = allMissions.filter((m) => {
    if (selectedCategory === 'all') return true;
    return m.category === selectedCategory;
  });

  return (
    <div id="missions-catalog-view" className="space-y-4 pb-8">
      {/* Title Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-gray-900">
          {t.missions.title}
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 font-medium mt-0.5">
          {t.missions.subtitle}
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              soundManager.playClickSound();
              setSelectedCategory(cat.id);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border min-h-[36px] ${
              selectedCategory === cat.id
                ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                : 'bg-white text-gray-700 hover:bg-amber-50 border-gray-200'
            }`}
          >
            {language === 'kn' ? cat.labelKn : cat.labelEn}
          </button>
        ))}
      </div>

      {/* Mission Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filteredMissions.map((m) => {
          const progress = missions[m.id] || { unlocked: false, stars: 0, completed: false };
          const isUnlocked = progress.unlocked || m.id === 1;

          return (
            <div
              key={m.id}
              id={`mission-card-${m.id}`}
              onClick={() => {
                if (isUnlocked) {
                  soundManager.playClickSound();
                  onOpenMission(m.id);
                } else {
                  soundManager.playErrorBuzz();
                }
              }}
              className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between relative overflow-hidden ${
                isUnlocked
                  ? 'bg-white hover:border-amber-500 hover:shadow-md cursor-pointer border-amber-200/80 active:scale-[0.99]'
                  : 'bg-gray-50/80 border-gray-200 opacity-70 cursor-not-allowed'
              }`}
            >
              <div>
                {/* Header row */}
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                      isUnlocked
                        ? 'bg-amber-100 text-amber-900 border border-amber-200'
                        : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {m.code}
                  </span>

                  {/* Stars / Lock state */}
                  {isUnlocked ? (
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3].map((starIndex) => (
                        <Star
                          key={starIndex}
                          size={14}
                          className={
                            starIndex <= progress.stars
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-gray-300'
                          }
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-xs text-gray-500 font-semibold">
                      <Lock size={13} />
                      <span>{m.starsRequired} ⭐️</span>
                    </div>
                  )}
                </div>

                {/* Title */}
                <h3 className="font-extrabold text-sm sm:text-base text-gray-900 leading-snug">
                  {language === 'kn' ? m.titleKn : m.titleEn}
                </h3>
                <p className="text-xs text-gray-500 font-medium line-clamp-2 mt-1">
                  {language === 'kn' ? m.descKn : m.descEn}
                </p>
              </div>

              {/* Bottom Action Footer */}
              <div className="mt-4 pt-2.5 border-t border-gray-100 flex items-center justify-between">
                <span
                  className={`text-[11px] font-bold ${
                    progress.completed
                      ? 'text-emerald-700 flex items-center gap-1'
                      : isUnlocked
                      ? 'text-amber-700'
                      : 'text-gray-400'
                  }`}
                >
                  {progress.completed ? (
                    <>
                      <CheckCircle2 size={13} className="text-emerald-600" />
                      <span>{t.missions.completed}</span>
                    </>
                  ) : isUnlocked ? (
                    t.missions.unlocked
                  ) : (
                    t.missions.locked
                  )}
                </span>

                {isUnlocked && (
                  <span className="w-7 h-7 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
                    <ChevronRight size={16} />
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
