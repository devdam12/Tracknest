import { useState, FormEvent } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Plus, AlertCircle, Clock, Check, Sparkles, TrendingUp, MoreVertical, CreditCard, ShieldCheck, Car, Trash2 } from 'lucide-react';
import { Reminder, RecordCategory } from '../types';

interface RemindersProps {
  reminders: Reminder[];
  onAddReminder: (newReminder: Omit<Reminder, 'id'>) => void;
  onDeleteReminder: (id: string) => void;
}

export default function Reminders({ reminders, onAddReminder, onDeleteReminder }: RemindersProps) {
  const [currentDate, setCurrentDate] = useState({ year: 2026, month: 10 }); // October 2026 matching mock records dates
  const [activeDay, setActiveDay] = useState(15); // Default display focus day

  // Modal form states
  const [showAddReminderModal, setShowAddReminderModal] = useState(false);
  const [reminderTitle, setReminderTitle] = useState('');
  const [reminderCategory, setReminderCategory] = useState<RecordCategory>('Finances');
  const [reminderTime, setReminderTime] = useState('09:00 AM');
  const [reminderFreq, setReminderFreq] = useState<'Monthly' | 'Annual' | 'Weekly' | 'One-time'>('Monthly');

  // Format active date string
  const getActiveDayString = () => {
    const mm = currentDate.month < 10 ? `0${currentDate.month}` : currentDate.month;
    const dd = activeDay < 10 ? `0${activeDay}` : activeDay;
    return `${currentDate.year}-${mm}-${dd}`;
  };

  // Find reminders for currently active calendar day
  const activeDayReminders = reminders.filter(rem => rem.date === getActiveDayString());

  // Generate calendar days
  const handleDayClick = (day: number) => {
    setActiveDay(day);
  };

  const submitNewReminder = (e: FormEvent) => {
    e.preventDefault();
    if (!reminderTitle) {
      alert('Please fill out the reminder title.');
      return;
    }

    onAddReminder({
      title: reminderTitle,
      category: reminderCategory,
      time: reminderTime,
      frequency: reminderFreq,
      date: getActiveDayString()
    });

    // Reset and close
    setReminderTitle('');
    setReminderCategory('Finances');
    setReminderTime('09:00 AM');
    setReminderFreq('Monthly');
    setShowAddReminderModal(false);
  };

  // Scheduled / completed computations
  const totalScheduled = reminders.length;
  const totalCompleted = Math.round(reminders.length * 0.75); // Consistent proportions

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 select-none">
      
      {/* Left Area: Interactive 31 days calendar and Selected lists */}
      <section className="lg:col-span-8 space-y-6 flex flex-col justify-between">
        
        {/* Calendar Grid Container */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 soft-lift">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-[#1b2b48] tracking-tight">
              October {currentDate.year}
            </h2>
            <div className="flex gap-1.5">
              <button 
                onClick={() => alert('Calendar navigation is set to active month (October 2026) for demo sync.')}
                className="p-2 hover:bg-slate-50 active:scale-95 text-slate-500 rounded-full transition-all cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button 
                onClick={() => alert('Calendar navigation is set to active month (October 2026) for demo sync.')}
                className="p-2 hover:bg-slate-50 active:scale-95 text-slate-500 rounded-full transition-all cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-y-1 text-center text-xs">
            {/* Calendar Day Grid Headers */}
            {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(dayName => (
              <div key={dayName} className="font-bold text-slate-400 py-3 uppercase tracking-wide">
                {dayName}
              </div>
            ))}

            {/* October 2026 starts on a Thursday (so 3 offset empty spaces) */}
            <div className="text-slate-200 opacity-25 p-4 py-3.5 select-none hover:bg-transparent pointer-events-none">28</div>
            <div className="text-slate-200 opacity-25 p-4 py-3.5 select-none hover:bg-transparent pointer-events-none">29</div>
            <div className="text-slate-200 opacity-25 p-4 py-3.5 select-none hover:bg-transparent pointer-events-none">30</div>

            {/* Populate Month days 1 to 31 */}
            {Array.from({ length: 31 }, (_, dayIndex) => {
              const dayNum = dayIndex + 1;
              const formattedDayStr = `${currentDate.year}-10-${dayNum < 10 ? `0${dayNum}` : dayNum}`;
              const hasAlerts = reminders.some(rem => rem.date === formattedDayStr);
              const isActive = activeDay === dayNum;

              return (
                <div 
                  key={dayNum}
                  onClick={() => handleDayClick(dayNum)}
                  className={`py-3.5 relative rounded-full cursor-pointer transition-all flex flex-col items-center justify-center font-semibold text-sm ${
                    isActive 
                      ? 'bg-[#1b2b48] text-white shadow-md scale-95 font-bold' 
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>{dayNum}</span>
                  {hasAlerts && (
                    <div className={`absolute bottom-1.5 w-1 h-1 rounded-full ${isActive ? 'bg-white' : 'bg-[#2D9CDB]'}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Date Reminders Head */}
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-slate-50 p-1 pl-4 rounded-full border border-slate-100">
            <h3 className="text-sm font-bold text-[#1b2b48]">
              Alerts & Reminders for Oct {activeDay}
            </h3>
            <button
              onClick={() => setShowAddReminderModal(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-[#1b2b48] hover:bg-[#1b2b48]/90 text-white rounded-full font-bold text-xs cursor-pointer select-none"
            >
              <Plus className="h-4 w-4" />
              <span>New Reminder</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeDayReminders.length > 0 ? (
              activeDayReminders.map((rem) => (
                <div 
                  key={rem.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start justify-between hover:shadow-md transition-all sm:scale-100 scale-98"
                >
                  <div className="flex gap-4">
                    <div className={`p-3 rounded-xl shrink-0 ${
                      rem.category === 'Finances' ? 'bg-sky-50 text-sky-500' :
                      rem.category === 'Assets' ? 'bg-indigo-50 text-indigo-500' :
                      rem.category === 'Critical' ? 'bg-red-50 text-red-500' :
                      'bg-slate-100 text-[#1b2b48]'
                    }`}>
                      {rem.category === 'Finances' ? <CreditCard className="h-5 w-5" /> :
                       rem.category === 'Assets' ? <Car className="h-5 w-5" /> :
                       rem.category === 'Critical' ? <ShieldCheck className="h-5 w-5" /> :
                       <Calendar className="h-5 w-5" />}
                    </div>

                    <div className="min-w-0">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#2D9CDB]">
                        {rem.category}
                      </span>
                      <h4 className="font-bold text-sm text-[#1b2b48] truncate leading-tight mt-0.5">
                        {rem.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        <span>{rem.time} • {rem.frequency}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => onDeleteReminder(rem.id)}
                    className="p-1 px-1.5 text-slate-300 hover:text-red-500 transition-colors"
                    title="Dismiss reminder"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                </div>
              ))
            ) : (
              <div className="col-span-2 text-center py-10 bg-white rounded-2xl border border-slate-100 soft-lift">
                <AlertCircle className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-500">No scheduled tasks for this date.</p>
                <p className="text-[10px] text-slate-400 mt-1">Select another day or press "+ New Reminder" to add one.</p>
              </div>
            )}
          </div>
        </div>

      </section>

      {/* Right Column Area: Smart Optimization suggestion and Next 48 Hours */}
      <aside className="lg:col-span-4 space-y-6 flex flex-col justify-between">
        
        {/* Cost Optimization Partner Card */}
        <div className="relative overflow-hidden bg-primary-navy text-white rounded-2xl p-6 shadow-xl border border-slate-750 group flex-grow flex flex-col justify-between">
          {/* Subtle graphic nodes blur overlay */}
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-[#2D9CDB] opacity-25 rounded-full blur-2xl pointer-events-none" />
          
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-sky-400 fill-sky-450 animate-bounce" />
              <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
                SMART SUGGESTION
              </span>
            </div>
            <h4 className="text-lg font-bold">Optimize Service Costs</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Your 'Car Annual Service' task is scheduled. Based on local vetted diagnostic rates, you could reduce structural tuneup costs by up to 15% booking through partnered providers.
            </p>
          </div>

          <button 
            type="button"
            onClick={() => alert('Dispatching localized service partner comparison list... Done!')}
            className="w-full mt-6 py-3 bg-[#58bcfd] text-slate-950 font-bold rounded-xl hover:brightness-110 active:scale-98 transition-all cursor-pointer text-xs"
          >
            Compare Vetted Local Partners
          </button>
        </div>

        {/* Calendar Monthly stats overview */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
            MONTHLY SCHEDULE OVERVIEW
          </span>
          <div className="space-y-3 font-sans text-xs">
            <div className="flex justify-between items-center text-slate-600">
              <span>Scheduled Items Tasks</span>
              <span className="font-bold text-[#1b2b48]">{totalScheduled}</span>
            </div>
            <div className="w-full bg-slate-200 h-[5px] rounded-full overflow-hidden">
              <div className="bg-[#2D9CDB] h-full" style={{ width: '75%' }} />
            </div>
            
            <div className="flex justify-between items-center pt-2 text-slate-600">
              <span>Completed Validations</span>
              <span className="font-bold text-emerald-600">{totalCompleted}</span>
            </div>
          </div>
        </div>

        {/* Immediate Next 48 Hours */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 text-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
            NEXT 48 HOURS ALERTS
          </span>
          
          <ul className="space-y-4 font-sans">
            <li className="flex gap-4">
              <div className="w-1 bg-[#2D9CDB] rounded-full" />
              <div>
                <p className="font-bold text-[#1b2b48]">Tomorrow, 08:30 AM</p>
                <p className="text-slate-500 mt-0.5">Council Tax Payment</p>
              </div>
            </li>
            
            <li className="flex gap-4">
              <div className="w-1 bg-slate-300 rounded-full" />
              <div>
                <p className="font-bold text-[#1b2b48]">Oct 17, 10:00 AM</p>
                <p className="text-slate-500 mt-0.5">Water Filter Replacement</p>
              </div>
            </li>
          </ul>
        </div>

      </aside>

      {/* Add Reminder Modal Dialog */}
      {showAddReminderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-sm bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-sm w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-[#1b2b48] text-white">
              <h3 className="text-sm font-bold flex items-center gap-2">
                <Plus className="h-4.5 w-4.5 text-[#2D9CDB]" />
                Add Alert for Oct {activeDay}
              </h3>
              <button 
                onClick={() => setShowAddReminderModal(false)}
                className="text-slate-300 hover:text-white transition-colors cursor-pointer font-bold select-none bg-transparent border-none"
              >
                ✕
              </button>
            </div>

            <form onSubmit={submitNewReminder} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider">
                  Reminder Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mortgage Repayment, Car Service"
                  value={reminderTitle}
                  onChange={(e) => setReminderTitle(e.target.value)}
                  className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#2D9CDB] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider">
                    Category
                  </label>
                  <select
                    value={reminderCategory}
                    onChange={(e) => setReminderCategory(e.target.value as RecordCategory)}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-[#2D9CDB]"
                  >
                    <option value="Finances">Finances</option>
                    <option value="Assets">Assets</option>
                    <option value="Critical">Critical</option>
                    <option value="Subscriptions">Subscriptions</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider">
                    Time Alert
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 09:00 AM, 02:30 PM"
                    value={reminderTime}
                    onChange={(e) => setReminderTime(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-[#2D9CDB]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider">
                  Select Frequency
                </label>
                <select
                  value={reminderFreq}
                  onChange={(e) => setReminderFreq(e.target.value as any)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-[#2D9CDB]"
                >
                  <option value="Monthly">Monthly</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Annual">Annual</option>
                  <option value="One-time">One-time</option>
                </select>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddReminderModal(false)}
                  className="px-4 py-2 border border-slate-200 text-xs text-slate-600 rounded-xl font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2D9CDB] text-white text-xs font-bold rounded-xl shadow-md cursor-pointer select-none"
                >
                  Schedule Reminder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
