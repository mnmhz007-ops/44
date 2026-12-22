import { useState } from "react";
import {
  Ban,
  CalendarDays,
  CheckCircle2,
  Download,
  Filter,
  Globe2,
  MonitorSmartphone,
  ShieldAlert,
  TrendingDown,
} from "lucide-react";
import { useAppStore } from "../store";

const reports = [
  { child: "محمد عبدالله", type: "محاولة محجوبة", detail: "unsafe-games.com", category: "ألعاب غير مناسبة", time: "اليوم، ٤:٢٠ م", status: "محظور" },
  { child: "خالد عبدالله", type: "تطبيق مستخدم", detail: "YouTube Kids", category: "ترفيه آمن", time: "اليوم، ٣:٤٥ م", status: "مسموح" },
  { child: "محمد عبدالله", type: "محاولة محجوبة", detail: "unknown-chat.net", category: "محادثات مجهولة", time: "اليوم، ١:١٠ م", status: "محظور" },
  { child: "يوسف سالم", type: "موقع تمت زيارته", detail: "wikipedia.org", category: "تعليم", time: "أمس، ٨:٣٠ م", status: "مسموح" },
  { child: "خالد عبدالله", type: "انتهاء الوقت", detail: "اكتمل الحد اليومي", category: "الحدود الزمنية", time: "أمس، ٧:٠٠ م", status: "تنبيه" },
];

export function ReportsView() {
  const { students } = useAppStore();
  const [selectedChild, setSelectedChild] = useState("الكل");
  const [selectedStatus, setSelectedStatus] = useState("الكل");

  const filteredReports = reports.filter(
    (report) =>
      (selectedChild === "الكل" || report.child === selectedChild) &&
      (selectedStatus === "الكل" || report.status === selectedStatus),
  );

  return (
    <div className="mx-auto max-w-[1440px] space-y-6 pb-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">التقارير والنشاط</h2>
          <p className="mt-1 text-sm text-slate-500">ملخص شامل لاستخدام الأجهزة ومحاولات الوصول المحجوبة.</p>
        </div>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#173f46] px-5 py-3 text-sm font-bold text-white print:hidden"
        >
          <Download className="h-4 w-4" />
          تصدير التقرير
        </button>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "إجمالي وقت الشاشة", value: "١٨س ٤٥د", note: "أقل ١٢٪ من الأسبوع الماضي", icon: MonitorSmartphone, color: "text-cyan-700 bg-cyan-50" },
          { label: "محاولات محجوبة", value: "١٢", note: "تم حجبها جميعاً", icon: ShieldAlert, color: "text-rose-600 bg-rose-50" },
          { label: "مواقع آمنة", value: "٤٧", note: "خلال آخر ٧ أيام", icon: Globe2, color: "text-sky-600 bg-sky-50" },
          { label: "تحسن الاستخدام", value: "١٢٪", note: "انخفاض وقت الشاشة", icon: TrendingDown, color: "text-emerald-700 bg-emerald-50" },
        ].map((item) => (
          <article key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400">{item.label}</p>
                <p className="mt-2 text-2xl font-bold text-slate-900">{item.value}</p>
              </div>
              <div className={`rounded-xl p-3 ${item.color}`}><item.icon className="h-5 w-5" /></div>
            </div>
            <p className="mt-4 border-t border-slate-100 pt-3 text-[11px] text-slate-400">{item.note}</p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="font-bold text-slate-900">سجل النشاط والحماية</h3>
            <p className="mt-1 text-xs text-slate-400">آخر الأحداث المسجلة على أجهزة الأبناء</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row print:hidden">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3">
              <Filter className="h-4 w-4 text-slate-400" />
              <select value={selectedChild} onChange={(event) => setSelectedChild(event.target.value)} className="bg-transparent py-2.5 text-xs outline-none">
                <option>الكل</option>
                <option>محمد عبدالله</option>
                <option>خالد عبدالله</option>
                {students.length > 2 && <option>يوسف سالم</option>}
              </select>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3">
              <CalendarDays className="h-4 w-4 text-slate-400" />
              <select value={selectedStatus} onChange={(event) => setSelectedStatus(event.target.value)} className="bg-transparent py-2.5 text-xs outline-none">
                <option>الكل</option>
                <option>محظور</option>
                <option>مسموح</option>
                <option>تنبيه</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-right text-sm">
            <thead className="bg-slate-50 text-xs text-slate-400">
              <tr>
                <th className="px-5 py-4 font-semibold">الابن</th>
                <th className="px-5 py-4 font-semibold">نوع النشاط</th>
                <th className="px-5 py-4 font-semibold">التفاصيل</th>
                <th className="px-5 py-4 font-semibold">التصنيف</th>
                <th className="px-5 py-4 font-semibold">الوقت</th>
                <th className="px-5 py-4 font-semibold">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredReports.map((report) => (
                <tr key={`${report.child}-${report.time}`} className="hover:bg-slate-50/60">
                  <td className="px-5 py-4 font-bold text-slate-800">{report.child}</td>
                  <td className="px-5 py-4 text-slate-600">{report.type}</td>
                  <td dir={report.detail.includes(".") ? "ltr" : "rtl"} className="px-5 py-4 text-right font-semibold text-slate-700">{report.detail}</td>
                  <td className="px-5 py-4 text-slate-500">{report.category}</td>
                  <td className="px-5 py-4 text-xs text-slate-400">{report.time}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      report.status === "محظور"
                        ? "bg-rose-50 text-rose-600"
                        : report.status === "مسموح"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                    }`}>
                      {report.status === "محظور" ? <Ban className="h-3 w-3" /> : <CheckCircle2 className="h-3 w-3" />}
                      {report.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
