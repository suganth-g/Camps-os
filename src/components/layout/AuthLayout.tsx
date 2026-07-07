import { Outlet } from 'react-router-dom';

export function AuthLayout() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Left Panel - Branding & Animation */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-zinc-900 text-white relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-brand-500 blur-[120px]" />
          <div className="absolute top-[40%] right-[10%] w-[40%] h-[40%] rounded-full bg-purple-500 blur-[120px]" />
          <div className="absolute -bottom-[10%] left-[20%] w-[60%] h-[60%] rounded-full bg-pink-500 blur-[120px]" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">CampusOS</span>
          </div>
        </div>

        <div className="relative z-10 space-y-6">
          <h1 className="text-5xl font-bold tracking-tight leading-tight">
            The intelligent operating system for modern campuses.
          </h1>
          <p className="text-lg text-zinc-400 max-w-md">
            Streamline administration, empower students, and unlock data-driven insights with our AI-powered platform.
          </p>
          
          <div className="flex items-center gap-4 pt-8">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i}
                  src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                  alt="User" 
                  className="w-12 h-12 rounded-full border-2 border-zinc-900 object-cover"
                />
              ))}
            </div>
            <div className="text-sm">
              <p className="font-medium text-white">Join 10,000+ students</p>
              <p className="text-zinc-400">already using CampusOS</p>
            </div>
          </div>
        </div>
        
        <div className="relative z-10 text-sm text-zinc-500 font-medium">
          © {new Date().getFullYear()} CampusOS Inc. All rights reserved.
        </div>
      </div>

      {/* Right Panel - Form Outlet */}
      <div className="flex flex-col items-center justify-center p-6 sm:p-12 relative overflow-y-auto">
        {/* Mobile Header */}
        <div className="absolute top-6 left-6 lg:hidden flex items-center gap-2">
           <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center shadow-sm">
             <span className="text-primary-foreground font-bold text-sm">C</span>
           </div>
           <span className="text-lg font-bold tracking-tight">CampusOS</span>
        </div>

        <div className="w-full max-w-[420px] animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
