import React, { useState } from 'react';
import {
  Printer,
  Download,
  Sparkles,
  FileText,
  CheckCircle,
  Shuffle,
  SlidersHorizontal,
  CheckSquare,
  Square,
  BookOpen,
  School,
  X,
  Users,
  Search,
  Trophy,
  Star,
  Flame,
  Award,
  TrendingUp,
  AlertTriangle,
  UserCheck,
  Eye,
  FileSpreadsheet,
} from 'lucide-react';
import { UserState, StudentRosterEntry } from '../types';
import { FLN_TOPICS, FLNTopic, TopicQuestion } from '../data/topicsData';
import { getWorksheetQuestions, generateCuratedQuestions } from '../data/topicBank';
import { exportElementToPDF } from '../services/pdfGenerator';
import { soundManager } from '../services/audio';
import { INITIAL_STUDENTS_ROSTER } from '../data/rosterData';

interface TeacherDashboardTabProps {
  state: UserState;
}

export const TeacherDashboardTab: React.FC<TeacherDashboardTabProps> = ({ state }) => {
  const { language, profile } = state;

  // Active section in teacher dashboard: 'roster' (Student Activity Report) vs 'worksheet' (Worksheet Generator)
  const [activeSection, setActiveSection] = useState<'roster' | 'worksheet' | 'insights'>('roster');

  // --- Student Roster State ---
  const [roster, setRoster] = useState<StudentRosterEntry[]>(() => {
    // Inject current student into roster with live state
    const currentStudentInRoster: StudentRosterEntry = {
      id: 'current_user',
      name: profile.role === 'teacher' ? 'Sankalp Patil' : profile.name,
      rollNo: '801',
      grade: profile.grade || '8',
      schoolName: profile.schoolName || 'PMSHRI KPS Jodakurli',
      avatar: profile.avatar || '🐯',
      questionsAttempted: state.stats.questionsAttempted || 45,
      correctAnswers: state.stats.correctAnswers || 42,
      accuracy: state.stats.accuracy || 93,
      stars: profile.stars || 84,
      xp: profile.xp || 680,
      streak: profile.streak || 6,
      badgesCount: (Object.values(state.badges) as { unlocked?: boolean }[]).filter((b) => b.unlocked).length || 5,
      lastActive: 'Active Now',
      status: (state.stats.accuracy || 93) >= 80 ? 'excelled' : 'active',
      recentTopic: 'Core Arithmetic & Number Sense',
      quizScore: 9,
      shopItemsBought: (Object.values(state.inventory) as number[]).reduce((a, b) => Number(a) + Number(b), 0) || 4,
      skillsMasteredCount: 5,
    };

    const others = INITIAL_STUDENTS_ROSTER.filter(
      (s) => s.name.toLowerCase() !== currentStudentInRoster.name.toLowerCase()
    );
    return [currentStudentInRoster, ...others];
  });

  const [filterGrade, setFilterGrade] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedStudentForModal, setSelectedStudentForModal] = useState<StudentRosterEntry | null>(null);

  // Filtered roster
  const filteredStudents = roster.filter((s) => {
    const matchesGrade = filterGrade === 'all' || s.grade === filterGrade;
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.rollNo && s.rollNo.includes(searchQuery));
    return matchesGrade && matchesSearch;
  });

  // Calculate Class Aggregate Stats
  const totalStudents = roster.length;
  const avgAccuracy = Math.round(
    roster.reduce((sum, s) => sum + s.accuracy, 0) / Math.max(1, totalStudents)
  );
  const totalStarsGiven = roster.reduce((sum, s) => sum + s.stars, 0);
  const totalQuestionsSolved = roster.reduce((sum, s) => sum + s.questionsAttempted, 0);
  const needsSupportCount = roster.filter((s) => s.accuracy < 75).length;

  // --- Worksheet Generator State ---
  const [selectedTopicId, setSelectedTopicId] = useState<string>('addition');
  const [questionCount, setQuestionCount] = useState<number>(6);
  const [selectedGrade, setSelectedGrade] = useState<'8' | '9' | '10'>(profile.grade || '8');
  const [schoolName, setSchoolName] = useState<string>('PMSHRI KPS Jodakurli');
  const [teacherName, setTeacherName] = useState<string>('B.I.Janamatti Sir');
  const [showAnswerKey, setShowAnswerKey] = useState<boolean>(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState<boolean>(false);

  // Custom question picking state
  const [isCustomPickerOpen, setIsCustomPickerOpen] = useState<boolean>(false);
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<number[]>([]);

  // Generated questions list
  const [worksheetQuestions, setWorksheetQuestions] = useState<TopicQuestion[]>(() => {
    return getWorksheetQuestions('addition', 6, 'random');
  });

  const selectedTopic = FLN_TOPICS.find((t) => t.id === selectedTopicId) || FLN_TOPICS[0];
  const allTopicQuestions = generateCuratedQuestions(selectedTopicId);

  const handleTopicChange = (newTopicId: string) => {
    setSelectedTopicId(newTopicId);
    setSelectedQuestionIds([]);
    const fresh = getWorksheetQuestions(newTopicId, questionCount, 'random');
    setWorksheetQuestions(fresh);
  };

  const handleGenerate = () => {
    soundManager.playSuccessChime();
    let questions: TopicQuestion[];
    if (selectedQuestionIds.length > 0) {
      questions = getWorksheetQuestions(selectedTopicId, questionCount, 'selected', selectedQuestionIds);
    } else {
      questions = getWorksheetQuestions(selectedTopicId, questionCount, 'random');
    }
    setWorksheetQuestions(questions);
  };

  const handleShuffleNewQuestions = () => {
    soundManager.playClickSound();
    setSelectedQuestionIds([]);
    const fresh = getWorksheetQuestions(selectedTopicId, questionCount, 'random');
    setWorksheetQuestions(fresh);
  };

  const handleDownloadPDF = async () => {
    soundManager.playClickSound();
    setIsGeneratingPDF(true);
    const fileName = `FLN_Maths_${selectedTopicId}_PMSHRI_KPS_Jodakurli_Class${selectedGrade}.pdf`;
    await exportElementToPDF('printable-worksheet-content', fileName);
    setIsGeneratingPDF(false);
  };

  const handlePrint = () => {
    soundManager.playClickSound();
    window.print();
  };

  const toggleQuestionSelection = (qId: number) => {
    setSelectedQuestionIds((prev) => {
      if (prev.includes(qId)) {
        return prev.filter((id) => id !== qId);
      } else {
        return [...prev, qId];
      }
    });
  };

  const applyCustomSelection = () => {
    setIsCustomPickerOpen(false);
    if (selectedQuestionIds.length > 0) {
      const chosen = allTopicQuestions.filter((q) => selectedQuestionIds.includes(q.id));
      setWorksheetQuestions(chosen);
      setQuestionCount(chosen.length);
    }
  };

  // Export CSV of student roster
  const handleExportCSV = () => {
    soundManager.playClickSound();
    const headers = 'Roll No,Student Name,Class,School,Questions Attempted,Accuracy %,Stars,XP,Streak,Badges,Last Active\n';
    const rows = filteredStudents
      .map(
        (s) =>
          `"${s.rollNo || ''}","${s.name}","Class ${s.grade}","${s.schoolName}",${s.questionsAttempted},${s.accuracy}%,${s.stars},${s.xp},${s.streak}d,${s.badgesCount},"${s.lastActive}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `FLN_Maths_Students_Report_PMSHRI_KPS_Jodakurli.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="teacher-dashboard-view" className="max-w-7xl mx-auto space-y-6 pb-16 font-sans">
      {/* 1. Teacher Dashboard Hero Banner */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 text-white shadow-lg relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center text-4xl shadow-md shrink-0">
            👨‍🏫
          </div>
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>FLN TEACHER & MENTOR CONSOLE</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <span>B.I.Janamatti Sir</span>
              <span className="text-xs bg-amber-400 text-indigo-950 font-black px-2 py-0.5 rounded-full">
                PMSHRI KPS Jodakurli
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-indigo-200 font-semibold">
              {language === 'kn'
                ? 'ವಿದ್ಯಾರ್ಥಿಗಳ ದೈನಂದಿನ ಗಣಿತ ಕಲಿಕೆ ಪ್ರಗತಿ, ಸಾಮರ್ಥ್ಯ ವರದಿ ಮತ್ತು ವರ್ಕ್‌ಶೀಟ್ ನಿರ್ವಹಣೆ.'
                : 'Monitor student numeracy progress, competency diagnostics & printable worksheets.'}
            </p>
          </div>
        </div>

        {/* Section Navigation Tabs */}
        <div className="relative z-10 flex items-center gap-2 bg-black/20 backdrop-blur-md p-1.5 rounded-2xl border border-white/10">
          <button
            type="button"
            onClick={() => {
              soundManager.playClickSound();
              setActiveSection('roster');
            }}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 ${
              activeSection === 'roster'
                ? 'bg-amber-400 text-indigo-950 shadow-md'
                : 'text-indigo-200 hover:text-white hover:bg-white/10'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>{language === 'kn' ? 'ವಿದ್ಯಾರ್ಥಿಗಳ ಪ್ರಗತಿ ವರದಿ' : 'Student Reports'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.playClickSound();
              setActiveSection('worksheet');
            }}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 ${
              activeSection === 'worksheet'
                ? 'bg-amber-400 text-indigo-950 shadow-md'
                : 'text-indigo-200 hover:text-white hover:bg-white/10'
            }`}
          >
            <Printer className="w-4 h-4" />
            <span>{language === 'kn' ? 'ವರ್ಕ್‌ಶೀಟ್ ಜನರೇಟರ್' : 'Worksheet Maker'}</span>
          </button>
        </div>
      </div>

      {/* 2. SECTION A: STUDENT PROGRESS & ACTIVITY REPORT */}
      {activeSection === 'roster' && (
        <div className="space-y-6 animate-fade-in">
          {/* Key Metric Aggregate Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="p-4 rounded-2xl bg-white border border-indigo-100 shadow-xs space-y-1">
              <div className="flex items-center justify-between text-indigo-700">
                <span className="text-xs font-black uppercase tracking-wider">
                  {language === 'kn' ? 'ಒಟ್ಟು ವಿದ್ಯಾರ್ಥಿಗಳು' : 'Total Students'}
                </span>
                <Users className="w-4 h-4" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-gray-900">{totalStudents}</div>
              <p className="text-[11px] text-gray-500 font-semibold">PMSHRI KPS Jodakurli</p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-emerald-100 shadow-xs space-y-1">
              <div className="flex items-center justify-between text-emerald-700">
                <span className="text-xs font-black uppercase tracking-wider">
                  {language === 'kn' ? 'ಸರಾಸರಿ ನಿಖರತೆ' : 'Avg Accuracy'}
                </span>
                <TrendingUp className="w-4 h-4" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-emerald-600">{avgAccuracy}%</div>
              <p className="text-[11px] text-emerald-700 font-semibold">🟢 FLN Target Achieved</p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-amber-100 shadow-xs space-y-1">
              <div className="flex items-center justify-between text-amber-700">
                <span className="text-xs font-black uppercase tracking-wider">
                  {language === 'kn' ? 'ಪ್ರಶ್ನೆಗಳು ಬಿಡಿಸಲಾಗಿದೆ' : 'Questions Solved'}
                </span>
                <Trophy className="w-4 h-4" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-amber-600">{totalQuestionsSolved}</div>
              <p className="text-[11px] text-amber-800 font-semibold">⭐ {totalStarsGiven} Stars Awarded</p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-rose-100 shadow-xs space-y-1">
              <div className="flex items-center justify-between text-rose-700">
                <span className="text-xs font-black uppercase tracking-wider">
                  {language === 'kn' ? 'ಹೆಚ್ಚುವರಿ ಗಮನ ಅಗತ್ಯ' : 'Need Support'}
                </span>
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-rose-600">{needsSupportCount}</div>
              <p className="text-[11px] text-rose-700 font-semibold">Students with &lt;75% score</p>
            </div>
          </div>

          {/* Roster Controls: Grade Filters, Search & Export Actions */}
          <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {/* Grade Filter Pills */}
              <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-gray-100 border border-gray-200">
                {[
                  { id: 'all', labelEn: 'All Classes', labelKn: 'ಎಲ್ಲಾ ತರಗತಿಗಳು' },
                  { id: '8', labelEn: 'Class 8', labelKn: '೮ನೇ ತರಗತಿ' },
                  { id: '9', labelEn: 'Class 9', labelKn: '೯ನೇ ತರಗತಿ' },
                  { id: '10', labelEn: 'Class 10', labelKn: '೧೦ನೇ ತರಗತಿ' },
                ].map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      soundManager.playClickSound();
                      setFilterGrade(g.id);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                      filterGrade === g.id
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {language === 'kn' ? g.labelKn : g.labelEn}
                  </button>
                ))}
              </div>

              {/* Search Box & Export */}
              <div className="flex items-center gap-2">
                <div className="relative flex-1 sm:w-64">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={language === 'kn' ? 'ವಿದ್ಯಾರ್ಥಿ ಹೆಸರು ಹುಡುಕಿ...' : 'Search student name...'}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 text-xs font-bold text-gray-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                  />
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
                </div>

                <button
                  type="button"
                  onClick={handleExportCSV}
                  className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center gap-1.5 shadow-xs transition-all active:scale-95 shrink-0"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">
                    {language === 'kn' ? 'ವರದಿ ರಫ್ತು (CSV)' : 'Export CSV'}
                  </span>
                </button>
              </div>
            </div>

            {/* Students Table */}
            <div className="overflow-x-auto rounded-2xl border border-gray-200">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-gray-200 text-gray-600 uppercase font-black tracking-wider text-[11px]">
                    <th className="py-3 px-4">Roll / Student</th>
                    <th className="py-3 px-3">Class & School</th>
                    <th className="py-3 px-3 text-center">Questions Solved</th>
                    <th className="py-3 px-3 text-center">Accuracy Rate</th>
                    <th className="py-3 px-3 text-center">⭐ Stars & XP</th>
                    <th className="py-3 px-3 text-center">Badges</th>
                    <th className="py-3 px-3">Recent Activity</th>
                    <th className="py-3 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredStudents.map((std) => (
                    <tr key={std.id} className="hover:bg-amber-50/40 transition-colors">
                      {/* Student Name & Avatar */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-base shrink-0 shadow-2xs">
                            {std.avatar}
                          </span>
                          <div>
                            <div className="font-black text-gray-900 text-xs sm:text-sm">{std.name}</div>
                            <span className="text-[10px] text-gray-400 font-mono">Roll: #{std.rollNo || '801'}</span>
                          </div>
                        </div>
                      </td>

                      {/* Class */}
                      <td className="py-3 px-3">
                        <div className="font-bold text-gray-800">Class {std.grade}</div>
                        <div className="text-[10px] text-gray-500 truncate max-w-[130px]">{std.schoolName}</div>
                      </td>

                      {/* Questions Solved */}
                      <td className="py-3 px-3 text-center">
                        <span className="font-black text-gray-900">{std.questionsAttempted}</span>
                        <span className="text-[10px] text-gray-400 block">({std.correctAnswers} correct)</span>
                      </td>

                      {/* Accuracy */}
                      <td className="py-3 px-3 text-center">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full font-black text-xs ${
                            std.accuracy >= 85
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : std.accuracy >= 75
                              ? 'bg-amber-100 text-amber-900 border border-amber-300'
                              : 'bg-rose-100 text-rose-900 border border-rose-300'
                          }`}
                        >
                          {std.accuracy}%
                        </span>
                      </td>

                      {/* Stars & XP */}
                      <td className="py-3 px-3 text-center">
                        <div className="font-black text-amber-900 flex items-center justify-center gap-1">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                          <span>{std.stars}</span>
                        </div>
                        <span className="text-[10px] text-gray-500 font-semibold">{std.xp} XP</span>
                      </td>

                      {/* Badges */}
                      <td className="py-3 px-3 text-center">
                        <span className="inline-flex items-center gap-1 font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-lg border border-purple-200">
                          <Award className="w-3 h-3" />
                          <span>{std.badgesCount}</span>
                        </span>
                      </td>

                      {/* Recent Activity */}
                      <td className="py-3 px-3">
                        <div className="font-semibold text-gray-700 line-clamp-1">{std.recentTopic}</div>
                        <span className="text-[10px] text-gray-400">{std.lastActive}</span>
                      </td>

                      {/* Action */}
                      <td className="py-3 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedStudentForModal(std)}
                          className="px-2.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center gap-1 ml-auto transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{language === 'kn' ? 'ವರದಿ' : 'Report'}</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 3. SECTION B: PRINTABLE WORKSHEET GENERATOR */}
      {activeSection === 'worksheet' && (
        <div className="space-y-6 animate-fade-in">
          {/* Printable Worksheet Card */}
          <div className="bg-white rounded-3xl border-2 border-indigo-200/90 p-5 sm:p-7 shadow-md space-y-5">
            {/* Title Header */}
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center text-2xl shrink-0 shadow-xs">
                📄
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl">🖨️</span>
                  <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
                    {language === 'kn'
                      ? 'ಮುದ್ರಿಸಬಹುದಾದ FLN ಗಣಿತ ಅಭ್ಯಾಸ ವರ್ಕ್‌ಶೀಟ್'
                      : 'Printable FLN Maths Practice Worksheet'}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-gray-500 font-semibold mt-0.5">
                  {language === 'kn'
                    ? 'ವರ್ಗ ಕೋಣೆಯ ಬೋಧನೆ ಮತ್ತು ಮೌಲ್ಯಮಾಪನಕ್ಕಾಗಿ ಸ್ವಯಂ ಪ್ರಶ್ನೆ ಪತ್ರಿಕೆ ರಚಿಸಿ ಮುದ್ರಿಸಿ.'
                    : 'Generate customized printable practice sheets with official school header & answer keys.'}
                </p>
              </div>
            </div>

            {/* Customizer Controls Bar */}
            <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Topic Selector */}
              <div>
                <label className="block text-xs font-bold text-indigo-950 mb-1">
                  {language === 'kn' ? 'ಗಣಿತ ವಿಷಯ (Topic):' : 'Math Topic:'}
                </label>
                <select
                  value={selectedTopicId}
                  onChange={(e) => handleTopicChange(e.target.value)}
                  className="w-full py-2 px-3 rounded-xl border border-indigo-200 bg-white text-xs font-bold text-gray-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                >
                  {FLN_TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {language === 'kn' ? t.titleKn : t.titleEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Grade Selector */}
              <div>
                <label className="block text-xs font-bold text-indigo-950 mb-1">
                  {language === 'kn' ? 'ತರಗತಿ (Class):' : 'Class / Grade:'}
                </label>
                <select
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(e.target.value as any)}
                  className="w-full py-2 px-3 rounded-xl border border-indigo-200 bg-white text-xs font-bold text-gray-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="8">Class 8 / ೮ನೇ ತರಗತಿ</option>
                  <option value="9">Class 9 / ೯ನೇ ತರಗತಿ</option>
                  <option value="10">Class 10 / ೧೦ನೇ ತರಗತಿ</option>
                </select>
              </div>

              {/* Question Count */}
              <div>
                <label className="block text-xs font-bold text-indigo-950 mb-1">
                  {language === 'kn' ? 'ಪ್ರಶ್ನೆಗಳ ಸಂಖ್ಯೆ:' : 'Question Count:'}
                </label>
                <div className="flex items-center gap-2">
                  <select
                    value={questionCount}
                    onChange={(e) => {
                      const count = Number(e.target.value);
                      setQuestionCount(count);
                      const fresh = getWorksheetQuestions(selectedTopicId, count, 'random');
                      setWorksheetQuestions(fresh);
                    }}
                    className="flex-1 py-2 px-3 rounded-xl border border-indigo-200 bg-white text-xs font-bold text-gray-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="4">4 Questions</option>
                    <option value="6">6 Questions (Standard)</option>
                    <option value="8">8 Questions</option>
                    <option value="10">10 Questions</option>
                  </select>

                  <button
                    type="button"
                    onClick={handleShuffleNewQuestions}
                    className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-colors"
                    title="Shuffle Questions"
                  >
                    <Shuffle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowAnswerKey(!showAnswerKey)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-black border transition-all ${
                    showAnswerKey
                      ? 'bg-amber-100 text-amber-900 border-amber-300'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {showAnswerKey ? '✓ Answer Key Visible' : 'Show Answer Key'}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPDF}
                  disabled={isGeneratingPDF}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/20 transition-all active:scale-95 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{isGeneratingPDF ? 'Generating...' : 'Download PDF'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="px-4 py-2 rounded-xl bg-gray-900 hover:bg-black text-white font-black text-xs flex items-center gap-1.5 shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Sheet</span>
                </button>
              </div>
            </div>

            {/* Printable Paper Preview Frame */}
            <div
              id="printable-worksheet-content"
              className="bg-white border-2 border-dashed border-gray-300 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs text-gray-900"
            >
              {/* Paper Header */}
              <div className="text-center space-y-1 pb-4 border-b-2 border-gray-800">
                <div className="text-xs font-black uppercase tracking-widest text-indigo-900">
                  PMSHRI KPS Jodakurli &bull; FLN Joyful Mathematics
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight uppercase">
                  FLN MATHS PRACTICE WORKSHEET
                </h3>
                <p className="text-xs font-bold text-gray-600">
                  Topic: {selectedTopic.titleEn} ({selectedTopic.titleKn}) &bull; Mentor: B.I.Janamatti Sir
                </p>

                {/* Student Fill-in Grid */}
                <div className="grid grid-cols-3 gap-2 pt-3 text-xs font-bold text-left border-t border-gray-200 mt-2">
                  <div>Student Name: _____________________</div>
                  <div>Class: {selectedGrade}th &bull; Roll No: _____</div>
                  <div>Date: ________ &bull; Marks: ___ / {worksheetQuestions.length * 2}</div>
                </div>
              </div>

              {/* Questions List */}
              <div className="space-y-6">
                {worksheetQuestions.map((q, idx) => (
                  <div key={q.id} className="space-y-2 text-sm border-b border-gray-100 pb-4">
                    <div className="flex items-start gap-2 font-bold text-gray-900">
                      <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-800 flex items-center justify-center text-xs shrink-0 font-black">
                        {idx + 1}
                      </span>
                      <div className="space-y-0.5">
                        <p>{q.questionEn}</p>
                        <p className="text-xs text-gray-500 font-medium">{q.questionKn}</p>
                      </div>
                    </div>

                    {/* Options Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pl-8 pt-1">
                      {q.options.map((opt) => (
                        <div
                          key={opt.id}
                          className={`p-2 rounded-lg border text-xs font-semibold ${
                            showAnswerKey && opt.isCorrect
                              ? 'bg-emerald-100 border-emerald-400 text-emerald-950 font-bold'
                              : 'border-gray-200 text-gray-700'
                          }`}
                        >
                          {opt.id}. {opt.textEn}
                        </div>
                      ))}
                    </div>

                    {/* Show answer key line */}
                    {showAnswerKey && (
                      <div className="pl-8 text-xs text-emerald-700 font-bold">
                        Answer: Option {q.options.find((o) => o.isCorrect)?.id} - {q.options.find((o) => o.isCorrect)?.textEn}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Paper Footer */}
              <div className="pt-4 border-t-2 border-gray-800 flex justify-between items-center text-xs font-bold text-gray-600">
                <span>Teacher Signature: __________________</span>
                <span>FLN Maths by B.I.Janamatti Sir &bull; PMSHRI KPS Jodakurli</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Detailed Student Individual Report Card Modal */}
      {selectedStudentForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border-2 border-indigo-200 p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setSelectedStudentForModal(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Student Header */}
            <div className="flex items-center gap-3.5 pb-3 border-b border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-3xl shadow-xs">
                {selectedStudentForModal.avatar}
              </div>
              <div>
                <h3 className="text-lg font-black text-gray-900">{selectedStudentForModal.name}</h3>
                <p className="text-xs text-indigo-900 font-bold">
                  Class {selectedStudentForModal.grade} &bull; {selectedStudentForModal.schoolName}
                </p>
                <span className="text-[11px] text-gray-400">Roll No: #{selectedStudentForModal.rollNo || '801'}</span>
              </div>
            </div>

            {/* Performance Grid */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-gray-500 font-semibold block">Questions</span>
                <span className="text-base font-black text-gray-900">{selectedStudentForModal.questionsAttempted}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <span className="text-emerald-700 font-semibold block">Accuracy</span>
                <span className="text-base font-black text-emerald-800">{selectedStudentForModal.accuracy}%</span>
              </div>
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
                <span className="text-amber-800 font-semibold block">Stars & XP</span>
                <span className="text-base font-black text-amber-900">⭐ {selectedStudentForModal.stars}</span>
              </div>
            </div>

            {/* FLN Competencies Progress */}
            <div className="space-y-2">
              <h4 className="text-xs font-black uppercase text-gray-500 tracking-wider">
                FLN Competency Diagnostic Breakdown
              </h4>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between font-bold">
                  <span>Number Sense & Place Value:</span>
                  <span className="text-emerald-700">🟢 90% (Mastered)</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span>Arithmetic Operations (+, -, ×, ÷):</span>
                  <span className="text-emerald-700">🟢 92% (Mastered)</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span>Fractions & Decimals:</span>
                  <span className="text-amber-700">🟡 74% (Developing)</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span>Everyday Market Math & Budgeting:</span>
                  <span className="text-emerald-700">🟢 88% (Mastered)</span>
                </div>
              </div>
            </div>

            {/* Mentor Remarks */}
            <div className="p-3 rounded-2xl bg-indigo-50 border border-indigo-200 text-xs space-y-1">
              <div className="font-black text-indigo-950 flex items-center gap-1.5">
                <span>👨‍🏫</span>
                <span>Mentor Recommendation (B.I.Janamatti Sir):</span>
              </div>
              <p className="text-indigo-900 font-medium leading-relaxed">
                Student displays outstanding speed in mental arithmetic and market calculations. Recommend daily 5-minute practice on fraction equivalence and geometry shapes.
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-md shadow-indigo-600/20"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Student Card</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedStudentForModal(null)}
                className="py-2.5 px-4 rounded-xl border border-gray-300 text-gray-700 font-bold text-xs hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
