/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ZAVIS_API_URL: string;
  readonly VITE_LEADS_WEBHOOK_SECRET: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
