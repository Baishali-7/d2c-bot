import { motion } from "framer-motion";
import {
  Bot,
  Zap,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Rocket,
  Shield,
  BarChart,
  Globe,
  Users,
  CheckCircle,
} from "lucide-react";

const orbitNodes = [
  { icon: ShoppingBag, label: "Store", angle: 0 },
  { icon: Bot, label: "Support", angle: 72 },
  { icon: Zap, label: "Promos", angle: 144 },
  { icon: Globe, label: "Global", angle: 216 },
  { icon: BarChart, label: "Insights", angle: 288 },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-30 bg-gradient-to-br from-gray-950 via-black to-gray-950">
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Main gradient orb */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-blue-500/20 via-purple-500/15 to-pink-500/20 blur-[120px] animate-pulse" />

        {/* Secondary orbs */}
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-cyan-500/15 to-emerald-500/10 blur-[100px]" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 blur-[80px]" />

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[1px] h-[1px] bg-white/30 rounded-full"
            animate={{
              x: [Math.random() * 100 - 50, Math.random() * 100 - 50],
              y: [Math.random() * 100 - 50, Math.random() * 100 - 50],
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

        {/* Grid pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(100, 100, 255, 0.1) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Animated lines */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-pulse" />
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-purple-500 to-transparent animate-pulse" />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-pink-900/30 border border-white/10 backdrop-blur-sm mb-8 group hover:border-blue-500/30 transition-all duration-300"
            >
              <Sparkles className="w-4 h-4 text-blue-400 group-hover:animate-spin" />
              <span className="text-sm font-medium bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Next-Gen AI Commerce Platform
              </span>
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            </motion.div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight">
              <span className="block text-white">Build Your D2C Empire</span>
              <span className="block mt-2">
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
                  Powered by Neural AI
                </span>
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed">
              Autonomous commerce infrastructure that learns, adapts, and
              scales. From zero to global brand—powered by artificial
              intelligence.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/30"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center justify-center gap-3">
                  Launch AI Store
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group px-8 py-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-white font-semibold text-lg hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <span className="flex items-center justify-center gap-3">
                  <Bot className="w-5 h-5" />
                  Demo AI Assistant
                </span>
              </motion.button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-2xl">
              {[
                { icon: Zap, text: "5-Min Setup", color: "text-yellow-400" },
                {
                  icon: Shield,
                  text: "Zero Maintenance",
                  color: "text-green-400",
                },
                { icon: Rocket, text: "Auto-Scaling", color: "text-pink-400" },
                {
                  icon: Users,
                  text: "24/7 AI Support",
                  color: "text-blue-400",
                },
                { icon: Globe, text: "Global Ready", color: "text-cyan-400" },
                {
                  icon: CheckCircle,
                  text: "No-Code",
                  color: "text-emerald-400",
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/5 backdrop-blur-sm border border-white/5 hover:border-white/10 transition-all duration-300 group"
                >
                  <div
                    className={`p-2 rounded-lg ${feature.color.replace(
                      "text-",
                      "bg-"
                    )}/10 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className={`w-5 h-5 ${feature.color}`} />
                  </div>
                  <span className="text-sm font-medium text-gray-300">
                    {feature.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: 3D Orbital Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] mx-auto">
              {/* Outer Glow Ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 blur-xl animate-pulse" />

              {/* Main Orbit Container */}
              <div className="absolute inset-0 rounded-full border border-white/10 backdrop-blur-sm bg-gradient-to-br from-white/5 to-transparent">
                {/* Animated Rings */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 60,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 rounded-full border border-blue-500/20"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-8 rounded-full border border-purple-500/20"
                />

                {/* Orbiting Nodes */}
                {orbitNodes.map((node, i) => {
                  const rad = (node.angle * Math.PI) / 180;
                  const r = 48;
                  const x = 50 + r * Math.cos(rad);
                  const y = 50 + r * Math.sin(rad);
                  const Icon = node.icon;
                  return (
                    <motion.div
                      key={i}
                      className="absolute w-14 h-14 -ml-7 -mt-7 rounded-xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center shadow-2xl"
                      style={{ left: `${x}%`, top: `${y}%` }}
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                        delay: i * 0.2,
                      }}
                      whileHover={{
                        scale: 1.2,
                        backgroundColor: "rgba(255,255,255,0.2)",
                      }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-medium text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity">
                        {node.label}
                      </div>
                    </motion.div>
                  );
                })}

                {/* Pulsing Center Hub */}
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-[140px] sm:inset-[180px] rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-2xl shadow-blue-500/30"
                >
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 opacity-70 blur-md" />
                  <div className="relative text-center">
                    <Bot className="w-12 h-12 text-white mx-auto mb-2" />
                    <span className="text-sm font-bold text-white tracking-wider">
                      D2C.Bot
                    </span>
                    <div className="absolute -inset-4 rounded-full border border-white/20 animate-ping opacity-20" />
                  </div>
                </motion.div>
              </div>

              {/* Floating Data Cards */}
              <motion.div
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-6 -right-6 bg-gradient-to-br from-blue-900/30 to-purple-900/30 backdrop-blur-sm rounded-2xl p-4 border border-white/10 shadow-2xl w-44"
              >
                <div className="flex items-center gap-2 mb-2">
                  <BarChart className="w-4 h-4 text-green-400" />
                  <span className="text-xs text-gray-300 font-medium">
                    Revenue Growth
                  </span>
                </div>
                <div className="text-2xl font-bold text-white">$28,451</div>
                <div className="text-xs text-green-400 flex items-center gap-1">
                  <span className="font-semibold">↑ 47% AI-optimized</span>
                </div>
              </motion.div>

              <motion.div
                animate={{
                  y: [0, 15, 0],
                  rotate: [0, -5, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -bottom-6 -left-6 bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-sm rounded-2xl p-4 border border-white/10 shadow-2xl w-44"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs text-gray-300 font-medium">
                    Active Stores
                  </span>
                </div>
                <div className="text-2xl font-bold text-white">1,247</div>
                <div className="text-xs text-cyan-400 flex items-center gap-1">
                  <span className="font-semibold">↑ 312 this week</span>
                </div>
              </motion.div>

              {/* Connection Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {orbitNodes.map((node, i) => {
                  const rad = (node.angle * Math.PI) / 180;
                  const r = 48;
                  const x1 = 50 + r * Math.cos(rad);
                  const y1 = 50 + r * Math.sin(rad);
                  return (
                    <motion.line
                      key={i}
                      x1={`${x1}%`}
                      y1={`${y1}%`}
                      x2="50%"
                      y2="50%"
                      stroke="url(#gradient)"
                      strokeWidth="0.5"
                      strokeOpacity="0.3"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.5, delay: i * 0.1 }}
                    />
                  );
                })}
                <defs>
                  <linearGradient
                    id="gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#c084fc" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating AI Elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="flex items-center gap-2 text-sm text-gray-400"
        >
          <Bot className="w-4 h-4" />
          <span>Real-time AI learning from 12,847+ stores</span>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
