import { RouterProvider } from 'react-router';
import { router } from './routes';
import { AppProvider } from './store';

export default function App() {
  return (
    <AppProvider>
      <div dir="rtl" style={{ fontFamily: "'Cairo', sans-serif" }} className="min-h-screen bg-[#f5f7f8] text-slate-800 antialiased selection:bg-teal-200">
        <RouterProvider router={router} />
      </div>
    </AppProvider>
  );
}
