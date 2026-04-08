import React from 'react';
import { motion } from 'motion/react';
import { Sprout, Flower, Flower2, Wind } from 'lucide-react';
import { GrowthStage } from '../types';
import { cn } from '../lib/utils';

interface GrowthIndicatorProps {
  stage: GrowthStage;
  label: string;
}

export const GrowthIndicator: React.FC<GrowthIndicatorProps> = ({ stage, label }) => {
  const getIcon = () => {
    switch (stage) {
      case 'seedling': return <Sprout className="w-8 h-8 text-green-500" />;
      case 'rooting': return <Wind className="w-8 h-8 text-blue-400 animate-pulse" />;
      case 'budding': return <Flower className="w-8 h-8 text-pink-400" />;
      case 'blooming': return <Flower2 className="w-8 h-8 text-yellow-400" />;
    }
  };

  const getStatusText = () => {
    switch (stage) {
      case 'seedling': return 'Idle: Seedling...';
      case 'rooting': return 'Researching: Rooting into FDA Databases...';
      case 'budding': return 'Drafting: Budding Content...';
      case 'blooming': return 'Finalizing: Full Bloom!';
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 p-6 bg-white/5 rounded-2xl border border-white/10">
      <motion.div
        key={stage}
        initial={{ scale: 0.5, rotate: -20, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="p-4 bg-white/10 rounded-full shadow-inner"
      >
        {getIcon()}
      </motion.div>
      <div className="text-center">
        <p className="text-sm font-bold uppercase tracking-widest opacity-80">{getStatusText()}</p>
        <p className="text-xs opacity-50 mt-1">{label}</p>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mt-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ 
            width: stage === 'seedling' ? '5%' : 
                   stage === 'rooting' ? '33%' : 
                   stage === 'budding' ? '66%' : '100%' 
          }}
          className="h-full bg-gradient-to-r from-green-400 via-blue-400 to-yellow-400"
        />
      </div>
    </div>
  );
};
