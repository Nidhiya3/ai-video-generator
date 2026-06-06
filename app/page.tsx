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
    }, 3000);
  };

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center p-10">
      <h1 className="text-5xl font-bold mt-10">
        AI Video Generator
      </h1>

      <p className="text-gray-600 mt-3">
        Generate AI videos from simple text prompts
      </p>

      <textarea
        className="w-full max-w-2xl h-40 p-4 mt-10 border rounded-lg bg-white"
        placeholder="Example: A lion riding a motorcycle through New York City"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button
        onClick={generateVideo}
        className="mt-6 px-8 py-3 bg-black text-white rounded-lg"
      >
        Generate Video
      </button>

      {loading && (
        <div className="mt-8 text-lg font-semibold">
          Generating Video...
        </div>
      )}

      {videoReady && (
        <div className="mt-8 w-full max-w-2xl bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4">
            Generated Video
          </h2>

          <video
            controls
            className="w-full rounded-lg"
            src="https://www.w3schools.com/html/mov_bbb.mp4"
          />

          <p className="mt-4">
            Prompt: {prompt}
          </p>
        </div>
      )}
    </main>
  );
}