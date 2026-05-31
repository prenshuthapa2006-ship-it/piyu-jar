"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Heart, X, RotateCcw, Gift, Star } from "lucide-react";

const compliments = [
  { text: "the way your smile makes my heart skip a beat", color: "from-rose-400 to-pink-500", emoji: "💕" },
  { text: "your eyes sparkle in a way no gemstone ever could", color: "from-purple-400 to-violet-500", emoji: "✨" },
  { text: "just thinking about you makes me smile like an idiot", color: "from-amber-400 to-orange-500", emoji: "😊" },
  { text: "you're the reason I believe in magic", color: "from-emerald-400 to-teal-500", emoji: "🪄" },
  { text: "your laugh is my favorite melody", color: "from-blue-400 to-cyan-500", emoji: "🎵" },
  { text: "you make ordinary days feel extraordinary", color: "from-violet-400 to-fuchsia-500", emoji: "🌟" },
  { text: "being around you is like breathing fresh air", color: "from-pink-400 to-rose-500", emoji: "🌸" },
  { text: "you've got this energy that draws everyone to you", color: "from-amber-400 to-yellow-500", emoji: "🦋" },
  { text: "your kindness lights up every room you walk into", color: "from-rose-400 to-red-500", emoji: "💖" },
  { text: "you're stronger than you know, and more loved than you realize", color: "from-indigo-400 to-purple-500", emoji: "💪" },
  { text: "every moment with you is a memory I treasure", color: "from-teal-400 to-emerald-500", emoji: "📸" },
  { text: "you make me want to be a better person", color: "from-violet-400 to-pink-500", emoji: "🌱" },
  { text: "your voice is the sound I could listen to forever", color: "from-pink-400 to-rose-500", emoji: "🎧" },
  { text: "you've got the most beautiful soul I've ever known", color: "from-violet-400 to-purple-500", emoji: "💜" },
  { text: "the way you care about others is pure magic", color: "from-rose-400 to-pink-500", emoji: "💝" },
  { text: "you make my heart feel like it's dancing", color: "from-rose-400 to-red-500", emoji: "💃" },
  { text: "your presence alone makes my day better", color: "from-amber-400 to-orange-500", emoji: "☀️" },
  { text: "you are the sweetest person I've ever met", color: "from-pink-400 to-rose-500", emoji: "🍯" },
  { text: "your optimism is absolutely contagious", color: "from-yellow-400 to-amber-500", emoji: "🌈" },
  { text: "you've got this radiance that warms everyone around", color: "from-amber-400 to-yellow-500", emoji: "🔥" },
  { text: "the way you laugh is my favorite sound in the world", color: "from-pink-400 to-rose-500", emoji: "🤣" },
  { text: "you make even the smallest moments feel special", color: "from-violet-400 to-fuchsia-500", emoji: "⭐" },
  { text: "your creativity and imagination are inspiring", color: "from-purple-400 to-violet-500", emoji: "🎨" },
  { text: "you've got the kindest heart I know", color: "from-rose-400 to-pink-500", emoji: "🫀" },
  { text: "being your friend is one of my favorite things", color: "from-blue-400 to-cyan-500", emoji: "🤝" },
  { text: "you make my world brighter just by existing", color: "from-amber-400 to-orange-500", emoji: "💡" },
  { text: "your determination inspires me daily", color: "from-indigo-400 to-purple-500", emoji: "🚀" },
  { text: "you've got this amazing ability to make people feel seen", color: "from-teal-400 to-emerald-500", emoji: "👀" },
  { text: "the world needs more people like you", color: "from-rose-400 to-pink-500", emoji: "🌍" },
  { text: "your courage to be yourself is incredible", color: "from-violet-400 to-pink-500", emoji: "🦁" },
  { text: "you make every conversation worthwhile", color: "from-blue-400 to-indigo-500", emoji: "💬" },
  { text: "your energy is absolutely magnetic", color: "from-amber-400 to-yellow-500", emoji: "🧲" },
  { text: "you've got this wonderful way of making people smile", color: "from-pink-400 to-rose-500", emoji: "😄" },
  { text: "your grace and elegance are mesmerizing", color: "from-purple-400 to-violet-500", emoji: "💃" },
  { text: "you make me feel like the luckiest person alive", color: "from-rose-400 to-red-500", emoji: "🍀" },
  { text: "your honesty and authenticity are rare treasures", color: "from-teal-400 to-teal-500", emoji: "💎" },
  { text: "you've got the most beautiful laugh", color: "from-amber-400 to-orange-500", emoji: "😂" },
  { text: "you make complicated things look simple", color: "from-blue-400 to-cyan-500", emoji: "🧠" },
  { text: "your curiosity about life is contagious", color: "from-violet-400 to-purple-500", emoji: "🔍" },
  { text: "you've got a heart of pure gold", color: "from-amber-400 to-yellow-500", emoji: "🥇" },
  { text: "the way you handle challenges is admirable", color: "from-indigo-400 to-violet-500", emoji: "🏆" },
  { text: "you make my heart feel things it never has before", color: "from-pink-400 to-rose-500", emoji: "💗" },
  { text: "your warmth makes everyone feel welcome", color: "from-rose-400 to-pink-500", emoji: "🏠" },
  { text: "you've got this incredible sense of humor", color: "from-amber-400 to-orange-500", emoji: "😎" },
  { text: "your dreams and ambitions are beautiful", color: "from-purple-400 to-fuchsia-500", emoji: "🌙" },
  { text: "you make me appreciate the little things", color: "from-teal-400 to-emerald-500", emoji: "🦋" },
  { text: "your friendship means the world to me", color: "from-blue-400 to-indigo-500", emoji: "🌎" },
  { text: "you've got this amazing spirit that lifts others", color: "from-violet-400 to-pink-500", emoji: "✨" },
  { text: "every day with you is a blessing", color: "from-rose-400 to-pink-500", emoji: "🙏" },
];

// Fixed positions for particles to avoid hydration mismatch
const particlePositions = [
  { left: "10%", delay: 0 }, { left: "20%", delay: 1 }, { left: "30%", delay: 2 }, { left: "40%", delay: 3 },
  { left: "50%", delay: 4 }, { left: "60%", delay: 5 }, { left: "70%", delay: 6 }, { left: "80%", delay: 7 },
  { left: "90%", delay: 8 }, { left: "15%", delay: 9 }, { left: "25%", delay: 10 }, { left: "35%", delay: 11 },
  { left: "45%", delay: 12 }, { left: "55%", delay: 13 }, { left: "65%", delay: 14 }, { left: "75%", delay: 15 },
  { left: "85%", delay: 16 }, { left: "95%", delay: 17 }, { left: "5%", delay: 18 }, { left: "75%", delay: 19 },
];

const confettiPieces = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: `${(i * 3.3) % 100}%`,
  color: ['#ff8fa3', '#c4b5fd', '#fcd34d', '#86efac', '#f9a8d4', '#ffffff'][i % 6],
  delay: i * 0.05,
}));

export default function Home() {
  const [remainingCompliments, setRemainingCompliments] = useState<typeof compliments>([]);
  const [currentCompliment, setCurrentCompliment] = useState<typeof compliments[0] | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isPulling, setIsPulling] = useState(false);
  const [showAllSeen, setShowAllSeen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Initialize on client only to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
    setRemainingCompliments([...compliments].sort(() => Math.random() - 0.5));
  }, []);

  useEffect(() => {
    if (mounted) {
      const timer = setTimeout(() => setShowIntro(false), 3500);
      return () => clearTimeout(timer);
    }
  }, [mounted]);

  const pullCompliment = () => {
    if (remainingCompliments.length === 0 || isPulling) return;

    setIsPulling(true);
    setShowConfetti(true);

    setTimeout(() => {
      const next = remainingCompliments[0];
      setCurrentCompliment(next);
      setRemainingCompliments(prev => prev.slice(1));
      setIsPulling(false);

      setTimeout(() => setShowConfetti(false), 2000);
    }, 800);
  };

  const closeCompliment = () => {
    setCurrentCompliment(null);
    if (remainingCompliments.length === 0) {
      setShowAllSeen(true);
    }
  };

  const restart = () => {
    setRemainingCompliments([...compliments].sort(() => Math.random() - 0.5));
    setShowAllSeen(false);
    setCurrentCompliment(null);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 via-purple-50 to-amber-50">
        <div className="text-rose-400 animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-rose-50 via-purple-50 to-amber-50">
      {/* Floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particlePositions.map((pos, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: pos.left }}
            initial={{ y: "110vh", opacity: 0, scale: 0.5 }}
            animate={{
              y: "-50px",
              opacity: [0, 1, 1, 0],
              scale: [0.5, 1, 1, 0.5],
              rotate: [0, 15, -15, 0],
            }}
            transition={{
              duration: 10 + (i % 3) * 2,
              delay: pos.delay * 0.4,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Heart
              className="w-3 h-3 md:w-4 md:h-4"
              style={{
                color: i % 4 === 0 ? '#ff6b8a' : i % 4 === 1 ? '#ff8fa3' : i % 4 === 2 ? '#ffb3c1' : '#f472b6',
                fill: i % 4 === 0 ? '#ff6b8a' : i % 4 === 1 ? '#ff8fa3' : i % 4 === 2 ? '#ffb3c1' : '#f472b6',
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center pt-24 md:pt-28 px-4">
        {/* Title with sparkles */}
        <motion.div
          className="text-center mb-6"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-serif text-rose-500 tracking-wide text-center px-4">
            SPECIAL JAR FOR PIYU...
          </h1>
          <p className="text-rose-400/70 text-xs md:text-sm font-serif italic mt-2">
            a little something just for you...
          </p>
        </motion.div>

        {/* Magical Jar */}
        <motion.div
          className="relative cursor-pointer"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
          onClick={pullCompliment}
        >
          {/* Glow effect */}
          <div className="absolute inset-0 w-72 h-72 bg-gradient-to-b from-rose-300/40 to-purple-300/40 rounded-full blur-3xl -top-4 -left-4" />

          {/* Jar container */}
          <div className="relative w-52 md:w-64 h-60 md:h-72">
            {/* Lid */}
            <motion.div
              className="absolute -top-5 md:-top-6 left-1/2 -translate-x-1/2 w-24 md:w-28 h-8 md:h-10 z-20"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {/* Lid dome */}
              <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-b from-amber-500 to-amber-700 rounded-t-2xl" />
              {/* Lid handle */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-6 bg-gradient-to-b from-amber-400 to-amber-600 rounded-full" />
              {/* Shine */}
              <div className="absolute top-1 left-3 w-3 h-2 bg-amber-300/50 rounded-full blur-xs" />
            </motion.div>

            {/* Glass jar body */}
            <div className="absolute top-4 left-6 right-6 bottom-12">
              {/* Back glow */}
              <div className="absolute inset-4 bg-gradient-to-b from-rose-200/30 to-purple-200/30 rounded-2xl" />

              {/* Glass effect */}
              <div className="absolute inset-0 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/40 shadow-inner">
                {/* Glass reflection */}
                <div className="absolute left-3 top-6 w-6 h-40 bg-white/30 rounded-full blur-md" />
                <div className="absolute right-3 top-8 w-3 h-20 bg-white/20 rounded-full blur-sm" />
              </div>

              {/* Floating magical notes inside */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                {remainingCompliments.slice(0, 6).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-10 h-12 rounded-sm shadow-md"
                    style={{
                      left: `${15 + i * 12}%`,
                      top: `${25 + (i % 3) * 22}%`,
                      background: `linear-gradient(135deg, ${['#ff8fa3', '#c4b5fd', '#fcd34d', '#86efac', '#f9a8d4', '#fbbf24'][i] }, ${['#fecdd3', '#ddd6fe', '#fef3c7', '#bbf7d0', '#fbcfe8', '#fcd34d'][i]})`,
                      transform: `rotate(${(i - 2) * 18}deg)`,
                    }}
                    animate={{
                      y: [0, -8, 0],
                      rotate: [(i - 2) * 18, (i - 2) * 18 + 5, (i - 2) * 18],
                    }}
                    transition={{
                      duration: 2.5,
                      delay: i * 0.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {/* Note lines */}
                    <div className="absolute top-3 left-1 right-1 h-0.5 bg-white/40 rounded" />
                    <div className="absolute top-5 left-1 right-1 h-0.5 bg-white/40 rounded" />
                    <div className="absolute top-7 left-1 right-1 h-0.5 bg-white/40 rounded" />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Jar base */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-56 h-6 bg-gradient-to-b from-amber-600 to-amber-800 rounded-b-2xl" />
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-48 h-2 bg-amber-500/30 rounded-full blur-sm" />
          </div>

          {/* Heart indicator */}
          <motion.div
            className="absolute -right-20 md:-right-24 top-full mt-2 md:mt-0 md:top-1/2 md:-translate-y-1/2 flex items-center gap-2"
            animate={{ x: [0, 8, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            <span className="text-rose-600 text-sm font-bold whitespace-nowrap">Tap me!</span>
          </motion.div>
        </motion.div>

        {/* Progress with heart */}
        <motion.div
          className="mt-6 md:mt-8 flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <Heart className="w-4 md:w-5 h-4 md:h-5 text-rose-400 fill-rose-400 animate-pulse" />
          <span className="text-rose-500 text-xs md:text-sm font-medium">
            {remainingCompliments.length} notes waiting for you...
          </span>
        </motion.div>

        {/* All seen celebration */}
        <AnimatePresence>
          {showAllSeen && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Blur backdrop */}
              <div className="absolute inset-0 bg-rose-100/80 backdrop-blur-md" />

              <motion.div
                className="relative z-10 text-center p-10 mx-4"
                initial={{ scale: 0.5, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ type: "spring", damping: 15 }}
              >
                {/* Sparkles around */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-3 h-3"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      background: ['#ff8fa3', '#c4b5fd', '#fcd34d'][i % 3],
                    }}
                    animate={{ scale: [0, 1, 0], rotate: [0, 180, 360] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}

                <motion.div
                  animate={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                >
                  <Gift className="w-24 h-24 text-rose-500 mx-auto mb-4 drop-shadow-lg" />
                </motion.div>

                <h2 className="text-4xl font-serif text-rose-600 mb-3">
                  All Done! 🎉
                </h2>
                <p className="text-rose-500/80 font-serif italic text-lg mb-2">
                  but here's the thing...
                </p>
                <p className="text-rose-600 font-medium mb-6">
                  every single word was 100% true ✨
                </p>

                <button
                  onClick={restart}
                  className="px-8 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                >
                  Read Again 💕
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compliment popup */}
        <AnimatePresence>
          {currentCompliment && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCompliment}
            >
              {/* Magical backdrop */}
              <div className="absolute inset-0 bg-rose-900/30 backdrop-blur-md" />

              {/* Note card */}
              <motion.div
                className="relative w-full max-w-md p-6 md:p-10 rounded-2xl md:rounded-3xl shadow-2xl"
                style={{
                  background: `linear-gradient(135deg, var(--${currentCompliment.color.split(' ')[0].replace('from-', '')}), var(--${currentCompliment.color.split(' ')[1].replace('to-', '')}))`,
                }}
                initial={{ y: 150, opacity: 0, rotate: -8, scale: 0.8 }}
                animate={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
                exit={{ y: 150, opacity: 0, rotate: 8, scale: 0.8 }}
                transition={{ type: "spring", damping: 20, stiffness: 200 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close button */}
                <button
                  onClick={closeCompliment}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>

                {/* Sparkles decoration */}
                <div className="absolute -top-4 -left-4">
                  <Sparkles className="w-8 h-8 text-white/60" />
                </div>
                <div className="absolute -bottom-4 -right-4">
                  <Sparkles className="w-8 h-8 text-white/60" />
                </div>

                {/* Emoji with bounce */}
                <motion.div
                  className="text-5xl md:text-7xl mb-4 md:mb-6 text-center"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", delay: 0.2 }}
                >
                  {currentCompliment.emoji}
                </motion.div>

                {/* Main text */}
                <motion.p
                  className="text-white text-lg md:text-2xl md:text-3xl font-serif text-center leading-relaxed drop-shadow-md"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {currentCompliment.text}
                </motion.p>

                {/* Heart decoration */}
                <div className="flex justify-center mt-6">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Heart className="w-8 h-8 text-white/70 fill-white/70" />
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Confetti burst */}
        <AnimatePresence>
          {showConfetti && (
            <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
              {confettiPieces.map((piece) => (
                <motion.div
                  key={piece.id}
                  className="absolute w-3 h-3"
                  style={{
                    left: piece.left,
                    top: "45%",
                    background: piece.color,
                    borderRadius: piece.id % 2 === 0 ? '50%' : '2px',
                  }}
                  initial={{ y: 0, opacity: 1, scale: 1 }}
                  animate={{
                    y: -500 - Math.random() * 200,
                    x: (Math.random() - 0.5) * 400,
                    opacity: 0,
                    rotate: Math.random() * 720,
                  }}
                  transition={{ duration: 1.5 + Math.random() * 0.5, ease: "easeOut" }}
                />
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Beautiful intro */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-rose-300 via-purple-200 to-amber-200"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
          >
            <motion.div
              initial={{ scale: 0, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-center px-4"
            >
              {/* Floating sparkles */}
              <div className="relative">
                <motion.div
                  animate={{
                    scale: [1, 1.4, 1],
                    rotate: [0, 15, -15, 0],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="mb-8"
                >
                  <Gift className="w-28 h-28 text-rose-500 mx-auto drop-shadow-lg" />
                </motion.div>

                {/* Sparkles around gift */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2"
                    style={{
                      top: '50%',
                      left: '50%',
                      background: ['#ff8fa3', '#c4b5fd', '#fcd34d'][i % 3],
                    }}
                    animate={{
                      scale: [0, 1, 0],
                      x: Math.cos(i * Math.PI / 3) * 80,
                      y: Math.sin(i * Math.PI / 3) * 80,
                    }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>

              <h1 className="text-5xl md:text-7xl font-serif text-rose-600 mb-4 drop-shadow-md">
                For You...
              </h1>
              <p className="text-rose-500/80 text-xl md:text-2xl font-serif italic">
                something special awaits...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}