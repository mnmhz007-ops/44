import { useState, useRef, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { useAppStore, AssignmentType } from "../store";
import { 
  ArrowRight, 
  Book, 
  CheckCircle, 
  Circle, 
  Calendar, 
  Plus, 
  Trash2,
  BookOpen,
  ChevronDown,
  Check
} from "lucide-react";

const SURAHS = [
  "الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس",
  "هود", "يوسف", "الرعد", "إبراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه",
  "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم",
  "لقمان", "السجدة", "الأحزاب", "سبأ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر",
  "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق",
  "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة",
  "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج",
  "نوح", "الجن", "المزمل", " المدثر", "القيامة", "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس",
  "التكوير", "الانفطار", "المطففين", "الانشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد",
  "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات",
  "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر",
  "المسد", "الإخلاص", "الفلق", "الناس"
];

const TYPE_LABELS: Record<AssignmentType, string> = {
  revision_daily: "مراجعة يومية",
  memorization_daily: "حفظ يومي",
  memorization_weekly: "حفظ أسبوعي",
};

export function StudentProfile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { students, assignments, addAssignment, updateAssignment, deleteAssignment } = useAppStore();
  
  const student = students.find((s) => s.id === id);
  const studentAssignments = assignments
    .filter((a) => a.studentId === id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isSurahDropdownOpen, setIsSurahDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    type: "memorization_daily" as AssignmentType,
    surahs: ["البقرة"],
    amount: "",
    date: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsSurahDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!student) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-500 space-y-4">
        <p>الطالب غير موجود</p>
        <Link to="/students" className="text-emerald-600 hover:underline flex items-center gap-2">
          <ArrowRight className="w-4 h-4" /> العودة لقائمة الطلاب
        </Link>
      </div>
    );
  }

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.surahs.length > 0 && formData.amount) {
      addAssignment({
        studentId: student.id,
        type: formData.type,
        surah: formData.surahs.join("، "),
        amount: formData.amount,
        date: formData.date,
        status: "pending",
      });
      setIsAddOpen(false);
      setFormData({ ...formData, amount: "" });
    }
  };

  const toggleStatus = (assignmentId: string, currentStatus: string) => {
    updateAssignment(assignmentId, {
      status: currentStatus === "completed" ? "pending" : "completed",
    });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-slate-200 pb-4">
        <button
          onClick={() => navigate("/students")}
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 text-lg shrink-0">
              {student.name.charAt(0)}
            </div>
            {student.name}
          </h2>
          <p className="text-slate-500 mt-1 mr-14 text-sm font-medium">{student.grade}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content (Assignments) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-800">سجل المهام</h3>
            <button
              onClick={() => setIsAddOpen(true)}
              className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-emerald-700 transition-colors shadow-sm inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>مهمة جديدة</span>
            </button>
          </div>

          {/* Add Assignment Form Inline */}
          {isAddOpen && (
            <div className="bg-white rounded-2xl shadow-sm border border-emerald-200 p-6 animate-in slide-in-from-top-4 fade-in duration-200 relative z-10">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-slate-800 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-emerald-500" />
                  إضافة مقرر
                </h4>
                <button 
                  onClick={() => setIsAddOpen(false)}
                  className="text-slate-400 hover:text-slate-600 text-xl font-light"
                >
                  &times;
                </button>
              </div>
              
              <form onSubmit={handleAdd} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">نوع المقرر</label>
                    <select
                      value={formData.type}
                      onChange={(e) => {
                        const newType = e.target.value as AssignmentType;
                        setFormData((prev) => ({
                          ...prev,
                          type: newType,
                          surahs: newType !== 'revision_daily' && prev.surahs.length > 1 ? [prev.surahs[0]] : prev.surahs
                        }));
                      }}
                      className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    >
                      <option value="memorization_daily">حفظ يومي</option>
                      <option value="memorization_weekly">حفظ أسبوعي</option>
                      <option value="revision_daily">مراجعة يومية</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">التاريخ</label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    />
                  </div>
                  <div className="relative" ref={dropdownRef}>
                    <label className="block text-sm font-medium text-slate-700 mb-1">السورة</label>
                    <div 
                      className="w-full border border-slate-300 rounded-lg px-4 py-2 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-emerald-500 outline-none transition-all bg-white cursor-pointer flex justify-between items-center"
                      onClick={() => setIsSurahDropdownOpen(!isSurahDropdownOpen)}
                    >
                      <span className="truncate">
                        {formData.surahs.length > 0 ? formData.surahs.join("، ") : "اختر السورة"}
                      </span>
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    </div>
                    
                    {isSurahDropdownOpen && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-60 overflow-y-auto p-1">
                        {SURAHS.map((s) => {
                          const isSelected = formData.surahs.includes(s);
                          return (
                            <div 
                              key={s}
                              className="px-3 py-2 hover:bg-emerald-50 rounded-md cursor-pointer flex items-center justify-between text-sm"
                              onClick={() => {
                                if (formData.type === 'revision_daily') {
                                  setFormData(prev => ({
                                    ...prev,
                                    surahs: isSelected 
                                      ? prev.surahs.filter(item => item !== s) 
                                      : [...prev.surahs, s]
                                  }));
                                } else {
                                  setFormData(prev => ({
                                    ...prev,
                                    surahs: [s]
                                  }));
                                  setIsSurahDropdownOpen(false);
                                }
                              }}
                            >
                              <span>{s}</span>
                              {isSelected && <Check className="w-4 h-4 text-emerald-600" />}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">المقدار (آيات/صفحات)</label>
                    <input
                      type="text"
                      required
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      placeholder="مثال: من آية 1 إلى 15"
                      className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="bg-emerald-600 text-white rounded-lg px-6 py-2 font-medium hover:bg-emerald-700 transition-colors"
                  >
                    حفظ المقرر
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Assignments List */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 divide-y divide-slate-100">
            {studentAssignments.length > 0 ? (
              studentAssignments.map((assignment) => (
                <div key={assignment.id} className="p-4 hover:bg-slate-50/50 transition-colors flex items-center justify-between group">
                  <div className="flex items-start gap-4">
                    <button
                      onClick={() => toggleStatus(assignment.id, assignment.status)}
                      className={`mt-1 flex-shrink-0 transition-colors ${
                        assignment.status === "completed" ? "text-emerald-500" : "text-slate-300 hover:text-emerald-400"
                      }`}
                    >
                      {assignment.status === "completed" ? (
                        <CheckCircle className="w-6 h-6" />
                      ) : (
                        <Circle className="w-6 h-6" />
                      )}
                    </button>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs px-2 py-1 rounded-md font-bold
                          ${assignment.type === 'revision_daily' ? 'bg-blue-100 text-blue-700' : 
                            assignment.type === 'memorization_weekly' ? 'bg-purple-100 text-purple-700' : 
                            'bg-emerald-100 text-emerald-700'}`}
                        >
                          {TYPE_LABELS[assignment.type]}
                        </span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {assignment.date}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-2 mb-1">
                        {assignment.surah.split("، ").map((s, idx) => (
                          <span key={idx} className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md text-sm font-bold border border-slate-200">
                            سورة {s}
                          </span>
                        ))}
                      </div>
                      <p className="text-sm text-slate-600 flex items-center gap-1 mt-1">
                        <Book className="w-4 h-4 text-slate-400" />
                        {assignment.amount}
                      </p>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => {
                      if (window.confirm("هل أنت متأكد من حذف هذا المقرر؟")) {
                        deleteAssignment(assignment.id);
                      }
                    }}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                    title="حذف"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-slate-500">
                لا يوجد مهام مسجلة لهذا الطالب حتى الآن.
              </div>
            )}
          </div>
        </div>

        {/* Sidebar stats */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-4">إحصائيات الطالب</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                <span className="text-slate-600 text-sm">إجمالي المهام المنجزة</span>
                <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                  {studentAssignments.filter(a => a.status === 'completed').length}
                </span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                <span className="text-slate-600 text-sm">المهام قيد الانتظار</span>
                <span className="font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-md">
                  {studentAssignments.filter(a => a.status === 'pending').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600 text-sm">نسبة الإنجاز الكلية</span>
                <span className="font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                  {studentAssignments.length > 0 
                    ? Math.round((studentAssignments.filter(a => a.status === 'completed').length / studentAssignments.length) * 100)
                    : 0}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
