import { Layout } from "@/components/Layout";
import { useGenerateInsight } from "@/hooks/use-insights";
import { LoadingState } from "@/components/LoadingState";
import { motion } from "framer-motion";
import { Brain, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function HumanBehavior() {
  const [input, setInput] = useState("");
  const { mutate, isPending, data: result } = useGenerateInsight();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    mutate({
      type: "human_behavior",
      input: input
    });
  };

  const parsedResult = result ? (typeof result.result === 'string' ? JSON.parse(result.result) : result.result) : null;

  return (
    <Layout>
      <div className="grid lg:grid-cols-2 gap-12 min-h-[80vh]">
        <div className="flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 text-primary mb-4 font-mono text-sm tracking-wider">
            <Brain size={16} />
            <span>NEURAL DYNAMICS INTERFACE</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
            Decode the <br/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Human Algorithm
            </span>
          </h1>
          
          <p className="text-muted-foreground text-lg mb-8 max-w-md">
            Input a social scenario, cognitive bias, or behavioral pattern to deconstruct it through evolutionary psychology and neuroscience.
          </p>

          <form onSubmit={handleSubmit} className="relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="E.g., Why do we procrastinate on important tasks?"
              className="w-full h-32 bg-card border border-white/10 rounded-2xl p-6 text-lg resize-none focus:outline-none focus:border-primary/50 transition-all shadow-inner"
              disabled={isPending}
            />
            <div className="absolute bottom-4 right-4">
              <button
                type="submit"
                disabled={isPending || !input}
                className="bg-primary hover:bg-primary/90 text-white p-3 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </form>
        </div>

        <div className="relative glass-panel rounded-3xl p-8 min-h-[500px] flex items-center justify-center border border-white/5">
          {isPending ? (
            <LoadingState message="Analyzing neural pathways..." />
          ) : parsedResult ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full h-full overflow-y-auto pr-2 custom-scrollbar"
            >
              <h3 className="text-2xl font-display font-bold mb-6 text-white border-b border-white/10 pb-4">Analysis Result</h3>
              
              <div className="space-y-6">
                <div className="bg-white/5 p-6 rounded-xl">
                  <h4 className="text-primary font-medium mb-2 uppercase text-xs tracking-wider">Core Mechanism</h4>
                  <p className="text-lg leading-relaxed">{parsedResult.mechanism || parsedResult.summary}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white/5 p-5 rounded-xl">
                    <h4 className="text-secondary font-medium mb-2 uppercase text-xs tracking-wider">Evolutionary Driver</h4>
                    <p className="text-sm text-muted-foreground">{parsedResult.evolutionary_context || "Context analyzing..."}</p>
                  </div>
                  <div className="bg-white/5 p-5 rounded-xl">
                    <h4 className="text-accent font-medium mb-2 uppercase text-xs tracking-wider">Cognitive Bias</h4>
                    <p className="text-sm text-muted-foreground">{parsedResult.bias_identification || "Bias detection..."}</p>
                  </div>
                </div>

                <div className="bg-white/5 p-6 rounded-xl border-l-2 border-primary">
                  <h4 className="text-white font-medium mb-2 uppercase text-xs tracking-wider">Actionable Insight</h4>
                  <p className="text-muted-foreground">{parsedResult.actionable_takeaway || "Generating takeaway..."}</p>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="text-center text-muted-foreground/50">
              <Brain size={64} className="mx-auto mb-4 opacity-20" />
              <p>Awaiting behavioral input signal...</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
