import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col justify-center bg-white">

      {/* Centered content */}
      <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0 py-10">

        {/* Glassmorphism Form Card */}
        <div
          className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-200/60 animate-slide-up"
          style={{ animationDelay: '0.12s' }}
        >
          <Outlet />
        </div>

        {/* Footer */}
        <p className="mt-5 text-center text-xs text-slate-400 select-none">
          © 2026 CampusOS · One Campus. One Platform. Endless Possibilities.
        </p>
      </div>
    </div>
  );
}
