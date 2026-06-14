import { useCallback } from "react";

/**
 * Returns a stable callback ref. The provided initializer runs once when the
 * node mounts; effects/listeners it registers live for the node's lifetime.
 */
export function useCallbackRef<T extends HTMLElement>(
  init: (node: T) => void
) {
  // The init function is intentionally captured once; callers pass inline
  // closures that only depend on stable values.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useCallback((node: T | null) => {
    if (node) init(node);
  }, []);
}
