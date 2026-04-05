'use client';

import { Heart, MessageCircle, Bookmark, Share2, BarChart2 } from 'lucide-react';
import { motion } from 'motion/react';

interface InteractionLayerProps {
  isLiked: boolean;
  setIsLiked: (val: boolean) => void;
  isSaved: boolean;
  setIsSaved: (val: boolean) => void;
  volume: string;
}

export default function InteractionLayer({ isLiked, setIsLiked, isSaved, setIsSaved, volume }: InteractionLayerProps) {
  return (
    <>
      <button 
        onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
        className="flex flex-col items-center gap-1 group"
      >
        <motion.div 
          whileTap={{ scale: 0.8 }}
          className={`p-3 rounded-full backdrop-blur-md border transition-colors ${isLiked ? 'bg-red-500/20 border-red-500/50' : 'bg-black/20 border-white/10 group-hover:bg-white/10'}`}
        >
          <Heart className={`w-6 h-6 ${isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`} strokeWidth={1.5} />
        </motion.div>
        <span className="text-xs font-medium text-white/80 drop-shadow-md">12.4K</span>
      </button>

      <button 
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col items-center gap-1 group"
      >
        <motion.div 
          whileTap={{ scale: 0.8 }}
          className="p-3 rounded-full bg-black/20 backdrop-blur-md border border-white/10 group-hover:bg-white/10 transition-colors"
        >
          <MessageCircle className="w-6 h-6 text-white" strokeWidth={1.5} />
        </motion.div>
        <span className="text-xs font-medium text-white/80 drop-shadow-md">342</span>
      </button>

      <button 
        onClick={(e) => { e.stopPropagation(); setIsSaved(!isSaved); }}
        className="flex flex-col items-center gap-1 group"
      >
        <motion.div 
          whileTap={{ scale: 0.8 }}
          className={`p-3 rounded-full backdrop-blur-md border transition-colors ${isSaved ? 'bg-theme-primary/20 border-theme-primary/50' : 'bg-black/20 border-white/10 group-hover:bg-white/10'}`}
        >
          <Bookmark className={`w-6 h-6 ${isSaved ? 'fill-theme-primary text-theme-primary' : 'text-white'}`} strokeWidth={1.5} />
        </motion.div>
        <span className="text-xs font-medium text-white/80 drop-shadow-md">Save</span>
      </button>

      <button 
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col items-center gap-1 group"
      >
        <motion.div 
          whileTap={{ scale: 0.8 }}
          className="p-3 rounded-full bg-black/20 backdrop-blur-md border border-white/10 group-hover:bg-white/10 transition-colors"
        >
          <Share2 className="w-6 h-6 text-white" strokeWidth={1.5} />
        </motion.div>
        <span className="text-xs font-medium text-white/80 drop-shadow-md">Share</span>
      </button>

      <div className="flex flex-col items-center gap-1 mt-2">
        <div className="p-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10">
          <BarChart2 className="w-5 h-5 text-theme-accent" strokeWidth={1.5} />
        </div>
        <span className="text-[10px] font-semibold text-theme-accent drop-shadow-md">{volume}</span>
      </div>
    </>
  );
}
