import { Link, Outlet, useLocation } from "react-router";
import {
  BarChart3,
  Bell,
  ChevronLeft,
  HelpCircle,
  LayoutDashboard,
  Menu,
  Settings,
  ShieldCheck,
  Smartphone,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";

export function RootLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "نظرة عامة", path: "/", icon: LayoutDashboard },
    { name: "أجهزة الأبناء", path: "/students", icon: Smartphone },
    { name: "التقارير والنشاط", path: "/reports", icon: BarChart3 },
  ];

  const sidebar = (
    <>
      <div className="flex h-24 items-center gap-3 border-b border-white/10 px-6">
        <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-[#5cd8c0] text-[#11383e] shadow-lg shadow-cyan-950/20">
          <ShieldCheck className="h-7 w-7" strokeWidth={2.3} />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">حامي</h1>
          <p className="text-[10px] tracking-wide text-slate-400">أمان أبنائك، براحة بال</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1.5 overflow-y-auto px-4 py-6">
        <p className="mb-3 px-3 text-[10px] font-bold tracking-widest text-slate-500">القائمة الرئيسية</p>
        {navItems.map((item) => {
          const isActive =
            location.pathname === item.path ||
            (item.path !== "/" && location.pathname.startsWith(item.path));
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`group flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm transition ${
                isActive
                  ? "bg-[#5cd8c0] font-bold text-[#11343a] shadow-lg shadow-black/10"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="flex-1">{item.name}</span>
              {isActive && <ChevronLeft className="h-4 w-4 opacity-70" />}
            </Link>
          );
        })}

        <p className="mb-3 mt-8 px-3 text-[10px] font-bold tracking-widest text-slate-500">الإعدادات</p>
        <button className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white">
          <Users className="h-5 w-5" />
          أفراد العائلة
        </button>
        <button className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white">
          <Settings className="h-5 w-5" />
          إعدادات الحماية
        </button>
      </nav>

      <div className="m-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5cd8c0]/15 text-[#69dfc8]">
            <HelpCircle className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-white">تحتاج مساعدة؟</p>
            <p className="mt-0.5 text-[10px] text-slate-400">فريق حامي معك دائماً</p>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-[#f5f7f8]">
      {isMobileMenuOpen && (
        <button
          aria-label="إغلاق القائمة"
          className="fixed inset-0 z-30 bg-slate-950/55 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 right-0 z-40 flex w-72 flex-col bg-[#102f36] transition-transform duration-300 lg:static ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        }`}
      >
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute left-4 top-4 rounded-lg p-2 text-slate-300 hover:bg-white/10 lg:hidden"
          aria-label="إغلاق القائمة"
        >
          <X className="h-5 w-5" />
        </button>
        {sidebar}
      </aside>

      <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex h-20 shrink-0 items-center justify-between border-b border-slate-200/80 bg-white px-4 md:px-7">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="rounded-xl border border-slate-200 p-2.5 text-slate-600 lg:hidden"
              aria-label="فتح القائمة"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-slate-800">لوحة الرقابة الأبوية</p>
              <p className="mt-0.5 text-[11px] text-slate-400">الاثنين، ٢٤ يونيو</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:bg-slate-50" aria-label="الإشعارات">
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
            </button>
            <div className="h-8 w-px bg-slate-200" />
            <div className="flex items-center gap-3">
              <div className="hidden text-left sm:block">
                <p className="text-xs font-bold text-slate-800">عبدالله محمد</p>
                <p className="mt-0.5 text-[10px] text-slate-400">ولي الأمر</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#173f46] text-sm font-bold text-white">ع</div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-6 lg:p-7">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
