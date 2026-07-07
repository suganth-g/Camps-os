import { Loader2 } from 'lucide-react';

export function LoadingScreen({ message = 'Loading CampusOS...' }: { message?: string }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-md">
      <div className="relative flex items-center justify-center">
        <div className="absolute h-24 w-24 rounded-full border-4 border-primary/20" />
        <div className="absolute h-24 w-24 rounded-full border-4 border-transparent border-t-primary animate-spin" />
        <Loader2 className="h-8 w-8 text-primary animate-pulse" />
      </div>
      <p className="mt-6 text-lg font-medium text-muted-foreground animate-pulse">
        {message}
      </p>
    </div>
  );
}

export function LoadingSpinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <div className="flex items-center justify-center p-4">
      <Loader2 className={`${sizeClasses[size]} text-primary animate-spin`} />
    </div>
  );
}
