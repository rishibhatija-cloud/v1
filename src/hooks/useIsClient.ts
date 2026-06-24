"use client";

import { useSyncExternalStore } from "react";

/** False on server and during hydration; true after client mount. */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}
