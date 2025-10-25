import React, { useState } from 'react';
import { ArrowLeft, Trophy, TrendingUp, TrendingDown, Medal, Crown } from 'lucide-react';
import { GameMode } from '../App';
import { mockLeaderboard } from '../data/mockData';

interface LeaderboardProps {
  userStats: any;
  onModeChange: (mode: GameMode) => void;
}

type Period = 'weekly' | 'monthly' | 'alltime';

const Leaderboard: React.FC<LeaderboardProps> = ({ userStats, onModeChange }) => {
  const [selectedPeriod, setSelectedPeriod] = useState<Period>('weekly');
  const [selectedCollection, setSelectedCollection] = useState('all');

  const collections = [
    { id: 'all', name: 'All Collections' },
    { id: 'pudgy', name: 'Pudgy Penguins' },
    { id: 'bayc', name: 'Bored Ape Yacht Club' },
    { id: 'punks', name: 'CryptoPunks' },
    { id: 'azuki', name: 'Azuki' },
    { id: 'doodles', name: 'Doodles' },
  ];

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-amber-600" />;
    return <span className="text-textMuted font-semibold">#{rank}</span>;
  };

  const getChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="w-4 h-4 text-success" />;
    if (change < 0) return <TrendingDown className="w-4 h-4 text-danger" />;
    return <div className="w-4 h-4" />; // No change
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={() => onModeChange('home')}
          className="p-2 hover:bg-surfaceHover rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Trophy className="w-6 h-6 text-warning" />
          Leaderboards
        </h1>
      </div>

      {/* User Stats Card */}
      <div className="bg-surface rounded-lg p-6 border border-border mb-6 glow-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Your Stats</h3>
          <div className="text-2xl font-bold text-accent">#{userStats.currentRank}</div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-success">{userStats.totalWins}</div>
            <div className="text-sm text-textMuted">Wins</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{userStats.totalEarnings.toFixed(3)}</div>
            <div className="text-sm text-textMuted">ETH Earned</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{userStats.winStreak}</div>
            <div className="text-sm text-textMuted">Win Streak</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">
              {((userStats.totalWins / (userStats.totalWins + userStats.totalLosses)) * 100).toFixed(0)}%
            </div>
            <div className="text-sm text-textMuted">Win Rate</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <label className="block text-sm font-medium mb-2">Time Period</label>
          <div className="flex rounded-lg border border-border overflow-hidden">
            {(['weekly', 'monthly', 'alltime'] as Period[]).map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`flex-1 py-2 px-4 text-sm font-medium transition-colors ${
                  selectedPeriod === period
                    ? 'bg-accent text-black'
                    : 'bg-surface hover:bg-surfaceHover'
                }`}
              >
                {period === 'alltime' ? 'All Time' : period.charAt(0).toUpperCase() + period.slice(1)}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex-1">
          <label className="block text-sm font-medium mb-2">Collection</label>
          <select
            value={selectedCollection}
            onChange={(e) => setSelectedCollection(e.target.value)}
            className="w-full py-2 px-4 bg-surface border border-border rounded-lg focus:border-accent focus:outline-none"
          >
            {collections.map((collection) => (
              <option key={collection.id} value={collection.id}>
                {collection.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="bg-surface rounded-lg border border-border overflow-hidden">
        <div className="p-4 border-b border-border">
          <h3 className="text-lg font-semibold">
            {selectedPeriod.charAt(0).toUpperCase() + selectedPeriod.slice(1)} Rankings
          </h3>
          <p className="text-sm text-textMuted">
            {selectedCollection === 'all' ? 'All Collections' : collections.find(c => c.id === selectedCollection)?.name}
          </p>
        </div>

        <div className="divide-y divide-border">
          {mockLeaderboard.map((player, index) => (
            <div key={player.fid} className="p-4 hover:bg-surfaceHover transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 flex items-center justify-center">
                    {getRankIcon(player.rank)}
                  </div>
                  
                  <img 
                    src={player.pfpUrl} 
                    alt={player.username}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  
                  <div>
                    <div className="font-semibold flex items-center gap-2">
                      {player.username}
                      {getChangeIcon(player.change)}
                      {player.change !== 0 && (
                        <span className={`text-xs ${player.change > 0 ? 'text-success' : 'text-danger'}`}>
                          {Math.abs(player.change)}
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-textMuted">
                      {player.wins} wins • {(player.winRate * 100).toFixed(0)}% win rate
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-lg font-bold text-accent">
                    {player.earnings.toFixed(3)} ETH
                  </div>
                  <div className="text-sm text-textMuted">
                    {player.wins} battles
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Reset Info */}
      {selectedPeriod === 'weekly' && (
        <div className="mt-6 bg-primary/10 border border-primary rounded-lg p-4">
          <div className="flex items-center gap-2 text-primary mb-2">
            <Trophy className="w-5 h-5" />
            <span className="font-semibold">Weekly Reset</span>
          </div>
          <p className="text-sm text-textMuted">
            Leaderboards reset every Sunday at 11:59 PM UTC. Top 10 players win exclusive rewards!
          </p>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;