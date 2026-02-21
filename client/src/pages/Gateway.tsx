import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Gateway() {
  return (
    <Layout className="flex flex-col justify-center min-h-[85vh]">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white/80 to-white/40">
              Cognitive <br />
              <span className="text-primary">Synthesis</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl text-muted-foreground max-w-xl leading-relaxed"
          >
            An interface for high-dimensional thought. Explore the intersections of human behavior, 
            cross-domain analogies, and structured learning pathways.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <Link href="/universe">
              <button className="px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-full font-medium transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/25 flex items-center gap-2">
                Enter Knowledge Universe
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            <Link href="/curiosity">
              <button className="px-8 py-4 glass-panel hover:bg-white/5 text-white rounded-full font-medium transition-all hover:scale-105 active:scale-95">
                Surprise Me
              </button>
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative hidden lg:block h-[600px]"
        >
          {/* Abstract Visual Representation */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full blur-3xl animate-pulse-slow" />
          
          <svg className="w-full h-full" viewBox="0 0 400 400">
            <motion.path
              d="M200,50 Q350,150 200,250 T200,350"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
            <motion.circle
              cx="200"
              cy="200"
              r="80"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="0.5"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--primary)" />
                <stop offset="100%" stopColor="var(--secondary)" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      </div>
    </Layout>
  );
}
