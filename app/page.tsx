"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [history, setHistory] = useState<{ prompt: string; video: string }[]>([]);

  const generateVideo = () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setVideoUrl("");

    // Fake AI response (we will replace with real AI later)
    setTimeout(() => {
      const fakeVideo =
        "https://www.w3schools.com/html/mov_bbb.mp4";

      setVideoUrl(fakeVideo);

      const newItem = { prompt, video: fakeVideo };

      setHistory([newItem, ...history]);

      setLoading(false);
    }, 2000);
  };

  return (
    <div className="h-screen flex bg-gray-900 text-white">

      {/* Sidebar (History) */}
      <div className="w-80 bg-gray-950 p-4 overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">History</h2>

        {history.length === 0 && (
          <p className="text-gray-500 text-sm">No videos yet</p>
        )}

        {history.map((item, i) => (
          <div key={i} className="mb-4 bg-gray-800 p-2 rounded">
            <p className="text-sm text-gray-300">{item.prompt}</p>

            <a
              href={item.video}
              download
              className="text-blue-400 text-sm underline"
            >
              Download Video
            </a>
          </div>
        ))}
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">

        {/* Header */}
        <div className="p-4 border-b border-gray-700 text-center font-bold text-lg">
          AI Video Generator (Make your wishes)
        </div>

        {/* Output */}
        <div className="flex-1 flex flex-col items-center justify-center p-6">

          {loading && (
            <p className="text-green-400 text-lg">
              Generating video...
            </p>
          )}

          {videoUrl && (
            <div className="w-full max-w-2xl">
              <video
                src={videoUrl}
                controls
                className="w-full rounded-lg"
              />

              <div className="mt-3 flex justify-between items-center">
                <p className="text-sm text-gray-300">
                  Prompt: {history[0]?.prompt}
                </p>

                <a
                  href={videoUrl}
                  download
                  className="bg-blue-600 px-3 py-1 rounded text-sm"
                >
                  Download
                </a>
              </div>
            </div>
          )}

        </div>

        {/* Input Box */}
        <div className="p-4 border-t border-gray-700 flex gap-2">
          <input
            className="flex-1 p-3 rounded bg-gray-800 outline-none"
            placeholder="Type your AI video prompt..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />

          <button
            onClick={generateVideo}
            className="bg-green-500 px-5 py-2 rounded font-semibold"
          >
            Generate
          </button>
        </div>

      </div>
    </div>
  );
}