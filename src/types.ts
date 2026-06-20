export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  location: string;
  premium: boolean;
  twoFactorEnabled: boolean;
  biometricsActive: boolean;
  avatarUrl: string;
}

export type RecordCategory = 'Finances' | 'Assets' | 'Critical' | 'Subscriptions' | 'General';

export interface LifeRecord {
  id: string;
  title: string;
  provider: string; // e.g. Pacific Gas & Electric
  identifier: string; // e.g. Account #4829, Policy #SF-88219, VIN ...4922
  category: RecordCategory;
  nextDeadline: string; // ISO Date e.g. 2024-10-12
  daysLeft: number;
  status: 'critical' | 'normal' | 'warn';
  notes?: string;
  verified: boolean;
  lastUpdated: string;
  fileSize?: string; // e.g. "2.4 MB"
}

export interface Reminder {
  id: string;
  title: string;
  category: RecordCategory;
  time: string; // e.g. "09:00 AM"
  frequency: 'Monthly' | 'Annual' | 'One-time' | 'Weekly';
  date: string; // YYYY-MM-DD
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  timeLabel: string; // e.g. "2h ago", "Yesterday, 10:30 AM"
  type: 'urgent' | 'info' | 'system';
  category?: 'financial' | 'car' | 'security' | 'health';
  read: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
}
