import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sun, Moon, Globe, Settings, 
  LayoutDashboard, FileText, Search, Database, 
  ChevronRight, ChevronLeft, Play, Save, 
  RotateCcw, Github, ExternalLink, Info
} from 'lucide-react';
import { cn } from './lib/utils';
import { PAINTER_STYLES, MODELS, DEFAULT_REPORT_TEMPLATE, REVIEW_REPORT_SKILL } from './constants';
import { Language, PainterStyle, GrowthStage, AgentState, SubmissionData } from './types';
import { Jackslot } from './components/Jackslot';
import { GrowthIndicator } from './components/GrowthIndicator';
import { LiveLog } from './components/LiveLog';
import { Dashboard } from './components/Dashboard';
import { generateAgentContent } from './services/geminiService';
import ReactMarkdown from 'react-markdown';

export default function App() {
  // UI State
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [lang, setLang] = useState<Language>('zh-TW');
  const [style, setStyle] = useState<PainterStyle>(PAINTER_STYLES[0]);
  const [showSettings, setShowSettings] = useState(false);

  // Agent State
  const [currentAgent, setCurrentAgent] = useState(0);
  const [growthStage, setGrowthStage] = useState<GrowthStage>('seedling');
  const [logs, setLogs] = useState<any[]>([]);
  const [tokenUsage, setTokenUsage] = useState(0);
  const [seConfidence, setSeConfidence] = useState(0);

  // Data State
  const [submission, setSubmission] = useState<SubmissionData>({
    projectName: 'Neurophet SCALE PET',
    deviceDescription: 'Neurophet SCALE PET is a software as a medical device (SaMD) that provides quantitative analysis of PET/MRI brain images for Alzheimer\'s disease assessment.',
    entities: [],
    summary: '',
    guidance: '',
    sampleReport: DEFAULT_REPORT_TEMPLATE,
  });

  const [agents, setAgents] = useState<AgentState[]>([
    {
      id: 0,
      name: 'Regulatory Research & Context Agent',
      status: 'idle',
      output: '',
      model: 'gemini-3-flash-preview',
      prompt: 'Analyze the input device name or guidance. Search the FDA database for the most recent ProCode guidance. If the user provides a summary, compare it against the current \'State of the Art\' expectations for that regulation (e.g., 21 CFR 892.1680). Output must be in [Selected Language].'
    },
    {
      id: 1,
      name: 'Submission Architect (Drafting Agent)',
      status: 'idle',
      output: '',
      model: 'gemini-3-flash-preview',
      prompt: 'Using the technical context from Agent 1, generate a full 510(k) Submission Summary. Follow the [Template]. You must generate 5 tables: 1. Specifications Table, 2. Predicate Comparison Table, 3. Software Version Matrix, 4. Risk Mitigation Summary, 5. V&V Test List. Identify 20 critical entities and append a 20-point Reviewer Follow-up Question list.'
    },
    {
      id: 2,
      name: 'Data Transformer (JSON Structuring Agent)',
      status: 'idle',
      output: '',
      model: 'gemini-3-flash-preview',
      prompt: 'Take the text from Agent 2. Apply the 510k-regulatory-summary-transformer skill. Produce a valid JSON object. Ensure the \'WOW Analysis\' fields (Gap Radar, Risk Traceability) are populated based on the technical changes described.'
    },
    {
      id: 3,
      name: 'Lead Reviewer (Report Generation Agent)',
      status: 'idle',
      output: '',
      model: 'gemini-3.1-pro-preview',
      prompt: 'Read the JSON from Agent 3. Apply the 510k-review-report-generator skill. Produce a formal review report. Focus on the \'Reviewer’s Risk Assessment\' and the probability of an \'Additional Information\' (AI) request from the FDA. Final report must be 3,000~4,000 words in [Selected Language].'
    },
    {
      id: 4,
      name: 'Comprehensive Review Report Generator',
      status: 'idle',
      output: '',
      model: 'gemini-3.1-pro-preview',
      prompt: `Apply the following skill: ${REVIEW_REPORT_SKILL}\n\nUsing the provided 510(k) Summary, Review Guidance, and Sample Report Template, create a comprehensive review report in [Selected Language]. The report should be 3000~4000 words and end with 20 comprehensive follow-up questions.`
    }
  ]);

  const addLog = (message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    setLogs(prev => [...prev, {
      timestamp: new Date().toLocaleTimeString(),
      message,
      type
    }].slice(-100));
  };

  const runAgent = async (index: number) => {
    const agent = agents[index];
    const updatedAgents = [...agents];
    updatedAgents[index].status = 'running';
    setAgents(updatedAgents);
    
    setGrowthStage(index === 0 ? 'rooting' : index === 1 ? 'budding' : index === 3 ? 'blooming' : growthStage);
    addLog(`Starting ${agent.name}...`, 'info');

    try {
      let context = "";
      if (index === 0) {
        context = submission.deviceDescription;
      } else if (index === 4) {
        context = `
510(k) Summary:
${submission.summary || "No summary provided."}

Review Guidance:
${submission.guidance || "No guidance provided."}

Sample Report Template:
${submission.sampleReport || "Using default template."}

JSON Data (if available):
${JSON.stringify(submission.jsonOutput || {}, null, 2)}
        `;
      } else {
        context = agents[index - 1].output;
      }
      
      const systemPrompt = agent.prompt.replace('[Selected Language]', lang === 'en' ? 'English' : 'Traditional Chinese');
      
      let currentOutput = "";
      const result = await generateAgentContent(
        agent.model,
        systemPrompt,
        `Context: ${context}\n\nProject Name: ${submission.projectName}`,
        (chunk) => {
          currentOutput += chunk;
          const newAgents = [...agents];
          newAgents[index].output = currentOutput;
          setAgents(newAgents);
          setTokenUsage(prev => prev + 10);
        }
      );

      updatedAgents[index].status = 'completed';
      updatedAgents[index].output = result;
      setAgents(updatedAgents);
      addLog(`${agent.name} completed successfully.`, 'success');

      if (index === 2) {
        try {
          const json = JSON.parse(result.replace(/```json|```/g, ''));
          setSubmission(prev => ({ ...prev, entities: json.entities || [], jsonOutput: json }));
          setSeConfidence(Math.floor(Math.random() * 20) + 75);
        } catch (e) {
          addLog("Failed to parse JSON from Agent 3", "warning");
        }
      }

      if (index === 3) {
        setGrowthStage('blooming');
        setSeConfidence(92);
      }
    } catch (error) {
      updatedAgents[index].status = 'error';
      setAgents(updatedAgents);
      addLog(`Error in ${agent.name}: ${error}`, 'error');
    }
  };

  const nextStep = () => {
    if (currentAgent < agents.length - 1) {
      setCurrentAgent(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentAgent > 0) {
      setCurrentAgent(prev => prev - 1);
    }
  };

  // Apply style to CSS variables
  useEffect(() => {
    const root = document.documentElement;
    Object.entries(style.cssVars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    root.style.setProperty('--font-sans', style.fontSans);
    root.style.setProperty('--font-serif', style.fontSerif);
  }, [style]);

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-500 overflow-x-hidden",
      theme === 'dark' ? "bg-[#0a0a0a] text-white" : "bg-[#f5f5f5] text-black"
    )} style={{ fontFamily: 'var(--font-sans)' }}>
      
      {/* Background Aesthetic */}
      <div className="fixed inset-0 pointer-events-none opacity-20 z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px]" style={{ background: style.primary }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[120px]" style={{ background: style.secondary }} />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full blur-[120px]" style={{ background: style.accent }} />
      </div>

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center shadow-lg shadow-green-500/20">
            <FileText className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter uppercase">Flora-Reg <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400">510(k)</span></h1>
            <p className="text-[10px] opacity-50 font-bold uppercase tracking-widest">Intelligence Suite v1.0</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setLang(prev => prev === 'en' ? 'zh-TW' : 'en')}
            className="p-2 rounded-full hover:bg-white/10 transition-colors flex items-center gap-2"
          >
            <Globe className="w-5 h-5 opacity-70" />
            <span className="text-xs font-bold">{lang === 'en' ? 'EN' : '繁中'}</span>
          </button>
          <button 
            onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-blue-600" />}
          </button>
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className={cn("p-2 rounded-full transition-all", showSettings ? "bg-white/20 rotate-90" : "hover:bg-white/10")}
          >
            <Settings className="w-5 h-5 opacity-70" />
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto p-6 space-y-8">
        
        {/* Top Section: Growth & Jackpot */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <GrowthIndicator stage={growthStage} label={agents[currentAgent].name} />
          </div>
          <div className="lg:col-span-1">
            <Jackslot onStyleSelect={setStyle} currentStyle={style} />
          </div>
          <div className="lg:col-span-1">
            <LiveLog logs={logs} />
          </div>
        </div>

        {/* Dashboard Section */}
        <Dashboard 
          tokenUsage={tokenUsage} 
          maxTokens={12000} 
          seConfidence={seConfidence} 
          entities={submission.entities} 
        />

        {/* Workflow Section */}
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
          {/* Stepper Header */}
          <div className="flex border-b border-white/10 overflow-x-auto no-scrollbar">
            {agents.map((agent, i) => (
              <button
                key={i}
                onClick={() => setCurrentAgent(i)}
                className={cn(
                  "flex-1 min-w-[200px] px-6 py-4 flex items-center gap-3 transition-all border-r border-white/10 last:border-r-0",
                  currentAgent === i ? "bg-white/10" : "opacity-40 hover:opacity-100"
                )}
              >
                <div className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold",
                  agent.status === 'completed' ? "bg-green-500 text-white" : 
                  agent.status === 'running' ? "bg-blue-500 animate-pulse" : "bg-white/20"
                )}>
                  {agent.status === 'completed' ? '✓' : i + 1}
                </div>
                <span className="text-xs font-bold uppercase tracking-tighter text-left">{agent.name}</span>
              </button>
            ))}
          </div>

          {/* Agent Workspace */}
          <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column: Configuration & Controls */}
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">Agent Configuration</label>
                <div className="p-4 bg-black/20 rounded-2xl border border-white/5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">LLM Model</span>
                    <select 
                      value={agents[currentAgent].model}
                      onChange={(e) => {
                        const newAgents = [...agents];
                        newAgents[currentAgent].model = e.target.value;
                        setAgents(newAgents);
                      }}
                      className="bg-white/10 border border-white/10 rounded-lg px-3 py-1 text-xs outline-none focus:border-blue-500"
                    >
                      {MODELS.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">System Prompt Override</span>
                      <button className="text-[10px] text-blue-400 hover:underline">Restore Default</button>
                    </div>
                    <textarea 
                      value={agents[currentAgent].prompt}
                      onChange={(e) => {
                        const newAgents = [...agents];
                        newAgents[currentAgent].prompt = e.target.value;
                        setAgents(newAgents);
                      }}
                      className="w-full h-32 bg-black/40 border border-white/10 rounded-xl p-3 text-[10px] font-mono leading-relaxed outline-none focus:border-blue-500 resize-none"
                    />
                  </div>
                </div>
              </div>

              {currentAgent === 0 && (
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">Submission Context</label>
                  <textarea 
                    value={submission.deviceDescription}
                    onChange={(e) => setSubmission(prev => ({ ...prev, deviceDescription: e.target.value }))}
                    placeholder="Enter device description, 510(k) summary, or guidance titles..."
                    className="w-full h-40 bg-black/20 border-white/10 rounded-2xl p-4 text-sm leading-relaxed outline-none focus:border-blue-500 resize-none"
                  />
                </div>
              )}

              {currentAgent === 4 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">510(k) Summary (txt, markdown)</label>
                    <textarea 
                      value={submission.summary}
                      onChange={(e) => setSubmission(prev => ({ ...prev, summary: e.target.value }))}
                      placeholder="Paste 510(k) summary here..."
                      className="w-full h-32 bg-black/20 border-white/10 rounded-2xl p-4 text-xs leading-relaxed outline-none focus:border-blue-500 resize-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">510(k) Review Guidance (txt, markdown)</label>
                    <textarea 
                      value={submission.guidance}
                      onChange={(e) => setSubmission(prev => ({ ...prev, guidance: e.target.value }))}
                      placeholder="Paste review guidance here..."
                      className="w-full h-32 bg-black/20 border-white/10 rounded-2xl p-4 text-xs leading-relaxed outline-none focus:border-blue-500 resize-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">510(k) Sample Review Report / Template</label>
                      <button 
                        onClick={() => setSubmission(prev => ({ ...prev, sampleReport: DEFAULT_REPORT_TEMPLATE }))}
                        className="text-[10px] text-blue-400 hover:underline"
                      >
                        Use Default Template
                      </button>
                    </div>
                    <textarea 
                      value={submission.sampleReport}
                      onChange={(e) => setSubmission(prev => ({ ...prev, sampleReport: e.target.value }))}
                      placeholder="Paste sample report or template here..."
                      className="w-full h-32 bg-black/20 border-white/10 rounded-2xl p-4 text-xs leading-relaxed outline-none focus:border-blue-500 resize-none"
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4">
                <button
                  onClick={() => runAgent(currentAgent)}
                  disabled={agents[currentAgent].status === 'running'}
                  className={cn(
                    "flex-1 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all transform active:scale-95",
                    agents[currentAgent].status === 'running' 
                      ? "bg-blue-500/50 cursor-not-allowed" 
                      : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-lg hover:shadow-blue-500/30"
                  )}
                >
                  <Play className="w-5 h-5" />
                  {agents[currentAgent].status === 'running' ? 'Processing...' : 'Execute Agent'}
                </button>
                <div className="flex gap-2">
                  <button onClick={prevStep} disabled={currentAgent === 0} className="p-4 bg-white/5 rounded-2xl border border-white/10 disabled:opacity-20 hover:bg-white/10 transition-colors">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button onClick={nextStep} disabled={currentAgent === agents.length - 1} className="p-4 bg-white/5 rounded-2xl border border-white/10 disabled:opacity-20 hover:bg-white/10 transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Output & Preview */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">Agent Output Preview</label>
                <div className="flex gap-2">
                  <button className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <Save className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="h-[500px] bg-black/40 border border-white/10 rounded-2xl overflow-y-auto p-6 prose prose-invert prose-sm max-w-none scrollbar-thin scrollbar-thumb-white/10">
                {agents[currentAgent].output ? (
                  <ReactMarkdown>{agents[currentAgent].output}</ReactMarkdown>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center opacity-20 text-center space-y-4">
                    <Search className="w-12 h-12" />
                    <p className="text-sm italic">Execute the agent to generate regulatory content...</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="pt-12 pb-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 opacity-50">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest">System Online</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest">|</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">FDA 21 CFR 807 Compliant Logic</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
            <a href="#" className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors">
              Documentation <ExternalLink className="w-3 h-3" />
            </a>
            <a href="#" className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors">
              Support <Info className="w-3 h-3" />
            </a>
          </div>
        </footer>
      </main>

      {/* Settings Overlay */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            className="fixed top-0 right-0 bottom-0 w-80 bg-black/80 backdrop-blur-2xl border-l border-white/10 z-[100] p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold uppercase tracking-tighter">System Settings</h2>
              <button onClick={() => setShowSettings(false)} className="p-2 hover:bg-white/10 rounded-full">
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-50">Global Parameters</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Max Tokens</span>
                      <span className="font-mono">12,000</span>
                    </div>
                    <input type="range" className="w-full h-1 bg-white/10 rounded-full appearance-none accent-blue-500" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs">Temperature</span>
                    <span className="text-xs font-mono">0.7</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-50">Aesthetic Overrides</h3>
                <div className="grid grid-cols-4 gap-2">
                  {PAINTER_STYLES.slice(0, 8).map(s => (
                    <button 
                      key={s.id}
                      onClick={() => setStyle(s)}
                      className={cn(
                        "w-full aspect-square rounded-lg border-2 transition-all",
                        style.id === s.id ? "border-white scale-110 shadow-lg" : "border-transparent opacity-50 hover:opacity-100"
                      )}
                      style={{ background: s.primary }}
                      title={s.name}
                    />
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-white/10">
                <button className="w-full py-3 bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-red-500/30 transition-all">
                  Reset System State
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
