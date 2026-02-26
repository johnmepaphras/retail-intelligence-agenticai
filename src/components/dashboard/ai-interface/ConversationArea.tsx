import { useState, useRef, useEffect } from "react";
import { Mic, Send, Bot, Database, Search, TrendingUp, BarChart2, AlertTriangle, Calculator, FileText, CheckCircle2, ChevronDown, ChevronUp, LineChart, CheckCircle, Info, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from "recharts";

type Message = {
  id: string;
  role: 'user' | 'assistant';
  text?: string;
  loadingState?: 'initializing' | 'analyzing' | 'generating' | 'validating' | 'executing' | 'interpreting' | 'done';
  analyseQuery?: any;
  generateSql?: any;
  validateSql?: any;
  executeSql?: any;
  interpretRecommend?: any;
  timers?: Record<string, number>;
};

// Utilities for markdown parsing
const parseMarkdownTable = (md: string) => {
  if (!md) return { headers: [], rows: [] };
  const lines = md.trim().split('\n').map(line => line.trim()).filter(line => line.startsWith('|'));
  if (lines.length < 3) return { headers: [], rows: [] };
  
  const headers = lines[0].split('|').slice(1, -1).map(h => h.trim());
  const rows = lines.slice(2).map(line => {
    const cells = line.split('|').slice(1, -1).map(c => c.trim());
    const rowObj: any = {};
    headers.forEach((h, i) => {
      let val = cells[i];
      let num = Number(val);
      rowObj[h] = isNaN(num) ? val : num;
    });
    return rowObj;
  });
  return { headers, rows };
};

const formatCurrency = (val: number | string) => {
  const num = Number(val);
  if (isNaN(num)) return val;
  return num.toLocaleString('en-IN');
};

const formatCompact = (val: number) => {
  if (val >= 1000000) return (val / 1000000).toFixed(1) + 'M';
  if (val >= 1000) return (val / 1000).toFixed(1) + 'k';
  return val.toString();
};

const SubagentCard = ({ title, subtitle, icon: Icon, isActive, isDone }: any) => {
  return (
    <div className={`relative flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-500 min-h-[140px]
      ${isActive || isDone 
        ? 'bg-[#0A1628] border-[#1D4ED8] shadow-[0_0_15px_rgba(29,78,216,0.3)]' 
        : 'bg-[#050A15] border-[#1F2937] opacity-60'}`}
    >
      <div className={`p-4 rounded-full mb-3 border ${isActive || isDone ? 'border-[#3B82F6] bg-[#1D4ED8]/20' : 'border-[#374151] bg-[#111827]'}`}>
        <Icon className={`w-6 h-6 ${isActive || isDone ? 'text-[#60A5FA]' : 'text-gray-500'} ${isActive && !isDone ? 'animate-pulse' : ''}`} />
      </div>
      {(isActive || isDone) && (
        <div className="absolute top-3 right-3">
          <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
        </div>
      )}
      <div className={`font-bold text-sm ${isActive || isDone ? 'text-white' : 'text-gray-400'}`}>{title}</div>
      <div className={`text-xs mt-1 ${isActive || isDone ? 'text-[#60A5FA]' : 'text-gray-500'}`}>{subtitle}</div>
    </div>
  );
};

const StepAccordion = ({ title, time, isOpen, onToggle, children, isDone, isActive }: any) => {
  if (!isActive && !isDone) return null;
  return (
    <div className={`rounded-xl border mb-3 overflow-hidden transition-all duration-300 ${isDone ? 'border-[#1E3A8A] bg-[#0A1628]' : 'border-[#3B82F6] bg-[#0A1628]/80 shadow-[0_0_10px_rgba(59,130,246,0.2)]'}`}>
      <button 
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 focus:outline-none"
      >
        <div className="flex items-center gap-3">
          {isDone ? (
            <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
          ) : (
            <div className="w-5 h-5 rounded-full border-2 border-[#3B82F6] border-t-transparent animate-spin" />
          )}
          <span className={`font-semibold text-sm ${isDone ? 'text-white' : 'text-[#60A5FA]'}`}>{title}</span>
        </div>
        <div className="flex items-center gap-3">
          {time && <span className="text-xs text-gray-400 font-mono">{time}s</span>}
          {isOpen ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
        </div>
      </button>
      {isOpen && children && (
        <div className="px-12 pb-4 text-sm text-gray-300">
          {children}
        </div>
      )}
    </div>
  );
};

const ConversationArea = () => {
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState<Message[]>([{
    id: "init",
    role: 'assistant',
    text: "Welcome to the Agent Swarm Protocol terminal. Enter a query to initialize the analytical subagents.",
    loadingState: 'done'
  }]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [activeTab, setActiveTab] = useState<'f1' | 'f2'>('f1');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // For step accordions inside messages
  const [openSteps, setOpenSteps] = useState<Record<string, boolean>>({});

  const toggleStep = (stepId: string) => {
    setOpenSteps(prev => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || isStreaming) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', text: inputText };
    const assistantMessageId = (Date.now() + 1).toString();
    const assistantMessage: Message = { 
      id: assistantMessageId, 
      role: 'assistant', 
      loadingState: 'initializing',
      timers: {}
    };

    setMessages(prev => [...prev, userMessage, assistantMessage]);
    setInputText("");
    setIsStreaming(true);

    const startTime = Date.now();
    let lastStepTime = startTime;

    try {
      // Simulate subagent init delay
      await new Promise(r => setTimeout(r, 1500));
      
      const threadId = Math.random().toString(36).substring(7);
      const response = await fetch("https://fin-api.nomospro.in/analyze-retail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: userMessage.text, thread_id: threadId }),
      });

      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      
      let currentAssistantState: Message = { ...assistantMessage };
      let buffer = '';

      const updateState = (newState: Partial<Message>) => {
        const now = Date.now();
        const duration = ((now - lastStepTime) / 1000).toFixed(1);
        lastStepTime = now;
        
        currentAssistantState = { 
          ...currentAssistantState, 
          ...newState,
          timers: { ...currentAssistantState.timers, [newState.loadingState || '']: Number(duration) }
        };
        setMessages(prev => prev.map(msg => msg.id === assistantMessageId ? currentAssistantState : msg));
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.trim().startsWith('data: ')) {
            const dataStr = line.replace('data: ', '').trim();
            if (!dataStr) continue;

            try {
              const dataObj = JSON.parse(dataStr);
              
              if (dataObj.analyse_query) {
                updateState({ analyseQuery: dataObj.analyse_query, loadingState: 'analyzing' });
              } else if (dataObj.generate_sql) {
                updateState({ generateSql: dataObj.generate_sql, loadingState: 'generating' });
              } else if (dataObj.validate_sql) {
                updateState({ validateSql: dataObj.validate_sql, loadingState: 'validating' });
              } else if (dataObj.execute_sql) {
                updateState({ executeSql: dataObj.execute_sql, loadingState: 'executing' });
              } else if (dataObj.interpret_recommend) {
                updateState({ interpretRecommend: dataObj.interpret_recommend, loadingState: 'done' });
                setActiveTab('f1'); // Switch to results view by default
              }
            } catch (e) {
              console.error("Error parsing JSON chunk", e, dataStr);
            }
          }
        }
      }
      
      setMessages(prev => prev.map(msg => msg.id === assistantMessageId ? { ...msg, loadingState: 'done' } : msg));
    } catch (error) {
      console.error("Error fetching streaming data:", error);
      setMessages(prev => prev.map(msg => msg.id === assistantMessageId ? { ...msg, text: "Error connecting to Agent Swarm.", loadingState: 'done' } : msg));
    } finally {
      setIsStreaming(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#020617] text-gray-200 overflow-hidden font-sans">
      {/* Top Banner */}
      <div className="bg-[#0A1628] border-b border-[#1E3A8A] px-6 py-3 flex items-center justify-between shadow-sm z-10">
        <div className="text-sm font-bold text-[#60A5FA] flex items-center gap-2 tracking-wide">
          <Bot className="w-5 h-5 text-[#3B82F6]" />
          AGENT SWARM PROTOCOL INTERFACE
        </div>
      </div>

      {/* Conversation Thread */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 scrollbar-thin">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'user' ? (
              <div className="bg-[#1D4ED8] text-white rounded-2xl rounded-tr-sm px-5 py-3.5 max-w-[80%] shadow-lg shadow-blue-900/20">
                <p className="text-[15px] leading-relaxed whitespace-pre-wrap font-medium">
                  {msg.text}
                </p>
              </div>
            ) : (
              <div className="w-full max-w-[100%] space-y-6">
                
                {msg.text && (
                  <div className="bg-[#0A1628] border border-[#1E3A8A] rounded-2xl rounded-tl-sm px-6 py-5 shadow-sm inline-block">
                    <p className="text-[15px] text-gray-300 leading-relaxed">
                      {msg.text}
                    </p>
                  </div>
                )}

                {/* Agent Swarm Protocol Loader (Screenshot 1) */}
                {msg.loadingState !== 'done' && !msg.text && (
                  <div className="flex flex-col items-center py-10 animate-fade-in">
                    <div className="bg-white text-black p-3 rounded-2xl mb-6">
                      <Bot className="w-8 h-8" />
                    </div>
                    <div className="text-xs tracking-widest text-gray-400 font-bold mb-2">
                      AGENT SWARM PROTOCOL
                    </div>
                    <div className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse"></span>
                      Initializing subagent capabilities...
                    </div>
                    <div className="flex gap-2 mb-12">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className={`h-1.5 w-8 rounded-full ${i <= (msg.loadingState === 'initializing' ? 1 : msg.loadingState === 'analyzing' ? 2 : msg.loadingState === 'generating' ? 3 : msg.loadingState === 'validating' ? 4 : 5) ? 'bg-[#10B981]' : 'bg-[#1E3A8A]'}`}></div>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 w-full max-w-6xl">
                      <SubagentCard title="POS" subtitle="Sales Retriever" icon={Database} isActive={msg.loadingState === 'initializing' || msg.loadingState === 'analyzing'} isDone={msg.analyseQuery} />
                      <SubagentCard title="Stock" subtitle="Inventory Scout" icon={Search} isActive={msg.loadingState === 'analyzing' || msg.loadingState === 'generating'} isDone={msg.generateSql} />
                      <SubagentCard title="Trend" subtitle="Trend Analyst" icon={TrendingUp} isActive={msg.loadingState === 'generating'} isDone={msg.generateSql} />
                      <SubagentCard title="SKU" subtitle="SKU Ranker" icon={BarChart2} isActive={msg.loadingState === 'validating'} isDone={msg.validateSql} />
                      <SubagentCard title="Flag" subtitle="Stockout Detector" icon={AlertTriangle} isActive={msg.loadingState === 'executing'} isDone={msg.executeSql} />
                      <SubagentCard title="Margin" subtitle="Margin Analyzer" icon={Calculator} isActive={msg.loadingState === 'executing'} isDone={msg.executeSql} />
                      <SubagentCard title="Report" subtitle="Report Builder" icon={FileText} isActive={msg.loadingState === 'interpreting'} isDone={msg.interpretRecommend} />
                    </div>
                  </div>
                )}

                {/* Step-by-Step Accordion (Screenshot 2) */}
                {msg.loadingState !== 'done' && !msg.text && (
                  <div className="max-w-4xl mx-auto space-y-2 mt-8">
                    <StepAccordion title="Step 1 - Initializing analysis protocols..." time={msg.timers?.analyzing} isOpen={openSteps['step1']} onToggle={() => toggleStep('step1')} isActive={msg.loadingState === 'initializing' || msg.loadingState === 'analyzing'} isDone={!!msg.analyseQuery}>
                       {msg.analyseQuery && (
                         <div className="space-y-2 mt-2">
                           <div className="flex items-start gap-2"><span className="text-gray-500">→</span> Analyzing query scenario: <span className="text-[#60A5FA]">{msg.analyseQuery.scenario}</span></div>
                           <div className="flex items-start gap-2"><span className="text-gray-500">→</span> Plan generated: <br/><span className="text-gray-400 mt-1 block">{msg.analyseQuery.plan}</span></div>
                         </div>
                       )}
                    </StepAccordion>
                    
                    <StepAccordion title="Step 2 - Generated SQL query for analysis" time={msg.timers?.generating} isOpen={openSteps['step2']} onToggle={() => toggleStep('step2')} isActive={msg.loadingState === 'generating'} isDone={!!msg.generateSql}>
                      {msg.generateSql && (
                        <pre className="mt-2 p-3 bg-[#020617] rounded-lg border border-[#1E3A8A] text-[#60A5FA] font-mono text-xs overflow-x-auto">
                          {msg.generateSql.sql_query}
                        </pre>
                      )}
                    </StepAccordion>

                    <StepAccordion title="Step 3 - SQL query validated successfully" time={msg.timers?.validating} isOpen={openSteps['step3']} onToggle={() => toggleStep('step3')} isActive={msg.loadingState === 'validating'} isDone={!!msg.validateSql}>
                      <div className="text-[#10B981] mt-2 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" /> No syntax errors or schema violations detected.
                      </div>
                    </StepAccordion>

                    <StepAccordion title="Step 4 - Executed SQL query. Retrieved results." time={msg.timers?.executing} isOpen={openSteps['step4']} onToggle={() => toggleStep('step4')} isActive={msg.loadingState === 'executing'} isDone={!!msg.executeSql}>
                      <div className="mt-2">Rows returned and parsed successfully. Proceeding to insight generation.</div>
                    </StepAccordion>

                    <StepAccordion title="Step 5 - Generated interpretation and recommendations" time={msg.timers?.interpreting} isOpen={openSteps['step5']} onToggle={() => toggleStep('step5')} isActive={msg.loadingState === 'interpreting'} isDone={!!msg.interpretRecommend}>
                       <div className="mt-2">Analysis complete. Building final reporting UI.</div>
                    </StepAccordion>
                  </div>
                )}

                {/* Final Results UI (Screenshot 3 & 4) */}
                {msg.loadingState === 'done' && !msg.text && msg.executeSql && msg.interpretRecommend && (
                  <div className="animate-fade-in-up w-full max-w-5xl">
                    {/* Tabs */}
                    <div className="flex border-b border-[#1E3A8A] mb-6 gap-6">
                      <button 
                        onClick={() => setActiveTab('f1')}
                        className={`pb-3 text-sm font-bold flex items-center gap-2 transition-colors ${activeTab === 'f1' ? 'text-[#60A5FA] border-b-2 border-[#3B82F6]' : 'text-gray-400 hover:text-gray-200'}`}
                      >
                        <div className={`w-2 h-2 rounded-full ${activeTab === 'f1' ? 'bg-[#3B82F6]' : 'bg-transparent'}`}></div>
                        Finding 1
                      </button>
                      <button 
                        onClick={() => setActiveTab('f2')}
                        className={`pb-3 text-sm font-bold flex items-center gap-2 transition-colors ${activeTab === 'f2' ? 'text-[#60A5FA] border-b-2 border-[#3B82F6]' : 'text-gray-400 hover:text-gray-200'}`}
                      >
                         <div className={`w-2 h-2 rounded-full ${activeTab === 'f2' ? 'bg-[#3B82F6]' : 'bg-transparent'}`}></div>
                        Finding 2
                      </button>
                    </div>

                    {/* Content Area */}
                    {activeTab === 'f1' && (
                      <div className="space-y-6">
                        {/* Data Table Panel */}
                        <div className="bg-[#0A1628] border border-[#1E3A8A] rounded-2xl p-6">
                          <div className="flex items-center gap-3 mb-6">
                            <div className="bg-[#1D4ED8] text-white text-xs font-bold px-2 py-1 rounded">F1</div>
                            <h3 className="text-lg font-bold text-white">Query Results Data</h3>
                            <span className="text-[10px] bg-[#1E3A8A] text-[#60A5FA] px-2 py-0.5 rounded-full font-bold ml-4">INFORMATIONAL</span>
                          </div>
                          
                          <div className="overflow-x-auto rounded-xl border border-[#1E3A8A]">
                            <table className="w-full text-sm text-left">
                              <thead className="text-xs text-[#60A5FA] uppercase bg-[#050A15]/50 border-b border-[#1E3A8A]">
                                <tr>
                                  {parseMarkdownTable(msg.executeSql.sql_result).headers.map((h, i) => (
                                    <th key={i} className="px-6 py-4">{h.replace(/_/g, ' ')}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {parseMarkdownTable(msg.executeSql.sql_result).rows.map((row: any, i: number) => (
                                  <tr key={i} className="border-b border-[#1E3A8A]/50 hover:bg-[#1E3A8A]/20">
                                    {parseMarkdownTable(msg.executeSql.sql_result).headers.map((h, j) => (
                                      <td key={j} className={`px-6 py-4 ${j === 0 ? 'font-bold text-white' : 'text-gray-300'}`}>
                                        {j > 0 && typeof row[h] === 'number' ? formatCurrency(row[h]) : row[h]}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* Visualization Panel */}
                        <div className="bg-[#0A1628] border border-[#1E3A8A] rounded-2xl p-6">
                          <div className="flex items-center gap-2 mb-8">
                            <div className="bg-[#1E3A8A] p-1.5 rounded text-[#60A5FA]">
                              <LineChart className="w-4 h-4" />
                            </div>
                            <h3 className="text-lg font-bold text-[#60A5FA]">Data Visualization</h3>
                          </div>
                          
                          <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart
                                data={parseMarkdownTable(msg.executeSql.sql_result).rows}
                                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                              >
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E3A8A" />
                                <XAxis 
                                  dataKey={parseMarkdownTable(msg.executeSql.sql_result).headers[0]} 
                                  stroke="#6B7280" 
                                  tick={{fill: '#9CA3AF'}}
                                  axisLine={{stroke: '#1E3A8A'}}
                                />
                                <YAxis 
                                  stroke="#6B7280" 
                                  tick={{fill: '#9CA3AF'}}
                                  axisLine={false}
                                  tickLine={false}
                                  tickFormatter={(val) => formatCompact(val)}
                                />
                                <RechartsTooltip 
                                  cursor={{fill: '#1E3A8A', opacity: 0.4}}
                                  contentStyle={{backgroundColor: '#0A1628', borderColor: '#3B82F6', color: '#fff'}}
                                  itemStyle={{color: '#60A5FA'}}
                                />
                                <Bar 
                                  dataKey={parseMarkdownTable(msg.executeSql.sql_result).headers[3] || 'Profit_Drop'} 
                                  fill="#3B82F6" 
                                  radius={[4, 4, 0, 0]} 
                                />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'f2' && (
                      <div className="bg-[#0A1628] border border-[#1E3A8A] border-l-[6px] border-l-[#EAB308] rounded-2xl p-6 shadow-[0_0_20px_rgba(234,179,8,0.05)]">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="bg-[#422006] text-[#EAB308] text-xs font-bold px-2 py-1 rounded border border-[#713F12]">F2</div>
                          <h3 className="text-xl font-bold text-white">Retail Analysis Findings</h3>
                        </div>
                        
                        <div className="flex items-center gap-4 mb-6">
                           <div className="flex gap-1">
                             <div className="w-6 h-2 rounded-full bg-[#EAB308]"></div>
                             <div className="w-6 h-2 rounded-full bg-[#EAB308]/30"></div>
                             <div className="w-6 h-2 rounded-full bg-[#EAB308]/30"></div>
                           </div>
                           <span className="text-[10px] bg-[#422006] text-[#EAB308] px-2 py-0.5 rounded-full font-bold">MEDIUM</span>
                           <span className="text-xs text-gray-400">Under Review</span>
                        </div>

                        <p className="text-gray-300 leading-relaxed mb-8 text-[15px]">
                          {msg.interpretRecommend.summary}
                        </p>

                        <div className="flex items-center gap-2 mb-6">
                          <CheckCircle className="w-5 h-5 text-[#10B981]" />
                          <h4 className="font-bold text-white text-lg">Recommended Actions</h4>
                        </div>

                        <div className="space-y-4">
                          {msg.interpretRecommend.actions.split('\n').map((action: string, i: number) => {
                            if (!action.trim()) return null;
                            const isNumbered = /^\d+\./.test(action.trim());
                            const text = isNumbered ? action.replace(/^\d+\.\s*/, '') : action;
                            const num = isNumbered ? action.match(/^\d+/)?.[0] : (i + 1).toString();
                            
                            return (
                              <div key={i} className="flex gap-4 bg-[#050A15] border border-[#1E3A8A]/50 p-5 rounded-xl">
                                <div className="shrink-0 mt-0.5">
                                  <div className="w-7 h-7 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center font-bold text-sm shadow-[0_0_10px_rgba(29,78,216,0.5)]">
                                    {num}
                                  </div>
                                </div>
                                <div className="text-gray-300 leading-relaxed text-[15px]">
                                  {text}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} className="h-4" />
      </div>

      {/* Input Bar */}
      <div className="p-4 bg-[#0A1628] border-t border-[#1E3A8A] z-10">
        <div className="max-w-4xl mx-auto relative">
          <div className="relative flex items-center bg-[#020617] border border-[#1E3A8A] rounded-xl shadow-[0_0_15px_rgba(30,58,138,0.2)] overflow-hidden focus-within:ring-2 focus-within:ring-[#3B82F6] focus-within:border-[#3B82F6] transition-all">
            <button className="p-4 text-gray-500 hover:text-[#60A5FA] transition-colors shrink-0">
              <Mic className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isStreaming}
              placeholder={isStreaming ? "Swarm protocol active..." : "Initialize new analysis query..."}
              className="flex-1 py-4 px-2 bg-transparent text-[15px] outline-none text-white placeholder:text-gray-600 disabled:opacity-50"
            />
            <button 
              onClick={handleSendMessage}
              disabled={isStreaming || !inputText.trim()}
              className="p-4 m-1 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors shrink-0 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_10px_rgba(59,130,246,0.5)]"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-center text-xs text-gray-500 mt-3 font-medium flex items-center justify-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#3B82F6]" />
            Agent Swarm Protocol active. Live diagnostic capabilities online.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConversationArea;
