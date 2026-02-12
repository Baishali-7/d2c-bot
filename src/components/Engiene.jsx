import { useState } from "react";
import { motion } from "framer-motion";
import {
  Zap,
  Tag,
  TrendingUp,
  Users,
  Package,
  Sparkles,
  Target,
  BarChart,
  Rocket,
  Brain,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

const goals = [
  {
    id: "aov",
    label: "Boost AOV",
    icon: TrendingUp,
    description: "Increase average order value",
    gradient: "from-blue-500 to-cyan-500",
    iconColor: "text-blue-400",
  },
  {
    id: "clear",
    label: "Clear Stock",
    icon: Package,
    description: "Move excess inventory fast",
    gradient: "from-purple-500 to-pink-500",
    iconColor: "text-purple-400",
  },
  {
    id: "acquire",
    label: "Grow Users",
    icon: Users,
    description: "Acquire new customers",
    gradient: "from-amber-500 to-orange-500",
    iconColor: "text-amber-400",
  },
  {
    id: "retain",
    label: "Retain Users",
    icon: Target,
    description: "Increase repeat purchases",
    gradient: "from-emerald-500 to-teal-500",
    iconColor: "text-emerald-400",
  },
  {
    id: "launch",
    label: "Launch Product",
    icon: Rocket,
    description: "Create buzz for new items",
    gradient: "from-violet-500 to-fuchsia-500",
    iconColor: "text-violet-400",
  },
  {
    id: "seasonal",
    label: "Seasonal Boost",
    icon: BarChart,
    description: "Capitalize on peak seasons",
    gradient: "from-rose-500 to-red-500",
    iconColor: "text-rose-400",
  },
];

const generatedPromos = {
  aov: {
    code: "SPEND100GET15",
    type: "15% off orders above $100",
    impact: "Projected +28% AOV lift | Expected revenue: $12,400",
    suggestion:
      "Bundle top-performing products with 'Complete Set' discount. AI detected 73% of customers viewing multiple items.",
    stats: [
      { label: "Projected AOV", value: "$124", change: "+28%" },
      { label: "New Customers", value: "89", change: "+15%" },
      { label: "ROI", value: "4.2x", change: "+42%" },
    ],
  },
  clear: {
    code: "FLASH40OFF",
    type: "40% off selected items",
    impact: "Move 85% of stale inventory in 48 hours | Clear $8,500 in stock",
    suggestion:
      "Target items with >60 days shelf time. Run weekend flash sale with countdown timer for urgency.",
    stats: [
      { label: "Stock Cleared", value: "85%", change: "48h" },
      { label: "Revenue", value: "$8.5K", change: "+65%" },
      { label: "Space Saved", value: "240 sqft", change: "Clear" },
    ],
  },
  acquire: {
    code: "WELCOME20",
    type: "20% off first purchase",
    impact: "Acquire 420 new customers in 14 days | LTV increase: $1,240",
    suggestion:
      "Pair with referral bonus: 'Give $10, Get $10' for viral growth. Integrate with social sharing.",
    stats: [
      { label: "New Users", value: "420", change: "14 days" },
      { label: "CAC", value: "$8.40", change: "-32%" },
      { label: "LTV Increase", value: "$1,240", change: "+18%" },
    ],
  },
  retain: {
    code: "LOYALTY25",
    type: "25% off for members",
    impact: "Increase repeat purchases by 45% | Customer retention boost",
    suggestion:
      "Create VIP tier with early access and exclusive offers. Personalize based on purchase history.",
    stats: [
      { label: "Retention", value: "45%", change: "+18%" },
      { label: "Repeat Rate", value: "3.2x", change: "+35%" },
      { label: "CLV", value: "$890", change: "+42%" },
    ],
  },
  launch: {
    code: "LAUNCH30",
    type: "30% off new collection",
    impact: "Generate 1,200 pre-orders | Social buzz: 5.2K mentions",
    suggestion:
      "Create scarcity with limited quantities. Use influencer seeding for pre-launch hype.",
    stats: [
      { label: "Pre-orders", value: "1,200", change: "Launch" },
      { label: "Waitlist", value: "4.8K", change: "+240%" },
      { label: "Social Buzz", value: "5.2K", change: "Mentions" },
    ],
  },
  seasonal: {
    code: "HOLIDAY35",
    type: "35% off seasonal items",
    impact: "Capture 38% market share | $42K seasonal revenue",
    suggestion:
      "Create gift bundles with festive packaging. Use urgency messaging for holiday deadlines.",
    stats: [
      { label: "Market Share", value: "38%", change: "+22%" },
      { label: "Revenue", value: "$42K", change: "Season" },
      { label: "Conversion", value: "9.8%", change: "+310%" },
    ],
  },
};

const PromotionsEngine = () => {
  const [selectedGoal, setSelectedGoal] = useState("aov");
  const [isGenerating, setIsGenerating] = useState(false);

  const promo = generatedPromos[selectedGoal];

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 1500);
  };

  return (
    <section
      className="relative py-32 overflow-hidden bg-gradient-to-b from-gray-950 via-black to-gray-950"
      id="engine"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-3xl" />

        {/* Animated grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-pink-900/30 border border-white/10 backdrop-blur-sm mb-6"
          >
            <Brain className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Neural Campaign Engine
            </span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="block text-white">AI-Powered Promotions</span>
            <span className="block mt-2">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                That Learn & Optimize
              </span>
            </span>
          </h2>

          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Set your goal. Our neural engine analyzes millions of data points to
            generate hyper-optimized campaigns with real-time performance
            predictions.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Goal Selection Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            {goals.map((goal) => {
              const Icon = goal.icon;
              const isActive = selectedGoal === goal.id;

              return (
                <motion.button
                  key={goal.id}
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedGoal(goal.id)}
                  className={`relative text-white group p-4 rounded-xl border transition-all duration-300 ${
                    isActive
                      ? `border-transparent bg-gradient-to-br ${
                          goal.gradient
                        } text-white shadow-2xl shadow-${
                          goal.gradient.split("from-")[1].split("-")[0]
                        }-500/30`
                      : "bg-white/5 border-white/10 hover:border-white/30 hover:bg-white/10"
                  }`}
                >
                  {/* Hover glow */}
                  {!isActive && (
                    <div
                      className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 bg-gradient-to-br ${goal.gradient} blur transition-opacity duration-300`}
                    />
                  )}

                  <div className="relative">
                    <div
                      className={`flex items-center justify-center w-12 h-12 rounded-lg mb-3 ${
                        isActive
                          ? "bg-white/20"
                          : "bg-white/5 group-hover:bg-white/10"
                      }`}
                    >
                      <Icon
                        className={`w-6 h-6 ${
                          isActive ? "text-white" : goal.iconColor
                        }`}
                      />
                    </div>

                    <div className="text-sm font-semibold mb-1">
                      {goal.label}
                    </div>
                    <div
                      className={`text-xs ${
                        isActive ? "text-white/80" : "text-gray-400"
                      }`}
                    >
                      {goal.description}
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

          {/* AI Generated Campaign */}
          <motion.div
            key={selectedGoal}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="relative"
          >
            {/* Glow effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-30" />

            {/* Main card */}
            <div className="relative rounded-2xl bg-gradient-to-br from-gray-900/80 to-black/80 border border-white/10 backdrop-blur-xl p-8">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-white/10 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-400">
                      AI-Generated Campaign
                    </div>
                    <div className="text-xl font-bold text-white">
                      {goals.find((g) => g.id === selectedGoal)?.label} Strategy
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className={`px-6 py-3 rounded-lg font-semibold text-sm flex items-center gap-2 transition-all ${
                    isGenerating
                      ? "bg-gray-800 text-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/30"
                  }`}
                >
                  {isGenerating ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      />
                      Regenerating...
                    </>
                  ) : (
                    <>
                      <Brain className="w-4 h-4" />
                      Regenerate AI Strategy
                    </>
                  )}
                </motion.button>
              </div>

              <div className="grid lg:grid-cols-3 gap-8">
                {/* Promo Details */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Promo Code */}
                  <div>
                    <div className="text-sm font-medium text-gray-400 mb-3">
                      Promotion Details
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <div className="text-xs text-gray-500 mb-2">
                          Promo Code
                        </div>
                        <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-white/10">
                          <Tag className="w-5 h-5 text-blue-400" />
                          <span className="font-mono text-xl font-bold text-white">
                            {promo.code}
                          </span>
                          <button className="ml-auto text-sm text-blue-400 hover:text-blue-300">
                            Copy
                          </button>
                        </div>
                      </div>

                      <div>
                        <div className="text-xs text-gray-500 mb-2">
                          Discount Type
                        </div>
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                          <div className="text-lg font-semibold text-white">
                            {promo.type}
                          </div>
                          <div className="text-sm text-gray-400 mt-1">
                            Auto-applies at checkout
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Impact & Suggestions */}
                  <div className="grid sm:grid-cols-2 gap-8">
                    <div>
                      <div className="text-sm font-medium text-gray-400 mb-3">
                        Projected Impact
                      </div>
                      <div className="p-4 rounded-xl bg-gradient-to-br from-green-900/20 to-emerald-900/20 border border-green-500/20">
                        <div className="text-white leading-relaxed">
                          {promo.impact}
                        </div>
                        <div className="flex items-center gap-2 mt-3 text-sm text-green-400">
                          <Zap className="w-4 h-4" />
                          <span>High-confidence prediction (94% accuracy)</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="text-sm font-medium text-gray-400 mb-3">
                        AI Recommendations
                      </div>
                      <div className="p-4 rounded-xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20">
                        <div className="text-white leading-relaxed">
                          {promo.suggestion}
                        </div>
                        <div className="flex items-center gap-2 mt-3 text-sm text-purple-400">
                          <Sparkles className="w-4 h-4" />
                          <span>Based on 12,847 similar campaigns</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats Panel */}
                <div>
                  <div className="text-sm font-medium text-gray-400 mb-3">
                    Performance Metrics
                  </div>
                  <div className="space-y-4">
                    {promo.stats.map((stat, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
                      >
                        <div className="flex justify-between items-center mb-2">
                          <div className="text-sm text-gray-400">
                            {stat.label}
                          </div>
                          <div
                            className={`px-2 py-1 rounded text-xs font-semibold ${
                              stat.change.includes("+")
                                ? "bg-green-900/30 text-green-400"
                                : stat.change.includes("-")
                                ? "bg-red-900/30 text-red-400"
                                : "bg-blue-900/30 text-blue-400"
                            }`}
                          >
                            {stat.change}
                          </div>
                        </div>
                        <div className="text-2xl font-bold text-white">
                          {stat.value}
                        </div>
                      </motion.div>
                    ))}

                    {/* Activate Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full mt-6 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold flex items-center justify-center gap-3 hover:shadow-xl hover:shadow-blue-500/30 transition-all"
                    >
                      <Rocket className="w-5 h-5" />
                      Launch Campaign Now
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>

                    <div className="text-center text-xs text-gray-500 mt-3">
                      Campaign will go live instantly. AI will optimize in
                      real-time.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Footnote */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 text-sm text-gray-500">
              <Brain className="w-4 h-4" />
              <span>
                AI analyzes real-time data from 28,000+ live campaigns
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromotionsEngine;
