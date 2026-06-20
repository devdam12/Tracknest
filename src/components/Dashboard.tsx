import { useState } from 'react';
import { ShieldCheck, CalendarRange, Clock, AlertTriangle, ArrowRight, ClipboardCheck, Info, FileText, Car, ShieldCheck as CustomShield, CreditCard, Sparkles } from 'lucide-react';
import { LifeRecord, Reminder } from '../types';

interface DashboardProps {
  records: LifeRecord[];
  reminders: Reminder[];
  onNavigateTab: (tab: 'dashboard' | 'records' | 'reminders' | 'profile' | 'notifications') => void;
  onAuditCompleted: () => void;
}

export default function Dashboard({ records, reminders, onNavigateTab, onAuditCompleted }: DashboardProps) {
  const [isAuditing, setIsAuditing] = useState(false);
  const [integrityScore, setIntegrityScore] = useState(94);
  const [lastAuditTime, setLastAuditTime] = useState('All protocols active');

  const startAudit = () => {
    setIsAuditing(true);
    setLastAuditTime('System audit executing...');
    
    setTimeout(() => {
      setIsAuditing(false);
      setIntegrityScore(100);
      setLastAuditTime('Complete protection confirmed');
      onAuditCompleted();
    }, 2000);
  };

  // Compute stats dynamically from active list
  const criticalDocuments = records.filter(r => r.status === 'critical' || r.daysLeft <= 7).length;
  const storageUtilization = Math.round((records.length / 10) * 82); // Responsive to records added
  const verifiedCount = records.filter(r => r.verified).length;

  return (
    <div className="space-y-6">
      
      {/* Bento Grid Top Section: Vault Capacity & System Insights */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Vault Capacity - Large Accent Card */}
        <div className="md:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 soft-lift flex flex-col justify-between relative overflow-hidden group">
          {/* Decorative graphic background */}
          <div className="absolute -right-8 -top-8 w-60 h-60 bg-sky-100/50 rounded-full blur-[100px] pointer-events-none group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute right-6 bottom-4 opacity-5 pointer-events-none text-[#1b2b48]">
            <CustomShield className="h-40 w-40 stroke-[1]" />
          </div>

          <div className="relative z-10">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
              VAULT CAPACITY
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-4xl font-extrabold tracking-tight text-[#1b2b48]">
                {1000 + verifiedCount * 62}
              </span>
              <span className="text-sm font-semibold text-slate-500">
                Verified Executive Records
              </span>
            </div>
          </div>

          <div className="mt-8 relative z-10 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-500">Storage Utilization</span>
              <span className="text-[#2D9CDB]">{storageUtilization}%</span>
            </div>
            <div className="w-full bg-slate-100 h-[7px] rounded-full overflow-hidden">
              <div 
                className="bg-[#2D9CDB] h-full rounded-full transition-all duration-1000" 
                style={{ width: `${storageUtilization}%` }}
              />
            </div>
          </div>
        </div>

        {/* System Insights Card */}
        <div className="md:col-span-4 bg-[#1b2b48] text-white rounded-2xl p-6 soft-lift flex flex-col justify-between relative overflow-hidden group">
          {/* Accent decoration */}
          <div className="absolute -right-12 -top-12 w-40 h-40 bg-sky-400/10 rounded-full blur-[50px] pointer-events-none" />
          
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              SYSTEM INSIGHTS
            </span>
            <ShieldCheck className="h-5 w-5 text-[#2D9CDB]" />
          </div>

          <div className="text-center py-4 flex flex-col items-center">
            <span className="text-lg font-bold">Record Integrity</span>
            <span className="text-xxs text-slate-400 mt-1 uppercase tracking-wider block">
              {lastAuditTime}
            </span>

            {/* Circular Progress Indicator with simple SVG */}
            <div className="relative h-20 w-20 mt-4 flex items-center justify-center">
              <svg className="h-full w-full transform -rotate-90" viewBox="0 0 36 36">
                <circle 
                  className="text-white/10" 
                  strokeWidth="3" 
                  stroke="currentColor" 
                  fill="none" 
                  cx="18" 
                  cy="18" 
                  r="15.915" 
                />
                <circle 
                  className="text-[#2D9CDB] transition-all duration-700" 
                  strokeWidth="3" 
                  strokeDasharray={`${integrityScore}, 100`} 
                  strokeLinecap="round" 
                  stroke="currentColor" 
                  fill="none" 
                  cx="18" 
                  cy="18" 
                  r="15.915" 
                />
              </svg>
              <div className="absolute font-sans text-base font-extrabold text-white">
                {integrityScore}%
              </div>
            </div>
          </div>

          <button 
            onClick={startAudit}
            disabled={isAuditing}
            className="w-full mt-2 bg-white/10 hover:bg-white/15 active:scale-98 disabled:opacity-50 transition-all py-2.5 rounded-xl font-semibold text-xs text-white cursor-pointer select-none"
          >
            {isAuditing ? 'Executing Shield Scan...' : 'Run Record Integrity Audit'}
          </button>
        </div>

      </section>

      {/* Bento Status Rows Indicators */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Overdue Action */}
        <div 
          onClick={() => onNavigateTab('records')}
          className="bg-white border border-slate-200 border-l-4 border-l-red-500 rounded-2xl p-5 soft-lift flex justify-between items-start cursor-pointer hover:border-red-500/20 active:scale-[0.99] transition-all group"
        >
          <div className="space-y-1">
            <h3 className="text-[11px] font-bold text-red-600 uppercase tracking-widest">
              OVERDUE ACTIONS
            </h3>
            <p className="text-2xl font-extrabold text-[#1b2b48]">
              {criticalDocuments < 10 ? `0${criticalDocuments}` : criticalDocuments} Items
            </p>
            <p className="text-xs text-slate-500">
              Critical documents requiring immediate attention.
            </p>
          </div>
          <div className="h-10 w-10 shrink-0 rounded-xl bg-red-50 flex items-center justify-center text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors duration-200">
            <AlertTriangle className="h-5 w-5" />
          </div>
        </div>

        {/* Active Reminders */}
        <div 
          onClick={() => onNavigateTab('reminders')}
          className="bg-white border border-slate-200 border-l-4 border-l-[#2D9CDB] rounded-2xl p-5 soft-lift flex justify-between items-start cursor-pointer hover:border-[#2D9CDB]/20 active:scale-[0.99] transition-all group"
        >
          <div className="space-y-1">
            <h3 className="text-[11px] font-bold text-[#2D9CDB] uppercase tracking-widest">
              ACTIVE REMINDERS
            </h3>
            <p className="text-2xl font-extrabold text-[#1b2b48]">
              {reminders.length < 10 ? `0${reminders.length}` : reminders.length} Set
            </p>
            <p className="text-xs text-slate-500">
              Scheduled tasks for routine life management.
            </p>
          </div>
          <div className="h-10 w-10 shrink-0 rounded-xl bg-sky-50 flex items-center justify-center text-[#2D9CDB] group-hover:bg-[#2D9CDB] group-hover:text-white transition-colors duration-200">
            <CalendarRange className="h-5 w-5" />
          </div>
        </div>

        {/* Upcoming Deadline */}
        <div 
          onClick={() => onNavigateTab('reminders')}
          className="bg-white border border-slate-200 border-l-4 border-l-slate-600 rounded-2xl p-5 soft-lift flex justify-between items-start cursor-pointer hover:border-slate-500/20 active:scale-[0.99] transition-all group"
        >
          <div className="space-y-1">
            <h3 className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">
              CLOSEST DEADLINE
            </h3>
            <p className="text-2xl font-extrabold text-[#1b2b48]">
              04 Days
            </p>
            <p className="text-xs text-slate-500">
              Electricity Bill filing window is approaching fast.
            </p>
          </div>
          <div className="h-10 w-10 shrink-0 rounded-xl bg-slate-50 flex items-center justify-center text-slate-600 group-hover:bg-slate-600 group-hover:text-white transition-colors duration-200">
            <Clock className="h-5 w-5" />
          </div>
        </div>

      </section>

      {/* Main Bottom Dual Column Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Grid Panel: Detailed Records List Overview */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl soft-lift overflow-hidden flex flex-col justify-between">
          <div>
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#1b2b48] tracking-tight">Recent Life Records Activity</h3>
              <button 
                onClick={() => onNavigateTab('records')}
                className="text-[#2D9CDB] font-bold text-xs hover:underline cursor-pointer bg-transparent border-none p-0 focus:outline-none"
              >
                View All Records
              </button>
            </div>
            
            <div className="divide-y divide-slate-100">
              {records.slice(0, 4).map((rec) => {
                const isCritical = rec.status === 'critical' || rec.daysLeft <= 7;
                return (
                  <div 
                    key={rec.id}
                    onClick={() => onNavigateTab('records')}
                    className="p-5 flex items-center gap-4 hover:bg-slate-50 transition-colors cursor-pointer group"
                  >
                    <div className={`h-11 w-11 rounded-full flex items-center justify-center shrink-0 ${
                      rec.category === 'Finances' ? 'bg-sky-50 text-sky-500' :
                      rec.category === 'Assets' ? 'bg-indigo-50 text-indigo-600' :
                      rec.category === 'Critical' ? 'bg-red-50 text-red-500' :
                      'bg-emerald-50 text-emerald-500'
                    }`}>
                      {rec.category === 'Finances' ? <CreditCard className="h-5 w-5" /> :
                       rec.category === 'Assets' ? <Car className="h-5 w-5" /> :
                       rec.category === 'Critical' ? <CustomShield className="h-5 w-5" /> :
                       <FileText className="h-5 w-5" />}
                    </div>

                    <div className="flex-grow min-w-0">
                      <p className="font-bold text-sm text-[#1b2b48] leading-tight group-hover:text-[#2D9CDB] transition-colors truncate">
                        {rec.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">
                        {rec.provider} • {rec.identifier}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className={`text-xs font-semibold ${isCritical ? 'text-red-500' : 'text-slate-500'}`}>
                        {rec.daysLeft} days left
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5 font-sans">
                        Updated {rec.lastUpdated}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-4 bg-slate-50 text-center border-t border-slate-100">
            <p className="text-xs text-slate-500">
              Connected automatically with pg&e, state farm and equinox.
            </p>
          </div>
        </div>

        {/* Right Info Column: Features Banner & Pro-Tip */}
        <div className="lg:col-span-4 space-y-6 flex flex-col justify-between">
          
          {/* Legacy Safe graphic illustration */}
          <div className="bg-white border border-slate-200 rounded-2xl soft-lift overflow-hidden group flex-grow flex flex-col justify-between">
            <div className="h-44 relative bg-[#1b2b48] overflow-hidden flex items-center justify-center">
              {/* Premium fallback safe visual representing security lock */}
              <div className="absolute inset-0 opacity-15 bg-radial-gradient from-[#2D9CDB] to-transparent" />
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="h-20 w-20 rounded-full border-4 border-dashed border-[#2D9CDB]/50 flex items-center justify-center text-white scale-100 group-hover:scale-105 transition-transform duration-500">
                  <div className="h-14 w-14 rounded-full bg-[#2D9CDB] flex items-center justify-center shadow-lg">
                    <ClipboardCheck className="h-8 w-8 text-white" />
                  </div>
                </div>
                <span className="text-white font-sans text-xs font-extrabold uppercase tracking-widest">
                  LEGACY VAULT CONNECT
                </span>
              </div>
            </div>

            <div className="p-5 flex-grow flex flex-col justify-between">
              <div>
                <h4 className="text-lg font-bold text-[#1b2b48]">Secure Your Personal Legacy</h4>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  Assign emergencies contact protocols and digital executor keys to guarantee asset preservation during unforeseen transitions.
                </p>
              </div>

              <button 
                onClick={() => onNavigateTab('profile')}
                className="mt-4 text-[#2D9CDB] font-bold text-xs flex items-center gap-1.5 hover:gap-2.5 transition-all cursor-pointer bg-transparent border-none p-0 focus:outline-none"
              >
                <span>Configure Emergency Protocols</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Assistant Pro Tip Box */}
          <div className="bg-[#58bcfd]/10 border border-[#58bcfd]/20 rounded-2xl p-5 flex items-start gap-4">
            <Info className="h-5 w-5 text-sky-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-sky-800 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#2D9CDB] fill-[#2D9CDB]" />
                PRO TIP
              </p>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Scanning paper documents directly using our mobile portal increases automated categorization fidelity by 40%.
              </p>
            </div>
          </div>

        </div>

      </section>

    </div>
  );
}
