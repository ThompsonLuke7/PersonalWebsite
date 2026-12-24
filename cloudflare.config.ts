import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "personal-website",
    compatibilityDate: "2026-12-17",
    domains: ["cynolycus.net", "www.cynolycus.net"],
    observability: {
      enabled: true,
    },
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
} satisfies CloudflareConfig;
