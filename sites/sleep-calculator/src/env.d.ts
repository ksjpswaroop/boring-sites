/// <reference path="../.astro/types.d.ts" />
/// <reference path="../../../.astro/types.d.ts" />
/// <reference types="astro/client" />
/// <reference types="@vite-pwa/astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_PLAUSIBLE_DOMAIN?: string;
  readonly PUBLIC_SITE_URL?: string;
  readonly PUBLIC_PLAUSIBLE_SRC?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
