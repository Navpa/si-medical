/**
 * Centralised, typed access to public environment variables.
 * Never read process.env directly elsewhere in the app.
 */
export const env = {
  /** Base URL of the user-be API, e.g. http://localhost:5000/api/v1 */
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "",
  /** Shows the seeded demo-account shortcuts on the login page. */
  showDemoAccounts: process.env.NEXT_PUBLIC_SHOW_DEMO_ACCOUNTS === "true",
} as const;
