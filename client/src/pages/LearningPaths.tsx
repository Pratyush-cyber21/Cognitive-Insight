import { Layout } from "@/components/Layout";
import { useGenerateLearningPath, useLearningPaths } from "@/hooks/use-learning-paths";
import { LoadingState } from "@/components/LoadingState";
import { motion } from "framer-motion";
import { Zap, BookOpen, Clock, Calendar, CheckCircle2, ChevronRight } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";
import { Link } from "wouter";

export default function LearningPaths() {
  const [url, setUrl] = useState("");
  const [days, setDays] = useState(7);
  const { mutate, isPending } = useGenerateLearningPath();
  const { data: paths } = useLearningPaths();

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    mutate({
      sourceUrl: url,
      timeframeDays: Number(days)
    });
  };

  if (isPending) {
    return (
      <Layout>
        <LoadingState message="Deconstructing knowledge source..." />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="grid lg:grid-cols-[1fr,400px] gap-8">
        <div>
          <header className="mb-10">
            <div className="inline-flex items-center gap-2 text-accent mb-4 font-mono text-sm tracking-wider">
              <Zap size={16} />
              <span>KNOWLEDGE INGESTION</span>
            </div>
            <h1 className="text-4xl font-display font-bold mb-4">Learning Path Generator</h1>
            <p className="text-muted-foreground text-lg">
              Turn any documentation, article, or resource into a structured, spaced-repetition study plan.
            </p>
          </header>

          <form onSubmit={handleGenerate} className="glass-panel p-8 rounded-2xl mb-12">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 ml-1">Source URL</label>
                <input
                  type="url"
                  required
                  placeholder="https://react.dev/learn"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full bg-background border border-white/10 rounded-xl p-4 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 ml-1">Timeframe (Days)</label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="1"
                    max="30"
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="flex-1 accent-accent h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="bg-white/5 px-4 py-2 rounded-lg font-mono min-w-[3rem] text-center border border-white/10">
                    {days}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-accent hover:bg-accent/90 text-white font-bold rounded-xl shadow-lg shadow-accent/20 transition-all active:scale-[0.98]"
              >
                Generate Path
              </button>
            </div>
          </form>

          <div>
            <h2 className="text-2xl font-display font-bold mb-6">Your Paths</h2>
            <div className="space-y-4">
              {paths?.map((path) => (
                <Link key={path.id} href={`/learning/${path.id}`}>
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    className="bg-card hover:bg-card/80 p-6 rounded-xl border border-white/5 cursor-pointer transition-all flex items-center justify-between group"
                  >
                    <div>
                      <h3 className="font-bold text-lg mb-1 group-hover:text-accent transition-colors">{path.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><Clock size={14} /> {path.timeframeDays} Days</span>
                        <span className="flex items-center gap-1"><Calendar size={14} /> {format(new Date(path.createdAt), 'MMM d, yyyy')}</span>
                      </div>
                    </div>
                    <ChevronRight className="text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
                  </motion.div>
                </Link>
              ))}
              {(!paths || paths.length === 0) && (
                <div className="text-center py-12 border border-dashed border-white/10 rounded-xl">
                  <BookOpen className="mx-auto text-muted-foreground mb-3 opacity-50" />
                  <p className="text-muted-foreground">No learning paths generated yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-32 glass-panel p-6 rounded-2xl border-l-4 border-accent">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <CheckCircle2 className="text-accent" size={20} />
              Cognitive Load Theory
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Our generator optimizes for intrinsic load management. By breaking complex topics into daily micro-modules, 
              we prevent overwhelm and leverage the spacing effect for long-term retention.
            </p>
            <div className="h-32 bg-gradient-to-b from-accent/20 to-transparent rounded-xl flex items-end p-4">
              <div className="w-full flex items-end justify-between gap-1 h-full">
                {[20, 45, 60, 30, 80, 50, 90].map((h, i) => (
                  <div key={i} style={{ height: `${h}%` }} className="w-full bg-accent/40 rounded-t-sm" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
