export interface NFT {
  id: string;
  contractAddress: string;
  tokenId: string;
  collectionName: string;
  name: string;
  imageUrl: string;
  traits: Record<string, string>;
  rarityScore: number;
  floorPrice: number;
  ownerWalletAddress?: string;
}

export interface User {
  fid: string;
  walletAddress: string;
  username: string;
  pfpUrl: string;
  totalWins: number;
  totalLosses: number;
  totalEarnings: number;
  winStreak: number;
  createdAt: Date;
}

export interface Battle {
  battleId: string;
  gameType: 'quickduel' | 'traitroulette';
  player1Fid: string;
  player2Fid: string;
  player1NftId: string;
  player2NftId: string;
  entryFee: number;
  potSize: number;
  winnerFid?: string;
  status: 'pending' | 'active' | 'completed';
  startedAt: Date;
  completedAt?: Date;
  gameData?: any;
}

export interface Prediction {
  predictionId: string;
  poolId: string;
  userFid: string;
  predictedOutcome: string;
  stakeAmount: number;
  status: 'pending' | 'won' | 'lost';
  createdAt: Date;
}

export interface PredictionPool {
  poolId: string;
  matchupType: 'rarity' | 'floor' | 'community';
  nft1: NFT;
  nft2: NFT;
  totalPot: number;
  winningNftId?: string;
  resolvedAt?: Date;
  status: 'open' | 'closed' | 'resolved';
  timeLeft: number;
}

export interface LeaderboardEntry {
  fid: string;
  username: string;
  pfpUrl: string;
  wins: number;
  earnings: number;
  winRate: number;
  rank: number;
  change: number;
}