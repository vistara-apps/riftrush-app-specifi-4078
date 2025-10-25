import React, { useState, useEffect } from 'react';
import { ArrowLeft, Zap, Timer, Target, Check } from 'lucide-react';
import { GameMode } from '../App';
import { NFT } from '../types';
import NFTAvatar from './NFTAvatar';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useAccount } from 'wagmi';

interface QuickDuelProps {
  userNFTs: NFT[];
  userStats: any;
  setUserStats: (stats: any) => void;
  onModeChange: (mode: GameMode) => void;
}

type DuelState = 'select-nft' | 'select-stake' | 'matchmaking' | 'countdown' | 'game' | 'results';

const QuickDuel: React.FC<QuickDuelProps> = ({ userNFTs, userStats, setUserStats, onModeChange }) => {
  const [duelState, setDuelState] = useState<DuelState>('select-nft');
  const [selectedNFT, setSelectedNFT] = useState<NFT | null>(null);
  const [stakeAmount, setStakeAmount] = useState(0.001);
  const [gameProgress, setGameProgress] = useState(0);
  const [countdown, setCountdown] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [targets, setTargets] = useState<Array<{id: number, x: number, y: number, hit: boolean}>>([]);
  const [score, setScore] = useState(0);
  const [opponentScore, setOpponentScore] = useState(0);
  const [gameResult, setGameResult] = useState<'win' | 'lose' | null>(null);
  const [paid, setPaid] = useState(false);
  
  const { createSession } = usePaymentContext();
  const { isConnected } = useAccount();

  useEffect(() => {
    if (duelState === 'countdown' && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (duelState === 'countdown' && countdown === 0) {
      setDuelState('game');
      setGameStarted(true);
      generateTargets();
    }
  }, [duelState, countdown]);

  useEffect(() => {
    if (duelState === 'game' && gameStarted) {
      const gameTimer = setTimeout(() => {
        setGameStarted(false);
        determineWinner();
      }, 30000); // 30 second game

      return () => clearTimeout(gameTimer);
    }
  }, [gameStarted]);

  const generateTargets = () => {
    const newTargets = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 80 + 10, // 10-90% of container width
      y: Math.random() * 80 + 10, // 10-90% of container height
      hit: false
    }));
    setTargets(newTargets);
  };

  const hitTarget = (targetId: number) => {
    setTargets(prev => prev.map(target => 
      target.id === targetId ? { ...target, hit: true } : target
    ));
    setScore(prev => prev + 1);
    
    // Simulate opponent progress
    if (Math.random() > 0.3) {
      setOpponentScore(prev => prev + 1);
    }
  };

  const determineWinner = () => {
    const won = score > opponentScore;
    setGameResult(won ? 'win' : 'lose');
    setDuelState('results');
    
    if (won) {
      setUserStats(prev => ({
        ...prev,
        totalWins: prev.totalWins + 1,
        winStreak: prev.winStreak + 1,
        totalEarnings: prev.totalEarnings + (stakeAmount * 1.9) // 5% house fee
      }));
    } else {
      setUserStats(prev => ({
        ...prev,
        totalLosses: prev.totalLosses + 1,
        winStreak: 0
      }));
    }
  };

  const handleStakeConfirm = async () => {
    if (!isConnected) {
      alert('Please connect your wallet to continue');
      return;
    }

    try {
      const success = await createSession(`$${stakeAmount.toFixed(3)}`);
      if (success) {
        setPaid(true);
        setDuelState('matchmaking');
        // Simulate matchmaking delay
        setTimeout(() => {
          setCountdown(5);
          setDuelState('countdown');
        }, 2000);
      }
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  if (duelState === 'select-nft') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => onModeChange('home')}
            className="p-2 hover:bg-surfaceHover rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold">QuickDuel Arena</h1>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Select Your NFT</h2>
          {userNFTs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-textMuted mb-4">No NFTs found. Connect your wallet to load your collection.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {userNFTs.map((nft) => (
                <div
                  key={nft.id}
                  onClick={() => setSelectedNFT(nft)}
                  className="bg-surface rounded-lg p-4 border border-border hover:border-accent/50 cursor-pointer transition-all duration-base group"
                >
                  <NFTAvatar nft={nft} size="medium" showRarity selected={selectedNFT?.id === nft.id} />
                  <div className="mt-3">
                    <div className="font-semibold text-sm truncate">{nft.name}</div>
                    <div className="text-xs text-textMuted">{nft.collectionName}</div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs text-primary">Rarity: {nft.rarityScore}</span>
                      <span className="text-xs text-accent">{nft.floorPrice}Ξ</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {selectedNFT && (
          <div className="fixed bottom-24 left-4 right-4 bg-surface border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <NFTAvatar nft={selectedNFT} size="small" />
                <div>
                  <div className="font-semibold">{selectedNFT.name}</div>
                  <div className="text-sm text-textMuted">Ready for battle</div>
                </div>
              </div>
              <button
                onClick={() => setDuelState('select-stake')}
                className="px-6 py-2 gradient-bg text-white rounded-lg font-semibold"
              >
                Continue
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (duelState === 'select-stake') {
    return (
      <div className="max-w-md mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => setDuelState('select-nft')}
            className="p-2 hover:bg-surfaceHover rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold">Set Your Stake</h1>
        </div>

        <div className="bg-surface rounded-lg p-6 border border-border mb-6">
          <div className="text-center mb-6">
            <NFTAvatar nft={selectedNFT!} size="large" />
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Entry Fee</label>
              <div className="space-y-2">
                {[0.001, 0.005, 0.01, 0.025, 0.05].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setStakeAmount(amount)}
                    className={`w-full p-3 rounded-lg border transition-all duration-base ${
                      stakeAmount === amount
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-border hover:border-accent/50'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{amount} ETH</span>
                      <span className="text-sm text-textMuted">
                        Win: {(amount * 1.9).toFixed(3)} ETH
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Your Stake:</span>
                <span>{stakeAmount} ETH</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span>Potential Winnings:</span>
                <span className="text-success">{(stakeAmount * 1.9).toFixed(3)} ETH</span>
              </div>
              <div className="flex justify-between text-xs text-textMuted">
                <span>House Fee (5%):</span>
                <span>{(stakeAmount * 0.1).toFixed(4)} ETH</span>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handleStakeConfirm}
          className="w-full py-4 gradient-bg text-white font-semibold rounded-lg shadow-glow hover:shadow-cardHover transition-all duration-base"
        >
          Confirm & Pay {stakeAmount} ETH
        </button>
      </div>
    );
  }

  if (duelState === 'matchmaking') {
    return (
      <div className="max-w-md mx-auto text-center">
        <div className="py-12">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full border-4 border-accent border-t-transparent animate-spin"></div>
          <h2 className="text-xl font-semibold mb-2">Finding Opponent...</h2>
          <p className="text-textMuted mb-4">Matching you with a player of similar skill</p>
          <div className="flex items-center justify-center gap-2 text-sm text-accent">
            <Zap className="w-4 h-4" />
            {stakeAmount} ETH Battle
          </div>
        </div>
      </div>
    );
  }

  if (duelState === 'countdown') {
    return (
      <div className="max-w-md mx-auto text-center">
        <div className="py-12">
          <div className="text-8xl font-black text-accent mb-4 animate-battle-pulse">
            {countdown || 'GO!'}
          </div>
          <h2 className="text-xl font-semibold mb-2">Battle Starting</h2>
          <p className="text-textMuted">Get ready to tap targets as fast as you can!</p>
        </div>
      </div>
    );
  }

  if (duelState === 'game') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-surface rounded-lg p-4 mb-4 border border-border">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <NFTAvatar nft={selectedNFT!} size="small" />
              <div>
                <div className="font-semibold">You</div>
                <div className="text-2xl font-bold text-accent">{score}</div>
              </div>
            </div>
            <div className="text-center">
              <Timer className="w-6 h-6 mx-auto mb-1 text-warning" />
              <div className="text-lg font-semibold">30s</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="font-semibold">Opponent</div>
                <div className="text-2xl font-bold text-danger">{opponentScore}</div>
              </div>
              <div className="w-12 h-12 bg-danger rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">?</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative bg-bg rounded-lg p-8 border border-border" style={{ height: '400px' }}>
          {targets.map((target) => (
            !target.hit && (
              <button
                key={target.id}
                onClick={() => hitTarget(target.id)}
                className="absolute w-12 h-12 bg-accent rounded-full flex items-center justify-center text-black font-bold hover:scale-110 transition-transform duration-instant"
                style={{ left: `${target.x}%`, top: `${target.y}%` }}
              >
                <Target className="w-6 h-6" />
              </button>
            )
          ))}
          
          {targets.filter(t => t.hit).map((target) => (
            <div
              key={`hit-${target.id}`}
              className="absolute w-12 h-12 bg-success rounded-full flex items-center justify-center animate-ping"
              style={{ left: `${target.x}%`, top: `${target.y}%` }}
            >
              <Check className="w-6 h-6 text-white" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (duelState === 'results') {
    return (
      <div className="max-w-md mx-auto text-center">
        <div className="py-12">
          <div className={`text-6xl mb-4 ${gameResult === 'win' ? 'text-success' : 'text-danger'}`}>
            {gameResult === 'win' ? '🏆' : '💔'}
          </div>
          <h2 className={`text-2xl font-bold mb-2 ${gameResult === 'win' ? 'text-success' : 'text-danger'}`}>
            {gameResult === 'win' ? 'Victory!' : 'Defeat'}
          </h2>
          <p className="text-textMuted mb-6">
            Final Score: {score} vs {opponentScore}
          </p>

          {gameResult === 'win' && (
            <div className="bg-success/10 border border-success rounded-lg p-4 mb-6">
              <div className="text-success font-semibold">
                +{(stakeAmount * 1.9).toFixed(3)} ETH
              </div>
              <div className="text-sm text-textMuted">Added to your wallet</div>
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={() => {
                setDuelState('select-nft');
                setScore(0);
                setOpponentScore(0);
                setGameResult(null);
                setPaid(false);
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

  return null;
};

export default QuickDuel;