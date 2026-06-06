"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const generateVideo = () => {
    setLoading(true);
    setVideoReady(false);

    setTimeout(() => {
      setLoading(false);
      setVideoReady(true);
    }, 2500);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-blue-500 flex items-center justify-center p-6">
      
      <div className="bg-white/90 backdrop-blur-lg shadow-2xl rounded-2xl p-8 w-full max-w-2xl">

        <h1 className="text-4xl font-extrabold text-center text-gray-800">
          🎬 AI Video Generator
        </h1>

        <p className="text-center text-gray-600 mt-2">
          Turn your imagination into videos using AI
        </p>

        <textarea
          className="w-full mt-6 p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
          rows={5}
          placeholder="Example: A futuristic city flying in space with neon lights..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />

        <button
          onClick={generateVideo}
          className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition"
        >
          Generate Video
        </button>

        {loading && (
          <p className="text-center mt-4 text-purple-700 font-semibold">
            Generating your video... ⏳
          </p>
        )}

        {videoReady && (
          <div className="mt-6">
            <video
              className="w-full rounded-xl shadow-lg"
              controls
              src="https://www.w3schools.com/html/mov_bbb.mp4"
            />

            <p className="mt-3 text-gray-700">
              Prompt: {prompt}
            </p>
          </div>
        )}
      </div>

    </main>
  );
}