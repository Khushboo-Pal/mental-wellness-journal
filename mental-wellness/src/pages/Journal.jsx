import React, { useEffect, useState } from "react";
import { getJournals, addJournal } from "../api/journalAPI";

export default function Journal() {
  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState({ title: "", content: "", mood: "😊" });

  // ✅ Fetch all journals on load
  useEffect(() => {
    getJournals().then(setEntries);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const saved = await addJournal({ ...form, userId: "demo-user" });
    setEntries([saved, ...entries]);
    setForm({ title: "", content: "", mood: "😊" });
  };

  return (
    <section className="max-w-2xl mx-auto py-12 px-4 text-center">
      <h1 className="text-4xl font-bold text-teal-400 mb-6">My Journal</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-6 rounded-2xl shadow-lg space-y-4"
      >
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          className="w-full p-3 rounded-lg bg-gray-700 text-white"
          required
        />
        <textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          placeholder="Write your thoughts..."
          rows="4"
          className="w-full p-3 rounded-lg bg-gray-700 text-white"
          required
        ></textarea>
        <select
          name="mood"
          value={form.mood}
          onChange={handleChange}
          className="p-2 bg-gray-700 rounded-lg text-white"
        >
          <option>😊</option>
          <option>😔</option>
          <option>😤</option>
          <option>😇</option>
          <option>🥺</option>
        </select>
        <button
          type="submit"
          className="bg-teal-500 hover:bg-teal-600 px-6 py-2 rounded-lg font-semibold"
        >
          Save Entry
        </button>
      </form>

      <div className="mt-10 space-y-4">
        {entries.map((e) => (
          <div key={e._id} className="bg-gray-800 p-4 rounded-lg">
            <h3 className="text-xl font-semibold text-teal-300 flex items-center justify-between">
              {e.title} <span>{e.mood}</span>
            </h3>
            <p className="mt-2 text-gray-300">{e.content}</p>
            <p className="text-gray-500 text-sm mt-1">
              {new Date(e.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
