import type { Associations, IconPackDefinition } from "~/shared/types";
import assert from "node:assert/strict";
import { resolveIconConfig } from "~/features/packs";

function assoc(extensions: Record<string, string>): Associations {
  return { languageIds: {}, fileExtensions: extensions, fileNames: {}, folderNames: {} };
}

const defaults = resolveIconConfig({ user: {}, workspace: {} });

// Default built-in nest pack preserves existing role mappings.
assert.equal(defaults.associations.fileExtensions["controller.ts"], "nest-controller");
assert.equal(defaults.associations.fileExtensions["module.ts"], "nest");
assert.deepEqual(defaults.activeIconPacks, ["nest"]);

// Disabling packs removes pack-scoped suffix mappings.
const noPacks = resolveIconConfig({ user: { activeIconPacks: [] }, workspace: {} });
assert.equal(noPacks.associations.fileExtensions["controller.ts"], undefined);

// activeIconPacks later entries win on collisions.
const packA: IconPackDefinition = {
  associations: { extensions: { "service.ts": "alpha-service" } },
};
const packB: IconPackDefinition = {
  associations: { extensions: { "service.ts": "beta-service" } },
};
const ordered = resolveIconConfig(
  {
    user: { activeIconPacks: ["alpha", "beta"], iconPacks: { alpha: packA, beta: packB } },
    workspace: {},
  },
  {},
);
assert.equal(ordered.associations.fileExtensions["service.ts"], "beta-service");

// extends applies parent first, child overrides.
const child: IconPackDefinition = {
  extends: "alpha",
  associations: { extensions: { "guard.ts": "child-guard" } },
};
const extended = resolveIconConfig(
  { user: { activeIconPacks: ["child"], iconPacks: { alpha: packA, child } }, workspace: {} },
  {},
);
assert.equal(extended.associations.fileExtensions["service.ts"], "alpha-service");
assert.equal(extended.associations.fileExtensions["guard.ts"], "child-guard");

// Workspace settings override user packs/associations; workspace active list replaces user list.
const merged = resolveIconConfig(
  {
    user: {
      activeIconPacks: ["alpha"],
      iconPacks: { alpha: packA },
      associations: assoc({ "a.ts": "user-a" }),
      customIcons: { shared: "user.svg" },
    },
    workspace: {
      activeIconPacks: ["beta"],
      iconPacks: { beta: packB },
      associations: assoc({ "a.ts": "workspace-a" }),
      customIcons: { shared: "workspace.svg" },
    },
  },
  {},
);
assert.equal(merged.associations.fileExtensions["service.ts"], "beta-service");
assert.equal(merged.associations.fileExtensions["a.ts"], "workspace-a");
assert.equal(merged.customIcons.shared, "workspace.svg");

// Workspace pack of same name merges over user pack.
const sameName = resolveIconConfig(
  {
    user: {
      activeIconPacks: ["custom"],
      iconPacks: { custom: { associations: { extensions: { "a.ts": "x" } } } },
    },
    workspace: { iconPacks: { custom: { associations: { extensions: { "b.ts": "y" } } } } },
  },
  {},
);
assert.equal(sameName.associations.fileExtensions["a.ts"], "x");
assert.equal(sameName.associations.fileExtensions["b.ts"], "y");

// Opt-in built-in tanstack pack maps product suffixes across TS/TSX/JS/JSX.
const tanstack = resolveIconConfig({
  user: { activeIconPacks: ["nest", "tanstack"] },
  workspace: {},
});
assert.equal(tanstack.associations.fileExtensions["query.ts"], "tanstack-query");
assert.equal(tanstack.associations.fileExtensions["query.tsx"], "tanstack-query");
assert.equal(tanstack.associations.fileExtensions["query.js"], "tanstack-query");
assert.equal(tanstack.associations.fileExtensions["query.jsx"], "tanstack-query");
assert.equal(tanstack.associations.fileExtensions["table.tsx"], "tanstack-table");
assert.equal(tanstack.associations.fileExtensions["start.jsx"], "tanstack-start");
assert.equal(tanstack.associations.fileExtensions["react-charts.ts"], "tanstack-react-charts");
assert.equal(
  Object.values(tanstack.associations.fileExtensions).filter((value) =>
    value.startsWith("tanstack-"),
  ).length,
  100,
);

// Default TSRX mapping is always available, independent of framework packs.
assert.equal(defaults.associations.fileExtensions.tsrx, "tsrx");
assert.equal(defaults.associations.languageIds.tsrx, "tsrx");
assert.equal(defaults.associations.folderNames.solid, "folder_solid");

// Framework packs are opt-in and map JSX/TSX/TSRX plus folder basenames.
const solid = resolveIconConfig({
  user: { activeIconPacks: ["nest", "solid"] },
  workspace: {},
});
assert.equal(solid.associations.fileExtensions.jsx, "solid");
assert.equal(solid.associations.fileExtensions.tsx, "solid");
assert.equal(solid.associations.fileExtensions.tsrx, "solid");
assert.equal(solid.associations.languageIds.typescriptreact, "solid");
assert.equal(solid.associations.folderNames.components, "folder_solid");

const qwik = resolveIconConfig({
  user: { activeIconPacks: ["qwik"] },
  workspace: {},
});
assert.equal(qwik.associations.fileExtensions.tsx, "qwik");
assert.equal(qwik.associations.folderNames.qwik, "folder_qwik");

const preact = resolveIconConfig({
  user: { activeIconPacks: ["preact"] },
  workspace: {},
});
assert.equal(preact.associations.fileExtensions.tsrx, "preact");
assert.equal(preact.associations.folderNames.components, "folder_preact");

// Angular and RxJS have their own built-in packs.
const angular = resolveIconConfig({
  user: { activeIconPacks: ["angular"] },
  workspace: {},
});
assert.equal(angular.associations.fileExtensions["component.ts"], "angular");
assert.equal(angular.associations.fileExtensions["directive.js"], "angular");
assert.equal(angular.associations.fileNames["angular.json"], "angular");
assert.equal(angular.associations.folderNames.components, "folder_angular");
assert.equal(angular.associations.folderNames.angular, "folder_angular");

const rxjs = resolveIconConfig({
  user: { activeIconPacks: ["rxjs"] },
  workspace: {},
});
assert.equal(rxjs.associations.folderNames.rxjs, "folder_rxjs");
assert.equal(rxjs.associations.folderNames.operators, "folder_rxjs");
assert.equal(rxjs.associations.folderNames.observables, "folder_rxjs");
assert.equal(rxjs.associations.folderNames.subjects, "folder_rxjs");
assert.equal(rxjs.associations.fileExtensions["rxjs.ts"], "rxjs");
assert.equal(rxjs.associations.fileExtensions["observable.ts"], "rxjs-observable");
assert.equal(rxjs.associations.fileExtensions["observer.tsx"], "rxjs-observer");
assert.equal(rxjs.associations.fileExtensions["subject.js"], "rxjs-subject");
assert.equal(rxjs.associations.fileExtensions["scheduler.jsx"], "rxjs-scheduler");
assert.equal(rxjs.associations.fileExtensions["subscription.tsrx"], "rxjs-subscription");
assert.equal(rxjs.associations.fileExtensions["operator.ts"], "rxjs-operator");
assert.equal(
  Object.values(rxjs.associations.fileExtensions).filter(
    (value) => value === "rxjs" || value.startsWith("rxjs-"),
  ).length,
  35,
);

// Lit opt-in suffixes and Ember extensions/folders.
const lit = resolveIconConfig({
  user: { activeIconPacks: ["lit"] },
  workspace: {},
});
assert.equal(lit.associations.fileExtensions["lit.ts"], "lit");
assert.equal(lit.associations.fileExtensions["lit.tsx"], "lit");
assert.equal(lit.associations.folderNames.lit, "folder_lit");

const ember = resolveIconConfig({
  user: { activeIconPacks: ["ember"] },
  workspace: {},
});
assert.equal(ember.associations.fileExtensions.gjs, "ember");
assert.equal(ember.associations.fileExtensions.hbs, "ember");
assert.equal(ember.associations.folderNames.ember, "folder_ember");

// Unknown pack and extends cycles report diagnostics without throwing.
const unknown = resolveIconConfig({ user: { activeIconPacks: ["missing"] }, workspace: {} }, {});
assert.ok(
  unknown.diagnostics.some((diagnostic) => diagnostic.message.includes("unknown icon pack")),
);

const cyclic = resolveIconConfig(
  {
    user: {
      activeIconPacks: ["a"],
      iconPacks: {
        a: { extends: "b" },
        b: { extends: "a" },
      },
    },
    workspace: {},
  },
  {},
);
assert.ok(cyclic.diagnostics.some((diagnostic) => diagnostic.level === "error"));
assert.ok(cyclic.diagnostics.some((diagnostic) => diagnostic.message.includes("circular")));

console.warn("packs tests passed");
