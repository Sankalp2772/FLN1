import React, { useState } from 'react';
import { X, User, School, Sparkles, Check, Smile, GraduationCap, Trophy, Award } from 'lucide-react';
import { StudentProfile, Language } from '../types';
import { soundManager } from '../services/audio';

interface ProfileEditModalProps {
  isOpen: boolean;
  profile: StudentProfile;
  language: Language;
  onSave: (updatedProfile: Partial<StudentProfile>) => void;
  onClose: () => void;
}

const AVATAR_OPTIONS = [
  { emoji: '🐯', name: 'Tiger (ಧೀರ ಹುಲಿ)' },
  { emoji: '🦁', name: 'Lion (ಸಿಂಹ)' },
  { emoji: '🐘', name: 'Elephant (ಆನೆ)' },
  { emoji: '🦚', name: 'Peacock (ನವಿಲು)' },
  { emoji: '🚀', name: 'Rocket (ರಾಕೆಟ್)' },
  { emoji: '🌟', name: 'Golden Star (ನಕ್ಷತ್ರ)' },
  { emoji: '🤖', name: 'Math Bot (ರೋಬೋಟ್)' },
  { emoji: '🧙', name: 'Math Wizard (ಮ್ಯಾಜಿಷಿಯನ್)' },
  { emoji: '🦸', name: 'Superhero (ಸೂಪರ್‌ಹೀರೋ)' },
  { emoji: '🏆', name: 'Champion (ವಿಜೇತ)' },
  { emoji: '🐼', name: 'Panda (ಪಾಂಡಾ)' },
  { emoji: '🦉', name: 'Wise Owl (ಜ್ಞಾನಿ ಗೂಬೆ)' },
  { emoji: '👑', name: 'Crown (ಕಿರೀಟ)' },
  { emoji: '🎯', name: 'Target (ಗುರಿ)' },
  { emoji: '💎', name: 'Diamond (ವಜ್ರ)' },
  { emoji: '🦊', name: 'Clever Fox (ಬುದ್ಧಿವಂತ ನರಿ)' },
];

export const ProfileEditModal: React.FC<ProfileEditModalProps> = ({
  isOpen,
  profile,
  language,
  onSave,
  onClose,
}) => {
  if (!isOpen) return null;

  const [name, setName] = useState(profile.name || 'Sankalp');
  const [grade, setGrade] = useState<'8' | '9' | '10'>(profile.grade || '8');
  const [schoolName, setSchoolName] = useState(profile.schoolName || 'Govt High School');
  const [avatar, setAvatar] = useState(profile.avatar || '🐯');
  const [customAvatar, setCustomAvatar] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playSuccessChime();
    onSave({
      name: name.trim() || 'Student',
      grade,
      schoolName: schoolName.trim() || 'School',
      avatar: customAvatar.trim() ? customAvatar.trim() : avatar,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl border-2 border-amber-400 max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-5 max-h-[92vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-200">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-2xl shadow-xs">
              {customAvatar || avatar}
            </div>
            <div>
              <h3 className="font-black text-lg sm:text-xl text-gray-900 leading-tight">
                {language === 'kn' ? 'ಪ್ರೊಫೈಲ್ ಮತ್ತು ಲೋಗೋ ಸಂಪಾದನೆ' : 'Edit Profile & Avatar Logo'}
              </h3>
              <p className="text-xs text-gray-500 font-semibold">
                {language === 'kn' ? 'ಹೆಸರು, ತರಗತಿ, ಶಾಲೆ ಮತ್ತು ಮ್ಯಾಸ್ಕಾಟ್ ಲೋಗೋ ಬದಲಾಯಿಸಿ' : 'Customize your name, class, school & mascot avatar'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="space-y-4">
          {/* Avatar / Logo Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-black text-gray-700 uppercase tracking-wider">
              {language === 'kn' ? 'ಮ್ಯಾಸ್ಕಾಟ್ ಲೋಗೋ / ಅವತಾರ್ ಆಯ್ಕೆಮಾಡಿ' : 'Choose Mascot Avatar / Logo'}
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {AVATAR_OPTIONS.map((item) => {
                const isSelected = (customAvatar === '' && avatar === item.emoji);
                return (
                  <button
                    key={item.emoji}
                    type="button"
                    title={item.name}
                    onClick={() => {
                      soundManager.playClickSound();
                      setAvatar(item.emoji);
                      setCustomAvatar('');
                    }}
                    className={`h-11 rounded-xl flex items-center justify-center text-2xl border-2 transition-all ${
                      isSelected
                        ? 'border-amber-500 bg-amber-50 shadow-md scale-105'
                        : 'border-gray-200 hover:border-amber-300 bg-gray-50'
                    }`}
                  >
                    {item.emoji}
                  </button>
                );
              })}
            </div>

            {/* Custom Emoji / Logo input */}
            <div className="pt-1 flex items-center gap-2">
              <span className="text-xs font-bold text-gray-500">
                {language === 'kn' ? 'ಅಥವಾ ಇಷ್ಟದ ಎಮೋಜಿ ಹಾಕಿ:' : 'Or custom emoji / symbol:'}
              </span>
              <input
                type="text"
                maxLength={4}
                value={customAvatar}
                onChange={(e) => setCustomAvatar(e.target.value)}
                placeholder="e.g. 🦄"
                className="w-16 px-2.5 py-1.5 rounded-lg border border-gray-300 text-center text-lg font-black focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Student Name */}
          <div className="space-y-1">
            <label className="block text-xs font-black text-gray-700 uppercase tracking-wider">
              {language === 'kn' ? 'ವಿದ್ಯಾರ್ಥಿಯ ಹೆಸರು (Student Name)' : 'Student Name'}
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sankalp"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 font-bold text-sm text-gray-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 bg-gray-50"
              />
              <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
            </div>
          </div>

          {/* Grade / Class */}
          <div className="space-y-1">
            <label className="block text-xs font-black text-gray-700 uppercase tracking-wider">
              {language === 'kn' ? 'ತರಗತಿ (Class / Grade)' : 'Class / Grade'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['8', '9', '10'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGrade(g)}
                  className={`py-2.5 rounded-xl font-black text-xs sm:text-sm border transition-all ${
                    grade === g
                      ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                      : 'bg-gray-50 hover:bg-amber-50 text-gray-700 border-gray-200'
                  }`}
                >
                  Class {g}th
                </button>
              ))}
            </div>
          </div>

          {/* School Name */}
          <div className="space-y-1">
            <label className="block text-xs font-black text-gray-700 uppercase tracking-wider">
              {language === 'kn' ? 'ಶಾಲೆಯ ಹೆಸರು (School Name)' : 'School Name'}
            </label>
            <div className="relative">
              <input
                type="text"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="e.g. Govt High School"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 font-bold text-sm text-gray-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 bg-gray-50"
              />
              <School className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
            </div>
          </div>

          {/* Actions */}
          <div className="pt-3 flex items-center justify-end gap-2 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-gray-600 hover:bg-gray-100 font-bold text-xs sm:text-sm transition-colors"
            >
              {language === 'kn' ? 'ರದ್ದುಮಾಡಿ' : 'Cancel'}
            </button>
            <button
              id="btn-save-profile"
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-black text-xs sm:text-sm shadow-md shadow-amber-500/20 flex items-center gap-1.5 transition-all active:scale-95"
            >
              <Check className="w-4 h-4" />
              <span>{language === 'kn' ? 'ಉಳಿಸಿ (Save)' : 'Save Changes'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
