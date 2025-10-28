import { API_BASE_URL } from "../config";

export const getTestMessage = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/test`);
    return await res.json();
  } catch (err) {
    console.error("Error connecting to backend:", err);
    return { message: "Error connecting to backend" };
  }
};
