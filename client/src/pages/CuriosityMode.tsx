import { Layout } from "@/components/Layout";
import { useGenerateInsight } from "@/hooks/use-insights";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Dice5, Lightbulb } from "lucide-react";
import { useState, useEffect } from "react";

const prompts = [
  "The philosophical implications of quantum entanglement",
  "Biomimicry in urban architecture",
  "The psychology of color in ancient civilizations",
  "Algorithmic music composition patterns",
  "Fungal intelligence and network theory",
  "The sociology of memes",
  "Linguistic relativity and thought patterns"
];

export default function CuriosityMode() {
  const [activePrompt, setActivePrompt] = useState("");
  const { mutate, isPending, data: result } = useGenerateInsight();

  const handleSurprise = () => {
    const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];
    setActivePrompt(randomPrompt);
    mutate({
      type: "curiosity",
      input: randomPrompt
    });
  };

  // Initial trigger
  useEffect(() => {
    if (!activePrompt && !result) {
      handleSurprise();
    }
  }, []);

  const parsedResult = result ? (typeof result.result === 'string' ? JSON.parse(result.result) : result.result) : null;

  return (
    <Layout className="flex flex-col justify-center items-center min-h-[85vh]">
      <motion.div 
        layout
        className="text-center max-w-2xl w-full"
      >
        <motion.div 
          animate={{ rotate: isPending ? 360 : 0 }}
          transition={{ duration: 2, repeat: isPending ? Infinity : 0, ease: "linear" }}
          className="inline-block mb-8"
        >
          <Sparkles size={48} className="text-accent" />
        </motion.div>

        <AnimatePresence mode="wait">
          {isPending ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-display text-muted-foreground">Connecting random nodes...</h2>
              <p className="text-lg text-white font-medium">{activePrompt}</p>
            </motion.div>
          ) : parsedResult ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel p-10 rounded-[2rem] border-t border-accent/20 shadow-2xl shadow-accent/10"
            >
              <div className="mb-8">
                <span className="text-xs font-mono text-accent uppercase tracking-widest mb-2 block">
                  Curiosity Vector
                </span>
                <h1 className="text-3xl md:text-4xl font-display font-bold leading-tight mb-6">
                  {parsedResult.title || activePrompt}
                </h1>
                <p className="text-xl leading-relaxed text-foreground/90 font-light">
                  {parsedResult.fact || parsedResult.insight || parsedResult.summary}
                </p>
              </div>

              <div className="bg-background/40 p-6 rounded-2xl mb-8 text-left border border-white/5">
                <h3 className="flex items-center gap-2 text-sm font-bold text-muted-foreground mb-3 uppercase tracking-wider">
                  <Lightbulb size={14} /> Did you know?
                </h3>
                <p className="text-muted-foreground">
                  {parsedResult.did_you_know || parsedResult.detail || "Information is still coalescing..."}
                </p>
              </div>

              <button
                onClick={handleSurprise}
                className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-accent font-lg rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent hover:bg-accent/90"
              >
                <Dice5 className="mr-2 group-hover:rotate-180 transition-transform duration-500" />
                Spark Another Idea
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </Layout>
  );
}
