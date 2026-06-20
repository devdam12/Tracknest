import { HelpCircle, Bell, AlertOctagon, RefreshCw, Smartphone, Check, Sparkles, HelpCircle as DismissIcon } from 'lucide-react';
import { AppNotification } from '../types';

interface NotificationsProps {
  notifications: AppNotification[];
  onMarkAllAsRead: () => void;
  onDismissNotification: (id: string) => void;
  onMarkSingleAsRead: (id: string) => void;
}

export default function Notifications({ notifications, onMarkAllAsRead, onDismissNotification, onMarkSingleAsRead }: NotificationsProps) {
  
  // Categorize notifications
  const todayNotifications = notifications.filter(not => not.timeLabel.includes('ago'));
  const yesterdayNotifications = notifications.filter(not => !not.timeLabel.includes('ago'));

  return (
    <div className="max-w-4xl mx-auto space-y-6 select-none">
      
      {/* Header section */}
      <div className="flex justify-between items-end bg-white p-6 rounded-2xl border border-slate-200 soft-lift">
        <div>
          <h2 className="text-2xl font-extrabold text-[#1b2b48] tracking-tight">Notifications Center</h2>
          <p className="text-xs text-slate-500 mt-1">Stay updated on your premium critical life management tasks.</p>
        </div>

        {notifications.some(n => !n.read) && (
          <button
            onClick={onMarkAllAsRead}
            className="text-[#2D9CDB] font-bold text-xs px-4 py-2 hover:bg-sky-50 rounded-full transition-all shrink-0 cursor-pointer select-none"
          >
            Mark all as read
          </button>
        )}
      </div>

      {notifications.length > 0 ? (
        <div className="space-y-8">
          
          {/* Section: Today */}
          {todayNotifications.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Today</span>
                <div className="h-px flex-grow bg-slate-200" />
              </div>

              <div className="space-y-4">
                {todayNotifications.map((not) => {
                  const isUrgent = not.type === 'urgent';
                  return (
                    <div
                      key={not.id}
                      onClick={() => onMarkSingleAsRead(not.id)}
                      className={`bg-white rounded-2xl border transition-all p-5 flex gap-4 relative overflow-hidden group ${
                        not.read ? 'opacity-70 border-slate-200' : 
                        isUrgent ? 'border-red-200 shadow-sm' : 'border-slate-200 shadow-sm'
                      }`}
                    >
                      {/* Left border action highlight */}
                      {!not.read && (
                        <div className={`absolute top-0 bottom-0 left-0 w-1.5 ${isUrgent ? 'bg-red-500' : 'bg-[#2D9CDB]'}`} />
                      )}

                      {/* Icon circle badge */}
                      <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                        isUrgent ? 'bg-red-50 text-red-500' : 'bg-sky-50 text-sky-500'
                      }`}>
                        {isUrgent ? <AlertOctagon className="h-5 w-5" /> : <Bell className="h-5 w-5" />}
                      </div>

                      <div className="flex-grow">
                        <div className="flex justify-between items-start gap-4">
                          <h3 className={`text-sm font-bold text-[#1b2b48] ${not.read ? 'text-slate-500' : ''}`}>
                            {not.title}
                          </h3>
                          <span className="text-[10px] text-slate-400 font-sans shrink-0">{not.timeLabel}</span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{not.description}</p>
                        
                        {/* Interactive triggers for urgent ones */}
                        {!not.read && isUrgent && (
                          <div className="mt-4 flex gap-3">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                alert('Triggering premium filing workflow connection...');
                                onMarkSingleAsRead(not.id);
                              }}
                              className="bg-[#2D9CDB] text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-opacity-95 shadow-sm cursor-pointer select-none"
                            >
                              Review & Resolve
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onDismissNotification(not.id);
                              }}
                              className="bg-transparent border border-slate-200 text-slate-500 text-xs font-bold px-4 py-2 rounded-lg hover:bg-slate-50 cursor-pointer select-none"
                            >
                              Dismiss Alert
                            </button>
                          </div>
                        )}

                        {/* Standard dismiss for normal active alerts */}
                        {!isUrgent && !not.read && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onDismissNotification(not.id);
                            }}
                            className="mt-3 text-xxs font-bold text-slate-300 hover:text-red-500 transition-colors uppercase tracking-widest cursor-pointer bg-transparent border-none"
                          >
                            Dismiss
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section: Yesterday */}
          {yesterdayNotifications.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Yesterday & Earlier</span>
                <div className="h-px flex-grow bg-slate-200" />
              </div>

              <div className="space-y-4 opacity-75">
                {yesterdayNotifications.map((not) => (
                  <div
                    key={not.id}
                    onClick={() => onMarkSingleAsRead(not.id)}
                    className="bg-white rounded-2xl border border-slate-200 p-5 flex gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <div className="w-11 h-11 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
                      <Bell className="h-5 w-5" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start">
                        <h3 className="text-sm font-bold text-slate-500">{not.title}</h3>
                        <span className="text-[10px] text-slate-400 font-sans">{not.timeLabel}</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{not.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 soft-lift">
          <Check className="h-12 w-12 text-emerald-500 mx-auto mb-3 bg-emerald-50 p-2.5 rounded-full" />
          <p className="text-sm font-bold text-slate-600">All notifications cleared.</p>
          <p className="text-xs text-slate-400 mt-1">Your life records, bills, and security audits conform to all protocols.</p>
        </div>
      )}

    </div>
  );
}
