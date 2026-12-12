import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type Student = {
  id: string;
  name: string;
  grade: string;
};

export type AssignmentType = 'revision_daily' | 'memorization_daily' | 'memorization_weekly';

export type Assignment = {
  id: string;
  studentId: string;
  type: AssignmentType;
  surah: string;
  amount: string;
  date: string; // YYYY-MM-DD
  status: 'pending' | 'completed';
};

interface AppState {
  students: Student[];
  assignments: Assignment[];
  addStudent: (student: Omit<Student, 'id'>) => void;
  updateStudent: (id: string, data: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  addAssignment: (assignment: Omit<Assignment, 'id'>) => void;
  updateAssignment: (id: string, data: Partial<Assignment>) => void;
  deleteAssignment: (id: string) => void;
}

const getToday = () => new Date().toISOString().split('T')[0];
const getYesterday = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
};

const initialStudents: Student[] = [
  { id: '1', name: 'محمد عبدالله', grade: '١٢ سنة · iPhone 15' },
  { id: '2', name: 'خالد عبدالله', grade: '٩ سنوات · iPad Air' },
  { id: '3', name: 'يوسف سالم', grade: '١٥ سنة · Samsung Tab' },
];

const initialAssignments: Assignment[] = [
  { id: '101', studentId: '1', type: 'memorization_daily', surah: 'البقرة', amount: 'الآيات ١-١٠', date: getToday(), status: 'pending' },
  { id: '102', studentId: '1', type: 'revision_daily', surah: 'آل عمران', amount: 'الربع الأول', date: getToday(), status: 'completed' },
  { id: '103', studentId: '2', type: 'memorization_daily', surah: 'النبأ', amount: 'الآيات ١-٢٠', date: getYesterday(), status: 'completed' },
  { id: '104', studentId: '2', type: 'revision_daily', surah: 'المرسلات', amount: 'السورة كاملة', date: getYesterday(), status: 'pending' },
  { id: '105', studentId: '3', type: 'memorization_weekly', surah: 'الكهف', amount: 'الصفحة الأولى والثانية', date: getToday(), status: 'pending' },
];

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('quran_app_students');
    return saved ? JSON.parse(saved) : initialStudents;
  });

  const [assignments, setAssignments] = useState<Assignment[]>(() => {
    const saved = localStorage.getItem('quran_app_assignments');
    return saved ? JSON.parse(saved) : initialAssignments;
  });

  useEffect(() => {
    localStorage.setItem('quran_app_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('quran_app_assignments', JSON.stringify(assignments));
  }, [assignments]);

  const addStudent = (student: Omit<Student, 'id'>) => {
    setStudents((prev) => [...prev, { ...student, id: crypto.randomUUID() }]);
  };

  const updateStudent = (id: string, data: Partial<Student>) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));
  };

  const deleteStudent = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setAssignments((prev) => prev.filter((a) => a.studentId !== id)); // cascading delete
  };

  const addAssignment = (assignment: Omit<Assignment, 'id'>) => {
    setAssignments((prev) => [...prev, { ...assignment, id: crypto.randomUUID() }]);
  };

  const updateAssignment = (id: string, data: Partial<Assignment>) => {
    setAssignments((prev) => prev.map((a) => (a.id === id ? { ...a, ...data } : a)));
  };

  const deleteAssignment = (id: string) => {
    setAssignments((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        students,
        assignments,
        addStudent,
        updateStudent,
        deleteStudent,
        addAssignment,
        updateAssignment,
        deleteAssignment,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppStore must be used within AppProvider');
  return context;
}
