import { Layout } from "@/components/Layout";
import { useLearningPath } from "@/hooks/use-learning-paths";
import { LoadingState } from "@/components/LoadingState";
import { useParams } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle, Calendar, BookOpen, Brain, List } from "lucide-react";
import { clsx } from "clsx";

export default function LearningPathDetail() {
  const params = useParams();
  const id = Number(params.id);
  const { data: path, isLoading } = useLearningPath(id);

  if (isLoading) return <Layout><LoadingState /></Layout>;
  if (!path) return <Layout><div className="text-center py-20">Path not found</div></Layout>;

  // Safe parsing
  const dailyPlan = typeof path.dailyPlan === 'string' ? JSON.parse(path.dailyPlan) : path.dailyPlan;
  const strategies = typeof path.reinforcementStrategies === 'string' ? JSON.parse(path.reinforcementStrategies) : path.reinforcementStrategies;

  return (
    <Layout>
      <header className="mb-10 border-b border-white/10 pb-8">
        <h1 className="text-3xl md:text-5xl font-display font-bold mb-4">{path.title}</h1>
        <div className="flex flex-wrap gap-6 text-muted-foreground">
          <span className="flex items-center gap-2"><BookOpen size={16} className="text-accent" /> Based on Source</span>
          <span className="flex items-center gap-2"><Calendar size={16} className="text-accent" /> {path.timeframeDays} Day Plan</span>
          <span className="flex items-center gap-2"><Brain size={16} className="text-accent" /> Optimized for Retention</span>
        </div>
      </header>

      <div className="grid lg:grid-cols-[1fr,350px] gap-8">
        <div className="space-y-8">
          {dailyPlan.map((day: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border border-white/5 rounded-2xl overflow-hidden group"
            >
              <div className="bg-white/5 p-4 flex items-center justify-between">
                <h3 className="font-bold text-lg flex items-center gap-3">
                  <span className="bg-accent text-white w-8 h-8 rounded-lg flex items-center justify-center font-mono text-sm">
                    {index + 1}
                  </span>
                  {day.topic || `Day ${index + 1}`}
                </h3>
                <CheckCircle className="text-white/10 group-hover:text-accent transition-colors" />
              </div>
              <div className="p-6">
                <p className="text-muted-foreground mb-4">{day.description}</p>
                <div className="bg-background/50 rounded-xl p-4 border border-white/5">
                  <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                    <List size={14} /> Action Items
                  </h4>
                  <ul className="space-y-2">
                    {day.tasks?.map((task: string, i: number) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent/50 mt-2 shrink-0" />
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl sticky top-32">
            <h3 className="font-bold text-lg mb-4">Reinforcement Strategy</h3>
            <div className="space-y-4">
              {strategies.map((strat: any, i: number) => (
                <div key={i} className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <h4 className="text-primary font-medium text-sm mb-1">{strat.method}</h4>
                  <p className="text-xs text-muted-foreground">{strat.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-primary/10 p-6 rounded-2xl border border-primary/20">
            <h3 className="font-bold text-primary mb-2 text-sm uppercase">Cognitive Load Notes</h3>
            <p className="text-sm text-foreground/80 leading-relaxed">
              {path.cognitiveLoadNotes}
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
