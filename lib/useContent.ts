import { useCallback, useEffect, useState } from "react";

type ContentState<T> =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; data: T };

// `load` must keep the same identity between renders, or it will be called again.
export const useContent = <T>(load: () => Promise<T>) => {
  const [state, setState] = useState<ContentState<T>>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let stale = false;
    setState({ status: "loading" });
    load()
      .then((data) => {
        if (!stale) setState({ status: "ready", data });
      })
      .catch((error) => {
        console.error("Error fetching content:", error);
        if (!stale) setState({ status: "error" });
      });
    return () => {
      stale = true;
    };
  }, [load, attempt]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);
  return { state, retry };
};
