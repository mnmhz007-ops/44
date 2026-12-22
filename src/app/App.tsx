import { useState, type FormEvent } from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { AppProvider } from './store';

const AUTH_KEY = 'hosn_demo_auth';
const USERS_KEY = 'hosn_demo_users';
const DEMO_EMAIL = 'mnmhz32@gmail.com';
const DEMO_PASSWORD = '12345678';

type DemoUser = {
  email: string;
  password: string;
};

function getSavedUsers(): DemoUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as DemoUser[]) : [];
  } catch {
    return [];
  }
}

function AppLogo() {
  return (
    <svg
      width="76"
      height="76"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="شعار التطبيق"
    >
      <rect
        x="4"
        y="4"
        width="92"
        height="92"
        rx="24"
        fill="#0d4b7a"
        stroke="#0d8c78"
        strokeWidth="6"
      />
      <path
        d="M31 28H69V50C69 62.7 60.5 72 50 72C39.5 72 31 62.7 31 50V28Z"
        stroke="#FFFFFF"
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="49" r="8" fill="#18c7b3" />
    </svg>
  );
}

export default function App() {
  const [authed, setAuthed] = useState<boolean>(false);
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const normalizedEmail = email.trim().toLowerCase();

    if (password.length < 8) {
      setError('كلمة المرور يجب أن تكون مكونة من 8 خانات على الأقل');
      return;
    }

    const users = getSavedUsers();

    if (mode === 'signup') {
      if (password !== confirmPassword) {
        setError('كلمتا المرور غير متطابقتين');
        return;
      }

      const exists =
        normalizedEmail === DEMO_EMAIL ||
        users.some((u) => u.email === normalizedEmail);

      if (exists) {
        setError('هذا البريد الإلكتروني مسجل مسبقاً');
        return;
      }

      const updatedUsers = [...users, { email: normalizedEmail, password }];
      try {
        localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
        localStorage.setItem(AUTH_KEY, 'true');
      } catch {
        // ignore storage errors
      }
      setSuccess('تم إنشاء الحساب بنجاح');
      setAuthed(true);
      return;
    }

    const validDefault =
      normalizedEmail === DEMO_EMAIL && password === DEMO_PASSWORD;
    const validRegistered = users.some(
      (u) => u.email === normalizedEmail && u.password === password
    );

    if (validDefault || validRegistered) {
      try {
        localStorage.setItem(AUTH_KEY, 'true');
      } catch {
        // ignore storage errors
      }
      setAuthed(true);
    } else {
      setError('بيانات الدخول غير صحيحة');
    }
  };

  const switchMode = (nextMode: 'login' | 'signup') => {
    setMode(nextMode);
    setError('');
    setSuccess('');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <AppProvider>
      <div
        dir="rtl"
        style={{ fontFamily: "'Cairo', sans-serif" }}
        className="min-h-screen bg-[#f5f7f8] text-slate-800 antialiased selection:bg-teal-200"
      >
        {authed ? (
          <RouterProvider router={router} />
        ) : (
          <div className="min-h-screen flex items-center justify-center p-4">
            <form
              onSubmit={handleSubmit}
              autoComplete="off"
              className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4"
            >
              <div className="flex flex-col items-center gap-2 pt-1">
                <AppLogo />
                <h1 className="text-xl font-bold text-center text-slate-900">
                  {mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب'}
                </h1>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="mohammed@gmail.com"
                  autoComplete="off"
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  كلمة المرور
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="8 خانات على الأقل"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              {mode === 'signup' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    تأكيد كلمة المرور
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="أعد إدخال كلمة المرور"
                    autoComplete="new-password"
                    minLength={8}
                    required
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              )}

              {error && (
                <p className="text-xs text-red-600 text-center">{error}</p>
              )}

              {success && (
                <p className="text-xs text-teal-700 text-center">{success}</p>
              )}

              <button
                type="submit"
                className="w-full rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2.5 text-sm transition"
              >
                {mode === 'login' ? 'دخول' : 'إنشاء حساب'}
              </button>

              <div className="text-center text-sm text-slate-600">
                {mode === 'login' ? (
                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className="text-teal-700 hover:underline font-medium"
                  >
                    ليس لديك حساب؟ إنشاء حساب جديد
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="text-teal-700 hover:underline font-medium"
                  >
                    لديك حساب بالفعل؟ تسجيل الدخول
                  </button>
                )}
              </div>

              <p className="text-sm font-medium text-slate-600 text-center pt-1">
                احمي اطفالك
              </p>
            </form>
          </div>
        )}
      </div>
    </AppProvider>
  );
}