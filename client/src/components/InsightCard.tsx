import { motion } from "framer-motion";
import { ArrowRight, Brain, Share2, Sparkles } from "lucide-react";
import { type Insight } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

interface InsightCardProps {
  insight: Insight;
  index: number;
}

export function InsightCard({ insight, index }: InsightCardProps) {
  // Safe parsing of the JSON result
  const result = typeof insight.result === 'string' 
    ? JSON.parse(insight.result) 
    : insight.result as any;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-panel p-6 rounded-2xl group hover:border-primary/30 transition-all duration-300"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            {insight.type === "human_behavior" && <Brain size={18} />}
            {insight.type === "cross_domain" && <Share2 size={18} />}
            {insight.type === "curiosity" && <Sparkles size={18} />}
          </div>
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {insight.type.replace("_", " ")}
          </span>
        </div>
        <span className="text-xs text-muted-foreground">
          {formatDistanceToNow(new Date(insight.createdAt), { addSuffix: true })}
        </span>
      </div>

      <h3 className="text-xl font-display font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
        {insight.input}
      </h3>

      <div className="text-muted-foreground text-sm line-clamp-3 mb-4">
        {result.summary || result.analysis || result.thought || "Analysis complete. Click to view full details."}
      </div>

      <button className="flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors gap-1 group/btn">
        Explore Insight 
        <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </motion.div>
  );
}
