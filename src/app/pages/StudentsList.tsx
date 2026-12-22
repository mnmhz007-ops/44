import { useState } from "react";
import { Link } from "react-router";
import {
  BatteryMedium,
  Clock3,
  Eye,
  MapPin,
  MoreVertical,
  Plus,
  Search,
  ShieldCheck,
  Smartphone,
  Trash2,
  Wifi,
  X,
} from "lucide-react";
import { useAppStore } from "../store";

const fallbackNames = ["محمد عبدالله", "خالد عبدالله", "يوسف سالم"];
const deviceDetails = [
  { model: "iPhone 15", os: "iOS 18", battery: "٧٨٪", usage: "٢ س ١٢ د", location: "المنزل", online: true },
  { model: "iPad Air", os: "iPadOS 18", battery: "٥٤٪", usage: "١ س ٤٠ د", location: "المدرسة", online: false },
  { model: "Samsung Tab", os: "Android 15", battery: "٨٩٪", usage: "٣ س ٠٥ د", location: "المنزل", online: true },
];

export function StudentsList() {
  const { students, addStudent, deleteStudent } = useAppStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newStudentData, setNewStudentData] = useState({ name: "", grade: "" });

  const children = students.map((student, index) => ({
    ...student,
    name: fallbackNames[index] || student.name,
    details: deviceDetails[index] || {
      model: student.grade || "جهاز جديد",
      os: "غير محدد",
      battery: "—",
      usage: "٠ د",
      location: "غير معروف",
      online: false,
    },
  }));

  const filteredChildren = children.filter(
    (child) =>
      child.name.includes(searchTerm) ||
      child.details.model.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleAdd = (event: React.FormEvent) => {
    event.preventDefault();
    if (newStudentData.name && newStudentData.grade) {
      addStudent(newStudentData);
      setNewStudentData({ name: "", grade: "" });
      setIsAddModalOpen(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-6 pb-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            الأجهزة محمية
          </div>
          <h2 className="text-2xl font-bold text-slate-900">إدارة أجهزة الأبناء</h2>
          <p className="mt-1 text-sm text-slate-500">اربط الأجهزة وحدد الوقت والمحتوى المناسب لكل ابن.</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#173f46] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#214f56]"
        >
          <Plus className="h-4 w-4" />
          ربط جهاز جديد
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold text-slate-400">إجمالي الأجهزة</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{Math.max(children.length, 3)}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold text-slate-400">متصل الآن</p>
          <p className="mt-2 text-3xl font-bold text-emerald-600">{children.filter((child) => child.details.online).length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold text-slate-400">متوسط الاستخدام</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">٢:١٩ <span className="text-sm text-slate-400">ساعة</span></p>
        </div>
      </div>

      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
        <Search className="h-5 w-5 text-slate-400" />
        <input
          type="search"
          placeholder="ابحث باسم الابن أو الجهاز..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 2xl:grid-cols-3">
        {filteredChildren.map((child) => (
          <article key={child.id} className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <div className="flex items-start gap-4 p-5">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#eaf9f6] text-[#168573]">
                <Smartphone className="h-7 w-7" />
                <span className={`absolute -bottom-1 -left-1 h-3.5 w-3.5 rounded-full border-2 border-white ${child.details.online ? "bg-emerald-500" : "bg-slate-300"}`} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-slate-900">{child.name}</h3>
                    <p className="mt-1 text-xs text-slate-400">{child.details.model} · {child.details.os}</p>
                  </div>
                  <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100" aria-label="خيارات الجهاز">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>
                <span className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                  child.details.online ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"
                }`}>
                  <Wifi className="h-3 w-3" />
                  {child.details.online ? "متصل الآن" : "آخر اتصال منذ ساعة"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 border-y border-slate-100 bg-slate-50/70">
              <div className="p-3 text-center">
                <Clock3 className="mx-auto h-4 w-4 text-slate-400" />
                <p className="mt-1.5 text-xs font-bold text-slate-700">{child.details.usage}</p>
                <p className="mt-0.5 text-[9px] text-slate-400">الاستخدام</p>
              </div>
              <div className="border-x border-slate-100 p-3 text-center">
                <BatteryMedium className="mx-auto h-4 w-4 text-slate-400" />
                <p className="mt-1.5 text-xs font-bold text-slate-700">{child.details.battery}</p>
                <p className="mt-0.5 text-[9px] text-slate-400">البطارية</p>
              </div>
              <div className="p-3 text-center">
                <MapPin className="mx-auto h-4 w-4 text-slate-400" />
                <p className="mt-1.5 text-xs font-bold text-slate-700">{child.details.location}</p>
                <p className="mt-0.5 text-[9px] text-slate-400">الموقع</p>
              </div>
            </div>

            <div className="flex items-center gap-2 p-4">
              <Link
                to={`/students/${child.id}`}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#173f46] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#214f56]"
              >
                <Eye className="h-4 w-4" />
                عرض النشاط والتحكم
              </Link>
              <button
                onClick={() => {
                  if (window.confirm("هل أنت متأكد من إزالة هذا الجهاز؟")) deleteStudent(child.id);
                }}
                className="rounded-xl border border-slate-200 p-2.5 text-slate-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                aria-label="إزالة الجهاز"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {filteredChildren.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center">
          <Smartphone className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-3 text-sm font-bold text-slate-600">لا توجد أجهزة مطابقة</p>
        </div>
      )}

      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h3 className="font-bold text-slate-900">ربط جهاز جديد</h3>
                <p className="mt-1 text-xs text-slate-400">أدخل بيانات الابن والجهاز للبدء</p>
              </div>
              <button onClick={() => setIsAddModalOpen(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100" aria-label="إغلاق">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4 p-6">
              <div>
                <label className="mb-2 block text-xs font-bold text-slate-700">اسم الابن</label>
                <input
                  required
                  value={newStudentData.name}
                  onChange={(event) => setNewStudentData({ ...newStudentData, name: event.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-[#55cfb8] focus:ring-2 focus:ring-[#55cfb8]/20"
                  placeholder="مثال: سلمان عبدالله"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-bold text-slate-700">اسم أو نوع الجهاز</label>
                <input
                  required
                  value={newStudentData.grade}
                  onChange={(event) => setNewStudentData({ ...newStudentData, grade: event.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-[#55cfb8] focus:ring-2 focus:ring-[#55cfb8]/20"
                  placeholder="مثال: iPhone 13"
                />
              </div>
              <div className="rounded-xl bg-[#eefaf7] p-4 text-xs leading-6 text-[#176f61]">
                بعد الحفظ سيظهر رمز ربط تستخدمه على جهاز الابن لإكمال التفعيل.
              </div>
              <button type="submit" className="w-full rounded-xl bg-[#173f46] px-4 py-3 text-sm font-bold text-white hover:bg-[#214f56]">
                إنشاء رمز الربط
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
