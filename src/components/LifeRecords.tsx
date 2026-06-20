import { useState, FormEvent } from 'react';
import { Search, Plus, Filter, LayoutGrid, List, CheckCircle2, XCircle, AlertCircle, FileText, ChevronRight, Laptop, Sparkles, Upload, FileCheck, ShieldCheck, ChevronDown, Check } from 'lucide-react';
import { LifeRecord, RecordCategory } from '../types';

interface LifeRecordsProps {
  records: LifeRecord[];
  onAddRecord: (newRecord: Omit<LifeRecord, 'id' | 'daysLeft' | 'status' | 'lastUpdated'>) => void;
  onToggleVerify: (id: string) => void;
}

export default function LifeRecords({ records, onAddRecord, onToggleVerify }: LifeRecordsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<RecordCategory | 'All'>('All');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  // Add Record Modal form states
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newProvider, setNewProvider] = useState('');
  const [newIdentifier, setNewIdentifier] = useState('');
  const [newCategory, setNewCategory] = useState<RecordCategory>('Finances');
  const [newDeadline, setNewDeadline] = useState('2026-10-30');
  const [newNotes, setNewNotes] = useState('');

  // Dropdown for connecting providers
  const [connectingMode, setConnectingMode] = useState(false);

  const handleSubmitRecord = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newProvider) {
      alert('Please fill out the record title and provider.');
      return;
    }

    onAddRecord({
      title: newTitle,
      provider: newProvider,
      identifier: newIdentifier || 'Gen-Ref',
      category: newCategory,
      nextDeadline: newDeadline,
      notes: newNotes,
      verified: true,
      fileSize: `${(Math.random() * 4 + 1).toFixed(1)} MB`
    });

    // Reset fields
    setNewTitle('');
    setNewProvider('');
    setNewIdentifier('');
    setNewCategory('Finances');
    setNewDeadline('2026-10-30');
    setNewNotes('');
    setShowAddModal(false);
  };

  // Filter records based on active filters
  const filteredRecords = records.filter(rec => {
    const matchesSearch = rec.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          rec.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          rec.identifier.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || rec.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      
      {/* Search and Action Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Search your records, bills, insurance policies or service history..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm text-[#0b1c30] placeholder:text-slate-400 outline-none focus:border-[#2D9CDB] focus:ring-2 focus:ring-[#2D9CDB]/15 transition-all outline-none"
          />
        </div>
        
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center justify-center gap-2 bg-[#2D9CDB] hover:bg-[#2D9CDB]/90 active:scale-95 text-white px-5 py-3 rounded-xl font-bold text-xs shadow-md transition-all shrink-0 cursor-pointer select-none"
        >
          <Plus className="h-4.5 w-4.5 stroke-[2.5]" />
          <span>Add Record</span>
        </button>
      </div>

      {/* Connect Automated Providers Banner */}
      <section className="bg-[#1b2b48] text-[#8393b5] rounded-2xl p-6 relative overflow-hidden group">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none w-1/3">
          {/* Subtle decoration lines representing networks */}
          <div className="w-full h-full border-l-2 border-[#2D9CDB]/20 border-dashed transform rotate-12 scale-150" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-1">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-sky-400" />
              Automate your life documentation
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Securely connect bank credentials, State Farm premiums, or utility accounts to dynamically import bills, index service records, and auto-populate deadlines.
            </p>
          </div>

          <button
            onClick={() => setConnectingMode(!connectingMode)}
            className="px-5 py-3 whitespace-nowrap bg-[#58bcfd] hover:bg-[#58bcfd]/90 active:scale-95 text-slate-950 font-bold text-xs rounded-xl transition-all cursor-pointer select-none shrink-0"
          >
            {connectingMode ? 'Viewing Connections...' : 'Connect Providers'}
          </button>
        </div>

        {connectingMode && (
          <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fadeIn">
            {['Pacific Gas & Electric', 'State Farm Insurance', 'Equinox Health Clubs'].map((prov) => (
              <div key={prov} className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                <span className="text-xs font-semibold text-white">{prov}</span>
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  <Check className="h-3 w-3" />
                  Synced
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Records Sorting / Layout filters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-4">
        {/* Category pill filters */}
        <div className="flex flex-wrap gap-2">
          {(['All', 'Finances', 'Assets', 'Critical', 'Subscriptions'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full font-bold text-xs transition-colors cursor-pointer select-none ${
                selectedCategory === cat
                  ? 'bg-[#1b2b48] text-white'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* View Mode controls */}
        <div className="flex items-center gap-2 border border-slate-200 rounded-xl p-1 bg-slate-50">
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg cursor-pointer ${viewMode === 'list' ? 'bg-white text-[#1b2b48] shadow-sm' : 'text-slate-400'}`}
          >
            <List className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg cursor-pointer ${viewMode === 'grid' ? 'bg-white text-[#1b2b48] shadow-sm' : 'text-slate-400'}`}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Records List / Grid */}
      <div className={viewMode === 'list' ? 'space-y-3' : 'grid grid-cols-1 md:grid-cols-2 gap-4'}>
        {filteredRecords.length > 0 ? (
          filteredRecords.map((rec) => {
            const isCritical = rec.status === 'critical' || rec.daysLeft <= 7;
            const isWarn = rec.status === 'warn';
            
            return (
              <div
                key={rec.id}
                className={`bg-white border hover:border-[#2D9CDB]/40 transition-all soft-lift rounded-2xl p-5 flex ${
                  viewMode === 'list' ? 'flex-col md:flex-row md:items-center justify-between' : 'flex-col justify-between h-56'
                } group`}
              >
                {/* Visual Title / Meta info */}
                <div className="flex items-start sm:items-center gap-4">
                  <div className={`p-3 rounded-xl shrink-0 ${
                    rec.category === 'Finances' ? 'bg-sky-50 text-sky-500' :
                    rec.category === 'Assets' ? 'bg-indigo-50 text-indigo-600' :
                    rec.category === 'Critical' ? 'bg-red-50 text-red-500' :
                    'bg-emerald-50 text-emerald-500'
                  }`}>
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-[#1b2b48] leading-tight group-hover:text-[#2D9CDB] transition-colors">
                      {rec.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      {rec.provider} • <span className="font-mono text-slate-400">{rec.identifier}</span>
                    </p>
                    {rec.notes && <p className="text-xs text-slate-400 mt-1 italic max-w-sm">{rec.notes}</p>}
                  </div>
                </div>

                {/* Deadlines info and verification actions */}
                <div className={`flex items-center justify-between sm:justify-start gap-4 mt-4 ${viewMode === 'list' ? 'md:mt-0' : ''}`}>
                  <div className="text-left md:text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Next Deadline</p>
                    <p className="text-sm font-bold text-slate-700 mt-1">{rec.nextDeadline}</p>
                  </div>

                  {/* Scheduled alert status badge */}
                  <div className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                    isCritical ? 'bg-red-50 text-red-600 border border-red-100' :
                    isWarn ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                    'bg-slate-100 text-slate-500'
                  }`}>
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{rec.daysLeft} Days Left</span>
                  </div>

                  {/* Circle Verification switch */}
                  <button
                    onClick={() => onToggleVerify(rec.id)}
                    className={`h-8 w-8 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                      rec.verified 
                        ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500 hover:bg-emerald-500/25' 
                        : 'border-slate-300 text-slate-400 hover:bg-slate-100'
                    }`}
                    title={rec.verified ? "Verified record" : "Verify manual scan"}
                  >
                    <CheckCircle2 className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-100 soft-lift col-span-2">
            <XCircle className="h-10 w-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-600">No matching life records found.</p>
            <p className="text-xs text-slate-400 mt-1">Refine your search parameters or query another category.</p>
          </div>
        )}
      </div>

      {/* Asymmetric Technical Statistics Area */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-12">
        {/* Documentation coverage chart display */}
        <div className="md:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 soft-lift flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold text-[#2D9CDB] uppercase tracking-widest">
              QUARTERLY REVIEW
            </span>
            <p className="text-lg font-bold text-[#1b2b48] mt-1 mb-4">
              Documentation Coverage Status
            </p>
            
            {/* Elegant visual mock bars representing data segments */}
            <div className="flex items-end gap-2 h-28 mb-3">
              {[80, 95, 45, 65, 87, 50, 99].map((height, idx) => (
                <div key={idx} className="flex-grow flex flex-col items-center gap-1 group">
                  <div 
                    style={{ height: `${height}%` }}
                    className={`w-full rounded-t-lg transition-all duration-500 ${
                      idx === 6 ? 'bg-[#2D9CDB] hover:bg-[#2D9CDB]/80' :
                      idx === 1 ? 'bg-[#1b2b48] hover:opacity-90' :
                      'bg-[#8393b5] opacity-50 hover:opacity-75'
                    }`}
                  />
                  <span className="text-[9px] font-bold font-mono text-slate-400 uppercase mt-1">
                    {['Q1', 'Q2', 'Q3', 'Q4', 'OCT', 'NOV', 'DEC'][idx]}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-slate-500">
            You've successfully validated and encrypted 24 new insurance & service documents this month. Keep it up!
          </p>
        </div>

        {/* Security Vault Indicator */}
        <div className="md:col-span-4 bg-[#1b2b48] text-white rounded-2xl p-6 soft-lift flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute -right-8 -top-8 w-24 h-24 bg-sky-400/10 rounded-full blur-xl" />
          
          <div>
            <ShieldCheck className="h-10 w-10 text-sky-400 stroke-[1.5] mb-4" />
            <h4 className="text-base font-bold text-white tracking-tight">Active Cryptographic Vault</h4>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              All 142 historical life records are safely encoded using offline standard AES-256 protocols and backed up to your personal nest database.
            </p>
          </div>

          <button
            onClick={() => alert('Launching cryptographic vault verification trace... Status: 100% OK.')}
            className="text-xs text-[#2D9CDB] font-bold hover:underline flex items-center gap-1 mt-6 cursor-pointer bg-transparent border-none p-0 focus:outline-none"
          >
            <span>Run Cryptographic Vault Check</span>
            <ChevronRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </section>

      {/* Add Record Real Interactive Modal Dialog */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-sm bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full overflow-hidden shadow-2xl relative">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-[#1b2b48] text-white">
              <h3 className="text-base font-bold flex items-center gap-2">
                <Upload className="h-4.5 w-4.5 text-[#2D9CDB]" />
                Index New Life Record
              </h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-slate-300 hover:text-white transition-colors cursor-pointer text-lg font-bold bg-transparent border-none focus:outline-none"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitRecord} className="p-6 space-y-4">
              {/* Title input */}
              <div className="space-y-1.5">
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider">
                  Record Title / Service
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Life Insurance, Water Bill"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#2D9CDB] focus:bg-white focus:ring-2 focus:ring-[#2D9CDB]/15 transition-all"
                />
              </div>

              {/* Provider input */}
              <div className="space-y-1.5">
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider">
                  Provider Company Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Pacific Gas & Electric, State Farm"
                  value={newProvider}
                  onChange={(e) => setNewProvider(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#2D9CDB] focus:bg-white focus:ring-2 focus:ring-[#2D9CDB]/15 transition-all"
                />
              </div>

              {/* Identifier */}
              <div className="space-y-1.5">
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider">
                  Identifier Code (Account / Policy Num)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Account #4829, Policy #SF-88219"
                  value={newIdentifier}
                  onChange={(e) => setNewIdentifier(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#2D9CDB] focus:bg-white focus:ring-2 focus:ring-[#2D9CDB]/15 transition-all animate-none"
                />
              </div>

              {/* Grid category and deadline selection */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider">
                    Category Type
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as RecordCategory)}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-[#2D9CDB] focus:bg-white focus:ring-2 focus:ring-[#2D9CDB]/15 transition-all"
                  >
                    <option value="Finances">Finances</option>
                    <option value="Assets">Assets</option>
                    <option value="Critical">Critical</option>
                    <option value="Subscriptions">Subscriptions</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider">
                    Filing Deadline
                  </label>
                  <input
                    type="date"
                    required
                    value={newDeadline}
                    onChange={(e) => setNewDeadline(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-[#2D9CDB] focus:bg-white"
                  />
                </div>
              </div>

              {/* Description info */}
              <div className="space-y-1.5">
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider">
                  Internal Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Specific notes, automatic payment settings, physical backup locations..."
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-150 rounded-xl outline-none focus:border-[#2D9CDB] focus:bg-white"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold text-xs rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2D9CDB] hover:bg-[#2D9CDB]/90 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer transition-all"
                >
                  Create Index Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
