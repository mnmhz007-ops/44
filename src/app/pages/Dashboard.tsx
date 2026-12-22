import { useState } from "react";
import { Link } from "react-router";
import {
  AlertTriangle,
  ArrowUpLeft,
  Ban,
  Clock3,
  Gamepad2,
  Globe2,
  LockKeyhole,
  MonitorSmartphone,
  MoreHorizontal,
  Pause,
  Play,
  ShieldCheck,
  Smartphone,
  Users,
  Youtube,
} from "lucide-react";
import { useAppStore } from "../store";

const weeklyUsage = [
  { day: "السبت", hours: 2.1 },
  { day: "الأحد", hours: 3.4 },
  { day: "الاثنين", hours: 2.8 },
  { day: "الثلاثاء", hours: 4.2 },
  { day: "الأربعاء", hours: 3.1 },
  { day: "الخميس", hours: 4.7 },
  { day: "اليوم", hours: 2 },
];

const appUsage = [
  { name: "YouTube", category: "ترفيه", time: "٤٥ دقيقة", percent: 78, icon: Youtube, color: "bg-red-50 text-red-500" },
  { name: "Minecraft", category: "ألعاب", time: "٣٢ دقيقة", percent: 58, icon: Gamepad2, color: "bg-violet-50 text-violet-500" },
  { name: "Chrome", category: "تصفح", time: "٢٤ دقيقة", percent: 44, icon: Globe2, color: "bg-sky-50 text-sky-500" },
];

const blockedSites = [
  { domain: "unsafe-games.com", time: "منذ ١٢ دقيقة", reason: "محتوى ألعاب غير مناسب" },
  { domain: "unknown-chat.net", time: "منذ ساعة", reason: "موقع محادثات محظور" },
];

const displayNames = ["محمد عبدالله", "خالد عبدالله", "يوسف سالم"];

export function Dashboard() {
  const { students } = useAppStore();
  const [selectedChild, setSelectedChild] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const children = students.length
    ? students.map((student, index) => ({
        ...student,
        name: displayNames[index] || student.name,
        device: index === 1 ? "iPad Air" : index === 2 ? "Samsung Tab" : "iPhone 15",
        status: index === 1 ? "غير متصل" : "متصل الآن",
      }))
    : [
        { id: "1", name: "محمد عبدالله", grade: "١٢ سنة", device: "iPhone 15", status: "متصل الآن" },
        { id: "2", name: "خالد عبدالله", grade: "٩ سنوات", device: "iPad Air", status: "غير متصل" },
      ];

  const activeChild = children[Math.min(selectedChild, children.length - 1)];

  const stats = [
    {
      label: "عدد ساعات الأبناء",
      value: "2",
      suffix: "ساعة اليوم",
      icon: Clock3,
      iconClass: "bg-amber-100 text-amber-700",
      note: "من أصل ٤ ساعات مسموحة",
    },
    {
      label: "التطبيقات المستخدمة",
      value: "8",
      suffix: "تطبيقات",
      icon: MonitorSmartphone,
      iconClass: "bg-cyan-100 text-cyan-700",
      note: "٣ تطبيقات تعليمية",
    },
    {
      label: "محاولات محجوبة",
      value: "3",
      suffix: "اليوم",
      icon: Ban,
      iconClass: "bg-rose-100 text-rose-600",
      note: "تم حمايتها تلقائياً",
    },
    {
      label: "الأجهزة المتصلة",
      value: "2",
      suffix: "من ٣",
      icon: Smartphone,
      iconClass: "bg-emerald-100 text-emerald-700",
      note: "جميع الأجهزة آمنة",
    },
  ];

  return (
    <div className="mx-auto max-w-[1440px] space-y-6 pb-8">
      <section className="relative overflow-hidden rounded-[28px] bg-[#102f36] px-6 py-7 text-white shadow-[0_20px_55px_-35px_rgba(15,47,54,0.8)] md:px-8">
        <div className="absolute -left-12 -top-24 h-56 w-56 rounded-full bg-cyan-400/10 blur-2xl" />
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-cyan-50">
              <ShieldCheck className="h-4 w-4 text-[#63dfc7]" />
              الحماية مفعّلة على جميع الأجهزة
            </div>
            <h2 className="text-2xl font-bold md:text-3xl">مساء الخير، عبدالله</h2>
            <p className="mt-2 max-w-xl text-sm leading-7 text-slate-300">
              كل شيء تحت السيطرة. إليك ملخص نشاط أبنائك اليوم.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/students"
              className="inline-flex items-center gap-2 rounded-xl bg-[#59d5bd] px-4 py-3 text-sm font-bold text-[#0d3437] transition hover:bg-[#70e2cb]"
            >
              <Users className="h-4 w-4" />
              إدارة أجهزة الأبناء
            </Link>
            <button
              onClick={() => setIsPaused((value) => !value)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition ${
                isPaused
                  ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-100"
                  : "border-white/15 bg-white/10 text-white hover:bg-white/15"
              }`}
            >
              {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              {isPaused ? "استئناف جهاز محمد" : "إيقاف جهاز محمد مؤقتاً"}
            </button>
          </div>
        </div>
      </section>

      {isPaused && (
        <div className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
          <LockKeyhole className="h-5 w-5 shrink-0" />
          تم إيقاف جهاز محمد مؤقتاً. ستبقى المكالمات وتطبيقات الطوارئ متاحة.
        </div>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_8px_30px_-24px_rgba(15,23,42,0.5)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-500">{stat.label}</p>
                <div className="mt-2 flex items-end gap-2">
                  <strong className="text-3xl font-bold tracking-tight text-slate-900">{stat.value}</strong>
                  <span className="pb-1 text-xs font-semibold text-slate-500">{stat.suffix}</span>
                </div>
              </div>
              <div className={`rounded-xl p-3 ${stat.iconClass}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
            <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-400">{stat.note}</p>
          </article>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_330px]">
        <div className="space-y-6">
          <article className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm md:p-6">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900">وقت استخدام الأجهزة</h3>
                <p className="mt-1 text-xs text-slate-400">متوسط الاستخدام اليومي خلال هذا الأسبوع</p>
              </div>
              <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold text-slate-600">هذا الأسبوع</span>
            </div>
            <div className="flex h-56 items-end gap-2 md:gap-4">
              {weeklyUsage.map((item, index) => (
                <div key={item.day} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <span className="text-[11px] font-bold text-slate-500">{item.hours}س</span>
                  <div className="flex h-[170px] w-full max-w-12 items-end overflow-hidden rounded-t-lg bg-slate-100">
                    <div
                      className={`w-full rounded-t-lg transition-all ${index === weeklyUsage.length - 1 ? "bg-[#44c9b1]" : "bg-[#163f46]"}`}
                      style={{ height: `${(item.hours / 5) * 100}%` }}
                    />
                  </div>
                  <span className={`text-[10px] md:text-xs ${index === weeklyUsage.length - 1 ? "font-bold text-[#168573]" : "text-slate-400"}`}>
                    {item.day}
                  </span>
                </div>
              ))}
            </div>
          </article>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">التطبيقات الأكثر استخداماً</h3>
                  <p className="mt-1 text-xs text-slate-400">نشاط {activeChild.name} اليوم</p>
                </div>
                <button className="text-xs font-bold text-[#168573]">عرض الكل</button>
              </div>
              <div className="space-y-5">
                {appUsage.map((app) => (
                  <div key={app.name} className="flex items-center gap-3">
                    <div className={`rounded-xl p-2.5 ${app.color}`}>
                      <app.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold text-slate-800">{app.name}</p>
                          <p className="text-[11px] text-slate-400">{app.category}</p>
                        </div>
                        <span className="text-xs font-semibold text-slate-500">{app.time}</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-[#44c9b1]" style={{ width: `${app.percent}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">محاولات الوصول المحجوبة</h3>
                  <p className="mt-1 text-xs text-slate-400">تم منعها بواسطة نظام الحماية</p>
                </div>
                <div className="rounded-xl bg-rose-50 p-2 text-rose-500">
                  <ShieldCheck className="h-5 w-5" />
                </div>
              </div>
              <div className="space-y-3">
                {blockedSites.map((site) => (
                  <div key={site.domain} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 rounded-lg bg-rose-100 p-2 text-rose-600">
                        <Ban className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p dir="ltr" className="truncate text-right text-sm font-bold text-slate-800">{site.domain}</p>
                        <p className="mt-1 text-[11px] text-slate-500">{site.reason}</p>
                      </div>
                      <span className="text-[10px] text-slate-400">{site.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/reports" className="mt-4 flex items-center justify-center gap-1 text-xs font-bold text-[#168573]">
                عرض سجل الحماية الكامل
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </Link>
            </article>
          </div>
        </div>

        <aside className="space-y-6">
          <article className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900">الأبناء</h3>
                <p className="mt-1 text-xs text-slate-400">اختر جهازاً لعرض نشاطه</p>
              </div>
              <Link to="/students" className="text-xs font-bold text-[#168573]">إدارة</Link>
            </div>
            <div className="space-y-3">
              {children.map((child, index) => (
                <button
                  key={child.id}
                  onClick={() => setSelectedChild(index)}
                  className={`w-full rounded-xl border p-3 text-right transition ${
                    selectedChild === index
                      ? "border-[#55cfb8] bg-[#effbf8]"
                      : "border-slate-100 hover:border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#173f46] text-sm font-bold text-white">
                      {child.name.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <p className="truncate text-sm font-bold text-slate-800">{child.name}</p>
                        <MoreHorizontal className="h-4 w-4 text-slate-300" />
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-400">{child.device}</p>
                      <div className="mt-1 flex items-center gap-1.5">
                        <span className={`h-1.5 w-1.5 rounded-full ${child.status === "متصل الآن" ? "bg-emerald-500" : "bg-slate-300"}`} />
                        <span className="text-[10px] text-slate-500">{child.status}</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </article>

          <article className="overflow-hidden rounded-2xl bg-[#173f46] p-5 text-white shadow-sm">
            <div className="flex items-start justify-between">
              <div className="rounded-xl bg-white/10 p-3 text-[#62ddc5]">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-[10px] font-bold text-emerald-200">اقتراح ذكي</span>
            </div>
            <h3 className="mt-5 font-bold">اقترب محمد من الحد اليومي</h3>
            <p className="mt-2 text-xs leading-6 text-slate-300">
              تبقى له ساعتان. يمكنك تعديل الحد أو جدولة وقت للراحة من إعدادات الجهاز.
            </p>
            <Link to={`/students/${activeChild.id}`} className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#69e0c8]">
              تعديل الحدود الزمنية
              <ArrowUpLeft className="h-3.5 w-3.5" />
            </Link>
          </article>
        </aside>
      </section>
    </div>
  );
}
