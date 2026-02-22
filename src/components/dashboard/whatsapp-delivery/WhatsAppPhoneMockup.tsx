import { ArrowLeft, Video, Phone, MoreVertical, Plus, Camera, Mic } from "lucide-react";

const WhatsAppPhoneMockup = () => {
  return (
    <div className="flex flex-col items-center">
      {/* Phone Mockup Container */}
      <div className="w-[360px] h-[720px] bg-[#E5DDD5] border-[8px] border-slate-800 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col font-sans">
        {/* Notch / Dynamic Island */}
        <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20">
          <div className="w-32 h-6 bg-slate-800 rounded-b-2xl"></div>
        </div>

        {/* WhatsApp Header */}
        <div className="bg-[#075E54] text-white pt-8 pb-2 px-3 flex flex-col shadow-md z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <ArrowLeft className="w-5 h-5" />
              <div className="flex items-center gap-2 ml-1">
                <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center text-white font-bold text-lg">
                  P
                </div>
                <div>
                  <h3 className="font-semibold text-base leading-tight">Perceiva AI</h3>
                  <p className="text-[10px] text-white/80">online</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Video className="w-5 h-5" />
              <Phone className="w-5 h-5" />
              <MoreVertical className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Chat Area (Scrollable) */}
        <div 
          className="flex-1 overflow-y-auto p-3 space-y-4"
          style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")', backgroundSize: 'cover' }}
        >
          {/* Date Badge */}
          <div className="flex justify-center">
            <span className="bg-[#E1F3FB] text-[#4A5D6A] text-[11px] font-medium px-3 py-1 rounded-lg shadow-sm">
              TODAY
            </span>
          </div>

          {/* MSG 1: Daily Briefing (Received) */}
          <div className="flex justify-start">
            <div className="bg-white rounded-lg rounded-tl-none p-2 shadow-sm max-w-[90%] text-[13.5px] leading-relaxed relative text-[#111B21]">
              <p>📊 <strong>*Perceiva Daily Brief — Feb 19, 2026*</strong><br/>Store: Coimbatore Saibaba Colony</p>
              <br/>
              <p>🎯 <strong>*Target*</strong>: ₹13.4L / ₹18.4L (73%) ⚠️<br/>
              📈 <strong>*Yesterday Sales*</strong>: ₹2.29 Cr ↑12% vs prev day<br/>
              📦 <strong>*Stock Alerts*</strong>: 3 models need attention</p>
              <br/>
              <p>⚡ Top action today: Transfer iPhone 16-128GB (8 units) to Erode — tap to approve</p>
              <br/>
              <p className="text-[#027EB5]">View full dashboard: [perceiva.app/store/CBS]</p>
              <div className="text-[10px] text-gray-400 text-right mt-1 ml-4 float-right">7:30 AM</div>
            </div>
          </div>

          {/* MSG 2: User Query (Sent) */}
          <div className="flex justify-end">
            <div className="bg-[#DCF8C6] rounded-lg rounded-tr-none p-2 shadow-sm max-w-[80%] text-[14px] relative text-[#111B21]">
              <p>Which model is selling fastest this week?</p>
              <div className="flex items-center justify-end gap-1 mt-1 ml-4 float-right">
                <span className="text-[10px] text-gray-500">8:14 AM</span>
                <span className="text-[#53BDEB] text-[12px] leading-none">✓✓</span>
              </div>
            </div>
          </div>

          {/* MSG 3: AI Response (Received) */}
          <div className="flex justify-start">
            <div className="bg-white rounded-lg rounded-tl-none p-2 shadow-sm max-w-[90%] text-[13.5px] leading-relaxed relative text-[#111B21]">
              <p>📱 <strong>*Top Selling Models — This Week*</strong></p>
              <br/>
              <ol className="pl-3 list-decimal">
                <li>Samsung Galaxy S25 — 23 units</li>
                <li>Vivo Y400 8/128GB — 18 units</li>
                <li>Oppo A3 Pro — 15 units</li>
              </ol>
              <br/>
              <p>Samsung S25 is your fastest mover at 4.6 units/day. Current stock will last ~6 days. Consider restocking.</p>
              <br/>
              <p>More questions? Just ask 👆</p>
              <div className="text-[10px] text-gray-400 text-right mt-1 ml-4 float-right">8:14 AM</div>
            </div>
          </div>

          {/* MSG 4: Alert (Received) */}
          <div className="flex justify-start pb-2">
            <div className="bg-white rounded-lg rounded-tl-none p-2 shadow-sm max-w-[90%] text-[13.5px] leading-relaxed relative text-[#111B21]">
              <p>🚨 <strong>*Stock Alert — Action Required*</strong></p>
              <br/>
              <p>iPhone 16-128GB at your store:</p>
              <ul className="pl-3 list-disc">
                <li>8 units | 67 days unsold | Value: ₹5.6L</li>
                <li>Erode IV has ZERO stock of this model</li>
              </ul>
              <br/>
              <p>Tap below to approve transfer:</p>
              <p className="font-medium text-[#027EB5] mt-1 cursor-pointer">✅ [Approve Transfer] ❌ [Skip]</p>
              <div className="text-[10px] text-gray-400 text-right mt-1 ml-4 float-right">9:05 AM</div>
            </div>
          </div>
        </div>

        {/* WhatsApp Input Bar */}
        <div className="bg-[#F0F0F0] px-2 py-2 flex items-center gap-2 z-10 pb-4">
          <div className="flex-1 bg-white rounded-full flex items-center px-3 py-2 shadow-sm">
            <Plus className="w-6 h-6 text-[#8696A0]" />
            <input 
              type="text" 
              placeholder="Type a message" 
              className="flex-1 bg-transparent outline-none px-3 text-[15px] text-[#111B21]"
              readOnly
            />
            <Camera className="w-5 h-5 text-[#8696A0]" />
          </div>
          <div className="w-10 h-10 rounded-full bg-[#00A884] flex items-center justify-center text-white shadow-sm shrink-0">
            <Mic className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Weekly Brief Preview */}
      <div className="mt-8 w-full max-w-[360px]">
        <h4 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wider text-center">Weekly Brief Preview</h4>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm text-sm text-foreground/90 whitespace-pre-wrap font-mono leading-relaxed overflow-x-auto text-xs">
          {`*📋 Perceiva Weekly Brief — Week ending Feb 19*

*The Week in Numbers:*
Sales: ₹9.4 Cr | Target Pace: 78%
Best Day: Feb 19 (₹2.29 Cr)
Best Store: Coimbatore Saibaba Colony (94%)

*What needs your attention:*
• Chennai store tracking 41% — needs intervention
• ₹4.2 Cr ageing stock across cluster
• Samsung target gap: ₹1.1 Cr remaining

*Your wins this week:*
• Apple target achieved at Tirupur (106%) ✅
• Insurance category up 22% vs last week ✅

Have a great week! — Perceiva AI`}
        </div>
      </div>
    </div>
  );
};

export default WhatsAppPhoneMockup;
