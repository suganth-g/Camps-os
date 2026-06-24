import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col justify-center gradient-bg">

      {/* Premium live ambient background glows */}
      <div className="absolute -top-[10%] -left-[10%] w-[450px] h-[450px] rounded-full bg-indigo-600/35 blur-[80px] animate-float-1 pointer-events-none" />
      <div className="absolute -bottom-[10%] -right-[10%] w-[400px] h-[400px] rounded-full bg-violet-600/30 blur-[80px] animate-float-2 pointer-events-none" />
      <div className="absolute top-[30%] right-[10%] w-[300px] h-[300px] rounded-full bg-cyan-500/25 blur-[70px] animate-float-3 pointer-events-none" />
      <div className="absolute bottom-[20%] left-[5%] w-[350px] h-[350px] rounded-full bg-fuchsia-500/25 blur-[80px] animate-float-1 pointer-events-none" />

      {/* Subtle moving dot-grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] animate-grid-move"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* 3D perspective scrolling grid floor & horizon glow */}
      <div className="perspective-container">
        <div className="perspective-grid animate-grid-scroll" />
      </div>
      <div className="horizon-glow" />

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
        <p className="mt-5 text-center text-xs text-white/40 select-none">
          © 2026 CampusOS · One Campus. One Platform. Endless Possibilities.
        </p>
      </div>
    </div>
  );
}
