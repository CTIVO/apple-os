import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ThemeSelectorProps {
  currentTheme: string;
  onThemeChange: (theme: 'premium' | 'arcade' | 'vip' | 'street') => void;
}

export const ThemeSelector = ({ currentTheme, onThemeChange }: ThemeSelectorProps) => {
  const themes = [
    {
      id: 'premium' as const,
      name: 'Premium Glow',
      description: 'Dark purple animated style',
      emoji: '✨',
      gradient: 'from-primary to-accent'
    },
    {
      id: 'arcade' as const,
      name: 'Retro Arcade',
      description: '8-bit gaming vibe',
      emoji: '🎮',
      gradient: 'from-neon-green to-neon-cyan'
    },
    {
      id: 'vip' as const,
      name: 'VIP Club',
      description: 'Exclusive nightclub feel',
      emoji: '🔑',
      gradient: 'from-accent to-purple-400'
    },
    {
      id: 'street' as const,
      name: 'Street Hustler',
      description: 'Urban entrepreneur style',
      emoji: '📡',
      gradient: 'from-neon-orange to-yellow-400'
    }
  ];

  return (
    <Card className="w-full max-w-4xl mx-auto bg-surface-gradient border-hotspot-border">
      <CardContent className="p-6">
        <h2 className="text-xl font-bold text-center text-foreground mb-6">
          Choose Your Hotspot Style
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {themes.map((theme) => (
            <Button
              key={theme.id}
              variant={currentTheme === theme.id ? 'default' : 'outline'}
              className={`h-auto p-4 flex flex-col items-center space-y-2 transition-all duration-300 ${
                currentTheme === theme.id ? 'neon-glow' : 'hover:bg-hotspot-surface'
              }`}
              onClick={() => onThemeChange(theme.id)}
            >
              <div className={`text-2xl p-2 rounded-full bg-gradient-to-r ${theme.gradient} bg-opacity-20`}>
                {theme.emoji}
              </div>
              <div className="text-center">
                <div className="font-semibold text-sm">{theme.name}</div>
                <div className="text-xs text-muted-foreground">{theme.description}</div>
              </div>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};