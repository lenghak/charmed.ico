# Expanded technology icon backlog

Audit of the proposed expansion (NestJS, Kubb, Spring/JVM, Vue/Nuxt,
TanStack, shadcn, observability, databases, DevOps, enterprise) against the
current repository: **251 icons** (121 file icons + 130 folder icons in 65
closed/open pairs), including `biome.svg` and `graphql.svg`.

Provenance: this repository is `Lenghak/charmed.ico`, a fork of
`littensy/charmed-icons` (see `docs/icon-design.md` §Provenance for fork
lineage, the agent skills used — _Icon Design_ by Jaksen Charles and
_Logo Design Skill_ by Kaan Kızıltug — and the AI-assistance disclosure).
This audit was produced by parallel AI subagents against the icon inventory
and association engine; every tier below still requires the §5 visual
preview gate in `docs/icon-design.md` before implementation.

This replaces the raw ~297-candidate proposal with what is actually
implementable. Most candidates collapse to association-only changes or are
impossible in the current engine; only a short list needs new SVGs.

## 0. Engine constraints (decide everything below)

VS Code icon themes — and Charmed's defaults (`src/shared/types.ts`,
`src/shared/theme.ts`, flattened in `src/entities/catalog/fileIcons.ts`) — support exactly
four maps: `languageIds`, `fileExtensions`, `fileNames`, `folderNames`.

- **No globs, regex, prefixes, paths, or content sniffing.** `use*.ts`,
  `components/**/*.vue`, `pages/**/*.vue`, `.github/workflows/*.yml` file
  coverage, Flyway `V1__*.sql`, and `tsconfig.*.json` are **impossible**
  (the last is worked around by enumerating 24 exact names).
- **Dotted extensions act as suffixes** (`spec.ts`, `d.ts`, `stories.ts`
  precedent), so `*.{role}.ts` is representable — but globally, unscoped to
  any project/framework.
- **Exact filenames override suffixes** (`drizzle.config.ts` name beats the
  generic `config.ts` extension). Brands therefore get exact config names;
  generic roles get suffixes. Never apply a brand glyph to a generic suffix.
- **Folder icons cost 2 SVGs** (closed + auto-generated open variant);
  file icons cost 1.
- New SVGs are picked up by filename (`scripts/generate.ts`) and must pass
  `bun run check-icons` (16×16, `basePalette` hexes only — see
  `docs/icon-design.md`).

Classes used below: **A** already covered · **B** association-only via an
existing icon (0 new SVGs) · **C** new brand SVG · **D** new generic role
glyph · **E** impossible/no reliable trigger · **F** false-positive risk.

## 1. Tier 0 — association-only, zero new SVGs (ship first, bundled)

### JVM / build

- Add `languages: ["kotlin"]` (`kotlin.svg` currently ext-only for `.kt/.kts`)
- `.war`, `.ear` → `java`; `jvm.options`, `.jvmopts` → `config`
- Exact names `mvnw`, `gradlew` → `shell` (interim until Maven/Gradle brands)
- Folders: `.mvn` → `folder_config`, `target` → `folder_dist`, `gradle` → `folder_config`
- Extension `sbt` → `scala` (interim); `.jfr` → `binary`
- Optional: `libs.versions.toml` → `package-config`; `lombok.config` → `config`

### Vue / Nuxt / shadcn

- `nuxt` names += `nuxt.config.{mjs,cjs,mts,cts}`, `app.vue`, `error.vue`, `nitro.config.ts`
- `storybook` names += `histoire.config.ts` (+ `.js`)
- Folders: `.vitepress` → `folder_docs`; `stores` → `folder_model`

### Observability / DB / DevOps

- `devcontainer.json` → `docker`; `.tofu`, `.tofuvars` → `terraform`
- `podman-compose.yaml/yml` → `docker`; `Jenkinsfile`, `dependabot.yml` → `workflow`
- Extensions → `database`: `.cql`, `.cypher`, `.aql`, `.bson`, `.rdb`, `.duckdb`, `.tsql`, `.pls`, `.ldif`
- `drizzle.config.*`: add `.mts/.cts/.mjs/.cjs` name variants

### Nest / TypeScript

- `config` extensions += `config.cts`, `config.mts` (currently fall back to TS)
- Optional: suffixes `mock.ts`/`fixture.ts` (+ JS variants) → `test-blue`/`test-yellow`
- `tsconfig.*.json` name list is enumerable at zero SVG cost (never complete)

## 2. Tier 1 — new brand SVGs with exact, reliable triggers

Draw from official assets / Simple Icons, recolour to palette, visual gate
in `preview/` (see `docs/icon-design.md` §5) before registering.

| Order | Icon                         | Exact triggers                                                                      | Notes                                                               |
| ----- | ---------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 1     | NestJS                       | `nest-cli.json`                                                                     | Only Nest-branded surface; do **not** brand suffixes                |
| 2     | Kubb                         | `kubb.config.ts/js/mjs/cts/mts/cjs`                                                 | Exact names only                                                    |
| 3     | OpenAPI (single shared icon) | `openapi.yaml/json/yml`, `swagger.yaml/json/yml`                                    | One icon for all four; separate Swagger icon deferred               |
| 4     | Groovy                       | `.groovy/.gvy/.gy/.gsh`, `Jenkinsfile`                                              | Only major JVM language with zero coverage                          |
| 5     | Clojure                      | `.clj/.cljs/.cljc/.edn`                                                             | Use Clojure mark, not ClojureScript's                               |
| 6     | Maven                        | `pom.xml`, `mvnw`, `mvnw.cmd`                                                       | Source: Simple Icons `apachemaven`                                  |
| 7     | Gradle                       | `build.gradle[.kts]`, `settings.gradle[.kts]`, `init.gradle[.kts]`, `gradlew[.bat]` | Until then `.kts` build files show as Kotlin                        |
| 8     | shadcn                       | `components.json`                                                                   | Serves shadcn/ui **and** shadcn-vue (indistinguishable by filename) |
| 9     | Vitest                       | Move `vitest.config.*`/`vitest.workspace.*` names out of `vite`                     | Split from current piggyback                                        |
| 10    | TanStack (umbrella)          | `routeTree.gen.ts` **only**                                                         | No other TanStack product has a trigger file                        |
| 11    | Prisma                       | `.prisma`, `schema.prisma`, `prisma.config.ts`                                      | Strongest DB trigger in the audit                                   |
| 12    | Prometheus                   | `prometheus.yml/yaml`                                                               |                                                                     |
| 13    | OpenTelemetry                | `otelcol.yaml/yml`, `otel-collector.yaml/yml`                                       | One icon for OTel + Collector                                       |
| 14    | Helm                         | `Chart.yaml` only                                                                   | `values.yaml` is generic — never trigger on it                      |
| 15    | Jenkins                      | `Jenkinsfile` (replaces Tier-0 `workflow` interim)                                  |                                                                     |
| 16    | Renovate                     | `renovate.json/json5`, `renovate.config.*`                                          |                                                                     |
| 17    | Grafana / Loki / Tempo       | `grafana.ini/yaml`, `loki.yaml/yml`, `tempo.yaml/yml`                               | Exact names only                                                    |
| 18    | NGINX / Caddy                | `nginx.conf`, `Caddyfile`                                                           | Strongest enterprise triggers                                       |

## 3. Tier 2 — deferred brand wave (only with exact triggers)

Bazel (`BUILD`, `BUILD.bazel`, `MODULE.bazel`, `WORKSPACE*`, `.bazelrc`) ·
Protobuf (`.proto`) · SBT brand (after `scala` interim) · Ant (`build.xml`,
or accept generic XML) · Kustomize (`kustomization.yaml`) · Pulumi
(`Pulumi.yaml/yml`) · Alertmanager (`alertmanager.yml/yaml`) · Grafana Alloy
(`.alloy`, `config.alloy`) · Elasticsearch/OpenSearch/Kibana (`*.yml` exact
node configs) · Vagrant (`Vagrantfile`) · Skaffold/Tilt/Drone (exact names,
low) · GitLab brand (reassign `.gitlab-ci.yml` off the `git` icon) ·
PostgreSQL/SQLite brands (reassign dialect extensions only; `.sql` stays
`database`) · Traefik/HAProxy/Kong/RabbitMQ/NATS/Temporal/Flink/Airflow/
Superset/Vault (exact-name configs only) · Nitro split from `nuxt` ·
Less split from `css` · VitePress/Pinia folder pairs (2 SVGs each, low).

## 4. Tier 3 — generic role glyphs (only if pursued deliberately)

NestJS/TS/Kubb suffix roles (`*.module/controller/service/guard/pipe/dto/
entity/repository/schema/interface/type/enum/const/model/generated/...`)
are **all currently absent** and would each need a _generic_ role glyph
(never the Nest/Kubb brand), in TS **and** JS variants. Folder coverage
already cushions many roles (`controller(s)`, `hooks`, `middleware`,
`mocks`, `types`, `exceptions` folders).

Recommendation: defer. If pursued, start with the most distinctive,
cross-tool suffixes (`generated`, `schema`, `dto`, `entity`, `interface`)
and accept false positives outside any one framework. A single Nest brand
glyph sprayed across all `*.{role}.ts` is the fewest-SVG option and the
highest false-positive risk (Angular `*.module/service/pipe.ts`…) — reject.

## 5. Reject / impossible in the current engine

- **Path-aware Nuxt/Vue patterns** (`components/`, `layouts/`, `pages/`,
  `server/api/`, `composables/use*`, `.storybook/main.ts`) — folders already
  covered (`folder_component/layout/page/hooks/middleware`); files impossible.
- **Spring sub-brands and roles** (Security/Data/Cloud/Batch/WebFlux/…,
  `*Controller/*Service/*Repository/*Application` suffixes) — identified by
  dependencies/annotations only. `application*.yml` is shared with
  Quarkus/Micronaut/Jakarta (F-risk); at most one Spring leaf icon later if
  tied to exact `application.*` names, accepting that risk.
- **TanStack per-product icons** (Query/Table/Form/Virtual/Store/Start/
  Pacer/Ranger/DB/DevTools) — no trigger files; suffixes `*.query.ts`,
  `*.columns.ts`, `*.form.ts`, `*.mutation.ts`, `*.route.ts` collide with
  GraphQL/SQL/Next.js conventions (F-high).
- **Trigger-less brands:** Reka UI, Radix UI, Lucide, Iconify, CVA, Pinia
  (file), Vue DevTools, Volar, UnJS/H3/ofetch/Unplugin, OTLP/OpenTracing,
  VictoriaMetrics, OpenObserve, SigNoz, SkyWalking, Micrometer, Actuator,
  Kafka/Camel/Pulsar/Debezium configs, Consul agent files, Trino, Metabase,
  ClickHouse/MinIO/SeaweedFS, WSO2/Keycloak/Syncope/Cerbos/Better Auth files,
  OAuth/OIDC/SAML/LDAP protocols, OpenBao-vs-Vault distinction.
- **Generic-name triggers (F):** `deployment.yaml`, `service.yaml`,
  `values.yaml`, `server.xml`, `config.yaml/properties`, `auth.ts`,
  bare `main.ts`/`router.ts`, `*.store.ts`, `*.handlers.ts`, `*.hooks.ts`,
  `*.client.ts`, `*.schema.ts` as brand triggers.
- **Dialect brands by `.sql`** (MySQL/MariaDB/Oracle/SQL Server/Cockroach/
  Yugabyte/Db2/H2…) — indistinguishable by extension; `.sql` stays generic.
- **Legacy `rome.json`** — Biome v2 removed support; optional legacy
  association only, low value. **GritQL** `.grit` — plugin language, skip.

## 6. Implementation order (binding)

1. Audit existing icons/associations (this document).
2. Ship Tier 0 association bundles (0 new SVGs).
3. Add Tier 1 brands one at a time through the `preview/` visual gate.
4. Tier 2/3 only on explicit demand; engine features (glob/path matching)
   are out of scope for VS Code icon themes.

The goal is complete, accurate coverage with the fewest necessary new SVGs —
not hundreds of redundant icons.
