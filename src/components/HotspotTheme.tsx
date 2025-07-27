import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Wifi, Zap, Shield, Clock, DollarSign, QrCode } from "lucide-react";

interface HotspotThemeProps {
  theme: 'premium' | 'arcade' | 'vip' | 'street';
  onConnect: (method: string) => void;
  onVoucherSubmit: (code: string) => void;
}

export const HotspotTheme = ({ theme, onConnect, onVoucherSubmit }: HotspotThemeProps) => {
  const themes = {
    premium: {
      title: "✨ PREMIUM HIGH-SPEED WI-FI ✨",
      subtitle: "Ultra-Fast & Secure Connection",
      pricing: "$2 per Hour | $15 per Day",
      features: ["⚡ 100+ Mbps Speed", "🔒 Military Grade Security", "🎯 Zero Lag Gaming"],
      buttonVariant: "premium" as const,
      badgeText: "🚀 Limited Slots",
      gradient: "from-primary via-purple-500 to-accent",
      icon: <Zap className="w-6 h-6" />,
      bgEffect: "pulse-glow"
    },
    arcade: {
      title: "🎮 WELCOME TO NEON-NET 🎮",
      subtitle: "Insert Coins for Wi-Fi Access!",
      pricing: "$3 = 1 Hour | $5 = 2 Hours",
      features: ["💾 Retro Gaming Optimized", "🕹️ Low Latency", "👾 Pixel Perfect"],
      buttonVariant: "arcade" as const,
      badgeText: "⚠️ Lag-free Zone",
      gradient: "from-neon-green via-emerald-400 to-neon-cyan",
      icon: <Shield className="w-6 h-6" />,
      bgEffect: "scan-line"
    },
    vip: {
      title: "🔑 VIP WI-FI ACCESS ONLY 🔑",
      subtitle: "Exclusive Member Benefits",
      pricing: "Password = 'audiofreak'",
      features: ["📶 Premium Signal", "🎧 Hi-Fi Streaming", "🚫 No Traffic Limits"],
      buttonVariant: "vip" as const,
      badgeText: "★★★★★ Signal",
      gradient: "from-accent via-pink-500 to-purple-400",
      icon: <Crown className="w-6 h-6" />,
      bgEffect: ""
    },
    street: {
      title: "📡 FIRE WI-FI SALE! 📡",
      subtitle: "Street Price Internet",
      pricing: "1 Hour = $1 | 3 Hours = $2",
      features: ["💸 Cash or CashApp", "🔥 50+ Mbps Speed", "⚡ Instant Connect"],
      buttonVariant: "street" as const,
      badgeText: "🔥 No Refunds",
      gradient: "from-neon-orange via-yellow-400 to-red-400",
      icon: <DollarSign className="w-6 h-6" />,
      bgEffect: ""
    }
  };

  const currentTheme = themes[theme];

  return (
    <Card className={`w-full max-w-md mx-auto bg-surface-gradient border-hotspot-border ${currentTheme.bgEffect} relative overflow-hidden`}>
      <div className="absolute inset-0 bg-gradient-to-br opacity-10" style={{ background: `linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))` }} />
      
      <CardHeader className="text-center relative z-10">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 rounded-full bg-primary/20 border-2 border-primary/30">
            <Wifi className="w-8 h-8 text-primary animate-pulse" />
          </div>
        </div>
        
        <CardTitle className="text-lg font-bold text-foreground mb-2">
          {currentTheme.title}
        </CardTitle>
        
        <p className="text-muted-foreground text-sm">
          {currentTheme.subtitle}
        </p>
        
        <Badge variant="secondary" className="mx-auto mt-2 animate-float">
          {currentTheme.badgeText}
        </Badge>
      </CardHeader>

      <CardContent className="space-y-6 relative z-10">
        {/* Pricing */}
        <div className="text-center p-4 bg-hotspot-surface rounded-lg border border-hotspot-border">
          <div className="flex items-center justify-center mb-2">
            {currentTheme.icon}
          </div>
          <p className="font-bold text-primary text-lg">
            {currentTheme.pricing}
          </p>
        </div>

        {/* Features */}
        <div className="space-y-2">
          {currentTheme.features.map((feature, index) => (
            <div key={index} className="flex items-center text-sm text-muted-foreground">
              <span className="w-2 h-2 bg-primary rounded-full mr-3 animate-pulse" />
              {feature}
            </div>
          ))}
        </div>

        <Separator className="bg-hotspot-border" />

        {/* Voucher Input */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">Enter Voucher Code:</label>
          <div className="flex gap-2">
            <Input 
              placeholder="VOUCHER123"
              className="bg-input border-hotspot-border text-foreground placeholder:text-muted-foreground"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  onVoucherSubmit((e.target as HTMLInputElement).value);
                }
              }}
            />
            <Button 
              variant={currentTheme.buttonVariant}
              onClick={() => onVoucherSubmit('VOUCHER123')}
            >
              Connect
            </Button>
          </div>
        </div>

        <Separator className="bg-hotspot-border" />

        {/* Payment Options */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground">Quick Payment:</h3>
          
          <div className="grid grid-cols-1 gap-3">
            <Button 
              variant={currentTheme.buttonVariant}
              className="w-full"
              onClick={() => onConnect('qr')}
            >
              <QrCode className="w-4 h-4 mr-2" />
              Scan QR to Pay
            </Button>
            
            <Button 
              variant="outline"
              className="w-full"
              onClick={() => onConnect('cashapp')}
            >
              <DollarSign className="w-4 h-4 mr-2" />
              CashApp Payment
            </Button>
          </div>
        </div>

        {/* Timer */}
        <div className="flex items-center justify-center text-xs text-muted-foreground bg-hotspot-surface p-2 rounded border border-hotspot-border">
          <Clock className="w-4 h-4 mr-2" />
          Session expires in 60 minutes
        </div>
      </CardContent>
    </Card>
  );
};

// Crown icon component since it's not in lucide-react
const Crown = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 6L9 9L2 7L3 19H21L22 7L15 9L12 6Z" />
  </svg>
);