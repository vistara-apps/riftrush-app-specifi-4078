import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import Home from './components/Home';
import QuickDuel from './components/QuickDuel';
import TraitRoulette from './components/TraitRoulette';
import Leaderboard from './components/Leaderboard';
import BottomNav from './components/BottomNav';
import { mockNFTs } from './data/mockData';
import { NFT } from './types';

export type GameMode = 'home' | 'quickduel' | 'traitroulette' | 'leaderboard' | 'profile';

function App() {
  const [currentMode, setCurrentMode] = useState<GameMode>('home');
  const [userNFTs, setUserNFTs] = useState<NFT[]>([]);
  const [userStats, setUserStats] = useState({
    totalWins: 12,
    totalLosses: 8,
    totalEarnings: 0.245,
    winStreak: 3,
    currentRank: 42
  });
  const { isConnected } = useAccount();

  useEffect(() => {
    // Simulate loading user's NFTs when wallet is connected
    if (isConnected) {
      setUserNFTs(mockNFTs.slice(0, 6)); // User owns first 6 NFTs
    }
  }, [isConnected]);

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/90 backdrop-blur-lg border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
              <span className="text-white font-bold text-sm">R</span>
            </div>
            <h1 className="text-xl font-bold">RiftRush</h1>
          </div>
          
          <div className="flex items-center gap-3">
            {isConnected && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-surface rounded-lg border border-border">
                <span className="text-sm text-textMuted">Earnings:</span>
                <span className="text-accent font-semibold">{userStats.totalEarnings.toFixed(3)} ETH</span>
              </div>
            )}
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-6 pb-24">
        {currentMode === 'home' && (
          <Home 
            userNFTs={userNFTs} 
            userStats={userStats}
            onModeChange={setCurrentMode}
          />
        )}
        {currentMode === 'quickduel' && (
          <QuickDuel 
            userNFTs={userNFTs}
            userStats={userStats}
            setUserStats={setUserStats}
            onModeChange={setCurrentMode}
          />
        )}
        {currentMode === 'traitroulette' && (
          <TraitRoulette 
            userNFTs={userNFTs}
            userStats={userStats}
            setUserStats={setUserStats}
            onModeChange={setCurrentMode}
          />
        )}
        {currentMode === 'leaderboard' && (
          <Leaderboard 
            userStats={userStats}
            onModeChange={setCurrentMode}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNav currentMode={currentMode} onModeChange={setCurrentMode} />
    </div>
  );
}

export default App;