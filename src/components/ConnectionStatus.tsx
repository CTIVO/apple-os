import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Wifi, WifiOff, Clock, Download, Upload, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ConnectionStatusProps {
  isConnected: boolean;
  connectionMethod: string;
  onDisconnect: () => void;
}

export const ConnectionStatus = ({ isConnected, connectionMethod, onDisconnect }: ConnectionStatusProps) => {
  const [timeRemaining, setTimeRemaining] = useState(3600); // 1 hour in seconds
  const [downloadSpeed, setDownloadSpeed] = useState(0);
  const [uploadSpeed, setUploadSpeed] = useState(0);
  const [activeUsers, setActiveUsers] = useState(12);
  const { toast } = useToast();

  useEffect(() => {
    if (!isConnected) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          toast({
            title: "⏰ Session Expired",
            description: "Your Wi-Fi session has ended. Please purchase more time.",
            variant: "destructive"
          });
          onDisconnect();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Simulate speed fluctuations
    const speedTimer = setInterval(() => {
      setDownloadSpeed(Math.floor(Math.random() * 30) + 50); // 50-80 Mbps
      setUploadSpeed(Math.floor(Math.random() * 15) + 10); // 10-25 Mbps
      setActiveUsers(Math.floor(Math.random() * 8) + 8); // 8-16 users
    }, 2000);

    return () => {
      clearInterval(timer);
      clearInterval(speedTimer);
    };
  }, [isConnected, toast, onDisconnect]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isConnected) return null;

  const progressPercentage = (timeRemaining / 3600) * 100;

  return (
    <Card className="w-full max-w-md mx-auto bg-surface-gradient border-hotspot-border animate-float">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center mb-2">
          <div className="p-3 rounded-full bg-neon-green/20 border-2 border-neon-green/30">
            <Wifi className="w-6 h-6 text-neon-green animate-pulse" />
          </div>
        </div>
        <CardTitle className="text-lg font-bold text-foreground">
          🌐 Connected!
        </CardTitle>
        <Badge variant="secondary" className="mx-auto bg-neon-green/20 text-neon-green">
          {connectionMethod === 'qr' ? 'QR Payment' : 
           connectionMethod === 'voucher' ? 'Voucher Code' : 
           'CashApp Payment'}
        </Badge>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Time Remaining */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground flex items-center">
              <Clock className="w-4 h-4 mr-2 text-primary" />
              Time Remaining
            </span>
            <span className="text-lg font-bold text-primary">
              {formatTime(timeRemaining)}
            </span>
          </div>
          <Progress 
            value={progressPercentage} 
            className="h-2 bg-hotspot-surface"
          />
        </div>

        {/* Speed Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-hotspot-surface rounded-lg border border-hotspot-border">
            <Download className="w-4 h-4 mx-auto mb-1 text-neon-cyan" />
            <div className="text-lg font-bold text-neon-cyan">{downloadSpeed}</div>
            <div className="text-xs text-muted-foreground">Mbps Down</div>
          </div>
          <div className="text-center p-3 bg-hotspot-surface rounded-lg border border-hotspot-border">
            <Upload className="w-4 h-4 mx-auto mb-1 text-neon-orange" />
            <div className="text-lg font-bold text-neon-orange">{uploadSpeed}</div>
            <div className="text-xs text-muted-foreground">Mbps Up</div>
          </div>
        </div>

        {/* Active Users */}
        <div className="flex items-center justify-between text-sm text-muted-foreground bg-hotspot-surface p-2 rounded border border-hotspot-border">
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-2" />
            Active Users
          </div>
          <span className="font-medium text-foreground">{activeUsers}/20</span>
        </div>

        {/* Disconnect Button */}
        <Button 
          variant="destructive" 
          className="w-full"
          onClick={onDisconnect}
        >
          <WifiOff className="w-4 h-4 mr-2" />
          Disconnect
        </Button>

        {/* Add Time Button */}
        <Button 
          variant="outline" 
          className="w-full"
          onClick={() => toast({
            title: "💰 Add More Time",
            description: "Redirecting to payment options...",
          })}
        >
          💰 Add More Time
        </Button>
      </CardContent>
    </Card>
  );
};