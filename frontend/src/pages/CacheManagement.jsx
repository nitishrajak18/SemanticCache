
import { useEffect, useMemo, useState } from "react";
import {
  Database,
  Search,
  RefreshCw,
  Trash2,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  Clock,
  AlertCircle,
  Loader2,
  CheckCircle2
} from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
  getCacheRecords,
  clearCache
} from "../services/api";

function CacheManagement() {
  const [records, setRecords] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);

  const [search, setSearch] = useState("");
  const [limit] = useState(20);
  const [offset, setOffset] = useState(0);

  const [loading, setLoading] = useState(true);
  const [clearing, setClearing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [selectedRecord, setSelectedRecord] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  // Fetch cached records
  const fetchRecords = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getCacheRecords(limit, offset);

      setRecords(data.records || []);
      setTotalRecords(data.total_records || 0);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Unable to load cached records."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [offset]);

  // Search records on the current page
  const filteredRecords = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return records;

    return records.filter((record) =>
      record.question.toLowerCase().includes(term)
    );
  }, [records, search]);

  // Clear cache
  const handleClearCache = async () => {
    setClearing(true);
    setError("");
    setSuccess("");

    try {
      await clearCache();

      setRecords([]);
      setTotalRecords(0);
      setOffset(0);
      setSearch("");
      setSelectedRecord(null);
      setShowConfirm(false);

      setSuccess("Cache cleared successfully.");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Failed to clear cache."
      );
    } finally {
      setClearing(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString();
  };

  const totalPages = Math.ceil(totalRecords / limit);
  const currentPage = Math.floor(offset / limit) + 1;

  return (
    <div className="max-w-7xl mx-auto">

      {/* Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

        <div>
          <h2 className="text-2xl font-bold text-white">
            Cache Management
          </h2>

          <p className="text-slate-400 mt-2">
            View, search and manage your stored cache records.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">

          <button
            onClick={fetchRecords}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 text-white hover:bg-slate-700 disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            onClick={() => setShowConfirm(true)}
            disabled={totalRecords === 0 || loading}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-600/90 text-white hover:bg-red-700 disabled:opacity-50"
          >
            <Trash2 size={17} />
            Clear Cache
          </button>

        </div>
      </div>

      {/* Notifications */}
      {error && (
        <div className="mb-5 flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {success && (
        <div className="mb-5 flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-400">
          <CheckCircle2 size={18} />
          {success}
        </div>
      )}

      {/* Summary Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 mb-6">

        <div className="flex items-center gap-4">

          <div className="p-3 bg-blue-500/10 rounded-lg">
            <Database size={25} className="text-blue-400" />
          </div>

          <div>
            <p className="text-sm text-slate-400">
              Total Cached Records
            </p>

            <h3 className="text-2xl font-bold text-white mt-1">
              {totalRecords}
            </h3>
          </div>

        </div>

      </div>

      {/* Search */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-5">

        <div className="relative">

          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search cached questions..."
            className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
          />

        </div>

      </div>

      {/* Records */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">

        <div className="p-5 border-b border-slate-800">
          <h3 className="text-white font-semibold">
            Stored Cache Records
          </h3>

          <p className="text-xs text-slate-500 mt-1">
            Showing {filteredRecords.length} records on this page
          </p>
        </div>

        {loading ? (
          <div className="p-12 flex flex-col items-center text-slate-400">
            <Loader2 className="animate-spin mb-3" size={28} />
            Loading cache records...
          </div>
        ) : filteredRecords.length === 0 ? (
          <div className="p-12 text-center">

            <Database
              size={35}
              className="mx-auto text-slate-600 mb-3"
            />

            <p className="text-white font-medium">
              No cache records found
            </p>

            <p className="text-sm text-slate-500 mt-2">
              {search
                ? "Try another search term."
                : "Submit a question in Query Playground to create a cache record."}
            </p>

          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">

              <table className="w-full text-left">

                <thead className="bg-slate-950 text-slate-400 text-xs uppercase">
                  <tr>
                    <th className="px-5 py-4">ID</th>
                    <th className="px-5 py-4">Question</th>
                    <th className="px-5 py-4">Model</th>
                    <th className="px-5 py-4">Created At</th>
                    <th className="px-5 py-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-800">

                  {filteredRecords.map((record) => (
                    <tr
                      key={record.id}
                      className="hover:bg-slate-800/50 transition"
                    >

                      <td className="px-5 py-4 text-slate-400 text-sm">
                        #{record.id}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-200 max-w-sm">
                        <p className="truncate">
                          {record.question}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span className="px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-400 text-xs">
                          {record.model}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-xs text-slate-400">
                        {formatDate(record.created_at)}
                      </td>

                      <td className="px-5 py-4">
                        <button
                          onClick={() => setSelectedRecord(record)}
                          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm"
                        >
                          <Eye size={16} />
                          View
                        </button>
                      </td>

                    </tr>
                  ))}

                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden divide-y divide-slate-800">

              {filteredRecords.map((record) => (
                <div key={record.id} className="p-4 space-y-3">

                  <div className="flex justify-between gap-3">
                    <span className="text-xs text-slate-500">
                      Record #{record.id}
                    </span>

                    <span className="text-xs text-blue-400">
                      {record.model}
                    </span>
                  </div>

                  <p className="text-sm text-slate-200 wrap-break-word">
                    {record.question}
                  </p>

                  <div className="flex items-center justify-between gap-2">

                    <span className="text-xs text-slate-500">
                      {formatDate(record.created_at)}
                    </span>

                    <button
                      onClick={() => setSelectedRecord(record)}
                      className="flex items-center gap-2 text-blue-400 text-sm"
                    >
                      <Eye size={16} />
                      View Answer
                    </button>

                  </div>

                </div>
              ))}

            </div>

          </>
        )}

        {/* Pagination */}
        {!loading && totalRecords > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 p-4 border-t border-slate-800">

            <p className="text-xs text-slate-500">
              Page {currentPage} of {Math.max(totalPages, 1)}
            </p>

            <div className="flex gap-2">

              <button
                disabled={offset === 0}
                onClick={() => setOffset(Math.max(0, offset - limit))}
                className="flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-800 text-white text-sm disabled:opacity-40"
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <button
                disabled={offset + limit >= totalRecords}
                onClick={() => setOffset(offset + limit)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-800 text-white text-sm disabled:opacity-40"
              >
                Next
                <ChevronRight size={16} />
              </button>

            </div>
          </div>
        )}

      </div>

      {/* Record Details Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-60 bg-black/70 flex items-center justify-center p-3 sm:p-6">

          <div className="bg-slate-900 border border-slate-700 rounded-xl w-full max-w-3xl max-h-[90vh] flex flex-col">

            <div className="p-5 border-b border-slate-800 flex justify-between items-center gap-3">

              <div>
                <h3 className="text-white font-semibold">
                  Cache Record #{selectedRecord.id}
                </h3>

                <p className="text-xs text-slate-500 mt-1">
                  Model: {selectedRecord.model}
                </p>
              </div>

              <button
                onClick={() => setSelectedRecord(null)}
                className="text-slate-400 hover:text-white"
              >
                <X size={22} />
              </button>

            </div>

            <div className="p-5 overflow-y-auto space-y-5">

              <div>
                <p className="text-xs text-slate-500 mb-2">
                  QUESTION
                </p>

                <p className="text-sm text-white wrap-break-word">
                  {selectedRecord.question}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500 mb-2">
                  GENERATED ANSWER
                </p>

                <div className="text-sm text-slate-300 leading-7 wrap-break-word">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {selectedRecord.answer}
                  </ReactMarkdown>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-800 pt-4">

                <div>
                  <p className="text-xs text-slate-500 mb-1">
                    Created At
                  </p>

                  <p className="text-sm text-slate-300">
                    {formatDate(selectedRecord.created_at)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 mb-1">
                    Expires At
                  </p>

                  <p className="text-sm text-slate-300">
                    {formatDate(selectedRecord.expires_at)}
                  </p>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

      {/* Clear Cache Confirmation */}
      {showConfirm && (
        <div className="fixed inset-0 z-70 bg-black/70 flex items-center justify-center p-4">

          <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 w-full max-w-md">

            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-red-500/10">
                <Trash2 className="text-red-400" size={22} />
              </div>

              <h3 className="text-lg font-semibold text-white">
                Clear all cache?
              </h3>
            </div>

            <p className="text-sm text-slate-400 leading-6">
              This will permanently delete all {totalRecords} cached
              records and reset the FAISS vector index.
              Your request logs will remain unchanged.
            </p>

            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-7">

              <button
                onClick={() => setShowConfirm(false)}
                disabled={clearing}
                className="px-4 py-2.5 rounded-lg bg-slate-800 text-white text-sm hover:bg-slate-700"
              >
                Cancel
              </button>

              <button
                onClick={handleClearCache}
                disabled={clearing}
                className="px-4 py-2.5 rounded-lg bg-red-600 text-white text-sm hover:bg-red-700 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {clearing ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Clearing...
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    Yes, Clear Cache
                  </>
                )}
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default CacheManagement;
