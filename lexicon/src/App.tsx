/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export default function App() {
  const randomWords = [
    "Ephemeral",
    "Serendipity",
    "Luminous",
    "Petrichor",
    "Sonder",
    "Ethereal",
    "Mellifluous",
    "Ineffable",
    "Hiraeth",
    "Aurora"
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans text-zinc-900 flex flex-col items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-2xl w-full text-center"
      >
        <header className="mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-emerald-600" />
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">Vocabulary Showcase</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-medium tracking-tighter mb-4">
            Lexicon
          </h1>
          <p className="text-zinc-500 text-lg max-w-md mx-auto">
            A curated selection of beautiful, random words to inspire your day.
          </p>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {randomWords.map((word, index) => (
            <motion.div
              key={word}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + 0.5 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-black/5 hover:shadow-md transition-shadow cursor-default group"
            >
              <div className="flex justify-between items-center">
                <span className="text-2xl font-medium group-hover:text-emerald-600 transition-colors">
                  {word}
                </span>
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-tighter">
                  0{index + 1}
                </span>
              </div>
            </motion.div>
          ))}
        </main>

        <footer className="mt-16 pt-8 border-t border-black/5 text-zinc-400 text-sm font-mono">
          &copy; {new Date().getFullYear()} Lexicon Project — Built with Intention
        </footer>
      </motion.div>
    </div>
  );
}
