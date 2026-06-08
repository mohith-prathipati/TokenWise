import { useState } from "react";
import axios from "axios";

function App() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const optimizePrompt = async () => {
    if (!prompt.trim()) return;

    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/optimize",
        {
          prompt,
        }
      );

      setResult(response.data);
    } catch (error) {
      console.error("FULL ERROR:", error);

      if (error.response) {
        alert(
          `Status: ${error.response.status}\n\n${JSON.stringify(error.response.data)}`
        );
      } else if (error.request) {
        alert("No response received from backend");
      } else {
        alert(error.message);
      }
    }

    setLoading(false);
  };

  const copyPrompt = () => {
    navigator.clipboard.writeText(
      result.optimized_prompt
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
            Optimize AI prompts and reduce token costs
            without changing meaning.
          </p>
        </div>

        {/* Input */}
        <div className="bg-slate-900 rounded-2xl p-6 shadow-lg border border-slate-800">
          <h2 className="text-xl font-semibold mb-4">
            Original Prompt
          </h2>

          <textarea
            value={prompt}
            onChange={(e) =>
              setPrompt(e.target.value)
            }
            placeholder="Paste your prompt here..."
            className="w-full h-56 bg-slate-950 border border-slate-700 rounded-xl p-4 text-white resize-none"
          />

          <button
            onClick={optimizePrompt}
            disabled={loading}
            className="mt-5 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition"
          >
            {loading
              ? "Optimizing..."
              : "Optimize Prompt"}
          </button>
        </div>

        {/* Results */}
        {result && (
          <>
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-8">

              <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
                <p className="text-slate-400 text-sm">
                  Original Tokens
                </p>
                <h3 className="text-3xl font-bold mt-2">
                  {result.original_tokens}
                </h3>
              </div>

              <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
                <p className="text-slate-400 text-sm">
                  Optimized Tokens
                </p>
                <h3 className="text-3xl font-bold mt-2">
                  {result.optimized_tokens}
                </h3>
              </div>

              <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
                <p className="text-slate-400 text-sm">
                  Tokens Saved
                </p>
                <h3 className="text-3xl font-bold mt-2 text-green-400">
                  {result.tokens_saved}
                </h3>
              </div>

              <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
                <p className="text-slate-400 text-sm">
                  Reduction %
                </p>
                <h3 className="text-3xl font-bold mt-2 text-blue-400">
                  {result.reduction_percentage}%
                </h3>
              </div>

              <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
                <p className="text-slate-400 text-sm">
                  Efficiency Score
                </p>
                <h3 className="text-3xl font-bold mt-2 text-purple-400">
                  {result.efficiency_score}
                </h3>
              </div>

            </div>

            {/* Before After */}
            <div className="grid md:grid-cols-2 gap-6 mt-8">

              <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
                <h2 className="text-lg font-semibold mb-4">
                  Before
                </h2>

                <textarea
                  readOnly
                  value={result.original_prompt}
                  className="w-full h-72 bg-slate-950 border border-slate-700 rounded-xl p-4 resize-none"
                />
              </div>

              <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
                <h2 className="text-lg font-semibold mb-4">
                  After
                </h2>

                <textarea
                  readOnly
                  value={result.optimized_prompt}
                  className="w-full h-72 bg-slate-950 border border-slate-700 rounded-xl p-4 resize-none"
                />

                <button
                  onClick={copyPrompt}
                  className="mt-4 bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg"
                >
                  Copy Optimized Prompt
                </button>
              </div>

            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;