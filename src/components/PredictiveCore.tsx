import { SpendingAnomaly, SubscriptionLeak, CardOptimizationTip, AnalyticalDashboardData } from '../types';
import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, AlertTriangle, Send, ShieldAlert, Zap, Lock,
  ChevronRight, CheckCircle, Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PredictiveCoreProps {
  data: AnalyticalDashboardData;
}

interface ChatMessage {
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
}

export default function PredictiveCore({ data }: PredictiveCoreProps) {
  const currencySymbol = data.summary.currencySymbol || (data.summary.cardName.toLowerCase().includes('sbi') ? '₹' : '$');
  const [activeSubTab, setActiveSubTab] = useState<'anomalies' | 'leaks' | 'optimizer'>('anomalies');
  
  // Conversational Terminal State
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      parts: [{ text: "✨ GREETINGS PROTOCOL. I am Aura, your holographic AI Financial Oracle. I have mapped your complete transactional topology. Ask me any question regarding your spending patterns, predicted liabilities, or optimizing rewards multipliers." }]
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  
  // Action state trackers
  const [deactivatedSubscriptions, setDeactivatedSubscriptions] = useState<Record<string, boolean>>({});
  const [activatedOptimizations, setActivatedOptimizations] = useState<Record<string, boolean>>({});

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isChatLoading]);

  // Handle Conversational Query submission
  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userMsg = chatInput;
    setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', parts: [{ text: userMsg }] }]);
    setIsChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          history: chatMessages,
          message: userMsg,
          dashboardData: data
        })
      });

      const resJson = await response.json();
      if (resJson.success) {
        setChatMessages(prev => [...prev, { role: 'model', parts: [{ text: resJson.reply }] }]);
      } else {
        setChatMessages(prev => [
          ...prev, 
          { role: 'model', parts: [{ text: "❌ Connection error in the neural chat bridge. Please verify backend status." }] }
        ]);
      }
    } catch (err) {
      console.error(err);
      setChatMessages(prev => [
        ...prev, 
        { role: 'model', parts: [{ text: "❌ Neural node timeout. Let me reload telemetry." }] }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
      
      {/* LEFT: ANALYTICS BOARDS */}
      <div className="col-span-1 lg:col-span-7 glass-panel rounded-xl border border-slate-200/80 dark:border-white/5 overflow-hidden flex flex-col h-[520px]">
        {/* HEADER */}
        <div className="px-5 py-4 border-b border-slate-200/80 dark:border-white/5 flex justify-between items-center bg-slate-50 dark:bg-slate-950/30">
          <div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono tracking-widest block font-bold">PREDICTIVE AUDITING</span>
            <h2 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              AI Insights Core
            </h2>
          </div>
          
          {/* MULTI-TAB CONTROLLERS */}
          <div className="flex bg-slate-200/50 dark:bg-slate-900/60 p-0.5 rounded-lg border border-slate-300 dark:border-white/5 text-[10px] font-mono">
            <button
              onClick={() => setActiveSubTab('anomalies')}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                activeSubTab === 'anomalies' 
                  ? 'bg-white dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold border border-slate-300 dark:border-rose-500/20 shadow-sm' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              Anomalies ({data.anomalies.length})
            </button>
            <button
              onClick={() => setActiveSubTab('leaks')}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                activeSubTab === 'leaks' 
                  ? 'bg-white dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold border border-slate-300 dark:border-amber-500/20 shadow-sm' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              Leaks ({data.subscriptions.filter(s => s.isPotentialUnused).length})
            </button>
            <button
              onClick={() => setActiveSubTab('optimizer')}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                activeSubTab === 'optimizer' 
                  ? 'bg-white dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold border border-slate-300 dark:border-emerald-500/20 shadow-sm' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              Rewards Opt ({data.optimization.length})
            </button>
          </div>
        </div>

        {/* TAB LISTS CONTAINER */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          
          {/* ANOMALIES VIEW */}
          {activeSubTab === 'anomalies' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400/90 bg-rose-500/5 p-3 rounded-lg border border-rose-500/10 text-xs font-mono font-bold">
                <ShieldAlert className="w-4 h-4 shrink-0 text-rose-500" />
                <span>Deep neural scan identified {data.anomalies.length} anomalous charges that diverge significantly from baseline spend patterns.</span>
              </div>
              
              {data.anomalies.map((an) => (
                <div key={an.id} className="bg-white/50 dark:bg-slate-900/40 border border-slate-200 dark:border-rose-500/10 p-4 rounded-xl relative overflow-hidden group hover:border-rose-500/20 transition-all shadow-sm">
                  <div className="absolute top-0 right-0 p-3">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-mono tracking-wider font-extrabold uppercase ${
                      an.severity === 'high' ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/20' : 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                    }`}>
                      {an.severity} risk
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <div className="p-2 bg-rose-500/5 border border-rose-500/10 rounded-lg h-fit">
                      <AlertTriangle className="w-5 h-5 text-rose-500 dark:text-rose-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-white">{an.description}</h4>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                        <span>{an.date}</span>
                        <span>•</span>
                        <span className="text-rose-500 dark:text-rose-400 font-bold">{currencySymbol}{an.amount.toFixed(2)}</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed bg-slate-100/40 dark:bg-black/20 p-2.5 rounded-lg border border-slate-200 dark:border-white/5 font-mono">
                        {an.reason}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SUBSCRIPTION LEAKS VIEW */}
          {activeSubTab === 'leaks' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400/90 bg-amber-500/5 p-3 rounded-lg border border-amber-500/10 text-xs font-mono font-bold">
                <Info className="w-4 h-4 shrink-0 text-amber-500" />
                <span>Subscription analyzer identifies inactive or double-billed software licenses, cloud clusters, and streaming trials.</span>
              </div>

              {data.subscriptions.map((sub) => {
                const isDeactivated = deactivatedSubscriptions[sub.id];
                
                return (
                  <div key={sub.id} className={`bg-white/50 dark:bg-slate-900/40 border p-4 rounded-xl transition-all shadow-sm ${
                    isDeactivated ? 'border-emerald-500/20 opacity-70' : 'border-slate-200 dark:border-amber-500/10 hover:border-amber-500/20'
                  }`}>
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex gap-3">
                        <div className="p-2 bg-amber-500/5 border border-amber-500/10 rounded-lg h-fit">
                          <Zap className="w-5 h-5 text-amber-500" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2">
                            {sub.service}
                            {sub.isPotentialUnused && !isDeactivated && (
                              <span className="bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded text-[8px] font-mono tracking-widest font-extrabold uppercase">
                                UNUSED LEAK
                              </span>
                            )}
                          </h4>
                          <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                            <span className="text-amber-600 dark:text-amber-400 font-bold">{currencySymbol}{sub.amount.toFixed(2)}</span>
                            <span>/</span>
                            <span>{sub.frequency}</span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 font-mono">
                            {isDeactivated ? "🟢 Auto-renew cancellation protocol activated successfully." : sub.reason}
                          </p>
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => setDeactivatedSubscriptions(prev => ({ ...prev, [sub.id]: !prev[sub.id] }))}
                        className={`text-xs px-3 py-1.5 rounded-lg font-mono flex items-center gap-1 shrink-0 border cursor-pointer ${
                          isDeactivated 
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20' 
                            : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 hover:bg-amber-500/20'
                        }`}
                      >
                        {isDeactivated ? (
                          <>
                            <CheckCircle className="w-3.5 h-3.5" />
                            Canceled
                          </>
                        ) : (
                          <>
                            <Lock className="w-3.5 h-3.5" />
                            Deactivate
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* REWARDS OPTIMIZER VIEW */}
          {activeSubTab === 'optimizer' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400/90 bg-emerald-500/5 p-3 rounded-lg border border-emerald-500/10 text-xs font-mono font-bold">
                <CheckCircle className="w-4 h-4 shrink-0 text-emerald-500" />
                <span>Optimize category multipliers, claim dynamic retrocredits, and restructure card billing parameters.</span>
              </div>

              {data.optimization.map((tip) => {
                const isActivated = activatedOptimizations[tip.id];
                
                return (
                  <div key={tip.id} className={`bg-white/50 dark:bg-slate-900/40 border p-4 rounded-xl transition-all shadow-sm ${
                    isActivated ? 'border-emerald-500/30' : 'border-slate-200 dark:border-white/5 hover:border-emerald-500/15'
                  }`}>
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex gap-3">
                        <div className="p-2 bg-emerald-500/5 border border-emerald-500/10 rounded-lg h-fit">
                          <Sparkles className="w-5 h-5 text-emerald-500" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-800 dark:text-white">{tip.title}</h4>
                          <span className="inline-block mt-1 text-[10px] font-mono px-2 py-0.5 bg-slate-100 dark:bg-slate-950 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 rounded font-extrabold">
                            PROJECTED SAVINGS: {tip.projectedSavings}
                          </span>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed font-mono">
                            {tip.description}
                          </p>
                          <div className="mt-3 bg-slate-100/50 dark:bg-black/30 p-2.5 rounded border border-slate-200 dark:border-white/5 text-[11px] font-mono text-slate-600 dark:text-slate-300">
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold block mb-1">ACTIONABLE PROTOCOL:</span>
                            {tip.actionableStep}
                          </div>
                        </div>
                      </div>

                      <button 
                        onClick={() => setActivatedOptimizations(prev => ({ ...prev, [tip.id]: !prev[tip.id] }))}
                        className={`text-xs px-3 py-1.5 rounded-lg font-mono flex items-center gap-1 shrink-0 border transition-all cursor-pointer ${
                          isActivated 
                            ? 'bg-emerald-500 text-slate-900 border-emerald-400 font-extrabold shadow-sm' 
                            : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20'
                        }`}
                      >
                        {isActivated ? "Activated" : "Activate Opt"}
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>

      {/* RIGHT: ASK AURA CONVERSATIONAL TERMINAL */}
      <div className="col-span-1 lg:col-span-5 glass-panel rounded-xl border border-slate-200/80 dark:border-white/5 overflow-hidden flex flex-col h-[520px]">
        {/* TERMINAL HEADER */}
        <div className="px-5 py-4 border-b border-slate-200/80 dark:border-white/5 flex items-center justify-between bg-slate-50 dark:bg-slate-950/40">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-cyan-500 rounded-full animate-ping" />
            <div>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono tracking-widest block font-bold">ORACLE PROTOCOL</span>
              <h2 className="text-sm font-black text-slate-800 dark:text-white font-mono">ASK AURA v1.0</h2>
            </div>
          </div>
          <span className="text-[9px] font-mono text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded bg-cyan-500/5 font-bold">
            SECURE BRIDGE
          </span>
        </div>

        {/* CHAT THREAD */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/30 dark:bg-slate-950/25">
          {chatMessages.map((msg, idx) => {
            const isUser = msg.role === 'user';
            const textContent = msg.parts[0]?.text || '';
            
            return (
              <div key={idx} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-xl p-3 text-xs leading-relaxed font-mono ${
                  isUser 
                    ? 'bg-cyan-500/10 text-cyan-800 dark:text-cyan-200 border border-cyan-500/20 rounded-tr-none shadow-sm' 
                    : 'bg-white dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-white/5 rounded-tl-none shadow-sm'
                }`}>
                  <span className="text-[9px] text-slate-400 dark:text-slate-500 block mb-1 font-bold">
                    {isUser ? 'USER SYSTEM' : 'AURA ORACLE'}
                  </span>
                  <div className="whitespace-pre-wrap">{textContent}</div>
                </div>
              </div>
            );
          })}
          
          {isChatLoading && (
            <div className="flex justify-start">
              <div className="bg-white dark:bg-slate-900/80 text-slate-500 dark:text-slate-400 border border-slate-200/60 dark:border-white/5 rounded-xl rounded-tl-none p-3 text-xs font-mono flex items-center gap-2 shadow-sm">
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce" />
                <span className="text-[10px] text-slate-400">Processing telemetry stream...</span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* CHAT INPUT FORM */}
        <form onSubmit={handleChatSubmit} className="p-3 border-t border-slate-200/80 dark:border-white/5 bg-slate-50 dark:bg-slate-950/50 flex gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Ask Aura about liabilities, trends, or credits..."
            disabled={isChatLoading}
            className="flex-1 bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/5 rounded-lg px-4 py-2 text-xs text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 font-mono shadow-sm"
          />
          <button
            type="submit"
            disabled={!chatInput.trim() || isChatLoading}
            className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>

    </div>
  );
}
