import { useState, useEffect } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { Sidebar, Navbar } from './AppShell';
import { useAuthStore } from '../../stores/authStore';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { LoadingScreen } from '../LoadingScreen';

export function ProtectedLayout() {
  const { isAuthenticated, user } = useAuthStore();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close mobile sidebar when window is resized to desktop
  useEffect(() => {
    if (isDesktop && mobileOpen) {
      setMobileOpen(false);
    }
  }, [isDesktop, mobileOpen]);

  // Prevent hydration mismatch flash
  if (!mounted) {
    return <LoadingScreen message="Initializing..." />;
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/auth/login" replace />;
  }

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      
      <div className="flex-1 flex flex-col min-w-0 transition-all duration-300 lg:pl-72">
        <Navbar setMobileOpen={setMobileOpen} />
        
        <main className="flex-1 p-4 sm:p-6 lg:p-8 animate-in fade-in-50 duration-500 max-w-7xl mx-auto w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
