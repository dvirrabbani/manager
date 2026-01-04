import * as React from "react";

/**
 * Dispatch a synthetic "storage" event so SAME-TAB listeners update too.
 * (Native storage events only fire in other tabs/windows.)
 */
function dispatchStorageEvent(key: string, newValue: string | null): void {
  window.dispatchEvent(new StorageEvent("storage", { key, newValue }));
}

function setLocalStorageItem<T>(key: string, value: T): void {
  const stringifiedValue = JSON.stringify(value);
  window.localStorage.setItem(key, stringifiedValue);
  dispatchStorageEvent(key, stringifiedValue);
}

function removeLocalStorageItem(key: string): void {
  window.localStorage.removeItem(key);
  dispatchStorageEvent(key, null);
}

function getLocalStorageItem(key: string): string | null {
  return window.localStorage.getItem(key);
}

function useLocalStorageSubscribe(callback: (e: StorageEvent) => void): () => void {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getLocalStorageServerSnapshot(): never {
  throw new Error("useLocalStorage is a client-only hook");
}

type SetStateAction<T> = T | ((prev: T) => T);

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): readonly [T, (value: SetStateAction<T | null | undefined>) => void] {
  const getSnapshot = React.useCallback(() => getLocalStorageItem(key), [key]);

  const store = React.useSyncExternalStore(
    useLocalStorageSubscribe,
    getSnapshot,
    getLocalStorageServerSnapshot
  );

  const setState = React.useCallback(
    (v: SetStateAction<T | null | undefined>) => {
      try {
        // If store is null, JSON.parse(null) returns null, so we fallback to initialValue
        const prev: T =
          store !== null ? (JSON.parse(store) as T) : initialValue;

        const nextState =
          typeof v === "function" ? (v as (p: T) => T | null | undefined)(prev) : v;

        if (nextState === undefined || nextState === null) {
          removeLocalStorageItem(key);
        } else {
          setLocalStorageItem<T>(key, nextState);
        }
      } catch (e) {
        console.warn(e);
      }
    },
    [key, store, initialValue]
  );

  React.useEffect(() => {
    if (getLocalStorageItem(key) === null && typeof initialValue !== "undefined") {
      setLocalStorageItem<T>(key, initialValue);
    }
  }, [key, initialValue]);

  const value: T =
    store !== null ? (JSON.parse(store) as T) : initialValue;

  return [value, setState] as const;
}
