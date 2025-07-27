import { useEffect, useRef } from "react";

/**
 * Custom hook for managing AbortController to prevent memory leaks
 * from async operations that complete after component unmount
 */
export const useAbortController = () => {
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    // Create new AbortController on mount
    abortControllerRef.current = new AbortController();

    // Cleanup on unmount
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // Function to get a fresh AbortController for new operations
  const getAbortController = () => {
    if (
      !abortControllerRef.current ||
      abortControllerRef.current.signal.aborted
    ) {
      abortControllerRef.current = new AbortController();
    }
    return abortControllerRef.current;
  };

  // Function to abort current operations
  const abort = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  };

  return {
    signal: abortControllerRef.current?.signal,
    abort,
    getAbortController,
  };
};
