import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  ArrowRight,
  Send,
  CheckCircle,
  Rocket,
  Users,
  Store,
  Headphones,
  Globe,
  Zap,
  Brain,
  Shield,
  Clock,
  TrendingUp,
  Sparkles,
  MessageSquare,
  Mail,
  Building,
  FileText,
  Github,
  Twitter,
  Linkedin,
  Instagram,
  Code,
  Edit,
  Activity,
} from "lucide-react";

const trustStats = [
  {
    value: "12,847+",
    label: "Brands Powered",
    icon: Users,
    color: "text-blue-400",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    value: "150+",
    label: "Countries",
    icon: Globe,
    color: "text-green-400",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    value: "99.9%",
    label: "Uptime SLA",
    icon: Shield,
    color: "text-purple-400",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    value: "3 min 42s",
    label: "Avg Setup",
    icon: Clock,
    color: "text-amber-400",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    value: "$2.4B",
    label: "Revenue Generated",
    icon: TrendingUp,
    color: "text-rose-400",
    gradient: "from-rose-500 to-red-500",
  },
  {
    value: "28%",
    label: "Avg Cost Reduction",
    icon: Zap,
    color: "text-cyan-400",
    gradient: "from-cyan-500 to-blue-500",
  },
];

const CTASection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    brand: "",
    stage: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const stages = [
    { id: "idea", label: "Just an idea", icon: Sparkles },
    { id: "prelaunch", label: "Pre-launch", icon: Rocket },
    { id: "selling", label: "Already selling", icon: Store },
    { id: "scaling", label: "Scaling D2C", icon: TrendingUp },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      className="relative py-32 overflow-hidden bg-gradient-to-b from-black via-gray-950 to-black"
      id="pricing"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-3xl" />

        {/* Animated dots */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/20 rounded-full"
            animate={{
              y: [0, Math.random() * 40 - 20],
              opacity: [0.2, 0.8, 0.2],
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
        {/* Trust Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-pink-900/30 border border-white/10 backdrop-blur-sm mb-6">
              <Shield className="w-4 h-4 text-green-400" />
              <span className="text-sm font-medium bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Trusted by Industry Leaders
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
              <span className="text-white">Join 12,847+ Brands</span>
              <span className="block">
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  That Scaled with AI
                </span>
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {trustStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div
                    className={`absolute -inset-0.5 rounded-xl opacity-0 group-hover:opacity-100 blur transition duration-500 bg-gradient-to-r ${stat.gradient}`}
                  />
                  <div className="relative p-6 rounded-xl bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10 backdrop-blur-sm text-center group-hover:border-white/20 transition-all">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-gray-900 to-black border border-white/10 mb-4">
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto mb-24"
        >
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur opacity-30" />

            {/* Main container */}
            <div className="relative rounded-3xl bg-gradient-to-br from-gray-900/80 to-black/80 border border-white/10 backdrop-blur-xl overflow-hidden">
              <div className="grid lg:grid-cols-2">
                {/* Left: AI Assistant */}
                <div className="p-8 lg:p-12 flex flex-col justify-center relative overflow-hidden">
                  {/* Background pattern */}
                  <div
                    className="absolute inset-0 opacity-5"
                    style={{
                      backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.1) 1px, transparent 0)`,
                      backgroundSize: "30px 30px",
                    }}
                  />

                  <div className="relative">
                    <div className="inline-flex items-center gap-3 mb-6">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                        <Brain className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-400">
                          AI Growth Assistant
                        </div>
                        <div className="text-lg font-bold text-white">
                          Ready to launch with AI?
                        </div>
                      </div>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight text-white">
                      Get Your Custom{" "}
                      <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        AI Launch Plan
                      </span>
                    </h2>

                    <p className="text-gray-400 leading-relaxed mb-8">
                      Tell us about your brand and our neural AI will create a
                      personalized launch strategy, complete with timeline,
                      automation setup, and growth projections.
                    </p>

                    <div className="space-y-4 mb-8">
                      {[
                        {
                          icon: Sparkles,
                          text: "AI-generated store in 5 minutes",
                          color: "text-blue-400",
                        },
                        {
                          icon: Zap,
                          text: "24/7 automated operations",
                          color: "text-purple-400",
                        },
                        {
                          icon: Brain,
                          text: "Personalized growth predictions",
                          color: "text-pink-400",
                        },
                        {
                          icon: Globe,
                          text: "Global expansion strategy",
                          color: "text-cyan-400",
                        },
                      ].map((item, index) => {
                        const Icon = item.icon;
                        return (
                          <motion.div
                            key={item.text}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center gap-4"
                          >
                            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10 flex items-center justify-center">
                              <Icon className={`w-5 h-5 ${item.color}`} />
                            </div>
                            <span className="text-gray-300">{item.text}</span>
                          </motion.div>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-green-900/20 to-emerald-900/20 border border-green-500/20">
                      <div className="flex-shrink-0">
                        <Shield className="w-5 h-5 text-green-400" />
                      </div>
                      <div className="text-sm text-gray-300">
                        <span className="font-semibold text-green-400">
                          Zero risk:
                        </span>{" "}
                        No credit card required • Free AI consultation • 30-day
                        trial
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: AI Form */}
                <div className="p-8 lg:p-12 border-t lg:border-t-0 lg:border-l border-white/10 bg-gradient-to-br from-gray-900/50 to-black/50">
                  {!submitted ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="flex items-center gap-3 mb-2">
                        <MessageSquare className="w-5 h-5 text-blue-400" />
                        <div>
                          <h3 className="text-xl font-bold text-white">
                            Talk to Our AI Growth Bot
                          </h3>
                          <p className="text-sm text-gray-400">
                            Fill in details and get your custom AI-generated
                            plan
                          </p>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-300 mb-2 block">
                          Full Name
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            placeholder="Your name"
                            className="w-full bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10 text-white text-sm rounded-xl px-5 py-3.5 placeholder:text-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                          />
                          <Users className="absolute right-4 top-3.5 w-4 h-4 text-gray-500" />
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-300 mb-2 block">
                          Work Email
                        </label>
                        <div className="relative">
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                email: e.target.value,
                              })
                            }
                            placeholder="you@company.com"
                            className="w-full bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10 text-white text-sm rounded-xl px-5 py-3.5 placeholder:text-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                          />
                          <Mail className="absolute right-4 top-3.5 w-4 h-4 text-gray-500" />
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-300 mb-2 block">
                          Brand / Product Name
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            required
                            value={formData.brand}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                brand: e.target.value,
                              })
                            }
                            placeholder="Your brand name"
                            className="w-full bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10 text-white text-sm rounded-xl px-5 py-3.5 placeholder:text-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                          />
                          <Building className="absolute right-4 top-3.5 w-4 h-4 text-gray-500" />
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-300 mb-2 block">
                          Current Stage
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {stages.map((stage) => {
                            const Icon = stage.icon;
                            const isActive = formData.stage === stage.id;
                            return (
                              <motion.button
                                key={stage.id}
                                type="button"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() =>
                                  setFormData({ ...formData, stage: stage.id })
                                }
                                className={`p-3 rounded-xl border text-sm transition-all ${
                                  isActive
                                    ? "bg-gradient-to-br from-blue-900/30 to-purple-900/30 border-blue-500/50 text-white"
                                    : "bg-gradient-to-br from-gray-900/50 to-black/50 border-white/10 text-gray-400 hover:border-white/30 hover:text-white"
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  <Icon className="w-4 h-4" />
                                  <span>{stage.label}</span>
                                </div>
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-sm flex items-center justify-center gap-3 hover:shadow-xl hover:shadow-blue-500/30 transition-all"
                      >
                        <Brain className="w-5 h-5" />
                        Generate AI Launch Plan
                        <ArrowRight className="w-5 h-5" />
                      </motion.button>

                      <p className="text-center text-xs text-gray-500">
                        By submitting, you agree to our AI-generated insights.
                        We'll email your plan within 5 minutes.
                      </p>
                    </form>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center text-center py-8 px-4"
                    >
                      <div className="relative mb-6">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                          <CheckCircle className="w-10 h-10 text-white" />
                        </div>
                        <div className="absolute -inset-4 rounded-full border border-green-500/30 animate-ping" />
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-3">
                        Welcome to the AI Revolution, {formData.name}! 🚀
                      </h3>

                      <p className="text-gray-300 mb-6 max-w-md">
                        Our neural AI is crafting your personalized launch plan
                        for{" "}
                        <span className="font-semibold text-white">
                          {formData.brand || "your brand"}
                        </span>
                        . You'll receive it in your inbox within minutes.
                      </p>

                      <div className="p-4 rounded-xl bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-white/10 mb-6">
                        <div className="flex items-center gap-3">
                          <Brain className="w-5 h-5 text-blue-400" />
                          <span className="text-sm text-gray-300">
                            <span className="font-semibold text-white">
                              Next:
                            </span>{" "}
                            Check your email for AI-generated strategy
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            name: "",
                            email: "",
                            brand: "",
                            stage: "",
                          });
                        }}
                        className="text-sm text-blue-400 hover:text-blue-300 hover:underline"
                      >
                        ← Start another AI consultation
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="border-t border-white/10 pt-12">
          <div className="grid lg:grid-cols-4 gap-8 mb-12">
            {/* Company */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-xl text-white">D2C.Bot</div>
                  <div className="text-sm text-gray-400">
                    Autonomous D2C Platform
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed mb-6">
                The world's first neural AI platform for D2C commerce. Launch,
                operate, and scale your brand — completely automated.
              </p>
              <div className="flex items-center gap-4">
                {[Twitter, Linkedin, Instagram, Github].map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="font-bold text-white mb-4">Product</h4>
              <div className="space-y-3">
                {[
                  "AI Store Builder",
                  "Neural Inventory",
                  "Smart Campaigns",
                  "Automated Support",
                  "Predictive Analytics",
                  "Global Intelligence",
                ].map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="block text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-bold text-white mb-4">Resources</h4>
              <div className="space-y-3">
                {[
                  { text: "Documentation", icon: FileText },
                  { text: "API Reference", icon: Code },
                  { text: "Case Studies", icon: TrendingUp },
                  { text: "Blog", icon: Edit },
                  { text: "Status", icon: Activity },
                  { text: "Community", icon: Users },
                ].map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.text}
                      href="#"
                      className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      <Icon className="w-3 h-3" />
                      {link.text}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <div className="space-y-3">
                {[
                  "About",
                  "Careers",
                  "Press",
                  "Privacy Policy",
                  "Terms of Service",
                  "Contact",
                ].map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="block text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-sm text-gray-500">
                © 2026 D2C.Bot, Inc. All rights reserved.
              </div>

              <div className="flex items-center gap-6 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Systems operational
                </span>
                <span>AI v3.2.1 • Neural</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
