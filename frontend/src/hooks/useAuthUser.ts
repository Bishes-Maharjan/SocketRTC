import { axiosInstance } from "@/lib/apis/axios";
import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useEffect, useState } from "react";

/** How long a request may hang before we assume the API is booting. */
const SLOW_REQUEST_MS = 8_000;

/** How many times to retry a booting/unreachable API before giving up. */
const MAX_UNREACHABLE_RETRIES = 3;

/**
 * True when the request never produced an answer from the API: timeout or
 * connection refused (a sleeping Render instance) or a 5xx from its edge.
 * Those are infrastructure problems, not a signed-out user.
 */
const isServerUnreachable = (error: unknown): boolean => {
  if (!isAxiosError(error)) return false;
  // No response at all: timeout (ECONNABORTED), DNS failure, connection reset.
  if (!error.response) return true;
  return error.response.status >= 500;
};

export const useAuthUser = () => {
  const query = useQuery({
    queryKey: ["auth-user"],
    queryFn: async () => {
      const res = await axiosInstance.get("/auth/me");

      return res.data;
    },
    // Disable query during SSR
    enabled: typeof window !== "undefined",
    retry: (failureCount, error) => {
      // Don't retry on 401/403 errors (auth failures)
      if (isAxiosError(error)) {
        if (
          error?.response?.status === 401 ||
          error?.response?.status === 403
        ) {
          return false;
        }
      }
      // A booting server is worth waiting for; anything else gets one retry.
      if (isServerUnreachable(error)) {
        return failureCount < MAX_UNREACHABLE_RETRIES;
      }
      return failureCount < 1;
    },
    // Back off 1s, 2s, 4s ... so a cold start gets ~1 minute to come up.
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 4000),
    retryOnMount: false,
    refetchOnWindowFocus: false,
    // Add a stale time to prevent unnecessary refetches
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  /**
   * Sticky "the API is waking up" flag. It turns on when a request hangs past
   * SLOW_REQUEST_MS or fails without an answer, and only turns off once a
   * response arrives, so the retries do not flash the loader back and forth.
   * Without it, a sleeping instance looks exactly like a signed-out user.
   */
  const [isWaking, setIsWaking] = useState(false);

  useEffect(() => {
    if (!query.isLoading) return;
    const timer = setTimeout(() => setIsWaking(true), SLOW_REQUEST_MS);
    return () => clearTimeout(timer);
  }, [query.isLoading]);

  useEffect(() => {
    if (query.isError && isServerUnreachable(query.error)) setIsWaking(true);
  }, [query.isError, query.error]);

  useEffect(() => {
    if (query.data !== undefined) setIsWaking(false);
  }, [query.data]);

  return {
    user: query.data ?? null,
    isLoading: query.isLoading,
    isWaking,
    refetch: () => {
      void query.refetch();
    },
  };
};
