# Changelog

## 0.1.6 - unpublished encoded directory pages candidate

Accept literal directory-name segments in `pages` and expose `directoryPageUrl` to compute their canonical precache URLs. Read each HTML file using the original names and verify its bytes under the URL a browser requests. Glob-selected filenames receive the same segment encoding. Includes the verified offline page payload support from main.

## 0.1.5 - unpublished explicit index document alias candidate

Allow explicit `index.html` document navigations to read verified directory-only corpus entries, including root and nested routes. Preserve exact cached files, resource requests, query and exclusion policies, relative assets and immutable caches. Browser qualification covers directory-only and index-file corpora through three offline/reconnect cycles. No package publication or consumer upgrade.

## 0.1.4 - unpublished canonical navigation candidate

Resolve slashless extensionless document navigations against verified canonical directory entries. Redirect offline aliases to preserve relative document URLs while keeping exact entries first, resource requests unchanged, query/API exclusions, immutable integrity-checked caches and natural activation. Real browser controls cover canonical/slashless offline reading, relative assets, reconnect redirects and current HTML. No registry publication or consumer deployment.

## 0.1.3 - unpublished lifecycle diagnostics candidate

Add optional `onLifecycle` installation/activation/failure diagnostics while preserving `onState` registration callback semantics. Surface a redundant pre-activation worker without weakening byte integrity, and distinguish failed updates from surviving active workers. Real generated-worker tests cover transformed HTML rejection, successful activation/offline support and previous-corpus retention. Document byte-stable hosted delivery; no npm publication or consumer deployment.

## 0.1.2 - unpublished independent repository candidate

Move source ownership to EffortlessMetrics/astro-offline, with standalone lockfile, browser contracts and CI. Preserve runtime APIs and cache-first default; consumers may opt into network-first. No registry publication.

## 0.1.1 - unpublished navigation freshness candidate

Add opt-in network-first document navigation with HTTP revalidation and bounded transport-failure fallback to the immutable verified corpus. Preserve cache-first default, real HTTP error responses, query/API exclusions, revision-pinned assets and natural worker activation. Existing cache-first workers require natural activation before the new policy applies.

## 0.1.0 — unpublished extraction candidate

Shared Workbox corpus generation, integrity-checked versioned cache lifecycle, offline navigation fallback and deferred owned registration. Route/corpus/budget/migration/contact policy remains consumer-owned. No forced activation.

Mandatory API exclusions cover both exact `/api` and `/api/` descendants in corpus generation and runtime navigation fallback. Explicit globs/custom exclusions cannot make the API root cacheable; similarly named ordinary routes remain eligible.
