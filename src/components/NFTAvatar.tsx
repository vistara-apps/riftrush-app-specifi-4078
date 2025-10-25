import React from 'react';
import { NFT } from '../types';

interface NFTAvatarProps {
  nft: NFT;
  size: 'small' | 'medium' | 'large';
  showRarity?: boolean;
  showFloor?: boolean;
  onClick?: () => void;
  selected?: boolean;
}

const NFTAvatar: React.FC<NFTAvatarProps> = ({ 
  nft, 
  size, 
  showRarity = false, 
  showFloor = false,
  onClick,
  selected = false
}) => {
  const sizeClasses = {
    small: 'w-12 h-12',
    medium: 'w-24 h-24',
    large: 'w-32 h-32'
  };

  const borderClasses = selected 
    ? 'border-2 border-accent shadow-glow' 
    : 'border border-border hover:border-accent/50';

  return (
    <div 
      className={`relative ${sizeClasses[size]} ${onClick ? 'cursor-pointer' : ''} transition-all duration-base`}
      onClick={onClick}
    >
      <div className={`w-full h-full rounded-lg overflow-hidden ${borderClasses} bg-surface`}>
        <img 
          src={nft.imageUrl} 
          alt={nft.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      
      {showRarity && (
        <div className="absolute -top-2 -right-2 bg-primary text-white text-xs px-2 py-1 rounded-full font-semibold">
          {nft.rarityScore}
        </div>
      )}
      
      {showFloor && (
        <div className="absolute -bottom-2 -right-2 bg-accent text-black text-xs px-2 py-1 rounded-full font-semibold">
          {nft.floorPrice}Ξ
        </div>
      )}
      
      {size === 'large' && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 rounded-b-lg">
          <div className="text-white text-sm font-semibold truncate">{nft.name}</div>
          <div className="text-gray-300 text-xs">{nft.collectionName}</div>
        </div>
      )}
    </div>
  );
};

export default NFTAvatar;