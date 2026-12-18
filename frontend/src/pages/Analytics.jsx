
import { useEffect, useState } from "react";
import {
  Activity,
  Database,
  Zap,
  Clock,
  RefreshCw,
} from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import api from "../services/api";

function Analytics() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMetrics = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/metrics");
      setMetrics(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Failed to load analytics."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  const formatNumber = (value) =>
    Number(value || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96 text-slate-400">
        <RefreshCw className="animate-spin mr-2" size={20} />
        Loading analytics...
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-slate-900 border border-red-500/30 rounded-xl p-6">
        <p className="text-red-400">{error}</p>
        <button
          onClick={fetchMetrics}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  const cacheData = [
    { name: "Cache Hits", value: metrics.cache_hits || 0 },
    { name: "Cache Misses", value: metrics.cache_misses || 0 },
  ];

  const latencyData = [
    {
      name: "Cache Hit",
      latency: Number(metrics.average_hit_latency_ms || 0),
    },
    {
      name: "Cache Miss",
      latency: Number(metrics.average_miss_latency_ms || 0),
    },
  ];

  const cards = [
    {
      title: "Total Requests",
      value: formatNumber(metrics.total_requests),
      icon: Activity,
      description: "Total API requests processed",
    },
    {
      title: "Cache Hits",
      value: formatNumber(metrics.cache_hits),
      icon: Database,
      description: "Responses served from cache",
    },
    {
      title: "Cache Hit Rate",
      value: `${formatNumber(metrics.cache_hit_rate)}%`,
      icon: Zap,
      description: "Percentage of cached responses",
    },
    {
      title: "Average Latency",
      value: `${formatNumber(metrics.average_latency_ms)} ms`,
      icon: Clock,
      description: "Average response time",
    },
  ];

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Analytics
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Monitor cache performance and request statistics.
          </p>
        </div>

        <button
          onClick={fetchMetrics}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-5"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-slate-400">
                    {card.title}
                  </p>
                  <h2 className="text-2xl font-bold text-white mt-3">
                    {card.value}
                  </h2>
                </div>

                <div className="bg-blue-500/10 p-3 rounded-lg">
                  <Icon size={22} className="text-blue-400" />
                </div>
              </div>

              <p className="text-xs text-slate-500 mt-4">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Cache Hit / Miss Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <h2 className="text-lg font-semibold text-white">
            Cache Distribution
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Comparison of cache hits and misses.
          </p>

          <div className="h-72 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={cacheData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  label
                >
                  <Cell fill="#3b82f6" />
                  <Cell fill="#f59e0b" />
                </Pie>

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Latency Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <h2 className="text-lg font-semibold text-white">
            Response Latency
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Average response time for cache hits and misses.
          </p>

          <div className="h-72 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={latencyData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#334155"
                />
                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Bar
                  dataKey="latency"
                  fill="#3b82f6"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-slate-500">
            Latency is measured in milliseconds.
          </p>
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <p className="text-sm text-slate-400">Cache Miss Rate</p>
          <h2 className="text-2xl font-bold text-white mt-3">
            {formatNumber(metrics.cache_miss_rate)}%
          </h2>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <p className="text-sm text-slate-400">LLM Calls Avoided</p>
          <h2 className="text-2xl font-bold text-white mt-3">
            {formatNumber(metrics.llm_calls_avoided)}
          </h2>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <p className="text-sm text-slate-400">
            Average Cache Miss Latency
          </p>
          <h2 className="text-2xl font-bold text-white mt-3">
            {formatNumber(metrics.average_miss_latency_ms)} ms
          </h2>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
