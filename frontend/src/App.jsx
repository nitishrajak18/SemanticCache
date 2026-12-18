
import { useState } from "react";
import {
  Activity,
  Database,
  Zap,
  TrendingUp
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/Statcard";
import QueryPlayground from "./pages/QueryPlayground";
import CacheManagement from "./pages/CacheManagement";
import Analytics from "./pages/Analytics";


import { useEffect} from "react";
import api from "./services/api";
import { RefreshCw } from "lucide-react";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

const [metrics, setMetrics] = useState(null);
const [dashboardLoading, setDashboardLoading] = useState(true);
const [dashboardError, setDashboardError] = useState("");

const fetchDashboardMetrics = async () => {
  try {
    setDashboardLoading(true);
    setDashboardError("");

    const response = await api.get("/metrics");
    setMetrics(response.data);
  } catch (error) {
    setDashboardError("Unable to fetch dashboard metrics.");
  } finally {
    setDashboardLoading(false);
  }
};

useEffect(() => {
  fetchDashboardMetrics();
}, []);

const cachePerformanceData = [
  {
    name: "Cache Hits",
    requests: metrics?.cache_hits || 0,
  },
  {
    name: "Cache Misses",
    requests: metrics?.cache_misses || 0,
  },
];

  return (
    <div className="min-h-screen bg-slate-950 flex">

      {/* Responsive Sidebar */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <main className="flex-1 min-w-0 w-full">

        {/* Responsive Header */}
        <Header
          activePage={activePage}
          setIsOpen={setIsSidebarOpen}
        />

        <div className="p-4 sm:p-6 lg:p-8">

          {activePage === "Dashboard" ? (
            <>
              <>
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
    <div>
      <h1 className="text-2xl font-bold text-white">
        Dashboard
      </h1>
      <p className="text-slate-400 text-sm mt-1">
        Overview of your semantic caching performance.
      </p>
    </div>

    <button
      onClick={fetchDashboardMetrics}
      className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg"
    >
      <RefreshCw size={16} />
      Refresh
    </button>
  </div>

  {dashboardLoading ? (
    <p className="text-slate-400">Loading dashboard...</p>
  ) : dashboardError ? (
    <div className="text-red-400">
      {dashboardError}
      <button
        onClick={fetchDashboardMetrics}
        className="ml-3 underline"
      >
        Retry
      </button>
    </div>
  ) : metrics ? (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <StatCard
        title="Total Requests"
        value={metrics.total_requests}
        description="Total requests processed"
        icon={Activity}
      />

      <StatCard
        title="Cache Hits"
        value={metrics.cache_hits}
        description="Responses served from cache"
        icon={Database}
      />

      <StatCard
        title="Cache Hit Rate"
        value={`${Number(metrics.cache_hit_rate || 0).toFixed(2)}%`}
        description="Percentage of cache hits"
        icon={Zap}
      />

      <StatCard
        title="Average Latency"
        value={`${Number(metrics.average_latency_ms || 0).toFixed(2)} ms`}
        description="Average response time"
        icon={TrendingUp}
      />
    </div>
  ) : null}
</>

              {/* Bottom Sections */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-5 mt-6 sm:mt-8">

                {/* Cache Performance */}
                
<div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
    <div>
      <h2 className="text-lg font-semibold text-white">
        Cache Performance
      </h2>
      <p className="text-sm text-slate-400 mt-1">
        Comparison of cache hits and misses.
      </p>
    </div>

    <div className="text-sm text-slate-400">
      Hit Rate:{" "}
      <span className="text-green-400 font-semibold">
        {Number(metrics?.cache_hit_rate || 0).toFixed(2)}%
      </span>
    </div>
  </div>

  <div className="h-64 mt-5">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={cachePerformanceData}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#334155"
        />

        <XAxis
          dataKey="name"
          stroke="#94a3b8"
        />

        <YAxis
          stroke="#94a3b8"
          allowDecimals={false}
        />

        <Tooltip
          contentStyle={{
            backgroundColor: "#0f172a",
            border: "1px solid #334155",
            borderRadius: "8px",
            color: "#fff",
          }}
        />

        <Bar
          dataKey="requests"
          fill="#3b82f6"
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  </div>

  <div className="flex flex-wrap gap-5 mt-3 text-sm">
    <div className="flex items-center gap-2 text-slate-400">
      <span className="w-3 h-3 rounded-sm bg-blue-500"></span>
      Cache Requests
    </div>
    <p className="text-slate-400">
      Total: {metrics?.total_requests || 0} requests
    </p>
  </div>
</div>


                {/* System Status */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-6 min-w-0">

                  <h3 className="text-white font-semibold">
                    System Status
                  </h3>

                  <div className="mt-5 space-y-4">

                    {[
                      "FastAPI Backend",
                      "FAISS Vector Store",
                      "SQLite Database",
                      "Groq LLM"
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex justify-between items-center gap-3"
                      >
                        <span className="text-sm text-slate-300">
                          {item}
                        </span>

                        <span className="text-xs text-green-400 whitespace-nowrap">
                          Configured
                        </span>
                      </div>
                    ))}

                  </div>

                </div>

              </div>
            </>
          ) : activePage === "Query Playground" ? (
  <QueryPlayground />
) : activePage === "Cache Management" ? (
  <CacheManagement />

)
: activePage === "Analytics" ? (
  <Analytics />
) 
:
          (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                {activePage}
              </h2>

              <p className="text-slate-400 mt-2">
                This section will be implemented in the next development step.
              </p>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default App;
