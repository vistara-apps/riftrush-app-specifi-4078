import React from 'react';
import { Home, Zap, Target, Trophy, User } from 'lucide-react';
import { GameMode } from '../App';

interface BottomNavProps {
  currentMode: GameMode;
  onModeChange: (mode: GameMode) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentMode, onModeChange }) => {
  const navItems = [
    { id: 'home' as GameMode, icon: Home, label: 'Home' },
    { id: 'quickduel' as GameMode, icon: Zap, label: 'Quick Duel' },
    { id: 'traitroulette' as GameMode, icon: Target, label: 'Roulette' },
    { id: 'leaderboard' as GameMode, icon: Trophy, label: 'Leaders' },
    { id: 'profile' as GameMode, icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface/95 backdrop-blur-lg border-t border-border safe-area-pb z-50">
      <div className="flex items-center justify-around px-2 py-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentMode === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onModeChange(item.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all duration-fast ${
                isActive
                  ? 'text-accent bg-accent/10'
                  : 'text-textMuted hover:text-text hover:bg-surfaceHover'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-accent' : ''}`} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;