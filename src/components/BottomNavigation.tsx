import React from 'react';
import { Home, BrainCircuit, BookOpen, ShoppingBag, BarChart3, Trophy } from 'lucide-react';
import { TabType, Language } from '../types';
import { getTranslation } from '../services/translations';
import { soundManager } from '../services/audio';

interface BottomNavigationProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  lang: Language;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  activeTab,
  onSelectTab,
  lang,
}) => {
  const t = getTranslation(lang);

  const tabs: { id: TabType; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'home', label: t.tabs.home, icon: Home },
    { id: 'diagnostic', label: t.tabs.diagnostic, icon: BrainCircuit },
    { id: 'missions', label: t.tabs.missions, icon: BookOpen },
    { id: 'shop', label: t.tabs.shop, icon: ShoppingBag },
    { id: 'leaderboard', label: t.tabs.leaderboard, icon: Trophy },
    { id: 'progress', label: t.tabs.progress, icon: BarChart3 },
  ];

  return (
    <nav
      id="main-bottom-nav"
      aria-label="Main Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-amber-200/80 shadow-lg"
    >
      <div className="max-w-xl sm:max-w-3xl mx-auto px-1 sm:px-3 py-1 flex items-center justify-between gap-0.5 sm:gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              id={`nav-tab-${tab.id}`}
              type="button"
              onClick={() => {
                soundManager.playClickSound();
                onSelectTab(tab.id);
              }}
              className={`flex flex-col items-center justify-center py-1 px-1.5 sm:px-3 rounded-2xl transition-all duration-200 min-h-[48px] flex-1 ${
                isActive
                  ? 'bg-amber-500 text-white shadow-md shadow-amber-500/30 font-black'
                  : 'text-gray-600 hover:text-amber-700 hover:bg-amber-50/80'
              }`}
            >
              <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
              <span className="text-[10px] sm:text-[11px] font-extrabold mt-0.5 whitespace-nowrap leading-none tracking-tight">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
