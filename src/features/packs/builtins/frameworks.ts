import type { IconPackDefinition } from "~/shared/types";

export const reactPack: IconPackDefinition = {
  associations: {
    languages: {
      javascriptreact: "react",
      typescriptreact: "react-typescript",
    },
    extensions: {
      jsx: "react",
      tsx: "react-typescript",
      tsrx: "react-typescript",
    },
    folders: {
      components: "folder_react",
      react: "folder_react",
    },
  },
};

export const solidPack: IconPackDefinition = {
  associations: {
    languages: {
      javascriptreact: "solid",
      typescriptreact: "solid",
    },
    extensions: {
      jsx: "solid",
      tsx: "solid",
      tsrx: "solid",
    },
    folders: {
      components: "folder_solid",
      solid: "folder_solid",
    },
  },
};

export const qwikPack: IconPackDefinition = {
  associations: {
    languages: {
      javascriptreact: "qwik",
      typescriptreact: "qwik",
    },
    extensions: {
      jsx: "qwik",
      tsx: "qwik",
      tsrx: "qwik",
    },
    folders: {
      components: "folder_qwik",
      qwik: "folder_qwik",
    },
  },
};

export const preactPack: IconPackDefinition = {
  associations: {
    languages: {
      javascriptreact: "preact",
      typescriptreact: "preact",
    },
    extensions: {
      jsx: "preact",
      tsx: "preact",
      tsrx: "preact",
    },
    folders: {
      components: "folder_preact",
      preact: "folder_preact",
    },
  },
};

export const sveltePack: IconPackDefinition = {
  associations: {
    languages: {
      svelte: "svelte",
    },
    extensions: {
      svelte: "svelte",
    },
    folders: {
      components: "folder_svelte",
      svelte: "folder_svelte",
    },
  },
};

export const vuePack: IconPackDefinition = {
  associations: {
    languages: {
      javascriptreact: "vue",
      typescriptreact: "vue",
      vue: "vue",
    },
    extensions: {
      jsx: "vue",
      tsx: "vue",
      tsrx: "vue",
      vue: "vue",
    },
    folders: {
      components: "folder_vue",
      vue: "folder_vue",
    },
  },
};

export const litPack: IconPackDefinition = {
  associations: {
    extensions: {
      "lit.ts": "lit",
      "lit.tsx": "lit",
      "lit.js": "lit",
      "lit.jsx": "lit",
    },
    folders: {
      components: "folder_lit",
      lit: "folder_lit",
    },
  },
};

export const alpinePack: IconPackDefinition = {
  associations: {
    folders: {
      alpine: "folder_alpine",
      components: "folder_alpine",
    },
  },
};

export const angularPack: IconPackDefinition = {
  associations: {
    extensions: {
      "component.ts": "angular",
      "component.js": "angular",
      "component.html": "angular",
      "directive.ts": "angular",
      "directive.js": "angular",
      "pipe.ts": "angular",
      "pipe.js": "angular",
    },
    files: {
      ".angular-cli.json": "angular",
      "angular.json": "angular",
      "ng-package.json": "angular",
    },
    folders: {
      angular: "folder_angular",
      components: "folder_angular",
    },
  },
};

export const emberPack: IconPackDefinition = {
  associations: {
    extensions: {
      gjs: "ember",
      gts: "ember",
      hbs: "ember",
    },
    folders: {
      components: "folder_ember",
      ember: "folder_ember",
    },
  },
};

const rxjsConcepts = [
  "observable",
  "observer",
  "operator",
  "scheduler",
  "subject",
  "subscription",
] as const;

const rxjsExtensions: Record<string, string> = {};
for (const extension of ["ts", "tsx", "js", "jsx", "tsrx"] as const) {
  rxjsExtensions[`rxjs.${extension}`] = "rxjs";
  for (const concept of rxjsConcepts) {
    rxjsExtensions[`${concept}.${extension}`] = `rxjs-${concept}`;
  }
}

export const rxjsPack: IconPackDefinition = {
  associations: {
    extensions: rxjsExtensions,
    folders: {
      observables: "folder_rxjs",
      observers: "folder_rxjs",
      operators: "folder_rxjs",
      rxjs: "folder_rxjs",
      schedulers: "folder_rxjs",
      subjects: "folder_rxjs",
      subscriptions: "folder_rxjs",
    },
  },
};

export const astroPack: IconPackDefinition = {
  associations: {
    languages: {
      astro: "astro",
    },
    extensions: {
      astro: "astro",
    },
    folders: {
      astro: "folder_astro",
      components: "folder_astro",
    },
  },
};

export const frameworkPacks: Record<string, IconPackDefinition> = {
  react: reactPack,
  solid: solidPack,
  qwik: qwikPack,
  preact: preactPack,
  svelte: sveltePack,
  vue: vuePack,
  lit: litPack,
  alpine: alpinePack,
  angular: angularPack,
  ember: emberPack,
  rxjs: rxjsPack,
  astro: astroPack,
};
