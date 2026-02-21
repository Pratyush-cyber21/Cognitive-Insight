import { Layout } from "@/components/Layout";
import { useGenerateInsight } from "@/hooks/use-insights";
import { LoadingState } from "@/components/LoadingState";
import { motion, AnimatePresence } from "framer-motion";
import { Waypoints, ArrowRightLeft, RefreshCw } from "lucide-react";
import { useState } from "react";

export default function AnalogyEngine() {
  const [domainA, setDomainA] = useState("");
  const [domainB, setDomainB] = useState("");
  const { mutate, isPending, data: result } = useGenerateInsight();

  const handleSynthesize = () => {
    if (!domainA.trim() || !domainB.trim()) return;
    
    mutate({
      type: "cross_domain",
      input: `${domainA} compared to ${domainB}`
    });
  };

  const parsedResult = result ? (typeof result.result === 'string' ? JSON.parse(result.result) : result.result) : null;

  return (
    <Layout>
      <div className="flex flex-col items-center max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-secondary mb-4 font-mono text-sm tracking-wider">
            <Waypoints size={16} />
            <span>CROSS-DOMAIN SYNTHESIS</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            The Analogy Engine
          </h1>
          <p className="text-muted-foreground">
            Map structural similarities between unrelated systems.
          </p>
        </div>

        <div className="w-full grid md:grid-cols-[1fr,auto,1fr] gap-6 items-center mb-12">
          <div className="group">
            <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2 ml-2">Source Domain</label>
            <input
              type="text"
              value={domainA}
              onChange={(e) => setDomainA(e.target.value)}
              placeholder="e.g. Distributed Computing"
              className="w-full bg-card p-6 rounded-2xl border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all text-center text-lg font-medium shadow-lg"
            />
          </div>

          <div className="flex justify-center">
            <button 
              onClick={handleSynthesize}
              disabled={isPending || !domainA || !domainB}
              className="p-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/25 hover:scale-110 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
            >
              {isPending ? <RefreshCw className="animate-spin" /> : <ArrowRightLeft />}
            </button>
          </div>

          <div className="group">
            <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2 ml-2">Target Domain</label>
            <input
              type="text"
              value={domainB}
              onChange={(e) => setDomainB(e.target.value)}
              placeholder="e.g. Ant Colony Optimization"
              className="w-full bg-card p-6 rounded-2xl border border-white/10 focus:border-secondary/50 focus:ring-1 focus:ring-secondary/50 transition-all text-center text-lg font-medium shadow-lg"
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {isPending ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <LoadingState message="Mapping isomorphism..." />
            </motion.div>
          ) : parsedResult ? (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full glass-panel p-8 rounded-3xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
              
              <h2 className="text-2xl font-display font-bold mb-8 text-center">Structural Isomorphism Detected</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="bg-white/5 p-6 rounded-xl border border-white/5">
                    <h3 className="text-primary font-bold mb-2 text-sm uppercase">Core Mapping</h3>
                    <p className="text-lg leading-relaxed">{parsedResult.core_analogy}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-muted-foreground font-bold mb-4 text-xs uppercase tracking-wider ml-1">Structural Parallels</h3>
                    <ul className="space-y-3">
                      {(parsedResult.parallels || []).map((point: string, i: number) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-background/50 p-6 rounded-xl border border-white/5 flex flex-col justify-center">
                  <h3 className="text-accent font-bold mb-4 text-sm uppercase text-center">Implication Synthesis</h3>
                  <p className="text-center italic text-muted-foreground">
                    "{parsedResult.synthesis || "The intersection of these domains suggests a novel approach to system resilience..."}"
                  </p>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
