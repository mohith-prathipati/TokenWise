import { useState } from "react";
import axios from "axios";

function MetricCard({ title, value }) {
  return (
    <div className="
      bg-white/5
      backdrop-blur-xl
      border
      border-white/10
      rounded-2xl
      p-5
      transition-all
      duration-300
      hover:border-orange-500/30
      hover:scale-[1.02]
    ">
      <p className="text-zinc-400 text-sm">
        {title}
      </p>

      <h3 className="text-3xl font-bold mt-2 text-orange-400">
        {value}
      </h3>
    </div>
  );
}

function App() {
  const [content, setContent] = useState("");
  const [inputType, setInputType] = useState("prompt");
  const [pdfFile, setPdfFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const optimizeContent = async () => {

    setLoading(true);

    try {

      if (inputType === "pdf") {

        if (!pdfFile) {
          alert("Please select a PDF");
          setLoading(false);
          return;
        }

        const formData = new FormData();

        formData.append(
          "file",
          pdfFile
        );

        const response = await axios.post(
          "http://127.0.0.1:8000/optimize-pdf",
          formData
        );

        setResult({
          pdf: true,
          ...response.data
        });

      } else {

        if (!content.trim()) {
          setLoading(false);
          return;
        }

        const response = await axios.post(
          "http://127.0.0.1:8000/optimize",
          {
            content,
            input_type: inputType,
          }
        );

        setResult(response.data);
      }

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
    <div className="min-h-screen bg-black text-white relative overflow-hidden">

      {/* Background Glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-10">

        {/* Hero */}
        <div className="text-center mb-12">

          <div className="
            inline-flex
            items-center
            gap-2
            px-4
            py-2
            rounded-full
            bg-orange-500/10
            border
            border-orange-500/20
            text-orange-400
            text-sm
            mb-6
          ">
            AI Input Optimization Platform
          </div>

          <h1 className="text-7xl font-bold tracking-tight mb-4">
            Token
            <span className="text-orange-500">
              Wise
            </span>
          </h1>

          <p className="text-zinc-400 text-xl max-w-2xl mx-auto">
            Optimize AI inputs before they reach LLMs.
            Reduce tokens. Lower costs. Improve efficiency.
          </p>
        </div>

        {/* Input Card */}
        <div className="
          bg-white/5
          backdrop-blur-xl
          rounded-3xl
          p-6
          border
          border-white/10
          shadow-2xl
        ">

          <div className="flex gap-4 mb-4">

            <select
              value={inputType}
              onChange={(e) =>
                setInputType(e.target.value)
              }
              className="
                bg-black/40
                border
                border-white/10
                rounded-xl
                px-4
                py-3
                text-white
              "
            >
              <option value="prompt">
                Prompt
              </option>

              <option value="html">
                HTML
              </option>

              <option value="pdf">
                PDF
              </option>
            </select>

          </div>

          {inputType === "pdf" ? (
            <input
              type="file"
              accept=".pdf"
              onChange={(e) =>
                setPdfFile(e.target.files[0])
              }
              className="
                w-full
                bg-black/40
                border
                border-white/10
                rounded-2xl
                p-4
              "
            />
          ) : (
            <textarea
              value={content}
              onChange={(e) =>
                setContent(e.target.value)
              }
              placeholder={`Paste your ${inputType} here...`}
              className="
                w-full
                h-56
                bg-black/40
                border
                border-white/10
                rounded-2xl
                p-4
                resize-none
                text-white
                focus:outline-none
                focus:border-orange-500/50
              "
            />
          )}

          <button
            onClick={optimizeContent}
            disabled={loading}
            className="
              mt-5
              bg-orange-500
              hover:bg-orange-600
              px-6
              py-3
              rounded-xl
              font-semibold
              transition-all
              duration-300
              shadow-lg
              shadow-orange-500/20
            "
          >
            {loading
              ? "Optimizing..."
              : "Optimize"}
          </button>

        </div>

        {result?.pdf && (
          <div
            className="
              mt-8
              bg-white/5
              backdrop-blur-xl
              p-6
              rounded-3xl
              border
              border-white/10
            "
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>

              <h2 className="font-semibold text-lg">
                PDF → Markdown
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-black/30 rounded-xl p-4">
                <p className="text-zinc-400 text-sm">
                  File Name
                </p>

                <p className="mt-1">
                  {result.file_name}
                </p>
              </div>

              <div className="bg-black/30 rounded-xl p-4">
                <p className="text-zinc-400 text-sm">
                  Markdown Tokens
                </p>

                <p className="mt-1">
                  {result.markdown_tokens}
                </p>
              </div>
            </div>

            <textarea
              readOnly
              value={result.markdown_content}
              className="
                w-full
                h-[500px]
                bg-black/40
                border
                border-white/10
                rounded-2xl
                p-4
                resize-none
              "
            />

            <button
              onClick={() =>
                navigator.clipboard.writeText(
                  result.markdown_content
                )
              }
              className="
                mt-4
                bg-orange-500
                hover:bg-orange-600
                px-5
                py-2
                rounded-xl
                font-medium
              "
            >
              Copy Markdown
            </button>
          </div>
        )}

        {result && !result.pdf && (
          <>
            {/* Metrics */}
            <div className="grid md:grid-cols-6 gap-4 mt-8">

              <MetricCard
                title="Original"
                value={result.original_tokens}
              />

              <MetricCard
                title="Optimized"
                value={result.optimized_tokens}
              />

              <MetricCard
                title="Saved"
                value={result.tokens_saved}
              />

              <MetricCard
                title="Reduction"
                value={`${result.reduction_percentage}%`}
              />

              <MetricCard
                title="Score"
                value={result.efficiency_score}
              />

              <MetricCard
                title="Grade"
                value={result.grade}
              />

            </div>

            {/* Results */}
            <div className="grid md:grid-cols-2 gap-6 mt-8">

              <div className="
                bg-white/5
                backdrop-blur-xl
                p-6
                rounded-3xl
                border
                border-white/10
              ">

                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>

                  <h2 className="font-semibold text-lg">
                    Original Input
                  </h2>
                </div>

                <textarea
                  readOnly
                  value={result.original_content}
                  className="
                    w-full
                    h-80
                    bg-black/40
                    border
                    border-white/10
                    rounded-2xl
                    p-4
                    resize-none
                  "
                />

              </div>

              <div className="
                bg-white/5
                backdrop-blur-xl
                p-6
                rounded-3xl
                border
                border-white/10
              ">

                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>

                  <h2 className="font-semibold text-lg">
                    Optimized Output
                  </h2>
                </div>

                <textarea
                  readOnly
                  value={result.optimized_content}
                  className="
                    w-full
                    h-80
                    bg-black/40
                    border
                    border-white/10
                    rounded-2xl
                    p-4
                    resize-none
                  "
                />

                <button
                  onClick={copyContent}
                  className="
                    mt-4
                    bg-orange-500
                    hover:bg-orange-600
                    px-5
                    py-2
                    rounded-xl
                    font-medium
                  "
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

export default App;