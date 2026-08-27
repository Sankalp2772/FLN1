import React from 'react';
import { Home, Trophy, ShoppingBag, BarChart3, GraduationCap } from 'lucide-react';
import { TabType, Language } from '../types';
import { soundManager } from '../services/audio';

interface TopNavigationProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  language: Language;
}

export const TopNavigation: React.FC<TopNavigationProps> = ({
  activeTab,
  onSelectTab,
  language,
}) => {
  const navTabs: { id: TabType; labelEn: string; labelKn: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'home', labelEn: '🏠 Home / Topics', labelKn: '🏠 ಮುಖಪುಟ / ವಿಷಯಗಳು', icon: Home },
    { id: 'challenge', labelEn: '🏆 Math Challenge', labelKn: '🏆 ಗಣಿತ ಸವಾಲು', icon: Trophy },
    { id: 'shop', labelEn: '🛒 Mini Shop', labelKn: '🛒 ಮಿನಿ ಅಂಗಡಿ', icon: ShoppingBag },
    { id: 'progress', labelEn: '📊 Progress Report', labelKn: '📊 ಪ್ರಗತಿ ವರದಿ', icon: BarChart3 },
    { id: 'teacher', labelEn: '🎓 Teacher Dashboard', labelKn: '🎓 ಶಿಕ್ಷಕರ ವೇದಿಕೆ', icon: GraduationCap },
  ];

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto py-2 scrollbar-none">
          {navTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`top-tab-${tab.id}`}
                type="button"
                onClick={() => {
                  soundManager.playClickSound();
                  onSelectTab(tab.id);
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                    : 'text-gray-700 hover:bg-amber-50 hover:text-amber-800'
                }`}
              >
                <span>{language === 'kn' ? tab.labelKn : tab.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
