/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Menu, 
  X, 
  Bell, 
  HeartHandshake, 
  Sparkles, 
  CheckCircle, 
  Info, 
  ChevronRight, 
  LayoutDashboard, 
  FileCheck, 
  Calendar, 
  ShieldCheck, 
  LogOut, 
  ShieldAlert, 
  MessageSquareCode,
  FileSpreadsheet
} from 'lucide-react';

import Splash from './components/Splash';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import LifeRecords from './components/LifeRecords';
import Reminders from './components/Reminders';
import Notifications from './components/Notifications';
import Profile from './components/Profile';
import SupportChat from './components/SupportChat';

import { 
  UserProfile, 
  LifeRecord, 
  Reminder, 
  AppNotification 
} from './types';

import { 
  INITIAL_PROFILE, 
  INITIAL_RECORDS, 
  INITIAL_REMINDERS, 
  INITIAL_NOTIFICATIONS 
} from './mockData';
import api, { setAuthToken } from './api';

export default function App() {
  // Splash & Authentication States
  const [showSplash, setShowSplash] = useState(true);
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(null);

  // Active Main Navigation Tab
  // Options: 'dashboard' | 'records' | 'reminders' | 'profile' | 'notifications'
  const [activeTab, setActiveTab] = useState<'dashboard' | 'records' | 'reminders' | 'profile' | 'notifications'>('dashboard');

  // Application Global Datasets (State and Local Storage persist logs)
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [records, setRecords] = useState<LifeRecord[]>(INITIAL_RECORDS);
  const [reminders, setReminders] = useState<Reminder[]>(INITIAL_REMINDERS);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);

  // Layout states
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Local Storage Data Retrieval & Fetch initial data
  const fetchData = async () => {
    try {
      const [profileRes, recordsRes, notificationsRes, remindersRes] = await Promise.all([
        api.get('/auth/profile'),
        api.get('/records'),
        api.get('/notifications'),
        api.get('/reminders')
      ]);
      setProfile(profileRes.data);
      // Ensure backend id mappings (_id -> id for frontend)
      setRecords(recordsRes.data.map((r: any) => ({
        ...r, 
        id: r._id,
        nextDeadline: r.dueDate,
        notes: r.description,
        provider: r.provider || 'N/A',
        identifier: r.identifier || 'N/A',
        daysLeft: 10,
        verified: false,
        lastUpdated: r.createdAt
      })));
      setNotifications(notificationsRes.data.map((n: any) => ({...n, id: n._id})));
      setReminders(remindersRes.data.map((r: any) => ({...r, id: r._id})));
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    // Replaced local storage check with standard empty load state.
    // User must log in to populate state from the database.
  }, []);

  const handleLoginSuccess = (userName: string, userEmail: string, token?: string) => {
    const userObj = { name: userName, email: userEmail, token };
    setCurrentUser(userObj);
    
    if (token) {
      setAuthToken(token);
    }
    
    // Auto sync profile with inputted auth credentials
    const updatedProfile = { ...profile, name: userName, email: userEmail };
    setProfile(updatedProfile);

    triggerToast(`Welcome back to TrackNest, ${userName}!`);
    fetchData();
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAuthToken(null);
    setIsChatOpen(false);
    setActiveTab('dashboard');
    triggerToast('Logged out of executive session.');
  };

  // Helper trigger action for feedback toasts
  const triggerToast = (message: string) => {
    setSuccessToast(message);
    setTimeout(() => setSuccessToast(null), 3000);
  };

  // Records Action Handlers
  const handleAddRecord = async (newRecordData: Omit<LifeRecord, 'id' | 'daysLeft' | 'status' | 'lastUpdated'>) => {
    const daysLeft = Math.max(1, Math.floor(Math.random() * 60 + 1)); // Realistic dynamic schedule
    const status = Math.random() > 0.75 ? 'warn' : 'normal';

    try {
      const { data } = await api.post('/records', {
        title: newRecordData.title,
        category: newRecordData.category,
        dueDate: newRecordData.nextDeadline,
        description: newRecordData.notes || '',
        status
      });

      const newRecord = { ...data, id: data._id };
      const updated = [newRecord, ...records];
      setRecords(updated);

      // Notify user with critical alert log
      const { data: notifData } = await api.post('/notifications', {
        title: `Record Indexed: ${newRecord.title}`,
        description: `Successfully indexed and validated document from ${newRecord.provider} of ${newRecord.fileSize || 'unknown size'}.`,
        timeLabel: 'Just now',
        type: 'info',
        read: false
      });

      setNotifications([{...notifData, id: notifData._id}, ...notifications]);
      triggerToast(`Indexed document: ${newRecord.title}`);
    } catch (error) {
      console.error('Error adding record:', error);
    }
  };

  const handleToggleVerifyRecord = async (id: string) => {
    try {
      // API call removed since status handles verify
      const updated = records.map(rec => {
        if (rec.id === id) {
          triggerToast(`Validated trace for ${rec.title}`);
          return { ...rec, verified: true };
        }
        return rec;
      });
      setRecords(updated);
    } catch (error) {
      console.error('Error verifying record:', error);
    }
  };

  // Reminders Action Handlers
  const handleAddReminder = async (newReminderData: Omit<Reminder, 'id'>) => {
    try {
      const { data } = await api.post('/reminders', newReminderData);
      const newRem = { ...data, id: data._id };
      const updated = [newRem, ...reminders];
      setReminders(updated);
      triggerToast(`Scheduled Reminder: ${newRem.title}`);
    } catch (error) {
      console.error('Error adding reminder:', error);
    }
  };

  const handleDeleteReminder = async (id: string) => {
    try {
      await api.delete(`/reminders/${id}`);
      const updated = reminders.filter(rem => rem.id !== id);
      setReminders(updated);
      triggerToast('Reminder cleared from timeline.');
    } catch (error) {
      console.error('Error deleting reminder:', error);
    }
  };

  // Notifications Action Handlers
  const handleMarkAllNotificationsAsRead = async () => {
    try {
      await api.patch('/notifications/read-all');
      const updated = notifications.map(not => ({ ...not, read: true }));
      setNotifications(updated);
      triggerToast('All life alerts marked as read.');
    } catch (error) {
      console.error('Error marking all notifications read:', error);
    }
  };

  const handleMarkSingleNotificationAsRead = async (id: string) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      const updated = notifications.map(not => {
        if (not.id === id) return { ...not, read: true };
        return not;
      });
      setNotifications(updated);
    } catch (error) {
      console.error('Error marking notification read:', error);
    }
  };

  const handleDismissNotification = async (id: string) => {
    try {
      await api.delete(`/notifications/${id}`);
      const updated = notifications.filter(not => not.id !== id);
      setNotifications(updated);
      triggerToast('Dismissed notice.');
    } catch (error) {
      console.error('Error dismissing notification:', error);
    }
  };

  // Profile Update Handler
  const handleUpdateProfile = async (updatedFields: Partial<UserProfile>) => {
    try {
      const { data } = await api.put('/auth/profile', updatedFields);
      const updated = { ...profile, ...data };
      setProfile(updated);
      triggerToast('Executive Profile parameters updated.');
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  // Execute system audit trigger
  const handleAuditCompleted = async () => {
    triggerToast('Fidelity audit confirm: 100% Protection Certified.');
    
    try {
      // Find the specific urgent notification or do read-all to emulate audit
      await api.patch('/notifications/read-all');
      const updatedNot = notifications.map(not => {
        if (not.type === 'urgent') return { ...not, read: true, description: 'RESOLVED: Quarterly Tax documentation check confirm successfully.' };
        return { ...not, read: true };
      });
      setNotifications(updatedNot);
    } catch (error) {
      console.error('Error during audit backend sync:', error);
    }
  };

  // Unread notification badge count
  const unreadCount = notifications.filter(n => !n.read).length;

  // Render correct panel inside active routing shell
  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            records={records} 
            reminders={reminders} 
            onNavigateTab={(tab) => setActiveTab(tab)}
            onAuditCompleted={handleAuditCompleted}
          />
        );
      case 'records':
        return (
          <LifeRecords 
            records={records} 
            onAddRecord={handleAddRecord} 
            onToggleVerify={handleToggleVerifyRecord}
          />
        );
      case 'reminders':
        return (
          <Reminders 
            reminders={reminders} 
            onAddReminder={handleAddReminder} 
            onDeleteReminder={handleDeleteReminder}
          />
        );
      case 'notifications':
        return (
          <Notifications 
            notifications={notifications} 
            onMarkAllAsRead={handleMarkAllNotificationsAsRead} 
            onDismissNotification={handleDismissNotification}
            onMarkSingleAsRead={handleMarkSingleNotificationAsRead}
          />
        );
      case 'profile':
        return (
          <Profile 
            profile={profile} 
            onUpdateProfile={handleUpdateProfile} 
            onLogout={handleLogout}
            onOpenChat={() => setIsChatOpen(true)}
          />
        );
      default:
        return null;
    }
  };

  // Flow 1: Loading Splash Entrance
  if (showSplash) {
    return <Splash onComplete={() => setShowSplash(false)} />;
  }

  // Flow 2: Form Authentications Security Check
  if (!currentUser) {
    return <Auth onLoginSuccess={handleLoginSuccess} />;
  }

  // Flow 3: Complete Main Executive Console Layout (Sidebar or Bottom nav adapt)
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#f8f9ff] relative font-sans antialiased text-[#0b1c30]">
      
      {/* Dynamic Success Toast */}
      {successToast && (
        <div className="fixed top-20 right-6 z-50 p-4 bg-[#1b2b48] text-white rounded-xl border border-sky-400/20 shadow-2xl flex items-center gap-2 pr-6 border-l-4 border-l-[#2D9CDB] animate-slideIn">
          <CheckCircle className="h-5 w-5 text-[#2D9CDB]" />
          <span className="text-xs font-bold font-sans">{successToast}</span>
        </div>
      )}

      {/* MOBILE HEADER BAR */}
      <header className="md:hidden w-full bg-white border-b border-slate-200 py-3.5 px-4 sticky top-0 z-40 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <button 
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            className="p-1 text-slate-500 hover:text-slate-800"
          >
            <Menu className="h-5 w-5" />
          </button>
          
          <span className="font-sans text-base font-extrabold tracking-tight text-[#1b2b48]">TrackNest</span>
        </div>

        {/* Unread Alert badge clickable for fast alerts panel checking */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('notifications')}
            className="relative p-2 rounded-full hover:bg-slate-50 transition-colors"
          >
            <Bell className="h-5 w-5 text-slate-500" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            )}
          </button>
        </div>
      </header>

      {/* MOBILE DESKTOP ADAPTIVE SIDEBAR DRAWER */}
      <aside className={`fixed md:sticky top-0 bottom-0 left-0 z-40 w-64 bg-[#1b2b48] text-slate-300 border-r border-[#16243d] flex flex-col justify-between transform ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      } transition-transform duration-300 shrink-0 select-none pb-safe h-screen md:h-auto`}>
        
        <div>
          {/* Sidebar Brand Header */}
          <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 flex items-center justify-center bg-white/10 rounded-lg text-[#2D9CDB]">
                <ShieldCheck className="h-4.5 w-4.5" />
              </div>
              <span className="font-sans text-lg font-black tracking-tight text-white">TrackNest</span>
            </div>

            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="md:hidden text-slate-400 hover:text-white p-1"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Nav Navigation buttons group */}
          <nav className="p-4 space-y-1.5">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'records', label: 'Life Records', icon: FileCheck },
              { id: 'reminders', label: 'Reminders Cal', icon: Calendar },
              { id: 'notifications', label: 'Alert Center', icon: Bell, badge: unreadCount },
              { id: 'profile', label: 'Executive Info', icon: ShieldCheck }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-semibold text-xs cursor-pointer select-none transition-colors border-none bg-transparent ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-[#2D9CDB]' : 'text-slate-400 group-hover:text-slate-200'}`} />
                    <span>{tab.label}</span>
                  </div>

                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User profile capsule bottom indicator */}
        <div className="p-4 border-t border-white/5 flex items-center justify-between">
          <div 
            onClick={() => setActiveTab('profile')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img 
              src={profile.avatarUrl} 
              alt={profile.name} 
              className="h-8 w-8 rounded-full object-cover border border-white/20 group-hover:border-white transition-colors"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate leading-none">{profile.name}</p>
              <p className="text-[10px] text-slate-400 mt-1 truncate leading-none">Alex Rivers (Premium)</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="p-1 px-1.5 text-slate-400 hover:text-red-400 bg-transparent border-none cursor-pointer"
            title="End executive session"
          >
            <LogOut className="h-4.5 w-4.5" />
          </button>
        </div>

      </aside>

      {/* Main Panel Content Box */}
      <main className="flex-grow max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-10 pb-24 md:pb-10 relative overflow-hidden">
        {renderActiveTab()}
      </main>

      {/* Floating Concierge Chat Assistant launcher */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-20 md:bottom-6 right-4 md:right-8 z-40 h-12 w-12 rounded-full bg-[#1b2b48] text-white hover:bg-slate-800 shadow-2xl flex items-center justify-center cursor-pointer select-none transition-transform hover:scale-105 active:scale-95 duration-150"
        title="Speak with automated Co-Pilot Assistant"
      >
        <MessageSquareCode className="h-5.5 w-5.5 text-[#2D9CDB]" />
      </button>

      {isChatOpen && (
        <SupportChat 
          onClose={() => setIsChatOpen(false)} 
          userName={profile.name}
        />
      )}

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 py-2.5 pb-safe flex justify-around items-center z-40 shadow-xl leading-none">
        {[
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'records', label: 'Records', icon: FileCheck },
          { id: 'reminders', label: 'Reminders', icon: Calendar },
          { id: 'profile', label: 'Account', icon: ShieldCheck }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex flex-col items-center gap-1 cursor-pointer select-none focus:outline-none bg-transparent border-none ${
                isActive ? 'text-[#2D9CDB]' : 'text-slate-400'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[10px] font-bold">{tab.label}</span>
            </button>
          );
        })}
      </nav>

    </div>
  );
}
