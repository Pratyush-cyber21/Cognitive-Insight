import { Layout } from "@/components/Layout";
import { useInsights } from "@/hooks/use-insights";
import { InsightCard } from "@/components/InsightCard";
import { LoadingState } from "@/components/LoadingState";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useState } from "react";

export default function KnowledgeUniverse() {
  const { data: insights, isLoading } = useInsights();
  const [searchTerm, setSearchTerm] = useState("");

  if (isLoading) {
    return (
      <Layout>
        <LoadingState message="Mapping the universe of thought..." />
      </Layout>
    );
  }

  const filteredInsights = insights?.filter(insight => 
    insight.input.toLowerCase().includes(searchTerm.toLowerCase()) || 
    insight.type.includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <div className="mb-12 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-display font-bold mb-4"
        >
          Knowledge Universe
        </motion.h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          A constellation of generated insights, bridging disciplines and revealing patterns in chaos.
        </p>
      </div>

      <div className="max-w-xl mx-auto mb-16 relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <input 
          type="text"
          placeholder="Search across dimensions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-card/50 border border-white/10 rounded-full py-4 pl-12 pr-6 text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all backdrop-blur-sm shadow-lg"
        />
      </div>

      {filteredInsights && filteredInsights.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInsights.map((insight, index) => (
            <InsightCard key={insight.id} insight={insight} index={index} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">
            No insights found in this sector of the universe.
          </p>
        </div>
      )}
    </Layout>
  );
}
