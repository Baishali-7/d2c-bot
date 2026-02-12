import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Send,
  Package,
  AlertTriangle,
  TrendingUp,
  ShoppingCart,
  BarChart3,
  Brain,
  Cpu,
  Zap,
  Shield,
  Globe,
  Warehouse,
  ArrowRight,
  CheckCircle,
  Clock,
  Users,
  DollarSign,
} from "lucide-react";

const stockAlerts = [
  {
    product: "Classic Tee – Black",
    stock: 12,
    threshold: 50,
    status: "critical",
    lastSold: "2 hours ago",
    forecast: "High demand",
  },
  {
    product: "Organic Face Serum",
    stock: 34,
    threshold: 40,
    status: "warning",
    lastSold: "1 hour ago",
    forecast: "Growing trend",
  },
  {
    product: "Protein Bar – Variety",
    stock: 8,
    threshold: 30,
    status: "critical",
    lastSold: "30 mins ago",
    forecast: "Spike detected",
  },
  {
    product: "Wireless Earbuds Pro",
    stock: 156,
    threshold: 50,
    status: "healthy",
    lastSold: "4 hours ago",
    forecast: "Stable sales",
  },
  {
    product: "Premium Yoga Mat",
    stock: 23,
    threshold: 30,
    status: "warning",
    lastSold: "2 hours ago",
    forecast: "Seasonal rise",
  },
  {
    product: "Smart Water Bottle",
    stock: 187,
    threshold: 60,
    status: "healthy",
    lastSold: "3 hours ago",
    forecast: "Normal",
  },
];

const orderSummary = {
  today: 87,
  revenue: "$12,847",
  avgOrderValue: "$147.60",
  fulfilled: 72,
  pending: 15,
  conversionRate: "4.8%",
  topSeller: "Classic Tee – Black",
  topSellerOrders: 23,
  peakHour: "2-3 PM",
  refundRate: "1.2%",
};

const demandInsights = [
  {
    product: "Classic Tee – Black",
    forecast: "↑ 35% next week",
    action: "Reorder 200 units now",
    confidence: "94%",
    reason: "Social media trend",
  },
  {
    product: "Organic Face Serum",
    forecast: "↑ 18% next week",
    action: "Reorder 80 units by Friday",
    confidence: "87%",
    reason: "Seasonal demand",
  },
  {
    product: "Protein Bar – Variety",
    forecast: "Stable",
    action: "Reorder 100 units (low stock)",
    confidence: "76%",
    reason: "Consistent sales",
  },
  {
    product: "Premium Yoga Mat",
    forecast: "↑ 42% next month",
    action: "Increase stock by 150%",
    confidence: "89%",
    reason: "New Year trend",
  },
];

const initialMessages = [
  {
    role: "bot",
    text: "I'm your AI Inventory & Operations Assistant. I monitor your entire supply chain, predict demand, and automate restocking — so you never miss a sale. What would you like to know?",
    options: [
      "Low stock alerts",
      "Today's orders",
      "Demand forecast",
      "Restock recommendations",
      "Warehouse status",
      "Revenue insights",
    ],
  },
];

const responses = {
  "Low stock alerts": [
    { role: "user", text: "Show me critical stock alerts" },
    {
      role: "bot",
      text: "⚠️ **Neural Alert:** I found 3 critical stock alerts that need immediate attention. AI recommends automated restocking to prevent lost sales:",
      widget: "stock-alerts",
      options: [
        "Auto-reorder all",
        "View warehouse status",
        "Demand forecast",
        "Today's orders",
      ],
    },
  ],
  "Today's orders": [
    { role: "user", text: "Show today's order analytics" },
    {
      role: "bot",
      text: "📊 **Real-time Order Intelligence:** Here's your AI-analyzed performance dashboard for today. Conversion rates are optimal! 🚀",
      widget: "order-summary",
      options: [
        "Low stock alerts",
        "Demand forecast",
        "Revenue insights",
        "Restock recommendations",
      ],
    },
  ],
  "Demand forecast": [
    { role: "user", text: "Give me demand predictions" },
    {
      role: "bot",
      text: "🔮 **Predictive Analytics:** Based on 90 days of sales data, seasonality, and market trends, here's my demand forecast:",
      widget: "demand-insights",
      options: [
        "Auto-reorder all",
        "Low stock alerts",
        "Warehouse status",
        "Today's orders",
      ],
    },
  ],
  "Restock recommendations": [
    { role: "user", text: "What needs restocking?" },
    {
      role: "bot",
      text: "🔄 **AI Restock Plan:** Based on current stock levels and projected demand, 4 products need immediate restocking to maintain optimal inventory levels:",
      widget: "stock-alerts",
      options: [
        "Auto-reorder all",
        "Demand forecast",
        "Warehouse status",
        "Today's orders",
      ],
    },
  ],
  "Warehouse status": [
    { role: "user", text: "Show warehouse status" },
    {
      role: "bot",
      text: "🏭 **Warehouse Intelligence:** All warehouses operational. West Coast facility at 92% capacity - AI suggests optimizing storage layout.",
      options: [
        "Low stock alerts",
        "Auto-reorder all",
        "Today's orders",
        "Demand forecast",
      ],
    },
  ],
  "Revenue insights": [
    { role: "user", text: "Give me revenue insights" },
    {
      role: "bot",
      text: "💰 **Revenue Intelligence:** Daily revenue up 28% week-over-week. AOV increased by 15% after implementing AI pricing recommendations.",
      options: [
        "Today's orders",
        "Demand forecast",
        "Low stock alerts",
        "Restock recommendations",
      ],
    },
  ],
  "Auto-reorder all": [
    { role: "user", text: "Auto-reorder all critical items" },
    {
      role: "bot",
      text: "✅ **AI Restock Executed:** I've placed automated restock orders:\n\n• **Classic Tee – Black:** 200 units → arriving in 3 days (Express)\n• **Protein Bar – Variety:** 100 units → arriving in 5 days\n• **Organic Face Serum:** 80 units → arriving in 4 days\n• **Premium Yoga Mat:** 150 units → arriving in 7 days\n\nTotal investment: $8,400 | Projected ROI: 4.2x\nI'll notify you when shipments are confirmed.",
      options: [
        "Track shipments",
        "Low stock alerts",
        "Today's orders",
        "Demand forecast",
      ],
    },
  ],
  "Track shipments": [
    { role: "user", text: "Track my shipments" },
    {
      role: "bot",
      text: "🚚 **Real-time Tracking:** All shipments en route and on schedule. I'll alert you if any delays are detected by our logistics AI.",
      options: [
        "Low stock alerts",
        "Today's orders",
        "Warehouse status",
        "Demand forecast",
      ],
    },
  ],
};

const StockAlertsWidget = () => (
  <div className="space-y-3 mt-4">
    <div className="flex items-center justify-between text-xs text-gray-400">
      <span>Product</span>
      <span>Status</span>
    </div>
    {stockAlerts.map((item) => (
      <motion.div
        key={item.product}
        whileHover={{ scale: 1.01 }}
        className={`p-4 rounded-xl border backdrop-blur-sm ${
          item.status === "critical"
            ? "bg-gradient-to-r from-red-900/20 to-red-900/10 border-red-500/30"
            : item.status === "warning"
            ? "bg-gradient-to-r from-amber-900/20 to-amber-900/10 border-amber-500/30"
            : "bg-gradient-to-r from-green-900/20 to-green-900/10 border-green-500/30"
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div
              className={`w-3 h-3 rounded-full animate-pulse ${
                item.status === "critical"
                  ? "bg-red-500"
                  : item.status === "warning"
                  ? "bg-amber-500"
                  : "bg-green-500"
              }`}
            />
            <span className="font-semibold text-white">{item.product}</span>
          </div>
          <div
            className={`text-sm font-bold ${
              item.status === "critical"
                ? "text-red-400"
                : item.status === "warning"
                ? "text-amber-400"
                : "text-green-400"
            }`}
          >
            {item.stock} units
          </div>
        </div>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-4">
            <span>Last sold: {item.lastSold}</span>
            <span>Min: {item.threshold} units</span>
          </div>
          <span className="text-blue-400">{item.forecast}</span>
        </div>
      </motion.div>
    ))}
  </div>
);

const OrderSummaryWidget = () => (
  <div className="mt-4">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
      {[
        {
          label: "Orders Today",
          value: orderSummary.today,
          icon: ShoppingCart,
          color: "text-blue-400",
        },
        {
          label: "Revenue",
          value: orderSummary.revenue,
          icon: DollarSign,
          color: "text-green-400",
        },
        {
          label: "Avg Order",
          value: orderSummary.avgOrderValue,
          icon: TrendingUp,
          color: "text-purple-400",
        },
        {
          label: "Conversion",
          value: orderSummary.conversionRate,
          icon: BarChart3,
          color: "text-cyan-400",
        },
      ].map((s) => {
        const Icon = s.icon;
        return (
          <div
            key={s.label}
            className="p-4 rounded-xl bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10"
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className={`p-1.5 rounded-lg ${s.color.replace(
                  "text-",
                  "bg-"
                )}/10`}
              >
                <Icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <div className="text-xs text-gray-400">{s.label}</div>
            </div>
            <div className="text-xl font-bold text-white">{s.value}</div>
          </div>
        );
      })}
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div className="p-4 rounded-xl bg-gradient-to-br from-blue-900/20 to-blue-900/10 border border-blue-500/20">
        <div className="flex items-center gap-2 mb-2">
          <Package className="w-4 h-4 text-blue-400" />
          <div className="text-xs text-gray-400">Fulfillment Status</div>
        </div>
        <div className="text-lg font-bold text-white">
          {orderSummary.fulfilled} / {orderSummary.pending} pending
        </div>
        <div className="text-xs text-green-400 mt-1">
          82% completed • 98.5% on-time
        </div>
      </div>

      <div className="p-4 rounded-xl bg-gradient-to-br from-purple-900/20 to-purple-900/10 border border-purple-500/20">
        <div className="flex items-center gap-2 mb-2">
          <Users className="w-4 h-4 text-purple-400" />
          <div className="text-xs text-gray-400">Top Performer</div>
        </div>
        <div className="text-lg font-bold text-white">
          {orderSummary.topSeller}
        </div>
        <div className="text-xs text-purple-400 mt-1">
          {orderSummary.topSellerOrders} orders • Peak: {orderSummary.peakHour}
        </div>
      </div>
    </div>
  </div>
);

const DemandInsightsWidget = () => (
  <div className="space-y-3 mt-4">
    <div className="flex items-center justify-between text-xs text-gray-400">
      <span>Product</span>
      <span>AI Confidence</span>
    </div>
    {demandInsights.map((item) => (
      <div
        key={item.product}
        className="p-4 rounded-xl bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="font-semibold text-white">{item.product}</div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-blue-400">
              {item.forecast}
            </span>
            <div className="px-2 py-1 rounded text-xs font-bold bg-blue-900/30 text-blue-400">
              {item.confidence}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-300">→ {item.action}</div>
          <div className="text-xs text-gray-500">{item.reason}</div>
        </div>
      </div>
    ))}
  </div>
);

const widgetMap = {
  "stock-alerts": StockAlertsWidget,
  "order-summary": OrderSummaryWidget,
  "demand-insights": DemandInsightsWidget,
};

const InventoryBot = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  const handleOption = (opt) => {
    const flow = responses[opt];
    if (flow) {
      setIsTyping(true);
      setTimeout(() => {
        setMessages((prev) => [...prev, ...flow]);
        setIsTyping(false);
      }, 500);
    } else {
      setMessages((prev) => [
        ...prev,
        { role: "user", text: opt },
        {
          role: "bot",
          text: `🤖 Processing "${opt}"... My neural networks are analyzing this request!`,
          options: [
            "Low stock alerts",
            "Today's orders",
            "Demand forecast",
            "Restock recommendations",
          ],
        },
      ]);
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const text = input.trim();
    setInput("");

    // Add user message
    setMessages((prev) => [...prev, { role: "user", text }]);

    // Show typing indicator
    setIsTyping(true);

    // Simulate AI processing
    setTimeout(() => {
      const lower = text.toLowerCase();
      let responseKey = "Low stock alerts";

      if (
        lower.includes("stock") ||
        lower.includes("low") ||
        lower.includes("inventory")
      ) {
        responseKey = "Low stock alerts";
      } else if (
        lower.includes("order") ||
        lower.includes("sales") ||
        lower.includes("today")
      ) {
        responseKey = "Today's orders";
      } else if (
        lower.includes("demand") ||
        lower.includes("forecast") ||
        lower.includes("predict")
      ) {
        responseKey = "Demand forecast";
      } else if (lower.includes("restock") || lower.includes("reorder")) {
        responseKey = "Restock recommendations";
      } else if (lower.includes("warehouse") || lower.includes("storage")) {
        responseKey = "Warehouse status";
      } else if (lower.includes("revenue") || lower.includes("profit")) {
        responseKey = "Revenue insights";
      }

      const flow = responses[responseKey];
      if (flow) {
        setMessages((prev) => [...prev, flow[1]]);
      }
      setIsTyping(false);
    }, 800);
  };

  return (
    <section
      className="relative py-32 overflow-hidden bg-gradient-to-b from-black via-gray-950 to-black"
      id="bot"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-3xl" />

        {/* Animated neural network lines */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full">
            <defs>
              <linearGradient
                id="neural-gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#c084fc" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#f472b6" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            {[...Array(8)].map((_, i) => (
              <motion.path
                key={i}
                d={`M ${Math.random() * 100} ${Math.random() * 100} L ${
                  Math.random() * 100
                } ${Math.random() * 100}`}
                stroke="url(#neural-gradient)"
                strokeWidth="0.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 2,
                  delay: i * 0.2,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              />
            ))}
          </svg>
        </div>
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
              Neural Operations Assistant
            </span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="block text-white">AI-Powered Operations</span>
            <span className="block mt-2">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                That Thinks For You
              </span>
            </span>
          </h2>

          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Conversational AI that monitors your entire supply chain, predicts
            demand, and automates inventory— ask questions and get actionable
            insights instantly.
          </p>
        </motion.div>

        {/* Chat Interface */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {/* Chat Container */}
          <div className="rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl shadow-2xl">
            {/* Header */}
            <div className="p-6 border-b border-white/10 bg-gradient-to-r from-gray-900/50 to-black/50">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                    <Brain className="w-7 h-7 text-white" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-green-500 border-2 border-black flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="text-lg font-bold text-white">
                    Neural Operations Assistant
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Package className="w-4 h-4" />
                      1,247 SKUs monitored
                    </span>
                    <span className="flex items-center gap-1">
                      <Warehouse className="w-4 h-4" />4 warehouses
                    </span>
                    <span className="flex items-center gap-1">
                      <Cpu className="w-4 h-4" />
                      AI active
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-green-900/30 to-emerald-900/30 border border-green-500/20">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-medium text-green-400">
                    Live • 99.9% uptime
                  </span>
                </div>
              </div>
            </div>

            {/* Messages Container */}
            <div className="h-[500px] overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-gray-900/30 to-black/30">
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => {
                  const Widget = msg.widget ? widgetMap[msg.widget] : null;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className={`flex gap-4 ${
                        msg.role === "user" ? "justify-end" : ""
                      }`}
                    >
                      {msg.role === "bot" && (
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-white/10 flex items-center justify-center">
                            <Brain className="w-5 h-5 text-blue-400" />
                          </div>
                        </div>
                      )}

                      <div
                        className={`max-w-[80%] ${
                          msg.role === "user" ? "order-first" : ""
                        }`}
                      >
                        <div
                          className={`rounded-2xl px-5 py-4 ${
                            msg.role === "user"
                              ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-none"
                              : "bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10 text-gray-200 rounded-bl-none"
                          }`}
                        >
                          <div className="whitespace-pre-line leading-relaxed">
                            {msg.text}
                          </div>
                          {Widget && <Widget />}
                        </div>

                        {msg.options && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="flex flex-wrap gap-2 mt-3 ml-1"
                          >
                            {msg.options.map((opt) => (
                              <motion.button
                                key={opt}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleOption(opt)}
                                className="px-4 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-gray-900/50 to-black/50 border border-white/10 text-gray-300 hover:border-blue-500/50 hover:text-white transition-all"
                              >
                                {opt}
                              </motion.button>
                            ))}
                          </motion.div>
                        )}
                      </div>

                      {msg.role === "user" && (
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-white/10 flex items-center justify-center">
                            <Users className="w-5 h-5 text-purple-400" />
                          </div>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-white/10 flex items-center justify-center">
                    <Brain className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="rounded-2xl rounded-bl-none px-5 py-4 bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        <motion.div
                          animate={{ y: [0, -4, 0] }}
                          transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            delay: 0,
                          }}
                          className="w-2 h-2 rounded-full bg-blue-400"
                        />
                        <motion.div
                          animate={{ y: [0, -4, 0] }}
                          transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            delay: 0.2,
                          }}
                          className="w-2 h-2 rounded-full bg-purple-400"
                        />
                        <motion.div
                          animate={{ y: [0, -4, 0] }}
                          transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            delay: 0.4,
                          }}
                          className="w-2 h-2 rounded-full bg-pink-400"
                        />
                      </div>
                      <span className="text-sm text-gray-400">
                        Neural AI is analyzing...
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={endRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-white/10 bg-gradient-to-r from-gray-900/50 to-black/50">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Ask about inventory, demand forecasts, orders, or revenue..."
                    className="w-full bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10 text-white text-sm rounded-xl px-5 py-3.5 placeholder:text-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                  <div className="absolute right-3 top-3 flex items-center gap-2 text-xs text-gray-500">
                    <Zap className="w-3 h-3" />
                    <span>AI-powered responses</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className={`px-6 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all ${
                    input.trim()
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/30"
                      : "bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  <Send className="w-4 h-4" />
                  Analyze
                </motion.button>
              </div>

              <div className="flex flex-wrap gap-3 mt-4">
                <span className="text-xs text-gray-500">Try asking:</span>
                {[
                  "What needs restocking?",
                  "Show revenue trends",
                  "Predict next week's demand",
                  "Warehouse efficiency",
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setInput(suggestion)}
                    className="text-xs px-3 py-1.5 rounded-full bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10 text-gray-400 hover:text-white hover:border-blue-500/50 transition-all"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Footer */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "24/7", label: "AI Monitoring", icon: Shield },
              { value: "94%", label: "Forecast Accuracy", icon: Brain },
              { value: "28%", label: "Cost Reduction", icon: TrendingUp },
              { value: "99.9%", label: "Uptime SLA", icon: Clock },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10"
                >
                  <div className="text-2xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400 flex items-center justify-center gap-2">
                    <Icon className="w-4 h-4" />
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InventoryBot;
