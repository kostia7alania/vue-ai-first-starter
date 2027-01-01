export const env = {
  appTitle: import.meta.env.VITE_APP_TITLE?.trim() || 'Vue AI-first Starter',
} as const;
