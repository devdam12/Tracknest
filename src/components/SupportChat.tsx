import { useState, useEffect, useRef, FormEvent } from 'react';
import { Send, Minus, Star, HeartHandshake, CloudLightning, ShieldCheck, HelpCircle } from 'lucide-react';
import { ChatMessage } from '../types';

interface SupportChatProps {
  onClose: () => void;
  userName: string;
}

export default function SupportChat({ onClose, userName }: SupportChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize greeting on active tab
  useEffect(() => {
    setMessages([
      {
        id: 'msg-init',
        sender: 'agent',
        text: `Welcome back, ${userName}. I am your automated Digital Chief of Staff co-pilot. I stand ready to assist you in organizing tax filings, scheduling vehicle tuneups, or auditing cryptographic record folders. How may I serve you today?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [userName]);

  // Handle scroll trigger
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Mock co-pilot natural analyzer delay matching executive speed
    setTimeout(() => {
      setIsTyping(false);
      let replyText = `I am actively index-searching your portfolio metadata catalog. All 142 items remain locked with corporate AES-256 keys. Please let me know if you would like me to draft direct connection links for your registered service accounts.`;
      
      const query = userMsg.text.toLowerCase();
      if (query.includes('tax') || query.includes('bill') || query.includes('quarterly')) {
        replyText = `Understood. Your Q3 Quarterly Taxes are marked overdue with an active red schedule alert. I suggest navigating to the Life Records dashboard tab, where you can verify manual invoice receipts or execute a security Audit.`;
      } else if (query.includes('car') || query.includes('tesla') || query.includes('service') || query.includes('mechanic')) {
        replyText = `Your Tesla Model 3 scheduled service is set for November 28. In your Reminders calendar tab, I have triggered a cost-optimization prompt showing vetted nearby partners offering 15% mechanical discounts.`;
      } else if (query.includes('insurance') || query.includes('policy')) {
        replyText = `Your State Farm Policy #SF-88219 has confirmed structural damage coverage. All premium executor keys are validated, and the record integrity is safe under executive protection protocols.`;
      } else if (query.includes('audit') || query.includes('security') || query.includes('verify')) {
        replyText = `Excellent. Running an Integrity Audit from the main Dashboard optimizes the catalog security trace directly. All record nodes are regularly encrypted, and no external leaks or anonymous log traces are present in the firewalls.`;
      }

      const agentMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'agent',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, agentMsg]);
    }, 1200);
  };

  return (
    <div className="fixed bottom-24 right-4 md:right-8 z-50 w-[340px] md:w-[380px] bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col h-[480px] animate-fadeIn animate-duration-300">
      
      {/* Premium Gradient Header */}
      <div className="premium-gradient px-4 py-3 flex items-center justify-between text-white shrink-0 shadow-sm leading-none">
        <div className="flex items-center gap-2.5">
          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse mt-0.5 shrink-0" />
          <div>
            <h4 className="text-xs font-bold font-sans tracking-tight flex items-center gap-1">
              <Star className="h-3 w-3 text-[#2D9CDB] fill-[#2D9CDB]" />
              TrackNest Concierge Co-Pilot
            </h4>
            <p className="text-[9px] text-[#8ccdff] mt-1 tracking-wider uppercase font-extrabold">Executive System Assistance</p>
          </div>
        </div>
        
        <button 
          onClick={onClose}
          className="text-slate-300 hover:text-white p-1 hover:bg-white/10 rounded transition-colors cursor-pointer focus:outline-none"
        >
          <Minus className="h-4 w-4" />
        </button>
      </div>

      {/* Messages Scrolling Grid */}
      <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50/50">
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={`flex flex-col max-w-[85%] ${msg.sender === 'user' ? 'ml-auto' : 'mr-auto'}`}
          >
            {/* Sender bubble */}
            <div className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
              msg.sender === 'user' 
                ? 'bg-[#1b2b48] text-white rounded-tr-none shadow-sm' 
                : 'bg-white border border-slate-150 text-slate-800 rounded-tl-none font-medium'
            }`}>
              <p>{msg.text}</p>
            </div>
            
            {/* Timestamp */}
            <span className={`text-[9px] text-slate-400 mt-1 font-sans ${msg.sender === 'user' ? 'text-right mr-1' : 'ml-1'}`}>
              {msg.timestamp}
            </span>
          </div>
        ))}

        {isTyping && (
          <div className="flex flex-col max-w-[85%] mr-auto">
            <div className="p-3 py-2.5 rounded-2xl bg-white border border-slate-150 text-xs rounded-tl-none flex items-center gap-1 shrink-0">
              <div className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <div className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <div className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce" />
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input Message Form */}
      <form onSubmit={handleSendMessage} className="p-3.5 border-t border-slate-100 bg-white flex gap-2 shrink-0">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask system, eg. 'What is overdue?'..."
          className="flex-grow px-3 py-2 bg-slate-50 border border-slate-200 text-xs rounded-xl outline-none focus:bg-white focus:border-[#2D9CDB] transition-colors"
        />
        <button
          type="submit"
          className="p-2.5 bg-[#2D9CDB] hover:bg-sky-500 text-white rounded-xl active:scale-95 transition-all flex items-center justify-center shrink-0 cursor-pointer"
        >
          <Send className="h-3.5 w-3.5 fill-white stroke-[2.5]" />
        </button>
      </form>
    </div>
  );
}
