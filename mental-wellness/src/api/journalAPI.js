import { API_BASE_URL } from "../config";

export const getJournals = async () => {
  const res = await fetch(`${API_BASE_URL}/api/journal`);
  return res.json();
};

export const addJournal = async (data) => {
  const res = await fetch(`${API_BASE_URL}/api/journal`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};
