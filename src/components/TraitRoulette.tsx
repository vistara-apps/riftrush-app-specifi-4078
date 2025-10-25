import React, { useState, useEffect } from 'react';
import { ArrowLeft, Target, Timer, TrendingUp, Users } from 'lucide-react';
import { GameMode } from '../App';
import { NFT, PredictionPool } from '../types';
import NFTAvatar from './NFTAvatar';
import { mockPredictionPools } from '../data/mockData';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useAccount } from 'wagmi';

interface TraitRouletteProps {
  userNFTs: NFT[];
  userStats: any;
  setUserStats: (stats: any) => void;
  onModeChange: (mode: GameMode) => void;
}

const TraitRoulette: React.FC<TraitRouletteProps> = ({ userNFTs, userStats, setUserStats, onModeChange }) => {
  const [pools, setPools] = useState<PredictionPool[]>(mockPredictionPools);
  const [selectedPool, setSelectedPool] = useState<PredictionPool | null>(null);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [stakeAmount, setStakeAmount] = useState(0.001);
  const [showResults, setShowResults] = useState(false);
  const [winningNFT, setWinningNFT] = useState<NFT | null>(null);
  
  const { createSession } = usePaymentContext();
  const { isConnected } = useAccount();

  useEffect(() => {
    const interval = setInterval(() => {
      setPools(prevPools => 
        prevPools.map(pool => ({
          ...pool,
          timeLeft: Math.max(0, pool.timeLeft - 1)
        }))
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleJoinPool = async (pool: PredictionPool, nftId: string) => {
    if (!isConnected) {
      alert('Please connect your wallet to continue');
      return;
    }

    try {
      const success = await createSession(`$${stakeAmount.toFixed(3)}`);
      if (success) {
        setSelectedPool(pool);
        setPrediction(nftId);
        
        // Simulate pool resolution after timeLeft
        setTimeout(() => {
          const winner = Math.random() > 0.5 ? pool.nft1 : pool.nft2;
          setWinningNFT(winner);
          setShowResults(true);
          
          if (winner.id === nftId) {
            const winnings = stakeAmount * 1.8; // Example 80% payout
            setUserStats(prev => ({
              ...prev,
              totalWins: prev.totalWins + 1,
              totalEarnings: prev.totalEarnings + winnings
            }));
          }
        }, pool.timeLeft * 1000);
      }
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const getMatchupDescription = (pool: PredictionPool) => {
    switch (pool.matchupType) {
      case 'rarity':
        return `Rarity Score: ${pool.nft1.rarityScore} vs ${pool.nft2.rarityScore}`;
      case 'floor':
        return `Floor Price: ${pool.nft1.floorPrice}Ξ vs ${pool.nft2.floorPrice}Ξ`;
      case 'community':
        return 'Community Vote Winner';
      default:
        return '';
    }
  };

  if (showResults && winningNFT) {
    const won = winningNFT.id === prediction;
    
    return (
      <div className="max-w-md mx-auto text-center">
        <div className="py-12">
          <div className={`text-6xl mb-4 ${won ? 'text-success' : 'text-danger'}`}>
            {won ? '🎉' : '😔'}
          </div>
          <h2 className={`text-2xl font-bold mb-2 ${won ? 'text-success' : 'text-danger'}`}>
            {won ? 'You Won!' : 'Better Luck Next Time'}
          </h2>
          
          <div className="bg-surface rounded-lg p-4 mb-6 border border-border">
            <div className="flex items-center justify-center gap-4 mb-4">
              <NFTAvatar nft={winningNFT} size="medium" />
            </div>
            <div className="font-semibold">{winningNFT.name}</div>
            <div className="text-textMuted text-sm">{winningNFT.collectionName}</div>
          </div>

          {won && (
            <div className="bg-success/10 border border-success rounded-lg p-4 mb-6">
              <div className="text-success font-semibold">
                +{(stakeAmount * 1.8).toFixed(3)} ETH
              </div>
              <div className="text-sm text-textMuted">Added to your wallet</div>
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={() => {
                setShowResults(false);
                setSelectedPool(null);
                setPrediction(null);
                setWinningNFT(null);
              }}
              className="w-full py-3 gradient-bg text-white rounded-lg font-semibold"
            >
              Play Again
            </button>
            <button
              onClick={() => onModeChange('home')}
              className="w-full py-3 border border-border text-textMuted rounded-lg hover:border-accent hover:text-accent transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (selectedPool && prediction) {
    return (
      <div className="max-w-md mx-auto">
        <div className="text-center py-8">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
          <h2 className="text-xl font-semibold mb-2">Pool Resolving...</h2>
          <p className="text-textMuted mb-4">
            {selectedPool.timeLeft}s remaining
          </p>
          
          <div className="bg-surface rounded-lg p-4 border border-border">
            <div className="flex items-center justify-center gap-4">
              <NFTAvatar 
                nft={selectedPool.nft1} 
                size="medium" 
                selected={prediction === selectedPool.nft1.id}
              />
              <div className="text-2xl">VS</div>
              <NFTAvatar 
                nft={selectedPool.nft2} 
                size="medium" 
                selected={prediction === selectedPool.nft2.id}
              />
            </div>
            <div className="mt-4 text-sm text-textMuted">
              Your prediction: {prediction === selectedPool.nft1.id ? selectedPool.nft1.name : selectedPool.nft2.name}
            </div>
            <div className="text-accent font-semibold">
              Stake: {stakeAmount} ETH
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={() => onModeChange('home')}
          className="p-2 hover:bg-surfaceHover rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold">Trait Roulette</h1>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-primary" />
          Live Prediction Pools
        </h2>
        
        <div className="space-y-4">
          {pools.map((pool) => (
            <div key={pool.poolId} className="bg-surface rounded-lg p-6 border border-border">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    pool.matchupType === 'rarity' ? 'bg-primary/20 text-primary' :
                    pool.matchupType === 'floor' ? 'bg-accent/20 text-accent' :
                    'bg-warning/20 text-warning'
                  }`}>
                    {pool.matchupType.toUpperCase()}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-textMuted">
                    <Timer className="w-4 h-4" />
                    {pool.timeLeft}s left
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-accent font-semibold">{pool.totalPot.toFixed(3)} ETH</div>
                  <div className="text-xs text-textMuted flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {Math.floor(Math.random() * 12) + 3} players
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-8 mb-6">
                <div 
                  onClick={() => handleJoinPool(pool, pool.nft1.id)}
                  className="flex-1 cursor-pointer group"
                >
                  <div className="text-center p-4 rounded-lg border border-border hover:border-accent/50 transition-all duration-base group-hover:shadow-glow">
                    <NFTAvatar nft={pool.nft1} size="medium" showRarity />
                    <div className="mt-3">
                      <div className="font-semibold text-sm">{pool.nft1.name}</div>
                      <div className="text-xs text-textMuted">{pool.nft1.collectionName}</div>
                      {pool.matchupType === 'rarity' && (
                        <div className="text-primary font-semibold text-sm mt-1">
                          Rarity: {pool.nft1.rarityScore}
                        </div>
                      )}
                      {pool.matchupType === 'floor' && (
                        <div className="text-accent font-semibold text-sm mt-1">
                          Floor: {pool.nft1.floorPrice}Ξ
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-2xl font-bold text-textMuted">VS</div>

                <div 
                  onClick={() => handleJoinPool(pool, pool.nft2.id)}
                  className="flex-1 cursor-pointer group"
                >
                  <div className="text-center p-4 rounded-lg border border-border hover:border-accent/50 transition-all duration-base group-hover:shadow-glow">
                    <NFTAvatar nft={pool.nft2} size="medium" showRarity />
                    <div className="mt-3">
                      <div className="font-semibold text-sm">{pool.nft2.name}</div>
                      <div className="text-xs text-textMuted">{pool.nft2.collectionName}</div>
                      {pool.matchupType === 'rarity' && (
                        <div className="text-primary font-semibold text-sm mt-1">
                          Rarity: {pool.nft2.rarityScore}
                        </div>
                      )}
                      {pool.matchupType === 'floor' && (
                        <div className="text-accent font-semibold text-sm mt-1">
                          Floor: {pool.nft2.floorPrice}Ξ
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="text-sm text-textMuted mb-3">
                  {getMatchupDescription(pool)}
                </div>
                <div className="flex items-center justify-center gap-4">
                  <div className="flex items-center gap-2">
                    <label className="text-sm">Stake:</label>
                    <select 
                      value={stakeAmount}
                      onChange={(e) => setStakeAmount(Number(e.target.value))}
                      className="bg-bg border border-border rounded px-2 py-1 text-sm"
                    >
                      <option value={0.001}>0.001 ETH</option>
                      <option value={0.005}>0.005 ETH</option>
                      <option value={0.01}>0.01 ETH</option>
                      <option value={0.025}>0.025 ETH</option>
                    </select>
                  </div>
                  <div className="text-xs text-success">
                    Potential win: {(stakeAmount * 1.8).toFixed(3)} ETH
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {pools.length === 0 && (
        <div className="text-center py-12">
          <Target className="w-16 h-16 mx-auto text-textMuted mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Active Pools</h3>
          <p className="text-textMuted">New prediction pools will appear here shortly.</p>
        </div>
      )}
    </div>
  );
};

export default TraitRoulette;