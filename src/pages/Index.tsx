import { useState } from 'react';
import { HotspotTheme } from '@/components/HotspotTheme';
import { ThemeSelector } from '@/components/ThemeSelector';
import { ConnectionStatus } from '@/components/ConnectionStatus';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [currentTheme, setCurrentTheme] = useState<'premium' | 'arcade' | 'vip' | 'street'>('premium');
  const [isConnected, setIsConnected] = useState(false);
  const [connectionMethod, setConnectionMethod] = useState('');
  const { toast } = useToast();

  const handleConnect = (method: string) => {
    const messages = {
      qr: "📱 Scan the QR code with your phone's camera to complete payment!",
      cashapp: "💰 CashApp payment initiated. Check your phone for confirmation.",
      voucher: "🎫 Voucher code accepted! Connecting to Wi-Fi..."
    };

    toast({
      title: "🚀 Connecting...",
      description: messages[method as keyof typeof messages] || "Processing connection...",
    });

    // Simulate connection delay
    setTimeout(() => {
      setIsConnected(true);
      setConnectionMethod(method);
      toast({
        title: "✅ Connected Successfully!",
        description: "Enjoy your high-speed internet access.",
      });
    }, 2000);
  };

  const handleVoucherSubmit = (code: string) => {
    if (code.trim()) {
      handleConnect('voucher');
    } else {
      toast({
        title: "❌ Invalid Code",
        description: "Please enter a valid voucher code.",
        variant: "destructive"
      });
    }
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setConnectionMethod('');
    toast({
      title: "🔌 Disconnected",
      description: "You have been disconnected from the Wi-Fi network.",
    });
  };

  return (
    <div className="min-h-screen bg-background p-4 space-y-8">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-hotspot-bg via-background to-hotspot-surface opacity-80" />
        <div className="absolute top-0 left-0 w-full h-full">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-primary/10 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 100 + 50}px`,
                height: `${Math.random() * 100 + 50}px`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${Math.random() * 2 + 3}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-hotspot-gradient bg-clip-text text-transparent mb-4 animate-pulse-glow">
            🔥 HOTSPOT FLAIR 🔥
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Premium Wi-Fi access with style. Choose your vibe and get connected instantly.
          </p>
        </div>

        {/* Theme Selector */}
        {!isConnected && (
          <div className="mb-8">
            <ThemeSelector 
              currentTheme={currentTheme}
              onThemeChange={setCurrentTheme}
            />
          </div>
        )}

        {/* Main Content */}
        <div className="flex justify-center">
          {isConnected ? (
            <ConnectionStatus 
              isConnected={isConnected}
              connectionMethod={connectionMethod}
              onDisconnect={handleDisconnect}
            />
          ) : (
            <HotspotTheme 
              theme={currentTheme}
              onConnect={handleConnect}
              onVoucherSubmit={handleVoucherSubmit}
            />
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-sm text-muted-foreground">
          <p>🛡️ Secure • ⚡ Fast • 💯 Reliable</p>
          <p className="mt-2">
            Need help? Contact: <span className="text-primary">@hotspot_support</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;