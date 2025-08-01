import { useCallback, useRef } from "react";

/**
 * Custom hook for managing AbortController to prevent memory leaks
 * from async operations that complete after component unmount
 */
export const useAbortController = () => {
  const abortControllersRef = useRef<Set<AbortController>>(new Set());

  // Function to create a new AbortController for an effect
  const getAbortController = useCallback(() => {
    const controller = new AbortController();
    abortControllersRef.current.add(controller);
    
    // Remove from set when aborted
    controller.signal.addEventListener('abort', () => {
      abortControllersRef.current.delete(controller);
    });
    
    return controller;
  }, []);

  // Function to abort all current operations
  const abortAll = useCallback(() => {
    abortControllersRef.current.forEach(controller => {
      if (!controller.signal.aborted) {
        controller.abort();
      }
    });
    abortControllersRef.current.clear();
  }, []);

  // Return consistent API
  return {
    signal: undefined, // Removed as it's not used properly
    abort: abortAll,
    getAbortController,
  };
};
