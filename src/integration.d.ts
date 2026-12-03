import type { AstroIntegration } from "astro";
export interface WorkerPolicy {
  claimClients?: boolean;
  stripQuery?: boolean;
  excludedPrefixes?: string[];
  legacyCaches?: string[];
  legacyScopePrefixes?: string[];
  legacyRootScopeOnly?: boolean;
  navigationFallback?: string;
  navigationStrategy?: "cache-first" | "network-first";
  navigationTimeoutMs?: number;
  /** Canonical navigation paths mapped to verified content-addressed offline HTML payloads. */
  offlinePagePayloads?: Record<string, string>;
}
export interface OfflineOptions {
  cachePrefix: string;
  workerFile?: string;
  /** Strings use the legacy directory URL convention. Arrays hold literal directory names, with [] for the root. */
  pages?: (string | string[])[];
  globPatterns: string[];
  globIgnores?: string[];
  maxResources?: number;
  maxBytes: number;
  maxFileBytes?: number;
  maxHtmlBytes?: number;
  worker?: WorkerPolicy;
  receiptFile?: string;
}
export interface OfflineReceipt {
  revision: string;
  resources: number;
  files: number;
  bytes: number;
  urls: string[];
  largestHtmlBytes: number;
  workbox: string;
}
export declare function directoryPageUrl(segments: string[]): string;
export declare function generateOfflineWorker(
  directory: string,
  options: OfflineOptions,
): Promise<OfflineReceipt>;
export default function astroOffline(options: OfflineOptions): AstroIntegration;
