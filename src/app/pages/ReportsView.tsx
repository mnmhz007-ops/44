import { useState } from "react";
import { useAppStore, AssignmentType } from "../store";
import { FileText, Calendar, Filter, CheckCircle, Circle, Download } from "lucide-react";
import { format, subDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";
import { ar } from "date-fns/locale";

type ReportType = "weekly" | "monthly";

const TYPE_LABELS: Record<AssignmentType, string> = {
  revision_daily: "مراجعة يومية",
  memorization_daily: "حفظ يومي",
  memorization_weekly: "حفظ أسبوعي",
};

export function ReportsView() {
  const { students, assignments } = useAppStore();
  const [reportType, setReportType] = useState<ReportType>("weekly");
  const [selectedStudent, setSelectedStudent] = useState<string>("all");

  const today = new Date();
  
  let startDate: Date;
  let endDate: Date;

  if (reportType === "weekly") {
    // Start of the week (Saturday for many Arab countries, but date-fns defaults to Sunday, let's use default or just subtract 7 days)
    startDate = startOfWeek(today, { weekStartsOn: 6 }); // Starts on Saturday
    endDate = endOfWeek(today, { weekStartsOn: 6 });
  } else {
    startDate = startOfMonth(today);
    endDate = endOfMonth(today);
  }

  const filteredAssignments = assignments.filter((a) => {
    const assignDate = new Date(a.date);
    const inRange = isWithinInterval(assignDate, { start: startDate, end: endDate });
    const isStudentMatch = selectedStudent === "all" || a.studentId === selectedStudent;
    return inRange && isStudentMatch;
  });

  const completed = filteredAssignments.filter((a) => a.status === "completed").length;
  const total = filteredAssignments.length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">تقارير الإنجاز</h2>
          <p className="text-slate-500 mt-1">عرض ومتابعة تقارير الطلاب الأسبوعية والشهرية</p>
        </div>
        <button
          onClick={handlePrint}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-emerald-700 transition-colors shadow-sm inline-flex items-center gap-2"
        >
          <Download className="w-5 h-5" />
          <span>طباعة التقرير</span>
        </button>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 items-center print:hidden">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <Filter className="w-5 h-5 text-slate-400" />
          <span className="font-medium text-slate-700">تصفية حسب:</span>
        </div>
        
        <select
          value={reportType}
          onChange={(e) => setReportType(e.target.value as ReportType)}
          className="border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none w-full md:w-48 bg-slate-50"
        >
          <option value="weekly">تقرير أسبوعي</option>
          <option value="monthly">تقرير شهري</option>
        </select>

        <select
          value={selectedStudent}
          onChange={(e) => setSelectedStudent(e.target.value)}
          className="border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none w-full md:w-64 bg-slate-50"
        >
          <option value="all">جميع الطلاب</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 print:shadow-none print:border-none print:p-0">
        <div className="text-center mb-8 pb-8 border-b border-slate-200">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            {reportType === "weekly" ? "التقرير الأسبوعي" : "التقرير الشهري"} 
            {selectedStudent !== "all" && ` - للطالب ${students.find(s => s.id === selectedStudent)?.name}`}
          </h1>
          <p className="text-slate-500 flex items-center justify-center gap-2">
            <Calendar className="w-4 h-4" />
            من {format(startDate, 'dd MMMM yyyy', { locale: ar })} إلى {format(endDate, 'dd MMMM yyyy', { locale: ar })}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100 text-center">
            <h4 className="text-emerald-800 font-semibold mb-2">المهام المنجزة</h4>
            <p className="text-4xl font-bold text-emerald-600">{completed}</p>
          </div>
          <div className="bg-amber-50 p-6 rounded-xl border border-amber-100 text-center">
            <h4 className="text-amber-800 font-semibold mb-2">قيد الانتظار</h4>
            <p className="text-4xl font-bold text-amber-600">{total - completed}</p>
          </div>
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 text-center">
            <h4 className="text-blue-800 font-semibold mb-2">نسبة الإنجاز</h4>
            <p className="text-4xl font-bold text-blue-600">{percentage}%</p>
          </div>
        </div>

        <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <FileText className="w-6 h-6 text-emerald-600" />
          تفاصيل المقررات
        </h3>

        {filteredAssignments.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">التاريخ</th>
                  {selectedStudent === "all" && <th className="px-6 py-4">الطالب</th>}
                  <th className="px-6 py-4">النوع</th>
                  <th className="px-6 py-4">السورة</th>
                  <th className="px-6 py-4">المقدار</th>
                  <th className="px-6 py-4 text-center">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAssignments.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((assignment) => {
                  const studentName = students.find(s => s.id === assignment.studentId)?.name || 'مجهول';
                  return (
                    <tr key={assignment.id} className="hover:bg-slate-50/50">
                      <td className="px-6 py-4 whitespace-nowrap">{assignment.date}</td>
                      {selectedStudent === "all" && (
                        <td className="px-6 py-4 font-medium text-slate-800">{studentName}</td>
                      )}
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2 py-1 rounded-md font-bold
                          ${assignment.type === 'revision_daily' ? 'bg-blue-100 text-blue-700' : 
                            assignment.type === 'memorization_weekly' ? 'bg-purple-100 text-purple-700' : 
                            'bg-emerald-100 text-emerald-700'}`}
                        >
                          {TYPE_LABELS[assignment.type]}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium">
                        <div className="flex flex-wrap gap-1.5 justify-end">
                          {assignment.surah.split("، ").map((s, idx) => (
                            <span key={idx} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md text-xs font-bold border border-slate-200">
                              {s}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{assignment.amount}</td>
                      <td className="px-6 py-4 text-center">
                        {assignment.status === "completed" ? (
                          <span className="inline-flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full text-xs font-bold">
                            <CheckCircle className="w-4 h-4" /> منجز
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-1 rounded-full text-xs font-bold">
                            <Circle className="w-4 h-4" /> غير منجز
                          </span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-10 text-slate-500 bg-slate-50 rounded-xl border border-slate-100">
            لا يوجد بيانات مسجلة في هذه الفترة
          </div>
        )}
      </div>
    </div>
  );
}
