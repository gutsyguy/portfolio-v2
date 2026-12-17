import { test as base, expect } from "@playwright/test";

// Every test runs with external hosts (Firestore, Google Drive) unreachable.
export const test = base.extend({
  context: async ({ context, baseURL }, provide) => {
    const appOrigin = new URL(baseURL!).origin;
    await context.route(
      (url) => url.origin !== appOrigin,
      (route) => route.abort()
    );
    await provide(context);
  },
});

export { expect };
