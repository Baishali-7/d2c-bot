import { motion } from "framer-motion";
import {
  ShoppingBag,
  Bot,
  Zap,
  TrendingUp,
  Globe,
  Headphones,
  Cpu,
  Sparkles,
  Target,
  Shield,
  Clock,
  Users,
  BarChart3,
  Rocket,
  Brain,
} from "lucide-react";

const features = [
  {
    icon: ShoppingBag,
    title: "AI Store Builder",
    description:
      "Generate a fully functional D2C store in minutes—products, payments, shipping configured by neural networks.",
    gradient: "from-blue-500 to-cyan-500",
    iconColor: "text-blue-400",
  },
  {
    icon: Brain,
    title: "Neural Inventory",
    description:
      "Self-learning AI predicts demand, auto-restocks inventory, and optimizes warehouse placement globally.",
    gradient: "from-purple-500 to-pink-500",
    iconColor: "text-purple-400",
  },
  {
    icon: Zap,
    title: "Smart Campaigns",
    description:
      "AI generates dynamic promotions with real-time ROI simulation and predictive customer targeting.",
    gradient: "from-amber-500 to-orange-500",
    iconColor: "text-amber-400",
  },
  {
    icon: Headphones,
    title: "24/7 AI Support",
    description:
      "Multi-lingual AI agents handle 95% of queries—tickets reduced by 80% while maintaining 4.9/5 satisfaction.",
    gradient: "from-emerald-500 to-teal-500",
    iconColor: "text-emerald-400",
  },
  {
    icon: BarChart3,
    title: "Predictive Analytics",
    description:
      "Real-time dashboards with AI-generated insights and automated optimization recommendations.",
    gradient: "from-violet-500 to-fuchsia-500",
    iconColor: "text-violet-400",
  },
  {
    icon: Globe,
    title: "Global Intelligence",
    description:
      "Auto-localize pricing, translate content, and optimize shipping across 150+ countries instantly.",
    gradient: "from-rose-500 to-red-500",
    iconColor: "text-rose-400",
  },
  {
    icon: Cpu,
    title: "Auto-Scaling",
    description:
      "Infrastructure that automatically scales during traffic spikes—handles Black Friday without sweat.",
    gradient: "from-cyan-500 to-blue-500",
    iconColor: "text-cyan-400",
  },
  {
    icon: Target,
    title: "Precision Marketing",
    description:
      "AI identifies high-value customer segments and creates hyper-personalized marketing sequences.",
    gradient: "from-indigo-500 to-purple-500",
    iconColor: "text-indigo-400",
  },
  {
    icon: Rocket,
    title: "Launch Suite",
    description:
      "Everything you need to launch, validate, and scale new products in record time.",
    gradient: "from-orange-500 to-amber-500",
    iconColor: "text-orange-400",
  },
];

const FeaturesGrid = () => {
  return (
    <section
      id="feature"
      className="relative py-32 overflow-hidden bg-gradient-to-b from-black via-gray-950 to-black"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)`,
            backgroundSize: "50px 50px",
          }}
        />

        {/* Floating orbs */}
        <div className="absolute top-1/4 -left-24 w-96 h-96 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-1/4 -right-24 w-96 h-96 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-3xl" />

        {/* Animated dots */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
            animate={{
              y: [0, Math.random() * 40 - 20],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-pink-900/30 border border-white/10 backdrop-blur-sm mb-6"
          >
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Powered by Neural Networks
            </span>
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="block text-white">
              Everything Your Brand Needs,
            </span>
            <span className="block mt-2">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Automated by AI
              </span>
            </span>
          </h2>

          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Replace your entire tool stack with one intelligent platform that
            learns, adapts, and scales with your business—24/7 autonomous
            operations.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  transition: { duration: 0.3 },
                }}
                className="group relative"
              >
                {/* Card Glow Effect */}
                <div
                  className={`absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 blur transition duration-500 bg-gradient-to-r ${feature.gradient}`}
                />

                {/* Main Card */}
                <div className="relative h-full rounded-2xl bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10 backdrop-blur-sm p-8 transition-all duration-300 group-hover:border-white/20">
                  {/* Icon Container */}
                  <div className="relative mb-6">
                    <div
                      className={`absolute inset-0 rounded-xl bg-gradient-to-br ${feature.gradient} opacity-10 blur-sm`}
                    />
                    <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-gray-900 to-black border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className={`w-7 h-7 ${feature.iconColor}`} />
                    </div>

                    {/* Floating Indicator */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute -inset-2 border border-white/5 rounded-xl"
                    />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                    {feature.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed mb-6">
                    {feature.description}
                  </p>

                  {/* Interactive Elements */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span>Real-time AI</span>
                    </div>

                    <motion.div
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-1 text-sm font-medium bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent cursor-pointer"
                    >
                      <span>Learn more</span>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </motion.div>
                  </div>

                  {/* Hover Effect Lines */}
                  <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute -bottom-3 -left-3 w-6 h-6 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            );
          })}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          {[
            { value: "12.8K", label: "Stores Powered", icon: ShoppingBag },
            { value: "98.7%", label: "Uptime SLA", icon: Shield },
            { value: "247M", label: "Orders Processed", icon: TrendingUp },
            { value: "89%", label: "Cost Reduction", icon: Users },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-white/10 mb-4">
                  <Icon className="w-6 h-6 text-blue-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
