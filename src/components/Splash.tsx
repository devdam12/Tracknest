import { useEffect, useState } from 'react';
import { Shield } from 'lucide-react';

interface SplashProps {
  onComplete: () => void;
}

export default function Splash({ onComplete }: SplashProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => onComplete(), 400); // short delay after hitting 100%
          return 100;
        }
        return prev + 5;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f8f9ff] select-none overflow-hidden transition-all duration-700">
      {/* Subtle Ambient Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-sky-200/25 blur-[120px]" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-indigo-200/25 blur-[120px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-sm px-sm text-center">
        {/* Brand Icon with animations */}
        <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-2xl bg-[#1b2b48] text-white shadow-lg animate-pulse">
          <Shield className="h-16 w-16 text-[#2D9CDB]" />
        </div>

        {/* Brand Name */}
        <h1 className="font-sans text-4xl font-extrabold tracking-tight text-[#1b2b48] mb-2">
          TrackNest
        </h1>
        <p className="font-sans text-sm text-[#44474d] italic tracking-wide">
          Never forget what matters.
        </p>

        {/* Loading Bar Container */}
        <div className="mt-12 h-[3px] w-48 rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full bg-[#2D9CDB] transition-all duration-70s ease-out rounded-full shadow-sm"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Quick actions */}
        <button
          onClick={onComplete}
          className="mt-6 text-xs font-semibold text-[#2D9CDB] hover:underline hover:opacity-80 transition-colors pointer-events-auto"
        >
          Skip Intro
        </button>
      </div>

      {/* Footer indication */}
      <div className="absolute bottom-6 left-0 w-full text-center">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          SECURE CHIEF OF STAFF SYSTEMS
        </span>
      </div>
    </div>
  );
}
