export const env = {
  appTitle: import.meta.env.VITE_APP_TITLE?.trim() || 'Vue AI-first Starter',
  buildDate: import.meta.env.VITE_BUILD_DATE || undefined,
  buildSha: import.meta.env.VITE_BUILD_SHA?.slice(0, 7) || undefined,
} as const;
