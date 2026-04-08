import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flower, Sparkles } from 'lucide-react';
import { PAINTER_STYLES } from '../constants';
import { PainterStyle } from '../types';
import { cn } from '../lib/utils';

interface JackslotProps {
  onStyleSelect: (style: PainterStyle) => void;
  currentStyle: PainterStyle;
}

export const Jackslot: React.FC<JackslotProps> = ({ onStyleSelect, currentStyle }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [reels, setReels] = useState([0, 0, 0]);

  const spin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    
    let count = 0;
    const interval = setInterval(() => {
      setReels([
        Math.floor(Math.random() * PAINTER_STYLES.length),
        Math.floor(Math.random() * PAINTER_STYLES.length),
        Math.floor(Math.random() * PAINTER_STYLES.length),
      ]);
      count++;
      if (count > 20) {
        clearInterval(interval);
        const finalIndex = Math.floor(Math.random() * PAINTER_STYLES.length);
        setReels([finalIndex, finalIndex, finalIndex]);
        onStyleSelect(PAINTER_STYLES[finalIndex]);
        setIsSpinning(false);
      }
    }, 100);
  };

  return (
    <div className="p-6 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-400" />
          Floral Style Jackpot
        </h3>
        <button
          onClick={spin}
          disabled={isSpinning}
          className={cn(
            "px-4 py-2 rounded-full font-bold transition-all transform active:scale-95",
            isSpinning ? "bg-gray-500 cursor-not-allowed" : "bg-gradient-to-r from-yellow-400 to-orange-500 hover:shadow-lg hover:shadow-yellow-400/50"
          )}
        >
          {isSpinning ? "Spinning..." : "SPIN!"}
        </button>
      </div>

      <div className="flex gap-4 justify-center">
        {reels.map((index, i) => (
          <div key={i} className="w-20 h-24 bg-black/20 rounded-xl border-2 border-white/10 flex items-center justify-center overflow-hidden relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -50, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex flex-col items-center"
              >
                <Flower className="w-10 h-10" style={{ color: PAINTER_STYLES[index].primary }} />
                <span className="text-[10px] uppercase font-bold mt-1 opacity-50">
                  {PAINTER_STYLES[index].name.split(' ')[0]}
                </span>
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/20 via-transparent to-black/20" />
          </div>
        ))}
      </div>
      
      <div className="mt-4 text-center">
        <p className="text-xs opacity-70 italic">
          Current Aesthetic: <span className="font-bold">{currentStyle.name}</span>
        </p>
      </div>
    </div>
  );
};
