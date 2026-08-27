import React, { useState } from 'react';
import {
  GraduationCap,
  School,
  Lock,
  User,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  X,
  BookOpen,
} from 'lucide-react';
import { UserRole, StudentProfile, Language } from '../types';
import { soundManager } from '../services/audio';

interface RoleLoginModalProps {
  isOpen: boolean;
  language: Language;
  currentProfile: StudentProfile;
  onLoginStudent: (studentData: {
    name: string;
    grade: '8' | '9' | '10';
    schoolName: string;
    avatar: string;
  }) => void;
  onLoginTeacher: () => void;
  onClose?: () => void;
}

const AVATAR_OPTIONS = ['🐯', '🦁', '🐼', '🦊', '🚀', '⭐', '🦄', '🦉', '🐬', '🏆', '🎯', '🌈'];

export const RoleLoginModal: React.FC<RoleLoginModalProps> = ({
  isOpen,
  language,
  currentProfile,
  onLoginStudent,
  onLoginTeacher,
  onClose,
}) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(currentProfile.role || 'student');
  
  // Student Form State
  const [studentName, setStudentName] = useState<string>(
    currentProfile.role === 'teacher' ? 'Sankalp' : (currentProfile.name || 'Sankalp')
  );
  const [grade, setGrade] = useState<'8' | '9' | '10'>(currentProfile.grade || '8');
  const [schoolName, setSchoolName] = useState<string>(
    currentProfile.schoolName || 'PMSHRI KPS Jodakurli'
  );
  const [avatar, setAvatar] = useState<string>(currentProfile.avatar || '🐯');

  // Teacher Form State
  const [teacherName, setTeacherName] = useState<string>('B.I.Janamatti Sir');
  const [teacherSchool, setTeacherSchool] = useState<string>('PMSHRI KPS Jodakurli');
  const [teacherPassword, setTeacherPassword] = useState<string>('');
  const [passwordError, setPasswordError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) return;
    soundManager.playSuccessChime();
    onLoginStudent({
      name: studentName.trim(),
      grade,
      schoolName: schoolName.trim() || 'PMSHRI KPS Jodakurli',
      avatar,
    });
  };

  const handleTeacherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);

    // Validate password: BIJ1975
    if (teacherPassword.trim() !== 'BIJ1975') {
      soundManager.playErrorBuzz();
      setPasswordError(
        language === 'kn'
          ? 'ತಪ್ಪು ಪಾಸ್‌ವರ್ಡ್! ದಯವಿಟ್ಟು ಸರಿಯಾದ ಶಿಕ್ಷಕರ ಪಾಸ್‌ವರ್ಡ್ (BIJ1975) ನಮೂದಿಸಿ.'
          : 'Incorrect Password! Please enter valid teacher password (BIJ1975).'
      );
      return;
    }

    soundManager.playFanfare();
    onLoginTeacher();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in font-sans">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border-2 border-amber-200 p-6 sm:p-7 space-y-5 max-h-[90vh] overflow-y-auto">
        {/* Close Button (if closeable) */}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Portal Header */}
        <div className="text-center space-y-1.5 pb-2 border-b border-gray-100">
          <div className="flex items-center justify-center gap-1.5 text-xs font-black text-amber-800 bg-amber-100 px-3 py-1 rounded-full w-fit mx-auto">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{language === 'kn' ? 'ಗಣಿತ FLN ಪೋರ್ಟಲ್ ಲಾಗಿನ್' : 'FLN MATHS PORTAL LOGIN'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
            🌟 FLN MATHS BY B.I.JANAMATTI SIR 🌟
          </h2>
          <p className="text-xs text-amber-900 font-bold">
            PMSHRI KPS Jodakurli &bull; Play - Learn - Win in Maths
          </p>
        </div>

        {/* Role Selector Tabs (Student vs Teacher) */}
        <div className="grid grid-cols-2 gap-2.5 p-1.5 rounded-2xl bg-amber-50/80 border border-amber-200">
          <button
            type="button"
            onClick={() => {
              soundManager.playClickSound();
              setSelectedRole('student');
              setPasswordError(null);
            }}
            className={`py-3 px-4 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer min-h-[44px] ${
              selectedRole === 'student'
                ? 'bg-amber-500 text-white shadow-md shadow-amber-500/25 scale-[1.02]'
                : 'text-amber-950 hover:bg-amber-100'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>{language === 'kn' ? '👨‍🎓 ವಿದ್ಯಾರ್ಥಿ (Student)' : '👨‍🎓 Student Login'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.playClickSound();
              setSelectedRole('teacher');
              setPasswordError(null);
            }}
            className={`py-3 px-4 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer min-h-[44px] ${
              selectedRole === 'teacher'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25 scale-[1.02]'
                : 'text-indigo-950 hover:bg-indigo-100'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{language === 'kn' ? '👨‍🏫 ಶಿಕ್ಷಕರು (Teacher)' : '👨‍🏫 Teacher Login'}</span>
          </button>
        </div>

        {/* 1. STUDENT LOGIN FORM */}
        {selectedRole === 'student' ? (
          <form onSubmit={handleStudentSubmit} className="space-y-4">
            {/* Student Name */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-gray-700">
                {language === 'kn' ? 'ವಿದ್ಯಾರ್ಥಿಯ ಹೆಸರು (Student Name):' : 'Student Name:'}
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder={language === 'kn' ? 'ನಿಮ್ಮ ಹೆಸರು ಬರೆಯಿರಿ...' : 'Enter your name...'}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-sm font-bold text-gray-900 focus:outline-hidden focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              </div>
            </div>

            {/* Class / Grade Selection */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-gray-700">
                {language === 'kn' ? 'ತರಗತಿ ಆಯ್ಕೆಮಾಡಿ (Class / Grade):' : 'Select Class / Grade:'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['8', '9', '10'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      soundManager.playClickSound();
                      setGrade(g);
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-black transition-all ${
                      grade === g
                        ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                        : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {language === 'kn' ? `${g}ನೇ ತರಗತಿ` : `Class ${g}`}
                  </button>
                ))}
              </div>
            </div>

            {/* School Name */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-gray-700">
                {language === 'kn' ? 'ಶಾಲೆಯ ಹೆಸರು (School Name):' : 'School Name:'}
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  placeholder="PMSHRI KPS Jodakurli"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-sm font-bold text-gray-900 focus:outline-hidden focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
                <School className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              </div>
            </div>

            {/* Avatar Mascot Picker */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-gray-700">
                {language === 'kn' ? 'ಲಾಂಛನ / ಅವತಾರ ಆಯ್ಕೆಮಾಡಿ:' : 'Choose Avatar Mascot:'}
              </label>
              <div className="grid grid-cols-6 gap-2">
                {AVATAR_OPTIONS.map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => {
                      soundManager.playClickSound();
                      setAvatar(av);
                    }}
                    className={`h-10 rounded-xl flex items-center justify-center text-xl transition-all ${
                      avatar === av
                        ? 'bg-amber-100 border-2 border-amber-500 scale-110 shadow-xs'
                        : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-2xl bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-black text-sm shadow-md shadow-amber-500/25 transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
            >
              <Sparkles className="w-4 h-4" />
              <span>{language === 'kn' ? 'ಕಲಿಕೆ ಆರಂಭಿಸಿ 🚀' : 'Start Learning Math 🚀'}</span>
            </button>
          </form>
        ) : (
          /* 2. TEACHER LOGIN FORM */
          <form onSubmit={handleTeacherSubmit} className="space-y-4">
            {/* Teacher Identity Badge Box */}
            <div className="p-4 rounded-2xl bg-indigo-50/90 border border-indigo-200 flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-3xl shrink-0 shadow-md">
                👨‍🏫
              </div>
              <div className="space-y-0.5">
                <div className="inline-block px-2 py-0.5 rounded-full bg-indigo-200/80 text-indigo-900 font-extrabold text-[10px] uppercase">
                  Mathematics Teacher & FLN Mentor
                </div>
                <h4 className="font-black text-sm sm:text-base text-gray-900">
                  B.I.Janamatti Sir
                </h4>
                <p className="text-xs text-indigo-900 font-bold">
                  PMSHRI KPS Jodakurli
                </p>
              </div>
            </div>

            {/* Teacher Name Display */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-gray-700">
                {language === 'kn' ? 'ಶಿಕ್ಷಕರ ಹೆಸರು:' : 'Teacher Name:'}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={teacherName}
                  onChange={(e) => setTeacherName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-sm font-bold text-gray-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                />
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              </div>
            </div>

            {/* School Name */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-gray-700">
                {language === 'kn' ? 'ಶಾಲೆಯ ಹೆಸರು:' : 'School Name:'}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={teacherSchool}
                  onChange={(e) => setTeacherSchool(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-sm font-bold text-gray-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                />
                <School className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-gray-700">
                  {language === 'kn' ? 'ಶಿಕ್ಷಕರ ಪಾಸ್‌ವರ್ಡ್ (Password):' : 'Teacher Password:'}
                </label>
                <span className="text-[10px] text-gray-400 font-semibold">
                  (Password: BIJ1975)
                </span>
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={teacherPassword}
                  onChange={(e) => {
                    setTeacherPassword(e.target.value);
                    setPasswordError(null);
                  }}
                  placeholder="Enter BIJ1975..."
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm font-bold text-gray-900 focus:outline-hidden focus:ring-2 ${
                    passwordError
                      ? 'border-rose-500 focus:ring-rose-500 bg-rose-50/40'
                      : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500'
                  }`}
                />
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              </div>
            </div>

            {/* Password Error Alert */}
            {passwordError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs font-bold flex items-center gap-2 animate-shake">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{passwordError}</span>
              </div>
            )}

            {/* Teacher Dashboard Login Button */}
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-black text-sm shadow-md shadow-indigo-600/25 transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>
                {language === 'kn'
                  ? 'ಶಿಕ್ಷಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಪ್ರವೇಶಿಸಿ 📊'
                  : 'Open Teacher Dashboard 📊'}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
