import * as React from "react";
import { readJson, writeJson } from "./storage";

export function useLocalStorageState<T>(key: string, initial: T | (() => T)) {
  const [value, setValue] = React.useState<T>(() => {
    const fallback = typeof initial === "function" ? (initial as () => T)() : initial;
    return readJson<T>(key, fallback);
  });

  React.useEffect(() => {
    writeJson(key, value);
  }, [key, value]);

  return [value, setValue] as const;
}

