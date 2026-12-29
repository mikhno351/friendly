/// <reference types="vite/client" />

interface AppConfig {
  defaultLocale: string;
  supportedLocales: string[];
  apiBaseUrl: string;
  originalClientUrl: string;
  storageKeys: {
    userSession: string;
  };
  routes: {
    base: string;
    community: {
      base: string;
      details: string;
    }
  };
}

declare const __CONFIG__: AppConfig;
