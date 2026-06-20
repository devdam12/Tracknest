import { LifeRecord, Reminder, AppNotification } from './types';

export const INITIAL_PROFILE = {
  name: "Alex Rivers",
  email: "alex.rivers@execmail.com",
  phone: "+1 (555) 234-8890",
  location: "New York, NY",
  premium: true,
  twoFactorEnabled: true,
  biometricsActive: true,
  avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIsAVo2--0zxqN6A0v9SzNpngZFGKFIqLCWpyranEAV-F1X3ml7Kl8cbs5jIS2mLQfTTM6Jh_DEtyaZ0lrSQqlW-hK-ZGX5mDPPyzSDrMkPfU-cyHV6KE3ddWI9-hT1Fg5ZXOgmkwQn7er8Unwq1mRjYhNW140JLMA0Dt7n8kZtZtq_RAl4B4kU2EZAVTIFtRGATfkYfIB5qSoGhFuNcWwHvEVoKgO8OF3TQTx9Q5qJV1sZFXTMp4s0kr_3RXwahMSfhwOXevV2XQ"
};

export const INITIAL_RECORDS: LifeRecord[] = [
  {
    id: "rec-1",
    title: "Electricity Bill",
    provider: "Pacific Gas & Electric",
    identifier: "Account #4829",
    category: "Finances",
    nextDeadline: "2026-10-12",
    daysLeft: 4,
    status: "critical",
    notes: "Automatic payment scheduled through PG&E online portal.",
    verified: true,
    lastUpdated: "2h ago",
    fileSize: "1.2 MB"
  },
  {
    id: "rec-2",
    title: "Tesla Model 3 Service",
    provider: "Annual Maintenance",
    identifier: "VIN ...4922",
    category: "Assets",
    nextDeadline: "2026-11-28",
    daysLeft: 51,
    status: "normal",
    notes: "15,000-mile comprehensive mechanical scan and tire rotation.",
    verified: true,
    lastUpdated: "Yesterday",
    fileSize: "3.4 MB"
  },
  {
    id: "rec-3",
    title: "Home Insurance Renewal",
    provider: "State Farm",
    identifier: "Policy #SF-88219",
    category: "Critical",
    nextDeadline: "2026-12-05",
    daysLeft: 58,
    status: "normal",
    notes: "Includes premium structural coverage discount from multi-policy enrollment.",
    verified: true,
    lastUpdated: "Oct 24",
    fileSize: "5.1 MB"
  },
  {
    id: "rec-4",
    title: "Gym Membership",
    provider: "Equinox",
    identifier: "Monthly Billing",
    category: "Subscriptions",
    nextDeadline: "2026-10-20",
    daysLeft: 12,
    status: "warn",
    notes: "Requires updated billing authorization or key token validation.",
    verified: false,
    lastUpdated: "Oct 22",
    fileSize: "0.8 MB"
  }
];

export const INITIAL_REMINDERS: Reminder[] = [
  {
    id: "rem-1",
    title: "Mortgage Repayment",
    category: "Finances",
    time: "09:00 AM",
    frequency: "Monthly",
    date: "2026-10-15"
  },
  {
    id: "rem-2",
    title: "Car Annual Service",
    category: "Assets",
    time: "10:30 AM",
    frequency: "Annual",
    date: "2026-10-15"
  },
  {
    id: "rem-3",
    title: "Insurance Renewal",
    category: "Critical",
    time: "02:00 PM",
    frequency: "One-time",
    date: "2026-10-15"
  },
  {
    id: "rem-4",
    title: "Gym Membership Billing",
    category: "Subscriptions",
    time: "11:59 PM",
    frequency: "Monthly",
    date: "2026-10-15"
  },
  {
    id: "rem-5",
    title: "Property Tax Filing Prep",
    category: "Critical",
    time: "08:00 AM",
    frequency: "Annual",
    date: "2026-10-18"
  },
  {
    id: "rem-6",
    title: "Council Tax Payment",
    category: "Finances",
    time: "08:30 AM",
    frequency: "Monthly",
    date: "2026-10-16"
  },
  {
    id: "rem-7",
    title: "Water Filter Replacement",
    category: "Assets",
    time: "10:00 AM",
    frequency: "Monthly",
    date: "2026-10-17"
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: "not-1",
    title: "Missed Deadline: Quarterly Taxes",
    description: "Your federal quarterly tax payment for Q3 is overdue. Immediate action is required to avoid further penalties.",
    timeLabel: "2h ago",
    type: "urgent",
    category: "financial",
    read: false
  },
  {
    id: "not-2",
    title: "Service Due: Model 3",
    description: "Your vehicle is approaching its 15,000-mile maintenance milestone. Schedule an appointment at the nearest service center.",
    timeLabel: "5h ago",
    type: "info",
    category: "car",
    read: false
  },
  {
    id: "not-3",
    title: "New Device Login",
    description: "A new login was detected on a MacBook Pro in Seattle, WA. If this wasn't you, please secure your account.",
    timeLabel: "8h ago",
    type: "system",
    category: "security",
    read: false
  },
  {
    id: "not-4",
    title: "Reminder: Annual Health Checkup",
    description: "It's time for your yearly physical. We've found 3 available slots at Downtown General next week.",
    timeLabel: "Yesterday, 10:30 AM",
    type: "info",
    category: "health",
    read: true
  }
];
