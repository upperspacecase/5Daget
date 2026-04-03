"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface GuestResult {
  name: string;
  topic: string;
  source: string;
  relevance: number;
  recentEpisode: string;
}

const mockResults: GuestResult[] = [
  {
    name: "Sarah Chen",
    topic: "AI in Healthcare",
    source: "The AI Podcast RSS",
    relevance: 97,
    recentEpisode: "How LLMs Are Transforming Diagnostics",
  },
  {
    name: "Marcus Wright",
    topic: "Developer Productivity",
    source: "Changelog RSS Feed",
    relevance: 94,
    recentEpisode: "Building Autonomous Dev Tools",
  },
  {
    name: "Priya Sharma",
    topic: "Data Engineering",
    source: "Data Engineering Weekly",
    relevance: 91,
    recentEpisode: "Real-time Pipeline Architecture",
  },
  {
    name: "James O'Brien",
    topic: "Startup Growth",
    source: "Indie Hackers RSS",
    relevance: 88,
    recentEpisode: "From $0 to $10K MRR with AI Agents",
  },
  {
    name: "Elena Rodriguez",
    topic: "Machine Learning Ops",
    source: "MLOps Community Feed",
    relevance: 85,
    recentEpisode: "Deploying Models at Scale",
  },
];

const scanSteps = [
  "Connecting to RSS feeds...",
  "Scanning 2,847 podcast episodes...",
  "Analyzing guest profiles...",
  "Scoring relevance to your niche...",
  "Ranking top candidates...",
  "Done! Found 5 perfect-fit guests.",
];

export default function PodcastDemo() {
  const [isScanning, setIsScanning] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [results, setResults] = useState<GuestResult[]>([]);
  const [feedUrl, setFeedUrl] = useState(
    "https://feeds.example.com/tech-podcast"
  );

  const runDemo = () => {
    setIsScanning(true);
    setResults([]);
    setCurrentStep(0);

    scanSteps.forEach((_, i) => {
      setTimeout(
        () => {
          setCurrentStep(i);
          if (i === scanSteps.length - 1) {
            setTimeout(() => {
              setIsScanning(false);
              setResults(mockResults);
            }, 600);
          }
        },
        (i + 1) * 800
      );
    });
  };

  return (
    <section id="demo" className="py-32 px-6 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Watch the <span className="gradient-text">Agent</span> Work
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto">
            See how our agent scans RSS feeds to find ideal podcast guests in
            real time. This is what happens while you sleep.
          </p>
        </motion.div>

        <motion.div
          className="glass-card p-8 md:p-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Terminal header */}
          <div className="flex items-center gap-2 mb-6">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-3 text-sm text-white/30 font-mono">
              5daget-agent — podcast-guest-finder
            </span>
          </div>

          {/* Input area */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="flex-1">
              <label className="block text-xs text-white/30 mb-1.5 font-mono">
                RSS_FEED_URL
              </label>
              <input
                type="text"
                value={feedUrl}
                onChange={(e) => setFeedUrl(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white/80 font-mono text-sm focus:outline-none focus:border-purple-500/50 transition-colors"
                placeholder="Enter RSS feed URL..."
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={runDemo}
                disabled={isScanning}
                className="px-6 py-3 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-white font-semibold transition-all hover:shadow-lg hover:shadow-purple-500/25 whitespace-nowrap"
              >
                {isScanning ? "Scanning..." : "Run Agent"}
              </button>
            </div>
          </div>

          {/* Scan progress */}
          <AnimatePresence>
            {isScanning && (
              <motion.div
                className="mb-8 space-y-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {scanSteps.map((step, i) => (
                  <motion.div
                    key={step}
                    className={`font-mono text-sm flex items-center gap-2 ${
                      i <= currentStep ? "text-green-400" : "text-white/20"
                    }`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{
                      opacity: i <= currentStep ? 1 : 0.3,
                      x: 0,
                    }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                  >
                    <span>
                      {i < currentStep ? "✓" : i === currentStep ? "►" : "○"}
                    </span>
                    <span>{step}</span>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results */}
          <AnimatePresence>
            {results.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div className="text-sm text-white/30 font-mono mb-4">
                  agent.results — {results.length} guests found
                </div>
                <div className="space-y-3">
                  {results.map((guest, i) => (
                    <motion.div
                      key={guest.name}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg bg-white/[0.03] border border-white/5 hover:border-purple-500/20 transition-colors gap-3"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.1 }}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
                          {guest.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <div className="text-white font-medium">
                            {guest.name}
                          </div>
                          <div className="text-white/30 text-sm">
                            {guest.topic} — via {guest.source}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 sm:shrink-0">
                        <div className="text-xs text-white/20 font-mono hidden lg:block">
                          &quot;{guest.recentEpisode}&quot;
                        </div>
                        <div
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            guest.relevance >= 95
                              ? "bg-green-500/20 text-green-400"
                              : guest.relevance >= 90
                                ? "bg-cyan-500/20 text-cyan-400"
                                : "bg-purple-500/20 text-purple-400"
                          }`}
                        >
                          {guest.relevance}% match
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Empty state */}
          {!isScanning && results.length === 0 && (
            <div className="text-center py-12 text-white/20 font-mono text-sm">
              <div className="text-3xl mb-3">🤖</div>
              Click &quot;Run Agent&quot; to see the podcast guest finder in
              action
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
