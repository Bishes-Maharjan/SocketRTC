import { LoaderIcon, RotateCwIcon } from "lucide-react";

/**
 * Replaces the login screen while the API is booting. Showing /login here
 * would look like the user had been signed out, which is not what a cold start
 * means.
 */
const ServerWakingScreen = ({ onRetry }: { onRetry?: () => void }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3 p-6 text-center">
      <LoaderIcon className="animate-spin size-10 text-primary" />
      <h1 className="text-lg font-semibold">Waking up the server…</h1>
      <p className="max-w-sm text-sm opacity-70">
        The API sleeps when nobody uses it and can take up to a minute to start
        again. This page reconnects on its own.
      </p>
      {onRetry && (
        <button className="btn btn-outline btn-sm mt-2" onClick={onRetry}>
          <RotateCwIcon className="size-4" />
          Try again
        </button>
      )}
    </div>
  );
};

export default ServerWakingScreen;
