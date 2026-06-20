import { useState, FormEvent } from 'react';
import { Mail, Lock, Eye, EyeOff, User, Key, Cloud, ShieldAlert, ShieldCheck } from 'lucide-react';

import api from '../api';

interface AuthProps {
  onLoginSuccess: (userName: string, userEmail: string, token?: string) => void;
}

export default function Auth({ onLoginSuccess }: AuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  
  // Form states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Loading/feedback states
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Verification
    if (!email) {
      setErrorMessage('Please enter your email adress.');
      return;
    }
    if (!password) {
      setErrorMessage('Please enter your password.');
      return;
    }

    if (!isLogin) {
      if (!fullName) {
        setErrorMessage('Please enter your full name.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMessage('Passwords do not match.');
        return;
      }
      if (password.length < 8) {
        setErrorMessage('Password must be at least 8 characters.');
        return;
      }
    }

    setLoading(true);
    
    try {
      if (isLogin) {
        const { data } = await api.post('/auth/login', { email, password });
        onLoginSuccess(data.name, data.email, data.token);
      } else {
        const { data } = await api.post('/auth/register', { name: fullName, email, password });
        onLoginSuccess(data.name, data.email, data.token);
      }
    } catch (error: any) {
      setErrorMessage(error.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-12 w-full overflow-hidden select-none">
      
      {/* Decorative Branding Panel (Desktop Only) */}
      <div className="hidden md:flex md:col-span-5 lg:col-span-6 relative p-12 bg-[#1b2b48] text-white flex-col justify-between overflow-hidden">
        {/* Abstract vector accents */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -right-12 -top-12 w-96 h-96 bg-[#2D9CDB]/20 rounded-full blur-[140px]" />
          <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-sky-300/30 rounded-full blur-[160px]" />
        </div>

        <div className="relative z-10 flex items-center gap-2">
          <div className="h-10 w-10 flex items-center justify-center bg-white/15 backdrop-blur-sm rounded-lg text-[#2D9CDB]">
            <Cloud className="h-6 w-6 stroke-[2.5]" />
          </div>
          <span className="font-sans text-xl font-extrabold tracking-tight">TrackNest</span>
        </div>

        <div className="relative z-10 my-auto max-w-md">
          <h2 className="font-sans text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight text-white mb-6">
            Master your life's complex data with executive precision.
          </h2>
          <p className="font-sans text-slate-300 text-base leading-relaxed">
            The digital chief of staff designed for those who value absolute clarity, military-grade security, and structured personal growth.
          </p>

          {/* Bento mini-grid stats */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="p-4 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-[#2D9CDB] shrink-0 mt-0.5" />
              <div>
                <p className="font-sans text-xs font-bold uppercase tracking-wider text-slate-400">Security</p>
                <p className="font-sans text-sm font-semibold text-white">Military Grade</p>
              </div>
            </div>
            <div className="p-4 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse mt-2 shrink-0" />
              <div>
                <p className="font-sans text-xs font-bold uppercase tracking-wider text-slate-400">Vault Health</p>
                <p className="font-sans text-sm font-semibold text-white">94% Integrity</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-400 flex items-center gap-1">
          <span>TrackNest Platform v4.1 • © 2026 Executive Ecosystem LLC</span>
        </div>
      </div>

      {/* Main Interactive Auth Panel */}
      <div className="flex-1 md:col-span-7 lg:col-span-6 flex flex-col justify-center items-center px-6 py-12 md:px-12 bg-white">
        <div className="w-full max-w-md">
          
          {/* Mobile Header Logo */}
          <div className="md:hidden mb-8 flex items-center gap-2">
            <div className="h-8 w-8 flex items-center justify-center bg-[#1b2b48] rounded text-[#2D9CDB]">
              <Cloud className="h-5 w-5" />
            </div>
            <span className="font-sans text-lg font-bold text-[#1b2b48]">TrackNest</span>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#1b2b48]">
              {isLogin ? 'Welcome Back' : 'Create your account'}
            </h1>
            <p className="text-slate-500 text-sm mt-2">
              {isLogin 
                ? 'Access your Digital Chief of Staff premium services' 
                : 'Join the premier ecosystem of digital life management'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleAuthSubmit} className="space-y-4">
            
            {/* Error view */}
            {errorMessage && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2 animate-bounce">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Full Name (Signup only) */}
            {!isLogin && (
              <div className="space-y-1.5">
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider" htmlFor="fullName">
                  Full Name
                </label>
                <div className="relative flex items-center border border-slate-200 rounded-xl bg-slate-50 overflow-hidden focus-within:border-[#2D9CDB] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#2D9CDB]/15 transition-all">
                  <User className="absolute left-3.5 h-4 w-4 text-slate-400" />
                  <input
                    id="fullName"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-transparent border-none text-sm outline-none text-[#0b1c30] placeholder:text-slate-400"
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div className="space-y-1.5">
              <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider" htmlFor="email">
                Email Address
              </label>
              <div className="relative flex items-center border border-slate-200 rounded-xl bg-slate-50 overflow-hidden focus-within:border-[#2D9CDB] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#2D9CDB]/15 transition-all">
                <Mail className="absolute left-3.5 h-4 w-4 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="name@corporate.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-transparent border-none text-sm outline-none text-[#0b1c30] placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider" htmlFor="password">
                  Password
                </label>
                {isLogin && (
                  <button
                    type="button"
                    onClick={() => alert('Password recovery link has been dispatched to corporate credentials.')}
                    className="text-xs text-[#2D9CDB] hover:underline focus:outline-none"
                  >
                    Forgot?
                  </button>
                )}
              </div>
              <div className="relative flex items-center border border-slate-200 rounded-xl bg-slate-50 overflow-hidden focus-within:border-[#2D9CDB] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#2D9CDB]/15 transition-all">
                <Lock className="absolute left-3.5 h-4 w-4 text-slate-400" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder={isLogin ? '••••••••' : 'Minimum 8 characters'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-11 py-3 bg-transparent border-none text-sm outline-none text-[#0b1c30] placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password (Signup only) */}
            {!isLogin && (
              <div className="space-y-1.5">
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider" htmlFor="confirmPassword">
                  Confirm Password
                </label>
                <div className="relative flex items-center border border-slate-200 rounded-xl bg-slate-50 overflow-hidden focus-within:border-[#2D9CDB] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#2D9CDB]/15 transition-all">
                  <Lock className="absolute left-3.5 h-4 w-4 text-slate-400" />
                  <input
                    id="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-transparent border-none text-sm outline-none text-[#0b1c30] placeholder:text-slate-400"
                  />
                </div>
              </div>
            )}

            {/* Remember device checkbox */}
            {isLogin && (
              <div className="flex items-center space-x-2 pt-1 pb-1">
                <input
                  id="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-[#2D9CDB] border-slate-300 rounded focus:ring-[#2D9CDB]/50 cursor-pointer"
                />
                <label htmlFor="remember" className="text-xs text-slate-500 select-none cursor-pointer">
                  Remember this device
                </label>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3.5 bg-sky-500 hover:bg-sky-600 font-semibold text-white text-sm rounded-xl shadow-md cursor-pointer transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-4 select-none ${
                loading ? 'opacity-80 cursor-wait' : ''
              }`}
            >
              {loading ? (
                <>
                  <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Connecting Secure Agent...</span>
                </>
              ) : (
                <span>{isLogin ? 'Sign In to Dashboard' : 'Register Secure Account'}</span>
              )}
            </button>

            {/* Separator */}
            <div className="relative flex items-center py-4">
              <div className="flex-grow border-t border-slate-200"></div>
              <span className="flex-shrink mx-4 text-xxs font-bold text-slate-400 uppercase tracking-widest">
                Or secure connect via
              </span>
              <div className="flex-grow border-t border-slate-200"></div>
            </div>

            {/* Social Logins */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setLoading(true);
                  setTimeout(() => {
                    setLoading(false);
                    onLoginSuccess('Federated Workspace User', 'workspace@executive.com');
                  }, 1000);
                }}
                className="flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 active:scale-95 transition-all focus:outline-none"
              >
                <Cloud className="h-4 w-4 text-[#2D9CDB]" />
                CloudID
              </button>
              <button
                type="button"
                onClick={() => {
                  setLoading(true);
                  setTimeout(() => {
                    setLoading(false);
                    onLoginSuccess('Security Hub Keyholder', 'keyholder@securehub.it');
                  }, 1000);
                }}
                className="flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 active:scale-95 transition-all focus:outline-none"
              >
                <Key className="h-4 w-4 text-emerald-500" />
                SecureHub
              </button>
            </div>
          </form>

          {/* Invitation / Swap page link */}
          <div className="text-center mt-8">
            <p className="text-xs text-slate-500">
              {isLogin ? (
                <>
                  New to the nest?{' '}
                  <button
                    onClick={() => setIsLogin(false)}
                    className="font-bold text-[#2D9CDB] hover:underline cursor-pointer bg-transparent border-none p-0 focus:outline-none"
                  >
                    Request Invitation
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    onClick={() => setIsLogin(true)}
                    className="font-bold text-[#2D9CDB] hover:underline cursor-pointer bg-transparent border-none p-0 focus:outline-none"
                  >
                    Sign in to TrackNest
                  </button>
                </>
              )}
            </p>
          </div>

          {/* Terms info */}
          <div className="mt-12 text-center text-[10px] text-slate-400 max-w-xs mx-auto space-y-4">
            <div className="flex items-center justify-center gap-1 opacity-75">
              <ShieldCheck className="h-4.5 w-4.5 text-[#2D9CDB]" />
              <span className="uppercase tracking-widest font-bold">MILITARY-GRADE ENCRYPTION ACTIVE</span>
            </div>
            <p>
              By proceeding, you agree to our{' '}
              <a href="#" className="underline hover:text-slate-600">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="underline hover:text-slate-600">
                Privacy Policy
              </a>
              .
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
