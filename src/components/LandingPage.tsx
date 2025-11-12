import { motion } from 'framer-motion';
import { Scale, Sparkles, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onLaunch: () => void;
}

export default function LandingPage({ onLaunch }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-6 py-6 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <Scale className="w-8 h-8 text-sky-400" />
          <h1 className="text-2xl font-bold">ClauseClarity</h1>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2 bg-sky-500/20 border border-sky-400/30 rounded-full text-sm font-medium hover:bg-sky-500/30 transition-colors"
        >
          Sign In
        </motion.button>
      </motion.header>

      <main className="container mx-auto px-6 py-20 flex flex-col items-center justify-center min-h-[calc(100vh-200px)]">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <div className="relative">
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute inset-0 bg-gradient-to-r from-sky-400 to-blue-500 rounded-full blur-3xl opacity-30"
            />
            <Scale className="w-24 h-24 text-sky-400 relative z-10" />
          </div>
        </motion.div>

        <motion.h2
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl font-bold text-center mb-6 bg-gradient-to-r from-white via-sky-200 to-blue-300 bg-clip-text text-transparent"
        >
          Legal AI Assistant
        </motion.h2>

        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-2xl text-sky-200 text-center mb-12 max-w-2xl"
        >
          Upload legal documents, ask questions, generate summaries, and translate legal text with AI-powered precision
        </motion.p>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-wrap gap-6 justify-center mb-16"
        >
          {[
            { icon: Sparkles, text: "AI-Powered Analysis" },
            { icon: Scale, text: "Legal Expertise" },
            { icon: ArrowRight, text: "Instant Results" }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full"
            >
              <item.icon className="w-5 h-5 text-sky-400" />
              <span className="text-sm font-medium">{item.text}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.button
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(56, 189, 248, 0.5)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onLaunch}
          className="group relative px-8 py-4 bg-gradient-to-r from-sky-500 to-blue-600 rounded-full font-semibold text-lg overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-3">
            🚀 Launch App
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-blue-600 to-sky-500"
            initial={{ x: "100%" }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute inset-0 pointer-events-none"
        >
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-sky-400/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </motion.div>
      </main>

      <motion.footer
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="container mx-auto px-6 py-6 text-center text-sky-300/70 text-sm"
      >
        © 2025 Code Burners. All rights reserved.
      </motion.footer>
    </div>
  );
}
