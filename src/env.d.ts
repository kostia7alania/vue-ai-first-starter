/// <reference types="vite/client" />
// biome-ignore lint/style/useConsistentTypeDefinitions: Vite augments this ambient interface through declaration merging.
interface ImportMetaEnv {
  readonly VITE_APP_TITLE?: string;
  readonly VITE_HASH_ROUTER?: string;
}
