import { useState } from "react";
import { Sparkles, Mic, Send, ThumbsDown, ArrowRight, Share2, Download, ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ConversationArea = () => {
  const [inputText, setInputText] = useState("");
  const [showCoaching, setShowCoaching] = useState(false);
  const [reasoningExpanded, setReasoningExpanded] = useState(false);

  return (
    <div className="flex-1 flex flex-col h-full bg-[#F4F7FB] dark:bg-[#0F1923] overflow-hidden">
      {/* Top Banner */}
      <div className="bg-accent/10 border-b border-accent/20 px-6 py-3 flex items-center justify-between shadow-sm z-10">
        <div className="text-sm font-medium text-accent flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          Responding as: Store Manager — Coimbatore Saibaba Colony
        </div>
        <div className="text-xs text-muted-foreground font-medium">
          Data as of: 8:45 AM today
        </div>
      </div>

      {/* Conversation Thread */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
        {/* User Bubble 1 */}
        <div className="flex justify-end">
          <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-5 py-3.5 max-w-[80%] shadow-sm">
            <p className="text-[15px] leading-relaxed">
              Which models should I transfer out from my store? We have a lot of ageing stock.
            </p>
          </div>
        </div>

        {/* AI Response 1 */}
        <div className="flex justify-start">
          <div className="bg-card border border-border border-l-4 border-l-accent rounded-2xl rounded-tl-sm px-6 py-5 max-w-[90%] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-accent font-bold text-sm mb-2">
              <Sparkles className="w-4 h-4" />
              Perceiva AI <span className="text-muted-foreground font-normal text-xs ml-1">· Just now</span>
            </div>
            
            <p className="text-[15px] text-foreground leading-relaxed">
              Based on your current stock data, here are the models I recommend transferring out from Coimbatore Saibaba Colony:
            </p>

            {/* Embedded Data Table */}
            <div className="rounded-xl border border-border overflow-hidden bg-background my-4">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 border-b border-border text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3">Model</th>
                      <th className="px-4 py-3">Qty</th>
                      <th className="px-4 py-3">Age</th>
                      <th className="px-4 py-3">Value</th>
                      <th className="px-4 py-3">Recommended Destination</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3 font-medium text-foreground">iPhone 16-128GB</td>
                      <td className="px-4 py-3">8 units</td>
                      <td className="px-4 py-3 text-danger font-medium">67 days</td>
                      <td className="px-4 py-3">₹5.6L</td>
                      <td className="px-4 py-3 font-medium flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5 text-muted-foreground" /> Erode IV <span className="text-xs text-success bg-success/10 px-1.5 py-0.5 rounded ml-1">(high demand)</span></td>
                    </tr>
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3 font-medium text-foreground">Y400/8/128GB5G</td>
                      <td className="px-4 py-3">12 units</td>
                      <td className="px-4 py-3 text-warning font-medium">45 days</td>
                      <td className="px-4 py-3">₹1.4L</td>
                      <td className="px-4 py-3 font-medium flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5 text-muted-foreground" /> Chennai <span className="text-xs text-warning bg-warning/10 px-1.5 py-0.5 rounded ml-1">(low stock)</span></td>
                    </tr>
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3 font-medium text-foreground">N130</td>
                      <td className="px-4 py-3">15 units</td>
                      <td className="px-4 py-3 text-danger font-bold">89 days</td>
                      <td className="px-4 py-3">₹0.8L</td>
                      <td className="px-4 py-3 font-medium flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5 text-muted-foreground" /> Salem I <span className="text-xs text-accent bg-accent/10 px-1.5 py-0.5 rounded ml-1">(zero stock)</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <p className="text-[15px] text-foreground leading-relaxed font-medium bg-accent/5 p-3 rounded-lg border border-accent/10 inline-block">
              These 3 transfers would free up ₹7.8L in working capital and move stock to where demand exists.
            </p>

            {/* Expandable Reasoning */}
            <div className="mt-4 border border-border rounded-lg overflow-hidden bg-muted/10">
              <button 
                onClick={() => setReasoningExpanded(!reasoningExpanded)}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-muted/30 transition-colors hover:text-foreground"
              >
                {reasoningExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                How I arrived at this
              </button>
              {reasoningExpanded && (
                <div className="px-4 py-3 text-sm text-foreground/80 border-t border-border bg-background leading-relaxed italic">
                  "I analyzed: (1) Stock age &gt;30 days in your store, (2) Current stock levels at nearby stores, (3) Sales velocity of these models in destination stores over the last 30 days, (4) Distance and logistics feasibility."
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-4 mt-2">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-sm gap-1.5 text-xs h-9 px-4">
                Raise Transfer Requests <ArrowRight className="w-3.5 h-3.5" />
              </Button>
              <Button variant="outline" className="gap-1.5 text-xs h-9 px-3">
                <Download className="w-3.5 h-3.5" /> Export as PDF
              </Button>
              <Button variant="outline" className="gap-1.5 text-xs h-9 px-3 text-[#25D366] border-[#25D366]/30 hover:bg-[#25D366]/10">
                <Share2 className="w-3.5 h-3.5" /> Share via WhatsApp
              </Button>
              <div className="flex-1" />
              <button 
                onClick={() => setShowCoaching(!showCoaching)}
                className="p-2 text-muted-foreground hover:text-danger hover:bg-danger/10 rounded-full transition-colors group"
                title="Provide feedback"
              >
                <ThumbsDown className="w-4 h-4 group-hover:fill-danger/20" />
              </button>
            </div>

            {/* Coaching Mode */}
            {showCoaching && (
              <div className="mt-4 p-4 rounded-xl border border-danger/20 bg-danger/5 animate-fade-in-up">
                <h4 className="text-sm font-bold text-danger mb-3">Help Perceiva learn — What was wrong?</h4>
                <div className="flex flex-wrap gap-2 mb-3">
                  {["Wrong data", "Wrong interpretation", "Incomplete answer", "Other"].map(opt => (
                    <button key={opt} className="text-xs font-medium px-3 py-1.5 rounded-full border border-danger/30 text-danger hover:bg-danger/10 transition-colors">
                      {opt}
                    </button>
                  ))}
                </div>
                <textarea 
                  className="w-full text-sm p-3 rounded-lg border border-danger/20 bg-background resize-none focus:outline-none focus:ring-1 focus:ring-danger min-h-[80px] mb-3"
                  placeholder="Additional context to help us improve..."
                />
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground italic">"Your feedback will improve future responses for your role"</p>
                  <Button size="sm" className="bg-danger text-danger-foreground hover:bg-danger/90 h-8 text-xs px-4">
                    Submit Feedback
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* User Bubble 2 */}
        <div className="flex justify-end pt-4">
          <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-5 py-3.5 max-w-[80%] shadow-sm">
            <p className="text-[15px] leading-relaxed">
              What's my projected achievement by end of month?
            </p>
          </div>
        </div>

        {/* AI Response 2 */}
        <div className="flex justify-start">
          <div className="bg-card border border-border border-l-4 border-l-accent rounded-2xl rounded-tl-sm px-6 py-5 max-w-[90%] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-accent font-bold text-sm mb-2">
              <Sparkles className="w-4 h-4" />
              Perceiva AI <span className="text-muted-foreground font-normal text-xs ml-1">· Just now</span>
            </div>
            
            <p className="text-[15px] text-foreground leading-relaxed">
              At your current daily run rate of ₹48K/day, you will achieve approximately <strong>₹16.8L</strong> by Feb 28 — that's <strong>91%</strong> of your <strong>₹18.4L</strong> target. 
              <br/><br/>
              To reach 100%, you need to increase your daily run rate to <strong className="text-warning">₹56K</strong> for the remaining 9 days.
            </p>

            {/* Embedded Mini Chart Placeholder (CSS approach) */}
            <div className="h-32 w-full bg-muted/20 rounded-xl border border-border flex items-end px-4 pt-4 pb-2 relative overflow-hidden mt-4">
               {/* Very simple visual trajectory representation */}
               <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                 <path d="M 0,90 Q 25,85 50,60 T 100,20" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent" strokeDasharray="5,5" />
                 <path d="M 0,90 Q 25,85 50,60" fill="none" stroke="currentColor" strokeWidth="3" className="text-primary" />
                 <circle cx="50" cy="60" r="3" fill="currentColor" className="text-primary" />
                 <circle cx="100" cy="20" r="3" fill="currentColor" className="text-accent" />
                 <text x="52" y="55" fontSize="4" className="fill-foreground font-bold">Today (₹12.4L)</text>
                 <text x="80" y="15" fontSize="4" className="fill-foreground font-bold">Proj. (₹16.8L)</text>
                 
                 {/* Target Line */}
                 <line x1="0" y1="10" x2="100" y2="10" stroke="currentColor" strokeWidth="1" className="text-success" />
                 <text x="2" y="8" fontSize="4" className="fill-success font-bold">Target (₹18.4L)</text>
               </svg>
            </div>

            <Button variant="outline" className="w-full mt-4 border-accent/30 text-accent hover:bg-accent/10 hover:text-accent gap-2">
              View in Target Dashboard <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        {/* Spacer for input bar */}
        <div className="h-10" />
      </div>

      {/* Input Bar */}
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
              placeholder="Ask Perceiva anything about your store..."
              className="flex-1 py-4 px-2 bg-transparent text-[15px] outline-none text-foreground placeholder:text-muted-foreground"
            />
            <button className="p-4 m-1 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors shrink-0 disabled:opacity-50 disabled:cursor-not-allowed">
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
