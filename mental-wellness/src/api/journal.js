

// frontend/src/api/journal.js
import { API_BASE_URL } from "../config";

// Example function to fetch all journals
export const getJournals = async () => {
  const res = await fetch(`${API_BASE_URL}/api/journals`);
  const data = await res.json();
  return data;
};

// Example function to add a new journal entry
export const addJournal = async (entry) => {
  const res = await fetch(`${API_BASE_URL}/api/journals`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entry),
  });
  const data = await res.json();
  return data;
};
