import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  MessageCircle,
  CheckCircle,
  XCircle,
  Minus,
  ChevronRight,
  Shield,
  Zap,
  TrendingUp,
  Users,
  Globe,
  Brain,
  Target,
  BarChart,
  ArrowRight,
  Clock,
  Clock1,
  Puzzle,
  DollarSign,
  Layout,
  Code,
  Package,
  Grid,
  TrendingDown,
  Database,
  Palette,
  Copy,
  Tag,
  Swords,
  Layers,
  Split,
  Cpu,
  Star,
  Award,
  RefreshCw,
  Eye,
  Sliders,
  Rocket,
  Calendar,
  CreditCard,
  BookOpen,
  GraduationCap,
  AlertTriangle,
  AlertCircle,
  FileText,
  Settings,
  Building,
  Crown,
} from "lucide-react";

const questions = [
  {
    id: "shopify",
    question: "How is this different from Shopify?",
    icon: TrendingUp,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: "marketplace",
    question: "Why not sell only on marketplaces?",
    icon: Globe,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: "tools",
    question: "What about using multiple tools?",
    icon: Zap,
    gradient: "from-amber-500 to-orange-500",
  },
  {
    id: "ai",
    question: "How does the AI actually work?",
    icon: Brain,
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    id: "time",
    question: "How fast can I get started?",
    icon: Target,
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    id: "scaling",
    question: "Can it handle high growth?",
    icon: BarChart,
    gradient: "from-rose-500 to-red-500",
  },
];

const answers = {
  shopify: {
    text: "Shopify gives you a store builder — **D2C.Bot gives you a fully autonomous D2C business**. While Shopify requires you to assemble plugins and hire experts, our neural AI handles everything from inventory to marketing automatically.",
    highlights: [
      { icon: Zap, text: "5-min AI-guided setup vs hours of manual config" },
      { icon: Brain, text: "Built-in AI ops vs expensive third-party apps" },
      { icon: Users, text: "Zero maintenance vs constant updates" },
    ],
    comparison: [
      {
        feature: "Setup Time",
        directo: "5 minutes",
        other: "Hours-days",
        winner: "directo",
        directoIcon: Zap,
        otherIcon: Clock1,
      },
      {
        feature: "AI Capabilities",
        directo: "Built-in neural AI",
        other: "Paid apps required",
        winner: "directo",
        directoIcon: Brain,
        otherIcon: Puzzle,
      },
      {
        feature: "Monthly Cost",
        directo: "All-inclusive",
        other: "$300-2,000+",
        winner: "directo",
        directoIcon: DollarSign,
        otherIcon: TrendingUp,
      },
      {
        feature: "Learning Curve",
        directo: "No expertise needed",
        other: "Steep learning curve",
        winner: "directo",
        directoIcon: CheckCircle,
        otherIcon: XCircle,
      },
      {
        feature: "Customization",
        directo: "Template-based",
        other: "Full control",
        winner: "other",
        directoIcon: Layout,
        otherIcon: Code,
      },
      {
        feature: "App Ecosystem",
        directo: "Complete suite",
        other: "8,000+ apps",
        winner: "tie",
        directoIcon: Package,
        otherIcon: Grid,
      },
    ],
  },
  marketplace: {
    text: "Marketplaces like Amazon give you traffic but **take your margins, data, and customer relationships**. With D2C.Bot, you own everything while our AI drives traffic and optimizes conversions.",
    highlights: [
      { icon: DollarSign, text: "Keep 100% margin vs 15-40% marketplace fees" },
      { icon: Users, text: "Own customer data vs marketplace owns everything" },
      { icon: Shield, text: "Build your brand vs compete on price alone" },
    ],
    comparison: [
      {
        feature: "Customer Data",
        directo: "You own 100%",
        other: "Marketplace owns it",
        winner: "directo",
        directoIcon: Database,
        otherIcon: Lock,
      },
      {
        feature: "Profit Margins",
        directo: "Full margin (no fees)",
        other: "15-40% commission",
        winner: "directo",
        directoIcon: TrendingUp,
        otherIcon: TrendingDown,
      },
      {
        feature: "Brand Control",
        directo: "Complete control",
        other: "Limited branding",
        winner: "directo",
        directoIcon: Palette,
        otherIcon: Copy,
      },
      {
        feature: "Built-in Traffic",
        directo: "AI-driven growth",
        other: "Marketplace traffic",
        winner: "tie",
        directoIcon: Target,
        otherIcon: Users,
      },
      {
        feature: "Pricing Freedom",
        directo: "Set your prices",
        other: "Price wars common",
        winner: "directo",
        directoIcon: DollarSign,
        otherIcon: Tag,
      },
      {
        feature: "Competition",
        directo: "Your brand only",
        other: "Thousands of sellers",
        winner: "directo",
        directoIcon: Shield,
        otherIcon: Swords,
      },
    ],
  },
  tools: {
    text: "Most D2C brands stitch together 6-8 tools — Shopify + Klaviyo + Zendesk + Recharge + ... **D2C.Bot replaces your entire stack** with one intelligent platform that learns and improves.",
    highlights: [
      { icon: Package, text: "One platform vs 6-8 separate tools" },
      { icon: Zap, text: "Unified data vs fragmented analytics" },
      { icon: Brain, text: "AI connects everything vs manual integrations" },
    ],
    comparison: [
      {
        feature: "Total Tools",
        directo: "One platform",
        other: "6-8 tools",
        winner: "directo",
        directoIcon: Package,
        otherIcon: Layers,
      },
      {
        feature: "Data Integration",
        directo: "Fully unified",
        other: "Fragmented",
        winner: "directo",
        directoIcon: Database,
        otherIcon: Split,
      },
      {
        feature: "Monthly Cost",
        directo: "Flat AI fee",
        other: "$500-2,000+",
        winner: "directo",
        directoIcon: DollarSign,
        otherIcon: TrendingUp,
      },
      {
        feature: "Setup Time",
        directo: "Minutes",
        other: "Weeks",
        winner: "directo",
        directoIcon: Zap,
        otherIcon: Clock,
      },
      {
        feature: "AI Integration",
        directo: "Built-in",
        other: "Limited AI",
        winner: "directo",
        directoIcon: Brain,
        otherIcon: Cpu,
      },
      {
        feature: "Best-in-class",
        directo: "Optimized suite",
        other: "Specialized tools",
        winner: "tie",
        directoIcon: Star,
        otherIcon: Award,
      },
    ],
  },
  ai: {
    text: "Our **neural AI system** learns from millions of data points across 12,000+ stores. It predicts demand, automates marketing, optimizes pricing, and handles support — getting smarter every day.",
    highlights: [
      { icon: Brain, text: "Learns from 12,000+ live stores" },
      { icon: TrendingUp, text: "Real-time predictions & optimizations" },
      { icon: Zap, text: "Automates 85% of daily operations" },
    ],
    comparison: [
      {
        feature: "AI Learning",
        directo: "Neural network",
        other: "Rule-based",
        winner: "directo",
        directoIcon: Brain,
        otherIcon: Cpu,
      },
      {
        feature: "Data Training",
        directo: "12,000+ stores",
        other: "Limited data",
        winner: "directo",
        directoIcon: Database,
        otherIcon: FileText,
      },
      {
        feature: "Automation",
        directo: "85% of tasks",
        other: "Basic automation",
        winner: "directo",
        directoIcon: Zap,
        otherIcon: Settings,
      },
      {
        feature: "Predictions",
        directo: "94% accuracy",
        other: "Basic forecasting",
        winner: "directo",
        directoIcon: TrendingUp,
        otherIcon: BarChart,
      },
      {
        feature: "Adaptation",
        directo: "Real-time",
        other: "Manual updates",
        winner: "directo",
        directoIcon: RefreshCw,
        otherIcon: Clock,
      },
      {
        feature: "Transparency",
        directo: "AI insights",
        other: "More control",
        winner: "tie",
        directoIcon: Eye,
        otherIcon: Sliders,
      },
    ],
  },
  time: {
    text: "Launch a **fully operational D2C business in 5 minutes**. Answer a few questions to our AI, and we'll build your store, configure payments, set up shipping, and activate marketing — instantly.",
    highlights: [
      { icon: Zap, text: "5-minute AI-guided setup" },
      { icon: CheckCircle, text: "No technical skills required" },
      { icon: Rocket, text: "Start selling immediately" },
    ],
    comparison: [
      {
        feature: "Setup Time",
        directo: "5 minutes",
        other: "Hours-days",
        winner: "directo",
        directoIcon: Zap,
        otherIcon: Clock,
      },
      {
        feature: "Technical Skill",
        directo: "None needed",
        other: "Some required",
        winner: "directo",
        directoIcon: Users,
        otherIcon: Code,
      },
      {
        feature: "Go-live Speed",
        directo: "Immediate",
        other: "Days-weeks",
        winner: "directo",
        directoIcon: Rocket,
        otherIcon: Calendar,
      },
      {
        feature: "Initial Cost",
        directo: "$0 setup",
        other: "$29-299",
        winner: "directo",
        directoIcon: DollarSign,
        otherIcon: CreditCard,
      },
      {
        feature: "Training",
        directo: "AI-guided",
        other: "Self-learning",
        winner: "tie",
        directoIcon: BookOpen,
        otherIcon: GraduationCap,
      },
      {
        feature: "Customization",
        directo: "Quick start",
        other: "Slow but deep",
        winner: "other",
        directoIcon: Zap,
        otherIcon: Layout,
      },
    ],
  },
  scaling: {
    text: "Our **auto-scaling AI infrastructure** handles everything from 10 to 10,000 daily orders. The system automatically optimizes for traffic spikes, inventory demands, and seasonal growth.",
    highlights: [
      { icon: TrendingUp, text: "Auto-scales to 10,000+ daily orders" },
      { icon: Zap, text: "Handles Black Friday traffic spikes" },
      { icon: Brain, text: "AI optimizes costs as you grow" },
    ],
    comparison: [
      {
        feature: "Max Orders/Day",
        directo: "10,000+",
        other: "Varies by plan",
        winner: "directo",
        directoIcon: TrendingUp,
        otherIcon: BarChart,
      },
      {
        feature: "Traffic Spikes",
        directo: "Auto-scaled",
        other: "Can crash",
        winner: "directo",
        directoIcon: Zap,
        otherIcon: AlertTriangle,
      },
      {
        feature: "Cost Efficiency",
        directo: "AI-optimized",
        other: "Linear scaling",
        winner: "directo",
        directoIcon: DollarSign,
        otherIcon: TrendingUp,
      },
      {
        feature: "Global Scaling",
        directo: "Built-in",
        other: "Plugins needed",
        winner: "directo",
        directoIcon: Globe,
        otherIcon: Map,
      },
      {
        feature: "Downtime",
        directo: "0.01%",
        other: "0.1-1%",
        winner: "directo",
        directoIcon: Shield,
        otherIcon: AlertCircle,
      },
      {
        feature: "Enterprise",
        directo: "Growing",
        other: "Mature",
        winner: "tie",
        directoIcon: Building,
        otherIcon: Crown,
      },
    ],
  },
};

const CompetitiveComparison = () => {
  const [selected, setSelected] = useState("shopify");
  const answer = answers[selected];

  return (
    <section
      className="relative py-32 overflow-hidden bg-gradient-to-b from-black via-gray-950 to-black"
      id="comparison"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-3xl" />

        {/* Animated grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-pink-900/30 border border-white/10 backdrop-blur-sm mb-6"
          >
            <Brain className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Neural Comparison Engine
            </span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="block text-white">Why D2C.Bot</span>
            <span className="block mt-2">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Outperforms Everything Else
              </span>
            </span>
          </h2>

          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Don't take our word for it — ask our AI comparison bot and see
            data-driven insights based on 12,000+ live stores.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Question Selection Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {questions.map((q) => {
              const Icon = q.icon;
              const isActive = selected === q.id;

              return (
                <motion.button
                  key={q.id}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelected(q.id)}
                  className={`relative group p-5 rounded-xl border transition-all duration-300 text-left ${
                    isActive
                      ? `border-transparent bg-gradient-to-br ${q.gradient} text-white shadow-2xl`
                      : "bg-gradient-to-br from-gray-900/50 to-black/50 border-white/10 hover:border-white/30"
                  }`}
                >
                  {/* Hover glow */}
                  {!isActive && (
                    <div
                      className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 bg-gradient-to-br ${q.gradient} blur transition-opacity duration-300`}
                    />
                  )}

                  <div className="relative flex items-start gap-4">
                    <div
                      className={`p-3 rounded-lg ${
                        isActive
                          ? "bg-white/20"
                          : "bg-gradient-to-br from-gray-900/50 to-black/50 group-hover:bg-white/10"
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 ${
                          isActive
                            ? "text-white"
                            : "text-gray-400 group-hover:text-white"
                        }`}
                      />
                    </div>

                    <div className="flex-1">
                      <div
                        className={`text-sm font-semibold mb-2 ${
                          isActive
                            ? "text-white"
                            : "text-gray-300 group-hover:text-white"
                        }`}
                      >
                        {q.question}
                      </div>
                      <div className="flex items-center text-xs text-gray-500 group-hover:text-gray-400">
                        <span>Ask AI comparison</span>
                        <ChevronRight className="w-3 h-3 ml-1" />
                      </div>
                    </div>

                    {/* Active indicator */}
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center"
                      >
                        <CheckCircle className="w-4 h-4 text-white" />
                      </motion.div>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* AI Answer */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="relative"
            >
              {/* Glow effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur opacity-30" />

              {/* Main card */}
              <div className="relative rounded-3xl bg-gradient-to-br from-gray-900/80 to-black/80 border border-white/10 backdrop-blur-xl overflow-hidden">
                {/* AI Header */}
                <div className="p-6 border-b border-white/10 bg-gradient-to-r from-gray-900/50 to-black/50">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-white">
                        Neural AI Analysis
                      </div>
                      <div className="text-sm text-gray-400">
                        Based on data from 12,847+ live stores • Updated in
                        real-time
                      </div>
                    </div>
                    <div className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-green-900/30 to-emerald-900/30 border border-green-500/20">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-xs font-medium text-green-400">
                        Live AI Analysis
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  {/* Answer Text */}
                  <div className="flex items-start gap-4 mb-8">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-white/10 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-lg text-gray-200 leading-relaxed mb-4">
                        {answer.text.replace(/\*\*(.*?)\*\*/g, "$1")}
                      </p>

                      {/* Highlights */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                        {answer.highlights.map((highlight, i) => {
                          const Icon = highlight.icon;
                          return (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1 }}
                              className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10"
                            >
                              <div className="p-2 rounded-lg bg-blue-900/20">
                                <Icon className="w-4 h-4 text-blue-400" />
                              </div>
                              <span className="text-sm text-gray-300">
                                {highlight.text}
                              </span>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Comparison Table */}
                  <div>
                    <div className="text-lg font-bold text-white mb-4">
                      Feature-by-Feature Comparison
                    </div>
                    <div className="rounded-xl overflow-hidden border border-white/10">
                      {/* Table Header */}
                      <div className="grid grid-cols-12 bg-gradient-to-r from-gray-900/50 to-black/50 text-sm">
                        <div className="col-span-4 p-4 text-gray-400 font-medium">
                          Feature
                        </div>
                        <div className="col-span-4 p-4 text-center">
                          <div className="inline-flex items-center gap-2 text-blue-400 font-semibold">
                            <Brain className="w-4 h-4" />
                            D2C.Bot
                          </div>
                        </div>
                        <div className="col-span-4 p-4 text-center">
                          <div className="inline-flex items-center gap-2 text-gray-400 font-semibold">
                            Alternatives
                          </div>
                        </div>
                      </div>

                      {/* Table Rows */}
                      {answer.comparison.map((row, i) => {
                        const DirectoIcon = row.directoIcon;
                        const OtherIcon = row.otherIcon;
                        return (
                          <motion.div
                            key={row.feature}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className={`grid grid-cols-12 items-center ${
                              i % 2 === 0 ? "bg-gray-900/20" : "bg-black/20"
                            } hover:bg-white/5 transition-colors`}
                          >
                            <div className="col-span-4 p-4">
                              <div className="text-sm font-medium text-white">
                                {row.feature}
                              </div>
                            </div>

                            <div className="col-span-4 p-4">
                              <div
                                className={`flex items-center justify-center gap-3 ${
                                  row.winner === "directo"
                                    ? "text-blue-400"
                                    : "text-gray-400"
                                }`}
                              >
                                {row.winner === "directo" && (
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-6 h-6 rounded-full bg-green-900/30 flex items-center justify-center"
                                  >
                                    <CheckCircle className="w-3 h-3 text-green-400" />
                                  </motion.div>
                                )}
                                {row.winner === "tie" && (
                                  <div className="w-6 h-6 rounded-full bg-gray-900/30 flex items-center justify-center">
                                    <Minus className="w-3 h-3 text-gray-400" />
                                  </div>
                                )}
                                <div className="flex items-center gap-2">
                                  {DirectoIcon && (
                                    <DirectoIcon className="w-4 h-4" />
                                  )}
                                  <span className="text-sm font-medium">
                                    {row.directo}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="col-span-4 p-4">
                              <div
                                className={`flex items-center justify-center gap-3 ${
                                  row.winner === "other"
                                    ? "text-red-400"
                                    : "text-gray-400"
                                }`}
                              >
                                {row.winner === "other" && (
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-6 h-6 rounded-full bg-red-900/30 flex items-center justify-center"
                                  >
                                    <CheckCircle className="w-3 h-3 text-red-400" />
                                  </motion.div>
                                )}
                                {row.winner === "tie" && (
                                  <div className="w-6 h-6 rounded-full bg-gray-900/30 flex items-center justify-center">
                                    <Minus className="w-3 h-3 text-gray-400" />
                                  </div>
                                )}
                                {row.winner === "directo" && (
                                  <div className="w-6 h-6 rounded-full bg-gray-900/30 flex items-center justify-center">
                                    <XCircle className="w-3 h-3 text-gray-600" />
                                  </div>
                                )}
                                <div className="flex items-center gap-2">
                                  {OtherIcon && (
                                    <OtherIcon className="w-4 h-4" />
                                  )}
                                  <span className="text-sm">{row.other}</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="mt-8 pt-8 border-t border-white/10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                      <div>
                        <div className="text-lg font-bold text-white mb-2">
                          Ready to experience the difference?
                        </div>
                        <div className="text-gray-400">
                          Join 12,847+ brands that switched to AI-powered
                          commerce
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold flex items-center gap-3 hover:shadow-xl hover:shadow-blue-500/30 transition-all"
                      >
                        <Brain className="w-5 h-5" />
                        Launch Your AI Store
                        <ArrowRight className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Stats Footer */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-6 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                99.9% Uptime SLA
              </span>
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                5-Minute Setup
              </span>
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                12,847+ Stores
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompetitiveComparison;
