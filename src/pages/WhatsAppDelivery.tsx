import WhatsAppConfiguration from "@/components/dashboard/whatsapp-delivery/WhatsAppConfiguration";
import WhatsAppPhoneMockup from "@/components/dashboard/whatsapp-delivery/WhatsAppPhoneMockup";

const WhatsAppDelivery = () => {
  return (
    <div className="space-y-6 animate-fade-in-up pb-10">
      {/* Breadcrumb & Title */}
      <div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
          <span>Perceiva</span>
          <span>/</span>
          <span>Settings</span>
          <span>/</span>
          <span className="text-foreground font-medium">WhatsApp Delivery</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">WhatsApp Delivery</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Configure what gets delivered to your team via WhatsApp — alerts, briefings, and AI responses.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-8">
        {/* Left Panel (40%) - Configuration */}
        <div className="lg:col-span-5">
          <WhatsAppConfiguration />
        </div>

        {/* Right Panel (60%) - Phone Mockup */}
        <div className="lg:col-span-7 flex justify-center lg:justify-start">
          <WhatsAppPhoneMockup />
        </div>
      </div>
    </div>
  );
};

export default WhatsAppDelivery;
