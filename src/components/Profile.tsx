import { useState } from 'react';
import { User, Shield, Lock, Bell, Eye, LogOut, CheckCircle, Smartphone, MapPin, Phone, Star, MessageSquare, Edit, Save, AlertCircle } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileProps {
  profile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onLogout: () => void;
  onOpenChat: () => void;
}

export default function Profile({ profile, onUpdateProfile, onLogout, onOpenChat }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  
  // Inline edit states
  const [editName, setEditName] = useState(profile.name);
  const [editEmail, setEditEmail] = useState(profile.email);
  const [editPhone, setEditPhone] = useState(profile.phone);
  const [editLocation, setEditLocation] = useState(profile.location);

  const handleSaveProfileChange = () => {
    onUpdateProfile({
      name: editName,
      email: editEmail,
      phone: editPhone,
      location: editLocation
    });
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 select-none animate-fadeIn">
      
      {/* Hero Header Section */}
      <section className="bg-white p-6 rounded-2xl border border-slate-200 soft-lift">
        <div className="flex flex-col md:flex-row items-center gap-6">
          
          {/* Avatar Area with premium tag */}
          <div className="relative shrink-0">
            <img 
              src={profile.avatarUrl} 
              alt={profile.name} 
              className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-4 border-slate-50 shadow-sm"
              onError={(e) => {
                // Fallback inside react if raw URL has loading errors
                (e.target as any).src = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80";
              }}
            />
            {profile.premium && (
              <div className="absolute -bottom-2 -right-2 bg-[#1b2b48] border border-white/20 text-white text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider flex items-center gap-1 shadow-md">
                <Star className="h-3 w-3 text-[#2D9CDB] fill-[#2D9CDB]" />
                <span>Premium</span>
              </div>
            )}
          </div>

          {/* Core Info & toggled inline editor */}
          <div className="text-center md:text-left flex-grow space-y-3">
            {isEditing ? (
              <div className="space-y-2 max-w-sm">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                  placeholder="Full Name"
                />
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                  placeholder="Email"
                />
              </div>
            ) : (
              <div>
                <h2 className="text-2xl font-extrabold text-[#1b2b48] leading-tight tracking-tight">
                  {profile.name}
                </h2>
                <p className="text-xs text-slate-500 mt-1">{profile.email}</p>
              </div>
            )}

            {/* Custom details */}
            <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-1.5 text-xs text-slate-500">
              {isEditing ? (
                <div className="grid grid-cols-2 gap-2 max-w-sm">
                  <input
                    type="text"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full px-3 py-1 text-xs bg-slate-50 border border-slate-250 rounded-lg"
                    placeholder="Phone"
                  />
                  <input
                    type="text"
                    value={editLocation}
                    onChange={(e) => setEditLocation(e.target.value)}
                    className="w-full px-3 py-1 text-xs bg-slate-50 border border-slate-250 rounded-lg"
                    placeholder="Location"
                  />
                </div>
              ) : (
                <>
                  <span className="bg-slate-50 border border-slate-100 text-slate-600 px-3.5 py-1.5 rounded-full flex items-center gap-1.5 leading-none">
                    <Phone className="h-3.5 w-3.5 text-slate-400" />
                    <span>{profile.phone}</span>
                  </span>
                  <span className="bg-slate-50 border border-slate-100 text-slate-600 px-3.5 py-1.5 rounded-full flex items-center gap-1.5 leading-none">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    <span>{profile.location}</span>
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Action button edit/save switcher */}
          <div className="shrink-0 pt-4 md:pt-0">
            {isEditing ? (
              <button
                onClick={handleSaveProfileChange}
                className="bg-[#1b2b48] hover:bg-slate-800 text-white px-5 py-2.5 rounded-full font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
              >
                <Save className="h-4 w-4 text-[#2D9CDB]" />
                <span>Save Changes</span>
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[#1b2b48] px-5 py-2.5 rounded-full font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Edit className="h-4 w-4 text-slate-400" />
                <span>Edit Profile</span>
              </button>
            )}
          </div>

        </div>
      </section>

      {/* Grid: Toggles settings vs Score metrics */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Left Section: Account and System preferences list */}
        <div className="md:col-span-8 space-y-6">
          
          {/* Account Management settings */}
          <div className="bg-white border border-slate-200 rounded-2xl soft-lift overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="text-base font-bold text-[#1b2b48]">Account Management</h3>
            </div>
            
            <div className="divide-y divide-slate-100">
              <button 
                onClick={() => setIsEditing(true)}
                className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors group cursor-pointer text-left bg-transparent border-none"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-[#1b2b48] group-hover:bg-[#2D9CDB]/10 transition-colors">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1b2b48]">Update Profile Credentials</p>
                    <p className="text-xs text-slate-500 mt-0.5">Modify display identity, contact information, metadata.</p>
                  </div>
                </div>
              </button>

              <button 
                onClick={() => alert('Change password sequence initialized. Check your workspace secure mailbox.')}
                className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors group cursor-pointer text-left bg-transparent border-none"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-[#1b2b48] group-hover:bg-[#2D9CDB]/10 transition-colors">
                    <Lock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1b2b48]">Change Account Password</p>
                    <p className="text-xs text-slate-500 mt-0.5">Renew cryptography password keys or biometrics code.</p>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* System Preferences togglers */}
          <div className="bg-white border border-slate-200 rounded-2xl soft-lift overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="text-base font-bold text-[#1b2b48]">System Preferences</h3>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              
              {/* Toggle 1: SMS and email notifications */}
              <div className="p-5 flex items-center justify-between">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-[#1b2b48] shrink-0">
                    <Bell className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1b2b48]">Task Reminder Alerts</p>
                    <p className="text-xs text-slate-500 mt-0.5">Deliver pushing notices and billing deadlines inside app.</p>
                  </div>
                </div>
                
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#2D9CDB]" />
                </label>
              </div>

              {/* Toggle 2: Privacy data logs */}
              <div className="p-5 flex items-center justify-between">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-[#1b2b48] shrink-0">
                    <Eye className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1b2b48]">Cryptographic Privacy Locks</p>
                    <p className="text-xs text-slate-400 mt-0.5">Mask document file previews until manual secure trace authentication.</p>
                  </div>
                </div>
                
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#2D9CDB]" />
                </label>
              </div>

            </div>
          </div>

          {/* Secure Logout action row */}
          <button
            onClick={onLogout}
            className="w-full py-4 flex items-center justify-center gap-2 border border-red-200 hover:bg-red-50 text-red-600 font-bold text-sm rounded-2xl transition-all cursor-pointer active:scale-98"
          >
            <LogOut className="h-4.5 w-4.5" />
            <span>Logout from TrackNest</span>
          </button>

        </div>

        {/* Right Section: Security audit details and Last login details */}
        <aside className="md:col-span-4 space-y-6">
          
          {/* Security details checklist */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 soft-lift space-y-4">
            <span className="text-[10px] font-bold text-[#1b2b48] uppercase tracking-widest block leading-none">
              SECURITY SCORE
            </span>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 font-semibold">Strong Status</span>
              <span className="font-bold text-[#2D9CDB]">85% Secure</span>
            </div>
            <div className="w-full bg-slate-100 h-[7px] rounded-full overflow-hidden">
              <div className="bg-[#2D9CDB] h-full" style={{ width: '85%' }} />
            </div>

            <ul className="space-y-3 pt-2 text-[#0b1c30]/90 text-xs">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4.5 w-4.5 text-emerald-500 fill-emerald-50" />
                <span>2FA authentication active</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4.5 w-4.5 text-emerald-500 fill-emerald-50" />
                <span>Biometrics log traces validated</span>
              </li>
              <li className="flex items-center gap-2">
                <AlertCircle className="h-4.5 w-4.5 text-amber-500" />
                <span>Update password in 12 days</span>
              </li>
            </ul>
          </div>

          {/* Bento boxes insights */}
          <div className="grid grid-cols-1 gap-4">
            {/* Box 1: Entities count info */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-150 relative overflow-hidden flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-[#1b2b48] uppercase tracking-widest block leading-none">
                  ACTIVE ENTITIES
                </span>
                <p className="text-xl font-extrabold text-[#1b2b48] mt-2">14 Items Registered</p>
              </div>

              {/* Mini visual faces stack */}
              <div className="flex -space-x-1.5 mt-4">
                {['PG&E', 'STF', 'EQX', '+11'].map((init, idx) => (
                  <div key={idx} className="w-7 h-7 rounded-full bg-[#1b2b48] text-white border-2 border-slate-50 flex items-center justify-center font-bold text-[9px]">
                    {init}
                  </div>
                ))}
              </div>
            </div>

            {/* Box 2: login info log */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                LAST SECURE ACCESS
              </span>
              <div className="flex items-center gap-1.5 mt-2">
                <Smartphone className="h-4.5 w-4.5 text-[#2D9CDB]" />
                <p className="text-xs font-bold text-[#1b2b48]">MacBook Pro M2</p>
              </div>
              <p className="text-[10px] text-slate-500 mt-1 font-sans">
                Today, 08:45 AM • New York NY
              </p>
            </div>
          </div>

          {/* Premium Help Service Banner */}
          <div className="premium-gradient p-5 rounded-2xl text-white shadow-lg space-y-4 relative overflow-hidden group">
            {/* Backdrop safe accent logo */}
            <MessageSquare className="absolute -right-2 -bottom-2 h-20 w-20 opacity-10 stroke-[1.5] group-hover:scale-105 transition-transform" />

            <div className="relative z-10 space-y-1">
              <p className="text-[9px] font-extrabold text-sky-400 uppercase tracking-widest leading-none">VIP Concierge Care</p>
              <h4 className="text-base font-bold tracking-tight">Active Executive Support</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Connect and collaborate with your automated Digital Chief of Staff premium AI concierge in real time.
              </p>
            </div>

            <button
              onClick={onOpenChat}
              className="w-full py-2.5 bg-white text-[#1b2b48] hover:bg-slate-50 active:scale-98 font-bold text-xs rounded-xl shadow-md cursor-pointer select-none transition-all"
            >
              Start Support Chat
            </button>
          </div>

        </aside>

      </div>

    </div>
  );
}
