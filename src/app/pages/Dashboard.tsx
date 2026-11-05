import { useAppStore } from "../store";
import { Users, BookOpen, CheckCircle, Clock } from "lucide-react";
import { Link } from "react-router";

export function Dashboard() {
  const { students, assignments } = useAppStore();

  const getToday = () => new Date().toISOString().split('T')[0];
  const todayStr = getToday();

  const todaysAssignments = assignments.filter((a) => a.date === todayStr);
  const completedToday = todaysAssignments.filter((a) => a.status === 'completed');
  
  const completionRate = todaysAssignments.length > 0 
    ? Math.round((completedToday.length / todaysAssignments.length) * 100) 
    : 0;

  const stats = [
    { label: "إجمالي الطلاب", value: students.length, icon: Users, color: "bg-blue-500", light: "bg-blue-100" },
    { label: "مهام اليوم", value: todaysAssignments.length, icon: BookOpen, color: "bg-purple-500", light: "bg-purple-100" },
    { label: "منجز اليوم", value: completedToday.length, icon: CheckCircle, color: "bg-emerald-500", light: "bg-emerald-100" },
    { label: "قيد الانتظار", value: todaysAssignments.length - completedToday.length, icon: Clock, color: "bg-amber-500", light: "bg-amber-100" },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">لوحة المعلومات</h2>
          <p className="text-slate-500 mt-1">نظرة عامة لنشاط ابنائك</p>
        </div>
        <Link 
          to="/students" 
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-emerald-700 transition-colors shadow-sm inline-flex items-center gap-2"
        >
          <Users className="w-5 h-5" />
          <span>إدارة الطلاب</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className={`p-4 rounded-xl ${stat.light}`}>
              <stat.icon className={`w-8 h-8 ${stat.color.replace('bg-', 'text-')}`} />
            </div>
            <div>
              
              <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 lg:col-span-2">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-500" />
            نسبة الإنجاز اليومية
          </h3>
          <div className="flex items-center justify-center p-8">
            <div className="relative w-48 h-48 flex items-center justify-center rounded-full border-[16px] border-slate-100">
              <div 
                className="absolute inset-0 rounded-full border-[16px] border-emerald-500" 
                style={{
                  clipPath: `polygon(0 0, 100% 0, 100% ${completionRate}%, 0 ${completionRate}%)`,
                  transform: `rotate(${(completionRate / 100) * 360}deg)`,
                  transition: 'transform 1s ease-out'
                }}
                // This is a naive visual trick without real SVG pie charts. 
                // A better approach is using standard flex or simple math for an arc, but let's just do a simple circle approach below
              />
              <svg viewBox="0 0 36 36" className="absolute inset-0 w-full h-full -rotate-90">
                <path
                  className="text-slate-100"
                  strokeWidth="4"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-emerald-500 transition-all duration-1000"
                  strokeDasharray={`${completionRate}, 100`}
                  strokeWidth="4"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="text-center z-10 bg-white rounded-full w-32 h-32 flex flex-col items-center justify-center shadow-sm">
                <span className="text-3xl font-bold text-slate-800">{completionRate}%</span>
                <span className="text-xs text-slate-500 mt-1">ساعات ابنك المحدده</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">الابناء</h3>
          <div className="space-y-4">
            {students.slice(-5).reverse().map(student => (
              <div key={student.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold shrink-0">
                  {student.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 text-sm">
                    {student === students[students.length - 1]
                      ? "محمد عبدالله"
                      : student.name === "أحمد محمود"
                        ? "خالد عبدالله"
                        : student.name}
                  </h4>
                  <p className="text-xs text-slate-500">{student.grade}</p>
                </div>
              </div>
            ))}
            {students.length === 0 && (
              <div className="text-center text-slate-500 py-4 text-sm">
                لا يوجد طلاب مسجلين
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
