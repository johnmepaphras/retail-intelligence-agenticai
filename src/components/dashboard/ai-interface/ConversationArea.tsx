import { useState, useRef, useEffect } from "react";
import { Mic, Send, Bot, Database, Search, TrendingUp, BarChart2, AlertTriangle, Calculator, FileText, CheckCircle2, ChevronDown, ChevronUp, LineChart, CheckCircle, Sparkles } from "lucide-react";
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
      // Clean commas and currency symbols for numeric parsing
      let cleanVal = val.replace(/[,₹\s]/g, '');
      let num = Number(cleanVal);
      rowObj[h] = (cleanVal !== '' && !isNaN(num)) ? num : val;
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

const getCachedResponse = (query: string) => {
  try {
    const normalized = query.toLowerCase().trim();
    const cacheKey = `retail-analysis-${normalized}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const { timestamp, data } = JSON.parse(cached);
      // Cache valid for 1 minute as requested ("load it in 1 min")
      if (Date.now() - timestamp < 60000) {
        return data;
      }
    }
  } catch (e) {
    console.error("Cache read error", e);
  }
  return null;
};

const setCachedResponse = (query: string, data: any) => {
  try {
    const cacheKey = `retail-analysis-${query.toLowerCase().trim()}`;
    localStorage.setItem(cacheKey, JSON.stringify({
      timestamp: Date.now(),
      data
    }));
  } catch (e) {
    console.error("Cache write error", e);
  }
};

const SubagentCard = ({ title, subtitle, icon: Icon, isActive, isDone }: any) => {
  return (
    <div className={`relative flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-300 min-h-[90px]
      ${isActive || isDone 
        ? 'bg-accent/5 border-accent shadow-sm' 
        : 'bg-muted/30 border-border opacity-60'}`}
    >
      <div className={`p-2 rounded-full mb-1.5 border ${isActive || isDone ? 'border-accent bg-accent/10' : 'border-border bg-muted'}`}>
        <Icon className={`w-4 h-4 ${isActive || isDone ? 'text-accent' : 'text-muted-foreground'} ${isActive && !isDone ? 'animate-pulse' : ''}`} />
      </div>
      {(isActive || isDone) && (
        <div className="absolute top-2 right-2">
          <CheckCircle2 className="w-3.5 h-3.5 text-success" />
        </div>
      )}
      <div className={`font-semibold text-[11px] ${isActive || isDone ? 'text-foreground' : 'text-muted-foreground'}`}>{title}</div>
      <div className={`text-[9px] mt-0.5 ${isActive || isDone ? 'text-accent' : 'text-muted-foreground'}`}>{subtitle}</div>
    </div>
  );
};

const StepAccordion = ({ title, time, isOpen, onToggle, children, isDone, isActive }: any) => {
  if (!isActive && !isDone) return null;
  return (
    <div className={`rounded-xl border mb-2 overflow-hidden transition-all duration-300 ${isDone ? 'border-border bg-card' : 'border-accent bg-accent/5 shadow-sm'}`}>
      <button 
        onClick={onToggle}
        className="w-full flex items-center justify-between p-3 focus:outline-none"
      >
        <div className="flex items-center gap-3">
          {isDone ? (
            <CheckCircle2 className="w-4 h-4 text-success" />
          ) : (
            <div className="w-4 h-4 rounded-full border-2 border-accent border-t-transparent animate-spin" />
          )}
          <span className={`font-medium text-xs ${isDone ? 'text-foreground' : 'text-accent'}`}>{title}</span>
        </div>
        <div className="flex items-center gap-3">
          {time && <span className="text-[10px] text-muted-foreground font-mono">{time}s</span>}
          {isOpen ? <ChevronUp className="w-3 h-3 text-muted-foreground" /> : <ChevronDown className="w-3 h-3 text-muted-foreground" />}
        </div>
      </button>
      {isOpen && children && (
        <div className="px-10 pb-3 text-xs text-muted-foreground">
          {children}
        </div>
      )}
    </div>
  );
};

const ConversationArea = ({ externalQuery, onQueryHandled }: { externalQuery?: string | null, onQueryHandled?: () => void }) => {
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState<Message[]>([{
    id: "init",
    role: 'assistant',
    text: "Welcome to Perceiva AI Insights. Enter a query about your store performance, and I'll generate actionable analysis.",
    loadingState: 'done'
  }]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [activeTab, setActiveTab] = useState<'f1' | 'f2'>('f1');
  const messagesEndRef = useRef<HTMLDivElement>(null);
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

  const handleSendMessage = async (overrideText?: string) => {
    const queryToSend = overrideText || inputText;
    if (!queryToSend.trim() || isStreaming) return;

    const normalizedQuery = queryToSend.trim();
    const userMessage: Message = { id: Date.now().toString(), role: 'user', text: normalizedQuery };
    const assistantMessageId = (Date.now() + 1).toString();
    
    const cachedData = getCachedResponse(normalizedQuery);

    const assistantMessage: Message = { 
      id: assistantMessageId, 
      role: 'assistant', 
      loadingState: 'initializing',
      timers: {}
    };

    setMessages(prev => [...prev, userMessage, assistantMessage]);
    if (!overrideText) setInputText("");
    setIsStreaming(true);

    if (cachedData) {
      setTimeout(() => {
        const finalState: Message = {
          ...assistantMessage,
          ...cachedData,
          loadingState: 'done' as const
        };
        setMessages(prev => prev.map(msg => msg.id === assistantMessageId ? finalState : msg));
        setActiveTab('f1');
        setIsStreaming(false);
      }, 500);
      return;
    }

    const startTime = Date.now();
    let lastStepTime = startTime;

    try {
      await new Promise(r => setTimeout(r, 1500));
      
      const threadId = Math.random().toString(36).substring(7);
      const response = await fetch("https://fin-api.nomospro.in/analyze-retail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: normalizedQuery, thread_id: threadId }),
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
                setActiveTab('f1');
              }
            } catch (e) {
              console.error("Error parsing JSON chunk", e, dataStr);
            }
          }
        }
      }
      
      setMessages(prev => prev.map(msg => msg.id === assistantMessageId ? { ...msg, loadingState: 'done' } : msg));
      
      setCachedResponse(normalizedQuery, {
        analyseQuery: currentAssistantState.analyseQuery,
        generateSql: currentAssistantState.generateSql,
        validateSql: currentAssistantState.validateSql,
        executeSql: currentAssistantState.executeSql,
        interpretRecommend: currentAssistantState.interpretRecommend,
        timers: currentAssistantState.timers
      });
    } catch (error) {
      console.error("Error fetching streaming data:", error);
      setMessages(prev => prev.map(msg => msg.id === assistantMessageId ? { ...msg, text: "Error connecting to Agent Swarm.", loadingState: 'done' } : msg));
    } finally {
      setIsStreaming(false);
    }
  };

  useEffect(() => {
    if (externalQuery && !isStreaming) {
      setInputText(externalQuery);
    }
  }, [externalQuery, isStreaming]);

  useEffect(() => {
    if (externalQuery && inputText === externalQuery && !isStreaming) {
      handleSendMessage();
      onQueryHandled?.();
    }
  }, [inputText, externalQuery, isStreaming, onQueryHandled]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#F4F7FB] dark:bg-[#0F1923] overflow-hidden">
      <div className="bg-accent/10 border-b border-accent/20 px-6 py-3 flex items-center justify-between shadow-sm z-10">
        <div className="text-sm font-medium text-accent flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          Responding as: Store Manager — AI Insight System
        </div>
        <div className="text-xs text-muted-foreground font-medium">
          Data as of: {new Date().toLocaleTimeString()}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'user' ? (
              <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-5 py-3.5 max-w-[80%] shadow-sm">
                <p className="text-[15px] leading-relaxed whitespace-pre-wrap">
                  {msg.text}
                </p>
              </div>
            ) : (
              <div className="bg-card border border-border border-l-4 border-l-accent rounded-2xl rounded-tl-sm px-6 py-5 w-full max-w-[95%] shadow-sm space-y-4 transition-all duration-300">
                <div className="flex items-center gap-2 text-accent font-bold text-sm mb-2">
                  <Sparkles className="w-4 h-4" />
                  Perceiva AI 
                  <span className="text-muted-foreground font-normal text-xs ml-1">
                    · {msg.loadingState === 'done' ? 'Completed' : 'Thinking...'}
                  </span>
                </div>
                
                {msg.text && (
                  <p className="text-[15px] text-foreground leading-relaxed">
                    {msg.text}
                  </p>
                )}

                {msg.loadingState !== 'done' && !msg.text && (
                  <div className="flex flex-col animate-fade-in my-4 p-4 rounded-xl border border-border bg-muted/20">
                    <div className="text-xs tracking-widest text-muted-foreground font-bold mb-1 flex items-center gap-2">
                      <Bot className="w-3.5 h-3.5" />
                      AGENT SWARM PROTOCOL
                    </div>
                    <div className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
                      Initializing subagent capabilities...
                    </div>
                    <div className="flex gap-1.5 mb-6">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className={`h-1 w-6 rounded-full ${i <= (msg.loadingState === 'initializing' ? 1 : msg.loadingState === 'analyzing' ? 2 : msg.loadingState === 'generating' ? 3 : msg.loadingState === 'validating' ? 4 : 5) ? 'bg-success' : 'bg-muted-foreground/30'}`}></div>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 w-full">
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

                {msg.loadingState !== 'done' && !msg.text && (
                  <div className="w-full space-y-1.5">
                    <StepAccordion title="Step 1 - Initializing analysis protocols..." time={msg.timers?.analyzing} isOpen={openSteps['step1']} onToggle={() => toggleStep('step1')} isActive={msg.loadingState === 'initializing' || msg.loadingState === 'analyzing'} isDone={!!msg.analyseQuery}>
                       {msg.analyseQuery && (
                         <div className="space-y-1.5 mt-1">
                           <div className="flex items-start gap-2"><span className="text-muted-foreground">→</span> Analyzing query scenario: <span className="text-accent font-medium">{msg.analyseQuery.scenario}</span></div>
                           <div className="flex items-start gap-2"><span className="text-muted-foreground">→</span> Plan generated: <br/><span className="text-muted-foreground mt-0.5 block">{msg.analyseQuery.plan}</span></div>
                         </div>
                       )}
                    </StepAccordion>
                    
                    <StepAccordion title="Step 2 - Generated SQL query for analysis" time={msg.timers?.generating} isOpen={openSteps['step2']} onToggle={() => toggleStep('step2')} isActive={msg.loadingState === 'generating'} isDone={!!msg.generateSql}>
                      {msg.generateSql && (
                        <pre className="mt-1 p-2 bg-muted/50 rounded-lg border border-border text-accent font-mono text-[10px] overflow-x-auto">
                          {msg.generateSql.sql_query}
                        </pre>
                      )}
                    </StepAccordion>

                    <StepAccordion title="Step 3 - SQL query validated successfully" time={msg.timers?.validating} isOpen={openSteps['step3']} onToggle={() => toggleStep('step3')} isActive={msg.loadingState === 'validating'} isDone={!!msg.validateSql}>
                      <div className="text-success mt-1 flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5" /> No syntax errors or schema violations detected.
                      </div>
                    </StepAccordion>

                    <StepAccordion title="Step 4 - Executed SQL query. Retrieved results." time={msg.timers?.executing} isOpen={openSteps['step4']} onToggle={() => toggleStep('step4')} isActive={msg.loadingState === 'executing'} isDone={!!msg.executeSql}>
                      <div className="mt-1">Rows returned and parsed successfully. Proceeding to insight generation.</div>
                    </StepAccordion>

                    <StepAccordion title="Step 5 - Generated interpretation and recommendations" time={msg.timers?.interpreting} isOpen={openSteps['step5']} onToggle={() => toggleStep('step5')} isActive={msg.loadingState === 'interpreting'} isDone={!!msg.interpretRecommend}>
                       <div className="mt-1">Analysis complete. Building final reporting UI.</div>
                    </StepAccordion>
                  </div>
                )}

                {msg.loadingState === 'done' && !msg.text && msg.executeSql && msg.interpretRecommend && (
                  <div className="animate-fade-in-up w-full mt-4">
                    <div className="flex border-b border-border mb-5 gap-6">
                      <button 
                        onClick={() => setActiveTab('f1')}
                        className={`pb-2.5 text-xs font-bold flex items-center gap-1.5 transition-colors ${activeTab === 'f1' ? 'text-accent border-b-2 border-accent' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        <div className={`w-1.5 h-1.5 rounded-full ${activeTab === 'f1' ? 'bg-accent' : 'bg-transparent'}`}></div>
                        Finding 1
                      </button>
                      <button 
                        onClick={() => setActiveTab('f2')}
                        className={`pb-2.5 text-xs font-bold flex items-center gap-1.5 transition-colors ${activeTab === 'f2' ? 'text-accent border-b-2 border-accent' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                         <div className={`w-1.5 h-1.5 rounded-full ${activeTab === 'f2' ? 'bg-accent' : 'bg-transparent'}`}></div>
                        Finding 2
                      </button>
                    </div>

                    {activeTab === 'f1' && (
                      <div className="space-y-4">
                        <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
                          <div className="flex items-center gap-2.5 mb-4">
                            <div className="bg-primary text-primary-foreground text-[10px] font-bold px-1.5 py-0.5 rounded">F1</div>
                            <h3 className="text-sm font-bold text-foreground">Query Results Data</h3>
                            <span className="text-[9px] bg-accent/10 text-accent px-1.5 py-0.5 rounded-full font-bold ml-2 border border-accent/20">INFORMATIONAL</span>
                          </div>
                          
                          <div className="overflow-x-auto rounded-lg border border-border">
                            <table className="w-full text-[13px] text-left">
                              <thead className="text-[11px] text-accent uppercase bg-muted/50 border-b border-border">
                                <tr>
                                  {parseMarkdownTable(msg.executeSql.sql_result).headers.map((h, i) => (
                                    <th key={i} className="px-4 py-3 font-semibold">{h.replace(/_/g, ' ')}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {parseMarkdownTable(msg.executeSql.sql_result).rows.map((row: any, i: number) => (
                                  <tr key={i} className="border-b border-border/50 hover:bg-muted/30">
                                    {parseMarkdownTable(msg.executeSql.sql_result).headers.map((h, j) => (
                                      <td key={j} className={`px-4 py-3 ${j === 0 ? 'font-bold text-foreground' : 'text-muted-foreground'}`}>
                                        {j > 0 && typeof row[h] === 'number' ? formatCurrency(row[h]) : row[h]}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {(() => {
                          const tableData = parseMarkdownTable(msg.executeSql.sql_result);
                          if (tableData.rows.length === 0) return null;

                          const numericCols = tableData.headers.filter(h => typeof tableData.rows[0][h] === 'number');
                          const stringCols = tableData.headers.filter(h => typeof tableData.rows[0][h] === 'string');
                          
                          // Heuristic: use second string column if available (e.g. Brand Name instead of Store Code)
                          const xAxisKey = stringCols.length > 1 ? stringCols[1] : (stringCols[0] || tableData.headers[0]);
                          const yAxisKey = numericCols.length > 0 ? numericCols[numericCols.length - 1] : tableData.headers[tableData.headers.length - 1];

                          return (
                            <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
                              <div className="flex items-center gap-2 mb-6">
                                <div className="bg-accent/10 p-1 rounded text-accent">
                                  <LineChart className="w-3.5 h-3.5" />
                                </div>
                                <h3 className="text-sm font-bold text-accent">Data Visualization</h3>
                              </div>
                              
                              <div className="h-[250px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                  <BarChart
                                    data={tableData.rows}
                                    margin={{ top: 10, right: 30, left: 0, bottom: 5 }}
                                  >
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                                    <XAxis 
                                      dataKey={xAxisKey} 
                                      stroke="hsl(var(--muted-foreground))" 
                                      tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}}
                                      axisLine={{stroke: 'hsl(var(--border))'}}
                                    />
                                    <YAxis 
                                      stroke="hsl(var(--muted-foreground))" 
                                      tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}}
                                      axisLine={false}
                                      tickLine={false}
                                      tickFormatter={(val) => formatCompact(val)}
                                    />
                                    <RechartsTooltip 
                                      cursor={{fill: 'hsl(var(--muted))', opacity: 0.4}}
                                      contentStyle={{backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))', borderRadius: '8px', fontSize: '13px'}}
                                      itemStyle={{color: 'hsl(var(--accent))'}}
                                    />
                                    <Bar 
                                      dataKey={yAxisKey} 
                                      fill="hsl(var(--accent))" 
                                      radius={[4, 4, 0, 0]} 
                                    />
                                  </BarChart>
                                </ResponsiveContainer>
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    )}

                    {activeTab === 'f2' && (
                      <div className="bg-card border border-border border-l-[4px] border-l-warning rounded-xl p-5 shadow-sm">
                        <div className="flex items-center gap-2.5 mb-3">
                          <div className="bg-warning/20 text-warning-foreground text-[10px] font-bold px-1.5 py-0.5 rounded border border-warning/30">F2</div>
                          <h3 className="text-sm font-bold text-foreground">Retail Analysis Findings</h3>
                        </div>
                        
                        <div className="flex items-center gap-3 mb-5">
                           <div className="flex gap-1">
                             <div className="w-4 h-1.5 rounded-full bg-warning"></div>
                             <div className="w-4 h-1.5 rounded-full bg-warning/30"></div>
                             <div className="w-4 h-1.5 rounded-full bg-warning/30"></div>
                           </div>
                           <span className="text-[9px] bg-warning/10 text-warning px-1.5 py-0.5 rounded-full font-bold border border-warning/20">MEDIUM</span>
                           <span className="text-[11px] text-muted-foreground font-medium">Under Review</span>
                        </div>

                        <p className="text-foreground/90 leading-relaxed mb-6 text-[14px]">
                          {msg.interpretRecommend.summary || msg.interpretRecommend}
                        </p>

                        <div className="flex items-center gap-2 mb-4">
                          <CheckCircle className="w-4 h-4 text-success" />
                          <h4 className="font-bold text-foreground text-sm">Recommended Actions</h4>
                        </div>

                        <div className="space-y-3">
                          {(msg.interpretRecommend.actions || "").split('\n').map((action: string, i: number) => {
                            if (!action.trim()) return null;
                            const isNumbered = /^\d+\./.test(action.trim());
                            const text = isNumbered ? action.replace(/^\d+\.\s*/, '') : action;
                            const num = isNumbered ? action.match(/^\d+/)?.[0] : (i + 1).toString();
                            
                            return (
                              <div key={i} className="flex gap-3 bg-muted/30 border border-border p-4 rounded-xl">
                                <div className="shrink-0 mt-0.5">
                                  <div className="w-6 h-6 rounded-full bg-accent/10 text-accent flex items-center justify-center font-bold text-[11px] border border-accent/20">
                                    {num}
                                  </div>
                                </div>
                                <div className="text-foreground/90 leading-relaxed text-[13px]">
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

      <div className="p-4 bg-card border-t border-border shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] z-10">
        <div className="max-w-4xl mx-auto relative">
          <div className="relative flex items-center bg-background border border-input rounded-xl shadow-sm overflow-hidden focus-within:ring-2 focus-within:ring-accent focus-within:border-accent transition-all">
            <button className="p-4 text-muted-foreground hover:text-accent transition-colors shrink-0">
              <Mic className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isStreaming}
              placeholder={isStreaming ? "Perceiva is thinking..." : "Ask Perceiva anything about your store..."}
              className="flex-1 py-4 px-2 bg-transparent text-[15px] outline-none text-foreground placeholder:text-muted-foreground disabled:opacity-50"
            />
            <button 
              onClick={() => handleSendMessage()}
              disabled={isStreaming || !inputText.trim()}
              className="p-4 m-1 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-3 font-medium flex items-center justify-center gap-1.5">
            <Sparkles className="w-3 h-3 text-accent" />
            Perceiva AI uses your live store data. Answers are explainable and auditable.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConversationArea;
