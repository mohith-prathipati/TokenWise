import { useState } from "react";
import axios from "axios";

function App() {
  const [content, setContent] = useState("");
  const [inputType, setInputType] = useState("prompt");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const optimizeContent = async () => {
    if (!content.trim()) return;

    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/optimize",
        {
          content,
          input_type: inputType,
        }
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Optimization failed");
    }

    setLoading(false);
  };

  const copyContent = () => {
    navigator.clipboard.writeText(
      result.optimized_content
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold mb-4">
            TokenWise
          </h1>

          <p className="text-slate-400 text-xl">
            Optimize AI Inputs. Reduce Tokens. Lower Costs.
          </p>
        </div>

        {/* Input Card */}
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">

          <div className="flex gap-4 mb-4">

            <select
              value={inputType}
              onChange={(e) =>
                setInputType(e.target.value)
              }
              className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2"
            >
              <option value="prompt">
                Prompt
              </option>

              <option value="html">
                HTML
              </option>
            </select>

          </div>

          <textarea
            value={content}
            onChange={(e) =>
              setContent(e.target.value)
            }
            placeholder={`Paste your ${inputType} here...`}
            className="w-full h-56 bg-slate-950 border border-slate-700 rounded-xl p-4 resize-none"
          />

          <button
            onClick={optimizeContent}
            disabled={loading}
            className="mt-5 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold"
          >
            {loading
              ? "Optimizing..."
              : "Optimize"}
          </button>

        </div>

        {result && (
          <>
            {/* Metrics */}
            <div className="grid md:grid-cols-6 gap-4 mt-8">

              <MetricCard
                title="Original Tokens"
                value={result.original_tokens}
              />

              <MetricCard
                title="Optimized Tokens"
                value={result.optimized_tokens}
              />

              <MetricCard
                title="Tokens Saved"
                value={result.tokens_saved}
              />

              <MetricCard
                title="Reduction %"
                value={`${result.reduction_percentage}%`}
              />

              <MetricCard
                title="Efficiency"
                value={result.efficiency_score}
              />

              <MetricCard
                title="Grade"
                value={result.grade}
              />

            </div>

            {/* Before After */}
            <div className="grid md:grid-cols-2 gap-6 mt-8">

              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

                <h2 className="font-semibold text-lg mb-4">
                  Original
                </h2>

                <textarea
                  readOnly
                  value={result.original_content}
                  className="w-full h-80 bg-slate-950 border border-slate-700 rounded-xl p-4 resize-none"
                />

              </div>

              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

                <h2 className="font-semibold text-lg mb-4">
                  Optimized
                </h2>

                <textarea
                  readOnly
                  value={result.optimized_content}
                  className="w-full h-80 bg-slate-950 border border-slate-700 rounded-xl p-4 resize-none"
                />

                <button
                  onClick={copyContent}
                  className="mt-4 bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg"
                >
                  Copy Result
                </button>

              </div>

            </div>
          </>
        )}
      </div>
    </div>
  );
}

function MetricCard({ title, value }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
      <p className="text-slate-400 text-sm">
        {title}
      </p>

      <h3 className="text-3xl font-bold mt-2">
        {value}
      </h3>
    </div>
  );
}

export default App;