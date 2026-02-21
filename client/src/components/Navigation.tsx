import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Brain, Network, Sparkles, Waypoints, Zap, Globe } from "lucide-react";
import { clsx } from "clsx";

const navItems = [
  { path: "/", label: "Gateway", icon: Globe },
  { path: "/universe", label: "Knowledge Universe", icon: Network },
  { path: "/behavior", label: "Human Behavior", icon: Brain },
  { path: "/analogies", label: "Analogy Engine", icon: Waypoints },
  { path: "/learning", label: "Learning Paths", icon: Zap },
  { path: "/curiosity", label: "Curiosity Mode", icon: Sparkles },
];

export function Navigation() {
  const [location] = useLocation();

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4 pointer-events-none"
    >
      <div className="glass-panel rounded-full px-2 py-2 flex items-center gap-1 pointer-events-auto shadow-2xl shadow-primary/10">
        {navItems.map((item) => {
          const isActive = location === item.path;
          return (
            <Link key={item.path} href={item.path}>
              <div 
                className={clsx(
                  "relative px-4 py-2 rounded-full flex items-center gap-2 cursor-pointer transition-all duration-300 group",
                  isActive ? "text-white" : "text-muted-foreground hover:text-white"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-primary/20 rounded-full border border-primary/30"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon className={clsx("w-4 h-4 relative z-10", isActive ? "text-primary-foreground" : "")} />
                <span className={clsx("text-sm font-medium relative z-10 hidden md:block", isActive ? "text-primary-foreground" : "")}>
                  {item.label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
