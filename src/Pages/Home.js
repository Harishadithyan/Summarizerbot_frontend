import { useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [url, setUrl] = useState("");
  const [data, setData] = useState(null);
  const [showSummary, setShowSummary] = useState(false);
  const [showKeyPoints, setShowKeyPoints] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_URL = process.env.REACT_APP_API_URL;

  const handleSubmit = async () => {
    if (!url) return;

    setLoading(true);
    setData(null);

    try {
      const res = await fetch(`${API_URL}/summarize`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ url })
      });

      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
      alert("Server error");
    }

    setLoading(false);
  };

  const submitQuiz = () => {
    let marks = 0;
    data.quiz.mcq.forEach((q, i) => {
      if (answers[i] === q.answer) marks++;
    });
    setScore(marks);
  };

  return (
    <div className="h-screen bg-black text-white flex flex-col">

      {/* HEADER */}
      <div className="p-4 border-b border-gray-800 text-lg font-medium">
        AI YouTube Analyzer
      </div>

      {/* MAIN */}
      <div className="flex-1 flex justify-center items-center">

        {loading && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="w-10 h-10 border-4 border-white border-t-transparent rounded-full"
          />
        )}

        {data && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-[#111] border border-gray-800 p-6 rounded-xl shadow-lg text-center"
          >
            <p className="text-gray-400 mb-4">
              Analysis Ready
            </p>

            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setShowSummary(true)}
                className="border px-4 py-2 rounded-full hover:bg-white hover:text-black"
              >
                Summary
              </button>

              <button
                onClick={() => setShowKeyPoints(true)}
                className="border px-4 py-2 rounded-full hover:bg-white hover:text-black"
              >
                Key Points
              </button>

              <button
                onClick={() => setShowQuiz(true)}
                className="border px-4 py-2 rounded-full hover:bg-white hover:text-black"
              >
                Quiz
              </button>
            </div>
          </motion.div>
        )}

      </div>

      {/* INPUT BAR */}
      <div className="p-3 border-t border-gray-800 flex justify-center">
        <div className="flex w-[500px] bg-[#111] border border-gray-800 rounded-full px-3 py-1">

          <input
            className="flex-1 bg-transparent outline-none text-sm px-2"
            placeholder="Paste YouTube link..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />

          <button
            onClick={handleSubmit}
            className="px-3 py-1 text-sm border border-white rounded-full hover:bg-white hover:text-black"
          >
            Go
          </button>
        </div>
      </div>

      {/* SUMMARY */}
      {showSummary && (
        <Popup title="Summary" onClose={() => setShowSummary(false)}>
          <div className="text-gray-300 space-y-3">
            <p><strong>Introduction:</strong><br />{data.summary?.Introduction}</p>
            <p><strong>Main Concepts:</strong><br />{data.summary?.["Main Concepts"]}</p>
            <p><strong>Conclusion:</strong><br />{data.summary?.Conclusion}</p>
          </div>
        </Popup>
      )}

      {/* KEY POINTS */}
      {showKeyPoints && (
        <Popup title="Key Points" onClose={() => setShowKeyPoints(false)}>
          <ul className="list-disc pl-5 text-gray-300">
            {data.key_points?.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </Popup>
      )}

      {/* QUIZ */}
      {showQuiz && (
        <Popup title="Quiz" onClose={() => setShowQuiz(false)}>

          {data.quiz.mcq.map((q, i) => (
            <div key={i} className="mb-5">
              <p className="mb-2">{q.question}</p>

              {q.options.map((opt, j) => (
                <label
                  key={j}
                  className={`block px-3 py-2 mb-1 rounded border cursor-pointer
                  ${answers[i] === opt
                      ? "bg-white text-black border-white"
                      : "border-gray-700 hover:border-gray-400"
                    }`}
                >
                  <input
                    type="radio"
                    name={i}
                    className="hidden"
                    onChange={() =>
                      setAnswers({ ...answers, [i]: opt })
                    }
                  />
                  {opt}
                </label>
              ))}

              {score !== null && (
                <p className="text-sm text-gray-400">
                  Correct: {q.answer}
                </p>
              )}
            </div>
          ))}

          <button
            onClick={submitQuiz}
            className="border px-4 py-2 rounded-full hover:bg-white hover:text-black"
          >
            Submit
          </button>

          {score !== null && (
            <p className="mt-3 text-center">
              Score: {score} / {data.quiz.mcq.length}
            </p>
          )}
        </Popup>
      )}
    </div>
  );
}

function Popup({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex justify-center items-center">
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        className="bg-[#111] border border-gray-800 p-6 rounded-xl w-[600px] max-h-[80vh] overflow-y-auto"
      >
        <div className="flex justify-between mb-4">
          <h2 className="text-lg">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">✕</button>
        </div>
        {children}
      </motion.div>
    </div>
  );
}