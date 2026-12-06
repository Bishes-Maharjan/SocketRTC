import axios from "axios";

/**
 * Render's free tier spins the API down after ~15 minutes idle and the next
 * request pays a 30-60s cold start. Without a timeout, axios waits forever and
 * the app sits on a spinner with no way to tell a booting server apart from a
 * broken one. Every request now fails after 30s at the latest, which is also
 * enough room for a 5 MB avatar upload.
 */
export const REQUEST_TIMEOUT_MS = 30_000;

export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001",
  withCredentials: true,
  timeout: REQUEST_TIMEOUT_MS,
});
