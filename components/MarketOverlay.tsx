"use client";

import { useState } from "react";
import { useMarketStore } from "@/store/marketStore";
import { motion, AnimatePresence } from "motion/react";

export default function MarketOverlay() {
  const { selectedMarket, closeMarket } = useMarketStore();
  const [showComments, setShowComments] = useState(false);
  const [tradeSide, setTradeSide] = useState<"YES" | "NO" | null>(null);

  return (
    <AnimatePresence>
      {selectedMarket && (
        <motion.div
          className="fixed inset-0 bg-[#0F0A1F] z-50 overflow-y-auto"
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 20 }}
          transition={{ duration: 0.2 }}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.2}
          onDragEnd={(e, info) => {
            if (info.offset.y > 100) {
              closeMarket();
            }
          }}
        >
          <div className="min-h-screen text-white px-4 pt-6 pb-24">
            {/* HEADER */}
            <div className="flex items-center justify-between mb-4 pt-[env(safe-area-inset-top,1rem)]">
              <button onClick={closeMarket} className="text-white/60 p-2 -ml-2">←</button>
              <span className="text-xs text-white/50">MARKET</span>
              <div className="w-8" />
            </div>

            {/* TITLE */}
            <h1 className="text-xl font-semibold mb-6 leading-tight">
              {selectedMarket.title || selectedMarket.question}
            </h1>

            {/* PROBABILITY BAR */}
            <div className="mb-6">
              <div className="h-4 w-full bg-white/10 rounded-full overflow-hidden flex">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${selectedMarket.yesProb}%` }}
                  transition={{ duration: 0.6 }}
                  className="bg-cyan-400"
                />
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${selectedMarket.noProb}%` }}
                  transition={{ duration: 0.6 }}
                  className="bg-pink-500"
                />
              </div>

              <div className="flex justify-between text-sm mt-2 text-white/80">
                <span>YES {selectedMarket.yesProb}%</span>
                <span>NO {selectedMarket.noProb}%</span>
              </div>
            </div>

            {/* TRADE BUTTONS */}
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setTradeSide("YES")}
                className="flex-1 py-4 rounded-xl bg-cyan-500/20 text-cyan-400 text-lg font-medium"
              >
                Buy YES
              </button>

              <button
                onClick={() => setTradeSide("NO")}
                className="flex-1 py-4 rounded-xl bg-pink-500/20 text-pink-400 text-lg font-medium"
              >
                Buy NO
              </button>
            </div>

            {/* STATS */}
            <div className="flex justify-between text-sm text-white/50 mb-4">
              <span>💧 ${typeof selectedMarket.liquidity === 'number' ? (selectedMarket.liquidity / 1000).toFixed(0) + 'k' : selectedMarket.volume}</span>
              <span>📊 ${typeof selectedMarket.volume === 'number' ? (selectedMarket.volume / 1000000).toFixed(1) + 'M' : selectedMarket.volume}</span>
            </div>

            {/* SIGNALS */}
            <div className="flex gap-2 mb-6">
              {selectedMarket.whaleActivity && (
                <span className="px-3 py-1 text-xs bg-blue-500/20 rounded-lg">
                  🐋 Whale Active
                </span>
              )}
              <span className="px-3 py-1 text-xs bg-green-500/20 rounded-lg">
                📈 Trending
              </span>
            </div>

            {/* COMMENTS */}
            <button
              onClick={() => setShowComments((prev) => !prev)}
              className="text-purple-400 text-sm mb-2"
            >
              💬 Show comments
            </button>

            <AnimatePresence>
              {showComments && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden border-t border-white/10 pt-3"
                >
                  <div className="space-y-2 text-sm text-white/70">
                    <div>👤 BTC kesin 100k olacak</div>
                    <div>👤 Çok hype var dikkat</div>
                  </div>

                  <input
                    placeholder="Write comment..."
                    className="mt-3 w-full px-3 py-2 rounded-lg bg-white/5 text-white text-sm outline-none focus:bg-white/10 transition-colors"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* TRADE MODAL */}
          <AnimatePresence>
            {tradeSide && (
              <motion.div
                className="fixed inset-0 bg-black/60 flex items-end z-[60]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  initial={{ y: 300 }}
                  animate={{ y: 0 }}
                  exit={{ y: 300 }}
                  className="w-full bg-[#1A1433] p-4 rounded-t-2xl pb-[env(safe-area-inset-bottom)]"
                >
                  <h2 className="text-lg mb-4 font-semibold">
                    Buy {tradeSide}
                  </h2>

                  <input
                    type="number"
                    placeholder="$ Amount"
                    className="w-full mb-4 px-3 py-3 rounded-lg bg-white/10 text-white outline-none focus:bg-white/20 transition-colors"
                  />

                  <button 
                    className="w-full py-3 bg-purple-600 rounded-xl font-medium"
                    onClick={() => setTradeSide(null)}
                  >
                    Confirm Trade
                  </button>

                  <button
                    onClick={() => setTradeSide(null)}
                    className="w-full mt-2 text-sm text-white/50 py-2"
                  >
                    Cancel
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
