import React from 'react';
import { Zap, Target, Trophy, TrendingUp, Users, Clock } from 'lucide-react';
import { GameMode } from '../App';
import { NFT } from '../types';
import NFTAvatar from './NFTAvatar';
import { mockLeaderboard, mockPredictionPools } from '../data/mockData';

interface HomeProps {
  userNFTs: NFT[];
  userStats: {
    totalWins: number;
    totalLosses: number;
    totalEarnings: number;
    winStreak: number;
    currentRank: number;
  };
  onModeChange: (mode: GameMode) => void;
}

const Home: React.FC<HomeProps> = ({ userNFTs, userStats, onModeChange }) => {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="text-center py-8">
        <h1 className="text-5xl font-black tracking-tight mb-4">
          60-Second <span className="text-transparent bg-clip-text gradient-bg">NFT Battles</span>
        </h1>
        <p className="text-lg text-textMuted mb-8 max-w-2xl mx-auto">
          Stake, duel, dominate. Turn your NFTs into competitive gaming assets with real ETH rewards.
        </p>
        
        <button
          onClick={() => onModeChange('quickduel')}
          className="px-8 py-4 gradient-bg text-white font-semibold rounded-lg shadow-glow hover:shadow-cardHover transition-all duration-base transform hover:scale-105"
        >
          Play Now
        </button>
      </div>

      {/* Quick Stats */}
      {userNFTs.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-surface rounded-lg p-4 border border-border">
            <div className="text-2xl font-bold text-success">{userStats.totalWins}</div>
            <div className="text-sm text-textMuted">Total Wins</div>
          </div>
          <div className="bg-surface rounded-lg p-4 border border-border">
            <div className="text-2xl font-bold text-accent">{userStats.totalEarnings.toFixed(3)} ETH</div>
            <div className="text-sm text-textMuted">Earnings</div>
          </div>
          <div className="bg-surface rounded-lg p-4 border border-border">
            <div className="text-2xl font-bold text-primary">{userStats.winStreak}</div>
            <div className="text-sm text-textMuted">Win Streak</div>
          </div>
          <div className="bg-surface rounded-lg p-4 border border-border">
            <div className="text-2xl font-bold text-warning">#{userStats.currentRank}</div>
            <div className="text-sm text-textMuted">Global Rank</div>
          </div>
        </div>
      )}

      {/* Game Modes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div 
          onClick={() => onModeChange('quickduel')}
          className="bg-surface rounded-lg p-6 border border-border hover:border-accent/50 transition-all duration-base cursor-pointer group hover:shadow-glow"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
              <Zap className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">QuickDuel Arena</h3>
              <p className="text-textMuted text-sm">1v1 skill-based reflex games</p>
            </div>
          </div>
          <p className="text-textMuted mb-4">
            Compete in 30-second reaction challenges. Winner takes the pot.
          </p>
          <div className="flex items-center justify-between">
            <span className="text-accent font-semibold">Entry: 0.001-0.05 ETH</span>
            <span className="text-success text-sm">🔥 Most Popular</span>
          </div>
        </div>

        <div 
          onClick={() => onModeChange('traitroulette')}
          className="bg-surface rounded-lg p-6 border border-border hover:border-primary/50 transition-all duration-base cursor-pointer group hover:shadow-glow"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Trait Roulette</h3>
              <p className="text-textMuted text-sm">Prediction pools on trait matchups</p>
            </div>
          </div>
          <p className="text-textMuted mb-4">
            Bet on which NFT trait wins in randomized matchups.
          </p>
          <div className="flex items-center justify-between">
            <span className="text-primary font-semibold">Entry: 0.001+ ETH</span>
            <span className="text-warning text-sm">⚡ 45s rounds</span>
          </div>
        </div>
      </div>

      {/* Live Battle Feed */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-accent" />
            Live Battle Feed
          </h3>
          <span className="text-sm text-textMuted flex items-center gap-1">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            Live
          </span>
        </div>

        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-bg rounded-lg border border-border">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <NFTAvatar nft={userNFTs[0]} size="small" />
                  <NFTAvatar nft={userNFTs[1]} size="small" />
                </div>
                <div>
                  <div className="font-semibold">QuickDuel Battle</div>
                  <div className="text-sm text-textMuted">cryptoking vs nftqueen</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-accent font-semibold">0.025 ETH</div>
                <div className="text-xs text-textMuted flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {30 - (i * 5)}s left
                </div>
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={() => onModeChange('quickduel')}
          className="w-full mt-4 py-3 border border-accent text-accent rounded-lg hover:bg-accent/10 transition-colors duration-base"
        >
          Join Queue
        </button>
      </div>

      {/* Top Players Preview */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Trophy className="w-5 h-5 text-warning" />
            Top Players
          </h3>
          <button 
            onClick={() => onModeChange('leaderboard')}
            className="text-accent text-sm hover:underline"
          >
            View All
          </button>
        </div>

        <div className="space-y-3">
          {mockLeaderboard.slice(0, 3).map((player, index) => (
            <div key={player.fid} className="flex items-center justify-between p-3 bg-bg rounded-lg border border-border">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                  index === 0 ? 'bg-warning text-black' :
                  index === 1 ? 'bg-gray-400 text-black' :
                  'bg-amber-600 text-black'
                }`}>
                  {index + 1}
                </div>
                <img 
                  src={player.pfpUrl} 
                  alt={player.username}
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div>
                  <div className="font-semibold">{player.username}</div>
                  <div className="text-sm text-textMuted">{player.wins} wins</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-accent font-semibold">{player.earnings.toFixed(3)} ETH</div>
                <div className="text-xs text-success">{(player.winRate * 100).toFixed(0)}% WR</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;