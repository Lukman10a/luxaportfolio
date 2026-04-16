"use client";

import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const performanceData = [
  { month: "Jan", lcp: 1.8, fid: 45, cls: 0.08 },
  { month: "Feb", lcp: 1.6, fid: 42, cls: 0.07 },
  { month: "Mar", lcp: 1.4, fid: 38, cls: 0.06 },
  { month: "Apr", lcp: 1.2, fid: 35, cls: 0.05 },
  { month: "May", lcp: 1.1, fid: 32, cls: 0.04 },
  { month: "Jun", lcp: 1.0, fid: 28, cls: 0.03 },
];

const deploymentData = [
  { name: "Rawdah", uptime: 99.95 },
  { name: "Yelo", uptime: 99.98 },
  { name: "360 Data", uptime: 99.99 },
  { name: "SunnahHive", uptime: 99.97 },
];

export const PerformanceMetricsDashboard = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#080810]">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white font-display">
            Performance Excellence
          </h2>
          <p className="text-[#8888AA] text-lg mt-4 max-w-2xl">
            Continuous optimization across all our projects.
          </p>
        </motion.div>

        {/* Core Web Vitals */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-2xl p-8"
          >
            <h3 className="text-xl font-bold text-white mb-6">
              Core Web Vitals Trend
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.1)"
                />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.3)" />
                <YAxis stroke="rgba(255,255,255,0.3)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#161625",
                    border: "1px solid rgba(123,92,250,0.3)",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#F0F0FF" }}
                />
                <Line
                  type="monotone"
                  dataKey="lcp"
                  stroke="#7B5CFA"
                  name="LCP (s)"
                  strokeWidth={2}
                  dot={{ fill: "#7B5CFA" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-2xl p-8"
          >
            <h3 className="text-xl font-bold text-white mb-6">
              Uptime by Project
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={deploymentData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.1)"
                />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" />
                <YAxis stroke="rgba(255,255,255,0.3)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#161625",
                    border: "1px solid rgba(123,92,250,0.3)",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#F0F0FF" }}
                />
                <Bar dataKey="uptime" fill="#7B5CFA" name="Uptime %" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Detailed Metrics Cards */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: "Avg. LCP",
                value: "1.0s",
                target: "2.5s",
                status: "Excellent",
              },
              {
                label: "Avg. FID",
                value: "28ms",
                target: "100ms",
                status: "Excellent",
              },
              {
                label: "Avg. CLS",
                value: "0.03",
                target: "0.1",
                status: "Excellent",
              },
              {
                label: "Security Score",
                value: "98/100",
                target: "80/100",
                status: "Perfect",
              },
            ].map((metric, i) => (
              <div
                key={metric.label}
                className="bg-gradient-to-br from-[#7B5CFA]/10 to-[#0F0F1A] border border-[#7B5CFA]/30 rounded-xl p-6 hover:border-[#7B5CFA]/60 transition-all duration-300"
              >
                <p className="text-[#8888AA] text-sm font-mono uppercase tracking-wider mb-2">
                  {metric.label}
                </p>
                <p className="text-3xl font-bold text-[#7B5CFA] mb-2">
                  {metric.value}
                </p>
                <p className="text-[#8888AA] text-xs mb-3">
                  Target: {metric.target}
                </p>
                <span className="inline-block px-3 py-1 bg-green-500/20 text-green-400 text-xs font-semibold rounded-full border border-green-500/40">
                  {metric.status}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Lighthouse Scores */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-2xl p-8"
        >
          <h3 className="text-xl font-bold text-white mb-8">
            Lighthouse Scores (All Projects)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { category: "Performance", score: 96 },
              { category: "Accessibility", score: 99 },
              { category: "Best Practices", score: 98 },
              { category: "SEO", score: 100 },
            ].map((item, i) => (
              <div key={item.category}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-semibold">
                    {item.category}
                  </span>
                  <span className="text-[#7B5CFA] font-bold">{item.score}</span>
                </div>
                <div className="w-full bg-[#161625] rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#7B5CFA] to-[#9B7DEA] h-full rounded-full"
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
