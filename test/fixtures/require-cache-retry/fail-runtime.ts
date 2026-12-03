const state = globalThis as { __jitiRetry?: number };
state.__jitiRetry = (state.__jitiRetry ?? 0) + 1;
if (state.__jitiRetry === 1) {
  throw new Error("first evaluation fails");
}
export const value = "recovered";
