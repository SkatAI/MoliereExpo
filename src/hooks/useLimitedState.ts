import { useState, useCallback } from "react";

/**
 * Custom hook for managing Set state with size limits to prevent memory leaks
 * @param maxSize Maximum number of items in the Set
 * @param initialValue Initial Set value
 */
export const useLimitedSet = <T>(
  maxSize: number = 100,
  initialValue: Set<T> = new Set(),
) => {
  const [set, setSet] = useState<Set<T>>(initialValue);

  const add = useCallback(
    (item: T) => {
      setSet((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(item)) {
          return prev; // No change needed
        }

        // If at max size, remove oldest item (first item)
        if (newSet.size >= maxSize) {
          const firstItem = newSet.values().next().value;
          if (firstItem !== undefined) {
            newSet.delete(firstItem);
          }
        }

        newSet.add(item);
        return newSet;
      });
    },
    [maxSize],
  );

  const remove = useCallback((item: T) => {
    setSet((prev) => {
      if (!prev.has(item)) {
        return prev; // No change needed
      }
      const newSet = new Set(prev);
      newSet.delete(item);
      return newSet;
    });
  }, []);

  const toggle = useCallback(
    (item: T) => {
      setSet((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(item)) {
          newSet.delete(item);
        } else {
          // If at max size, remove oldest item (first item)
          if (newSet.size >= maxSize) {
            const firstItem = newSet.values().next().value;
            if (firstItem !== undefined) {
              newSet.delete(firstItem);
            }
          }
          newSet.add(item);
        }
        return newSet;
      });
    },
    [maxSize],
  );

  const clear = useCallback(() => {
    setSet(new Set());
  }, []);

  const has = useCallback(
    (item: T) => {
      return set.has(item);
    },
    [set],
  );

  return {
    set,
    add,
    remove,
    toggle,
    clear,
    has,
    size: set.size,
  };
};

/**
 * Custom hook for managing Map state with size limits to prevent memory leaks
 * @param maxSize Maximum number of items in the Map
 * @param initialValue Initial Map value
 */
export const useLimitedMap = <K, V>(
  maxSize: number = 100,
  initialValue: Map<K, V> = new Map(),
) => {
  const [map, setMap] = useState<Map<K, V>>(initialValue);

  const set = useCallback(
    (key: K, value: V) => {
      setMap((prev) => {
        const newMap = new Map(prev);

        // If key exists, just update value
        if (newMap.has(key)) {
          newMap.set(key, value);
          return newMap;
        }

        // If at max size, remove oldest item (first entry)
        if (newMap.size >= maxSize) {
          const firstKey = newMap.keys().next().value;
          if (firstKey !== undefined) {
            newMap.delete(firstKey);
          }
        }

        newMap.set(key, value);
        return newMap;
      });
    },
    [maxSize],
  );

  const remove = useCallback((key: K) => {
    setMap((prev) => {
      if (!prev.has(key)) {
        return prev; // No change needed
      }
      const newMap = new Map(prev);
      newMap.delete(key);
      return newMap;
    });
  }, []);

  const clear = useCallback(() => {
    setMap(new Map());
  }, []);

  const get = useCallback(
    (key: K) => {
      return map.get(key);
    },
    [map],
  );

  const has = useCallback(
    (key: K) => {
      return map.has(key);
    },
    [map],
  );

  return {
    map,
    set,
    remove,
    clear,
    get,
    has,
    size: map.size,
  };
};
