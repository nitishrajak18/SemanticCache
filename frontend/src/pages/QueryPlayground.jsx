
import { useState } from "react";
import {
  Send,
  Loader2,
  Zap,
  Clock,
  Search,
  RotateCcw,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

import { sendQuery } from "../services/api";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function QueryPlayground() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!question.trim()) {
      setError("Please enter a question.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await sendQuery(question.trim());
      setResult(data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Something went wrong. Please check your backend."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setQuestion("");
    setResult(null);
    setError("");
  };

  return (
    <div className="max-w-5xl mx-auto">


      {/* Page Heading */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">
          Query Playground
        </h2>

        <p className="text-slate-400 mt-2">
          Ask questions and experience intelligent semantic caching.
        </p>
      </div>

      {/* Question Input */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-7">

        <div className="flex items-center gap-2 mb-5">
          <Search className="text-blue-400" size={21} />

          <h3 className="text-white font-semibold">
            Ask your question
          </h3>
        </div>

        <form onSubmit={handleSubmit}>

          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Example: Explain machine learning in simple words..."
            rows={5}
            maxLength={5000}
            disabled={loading}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg p-4 text-white placeholder-slate-500 outline-none focus:border-blue-500 resize-y transition"
          />

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mt-4">

            <p className="text-xs text-slate-500">
              {question.length}/5000 characters
            </p>

            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg text-sm font-medium transition"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Ask Question
                </>
              )}
            </button>

          </div>
        </form>

        {error && (
          <div className="mt-5 flex items-start gap-2 bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-red-400 text-sm">
            <AlertCircle size={18} className="shrink-0 mt-0.5" />
            {error}
          </div>
        )}

      </div>

      {/* Response Section */}
      {result && (
        <div className="mt-6 space-y-5">

          {/* Cache Information */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <p className="text-sm text-slate-400">
                Cache Status
              </p>

              <div className={`flex items-center gap-2 mt-3 font-semibold ${
                result.cache_hit ? "text-green-400" : "text-yellow-400"
              }`}>
                {result.cache_hit ? (
                  <CheckCircle2 size={20} />
                ) : (
                  <Zap size={20} />
                )}

                {result.cache_hit ? "Cache Hit" : "Cache Miss"}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <p className="text-sm text-slate-400">
                Similarity Score
              </p>

              <h3 className="text-2xl font-bold text-white mt-2">
                {result.similarity !== null
                  ? `${(result.similarity * 100).toFixed(2)}%`
                  : "N/A"}
              </h3>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <p className="text-sm text-slate-400">
                Response Time
              </p>

              <h3 className="text-2xl font-bold text-white mt-2">
                {result.latency_ms} ms
              </h3>
            </div>

          </div>

          {/* Answer */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-7">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">

              <h3 className="text-lg font-semibold text-white">
                Generated Answer
              </h3>

              <button
                onClick={handleReset}
                className="flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-white"
              >
                <RotateCcw size={16} />
                New Question
              </button>

            </div>

            <div className="mb-5 bg-slate-950 rounded-lg p-4">
              <p className="text-xs text-slate-500 mb-2">
                YOUR QUESTION
              </p>

              <p className="text-slate-200 text-sm wrap-break-word">
                {result.question}
              </p>
            </div>

              <div className="text-slate-300 text-sm leading-7 wrap-break-word
  [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-white [&_h1]:mb-4
  [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_h2]:mt-6 [&_h2]:mb-3
  [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-white [&_h3]:mt-5 [&_h3]:mb-2
  [&_p]:mb-4
  [&_strong]:text-white [&_strong]:font-semibold
  [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4
  [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4
  [&_li]:mb-2
  [&_hr]:border-slate-700 [&_hr]:my-6
  [&_blockquote]:border-l-4 [&_blockquote]:border-blue-500 [&_blockquote]:pl-4 [&_blockquote]:text-slate-400
  [&_code]:bg-slate-800 [&_code]:text-blue-300 [&_code]:px-1 [&_code]:rounded
  [&_pre]:bg-slate-950 [&_pre]:p-4 [&_pre]:rounded-lg [&_pre]:overflow-x-auto
  [&_table]:w-full [&_table]:border-collapse [&_table]:my-5
  [&_th]:bg-slate-800 [&_th]:text-white [&_th]:p-3 [&_th]:border [&_th]:border-slate-700
  [&_td]:p-3 [&_td]:border [&_td]:border-slate-700">

  <ReactMarkdown remarkPlugins={[remarkGfm]}>
    {result.answer}
  </ReactMarkdown>

</div>

            {result.matched_id !== null && (
              <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-500">
                Matched Cache Record ID: {result.matched_id}
              </div>
            )}

          </div>

        </div>
      )}

      {/* Initial Information */}
      {!result && !loading && !error && (
        <div className="mt-6 bg-slate-900/50 border border-slate-800 border-dashed rounded-xl p-8 text-center">

          <Zap size={32} className="text-blue-400 mx-auto mb-3" />

          <h3 className="text-white font-medium">
            Ready to test SemanticCache?
          </h3>

          <p className="text-sm text-slate-400 mt-2">
            Ask a question to see how semantic caching works.
          </p>

        </div>
      )}

    </div>
  );
}

export default QueryPlayground;
