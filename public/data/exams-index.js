import { TOAN_EXAMS } from './toan.js';
import { VAN_EXAMS } from './van.js';
import { KTPL_EXAMS } from './ktpl.js';
import { SU_EXAMS } from './su.js';

export const SUBJECT_META = {
  toan: {
    id: 'toan',
    name: 'Toán học',
    shortName: 'Toán',
    icon: '📐',
    color: '#2563eb',
    badgeBg: 'rgba(37, 99, 235, 0.12)',
    duration: '90 phút',
    structure: '12 TN + 4 Đúng/Sai + 6 Trả lời ngắn'
  },
  van: {
    id: 'van',
    name: 'Ngữ văn',
    shortName: 'Văn',
    icon: '📖',
    color: '#b45309',
    badgeBg: 'rgba(180, 83, 9, 0.12)',
    duration: '120 phút',
    structure: 'Đọc hiểu (4,0đ) + Viết (6,0đ)'
  },
  ktpl: {
    id: 'ktpl',
    name: 'Giáo dục Kinh tế và Pháp luật',
    shortName: 'Kinh tế & PL',
    icon: '⚖️',
    color: '#059669',
    badgeBg: 'rgba(5, 150, 105, 0.12)',
    duration: '50 phút',
    structure: '24 TN + 4 Đúng/Sai tình huống'
  },
  su: {
    id: 'su',
    name: 'Lịch sử',
    shortName: 'Sử',
    icon: '🏛️',
    color: '#dc2626',
    badgeBg: 'rgba(220, 38, 38, 0.12)',
    duration: '50 phút',
    structure: '24 TN + 4 Đúng/Sai tư liệu'
  }
};

export const ALL_EXAMS = [
  ...TOAN_EXAMS,
  ...VAN_EXAMS,
  ...KTPL_EXAMS,
  ...SU_EXAMS
];

export function getExamById(id) {
  return ALL_EXAMS.find((e) => e.id === id) || null;
}

export function getExamsByFilter({ subject = 'all', year = 'all' } = {}) {
  return ALL_EXAMS.filter((e) => {
    const matchSub = subject === 'all' || e.subject === subject;
    const matchYear = year === 'all' || String(e.year) === String(year);
    return matchSub && matchYear;
  });
}

export function getAllQuestionsFlat(exam) {
  const list = [];
  let globalIndex = 1;
  for (const sec of exam.sections) {
    for (const q of sec.questions) {
      list.push({ ...q, sectionId: sec.id, sectionTitle: sec.title, globalIndex: globalIndex++ });
    }
  }
  return list;
}

export function getExamStats() {
  let totalQuestions = 0;
  let totalFigures = 0;
  for (const exam of ALL_EXAMS) {
    if (exam.overviewDiagramSvg) totalFigures++;
    for (const sec of exam.sections) {
      totalQuestions += sec.questions.length;
      for (const q of sec.questions) {
        if (q.figureSvg) totalFigures++;
      }
    }
  }
  return {
    totalExams: ALL_EXAMS.length,
    totalQuestions,
    totalFigures,
    years: [2025, 2026],
    subjects: Object.keys(SUBJECT_META)
  };
}
