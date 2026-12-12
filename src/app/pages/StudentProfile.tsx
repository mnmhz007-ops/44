import { useState } from "react";
import { Link, useParams } from "react-router";
import {
  ArrowRight,
  Ban,
  BatteryMedium,
  Clock3,
  Gamepad2,
  Globe2,
  LockKeyhole,
  MapPin,
  Pause,
  Play,
  Save,
  ShieldCheck,
  Smartphone,
  Youtube,
} from "lucide-react";
import { useAppStore } from "../store";

const names: Record<string, string> = { "1": "محمد عبدالله", "2": "خالد عبدالله", "3": "يوسف سالم" };

export function StudentProfile() {
  const { id = "1" } = useParams();
  const { students } = useAppStore();
  const student = students.find((item) => item.id === id) || students[0];
  const [dailyLimit, setDailyLimit] = useState(4);
  const [isPaused, setIsPaused] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!student) {
    return <div className="rounded-2xl bg-white p-10 text-center text-slate-500">الجهاز غير موجود</div>;
  }

  const childName = names[student.id] || student.name;

  return (
    <div className="mx-auto max-w-[1320px] space-y-6 pb-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <Link to="/students" className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 hover:bg-slate-50">
            <ArrowRight className="h-5 w-5" />
          </Link>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{childName}</h2>
            <p className="mt-1 text-xs text-slate-400">iPhone 15 · متصل الآن · آخر مزامنة قبل دقيقة</p>
          </div>
        </div>
        <button
          onClick={() => setIsPaused((value) => !value)}
          className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold ${
            isPaused ? "bg-emerald-100 text-emerald-800" : "bg-rose-50 text-rose-700"
          }`}
        >
          {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          {isPaused ? "استئناف الجهاز" : "إيقاف الجهاز مؤقتاً"}
        </button>
      </div>

      {isPaused && (
        <div className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <LockKeyhole className="h-5 w-5" />
          الجهاز متوقف مؤقتاً، مع السماح بالمكالمات وتطبيقات الطوارئ.
        </div>
      )}

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "وقت اليوم", value: "٢س ١٢د", icon: Clock3 },
          { label: "البطارية", value: "٧٨٪", icon: BatteryMedium },
          { label: "الموقع الحالي", value: "المنزل", icon: MapPin },
          { label: "حالة الحماية", value: "مفعّلة", icon: ShieldCheck },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-4">
            <item.icon className="h-5 w-5 text-[#168573]" />
            <p className="mt-3 text-xs text-slate-400">{item.label}</p>
            <p className="mt-1 font-bold text-slate-900">{item.value}</p>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-slate-900">نشاط التطبيقات اليوم</h3>
            <div className="mt-5 space-y-4">
              {[
                { name: "YouTube Kids", time: "٤٥ دقيقة", width: "75%", icon: Youtube, color: "text-red-500 bg-red-50" },
                { name: "Minecraft", time: "٣٢ دقيقة", width: "55%", icon: Gamepad2, color: "text-violet-500 bg-violet-50" },
                { name: "Chrome", time: "٢٤ دقيقة", width: "42%", icon: Globe2, color: "text-sky-500 bg-sky-50" },
              ].map((app) => (
                <div key={app.name} className="flex items-center gap-3">
                  <div className={`rounded-xl p-3 ${app.color}`}><app.icon className="h-5 w-5" /></div>
                  <div className="flex-1">
                    <div className="mb-2 flex justify-between text-xs">
                      <span className="font-bold text-slate-800">{app.name}</span>
                      <span className="text-slate-400">{app.time}</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#4fcdb6]" style={{ width: app.width }} /></div>
                  </div>
                  <button className="rounded-lg border border-slate-200 p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-500" aria-label={`حظر ${app.name}`}>
                    <Ban className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-slate-900">آخر المواقع التي تمت زيارتها</h3>
            <div className="mt-4 divide-y divide-slate-100">
              {[
                ["wikipedia.org", "تعليم", "منذ ١٥ دقيقة"],
                ["youtube.com", "ترفيه آمن", "منذ ٤٥ دقيقة"],
                ["unsafe-games.com", "تم الحجب", "منذ ساعة"],
              ].map(([site, category, time]) => (
                <div key={site} className="flex items-center gap-3 py-3.5">
                  <div className={`rounded-lg p-2 ${category === "تم الحجب" ? "bg-rose-50 text-rose-500" : "bg-slate-100 text-slate-500"}`}>
                    {category === "تم الحجب" ? <Ban className="h-4 w-4" /> : <Globe2 className="h-4 w-4" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p dir="ltr" className="truncate text-right text-sm font-bold text-slate-800">{site}</p>
                    <p className="text-[10px] text-slate-400">{category}</p>
                  </div>
                  <span className="text-[10px] text-slate-400">{time}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#eaf9f6] p-3 text-[#168573]"><Smartphone className="h-5 w-5" /></div>
              <div>
                <h3 className="font-bold text-slate-900">الحد اليومي للجهاز</h3>
                <p className="mt-1 text-xs text-slate-400">يُقفل الجهاز بعد اكتمال المدة</p>
              </div>
            </div>
            <div className="mt-6 rounded-2xl bg-slate-50 p-5 text-center">
              <p className="text-4xl font-bold text-slate-900">{dailyLimit}</p>
              <p className="mt-1 text-xs text-slate-400">ساعات يومياً</p>
              <input
                type="range"
                min="1"
                max="8"
                value={dailyLimit}
                onChange={(event) => {
                  setDailyLimit(Number(event.target.value));
                  setSaved(false);
                }}
                className="mt-5 w-full accent-[#35bba3]"
              />
              <div className="mt-1 flex justify-between text-[9px] text-slate-400"><span>ساعة</span><span>٨ ساعات</span></div>
            </div>
            <button
              onClick={() => setSaved(true)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#173f46] px-4 py-3 text-xs font-bold text-white"
            >
              {saved ? <ShieldCheck className="h-4 w-4" /> : <Save className="h-4 w-4" />}
              {saved ? "تم حفظ الحد الجديد" : "حفظ التغييرات"}
            </button>
          </section>

          <section className="rounded-2xl bg-[#173f46] p-5 text-white">
            <ShieldCheck className="h-7 w-7 text-[#66dfc8]" />
            <h3 className="mt-4 font-bold">التصفح الآمن مفعّل</h3>
            <p className="mt-2 text-xs leading-6 text-slate-300">يتم حجب المحتوى للبالغين والمواقع المشبوهة والمحادثات المجهولة تلقائياً.</p>
          </section>
        </aside>
      </div>
    </div>
  );
}
