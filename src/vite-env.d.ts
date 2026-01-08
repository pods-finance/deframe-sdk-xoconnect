/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_DEFRAME_API_URL: string;
  readonly VITE_APP_DEFRAME_API_KEY: string;
  readonly VITE_APP_ETHEREUM_RPC_URL: string;
  readonly VITE_APP_POLYGON_RPC_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
