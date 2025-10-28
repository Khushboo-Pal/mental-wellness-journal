import React, { useEffect, useState } from "react";
import { getTestMessage } from "../api/testAPI"; // ✅ make sure this file exists

export default function Home() {
  const [backendMsg, setBackendMsg] = useState("");

  // Fetch message from backend once on load
  useEffect(() => {
    getTestMessage().then((data) => setBackendMsg(data.message));
  }, []);

  return (
    <section className="flex flex-col items-center justify-center text-center py-20">
      <h1 className="text-5xl font-extrabold text-teal-400">
        Welcome to Mental Wellness
      </h1>
      <p className="mt-6 text-lg max-w-2xl text-gray-300">
        Track your mood, meditate with 3D experiences, and join a community
        built for mental well-being.
      </p>

      <div className="mt-8 flex space-x-6">
        <a
          href="/journal"
          className="bg-teal-500 hover:bg-teal-600 px-6 py-3 rounded-lg font-semibold"
        >
          Start Journal
        </a>
        <a
          href="/meditation"
          className="bg-purple-500 hover:bg-purple-600 px-6 py-3 rounded-lg font-semibold"
        >
          Try Meditation
        </a>
      </div>

      {/* ✅ Backend connection status */}
      <div className="mt-10 text-gray-400 text-sm">
        Backend status:{" "}
        <span className="font-semibold text-green-400">
          {backendMsg || "Connecting..."}
        </span>
      </div>
    </section>
  );
}
