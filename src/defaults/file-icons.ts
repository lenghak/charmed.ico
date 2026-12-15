interface FileIcons {
	[key: string]: {
		languages?: string[];
		names?: string[];
		extensions?: string[];
	};
}

/// keep-sorted
export const fileIcons: FileIcons = {
	"access": {
		extensions: ["accdb", "accde", "mdb"],
	},
	"ant": {
		names: ["build.xml"],
	},
	"assembly": {
		extensions: ["asm", "a51", "inc", "nasm", "s", "ms", "agc", "ags", "aea", "argus", "mitigus", "binsource"],
	},
	"astro-config": {
		names: ["astro.config.js", "astro.config.mjs", "astro.config.cjs", "astro.config.ts", "astro.config.cts", "astro.config.mts"],
	},
	"astro": {
		languages: ["astro"],
		extensions: ["astro"],
	},
	"audio": {
		extensions: ["aac", "aiff", "alac", "flac", "m4a", "m4p", "mogg", "mp3", "oga", "opus", "wav", "wma", "wv", "mid", "midi", "ogg"],
	},
	"bazel": {
		names: ["BUILD", "BUILD.bazel", "MODULE.bazel", "WORKSPACE", "WORKSPACE.bazel", ".bazelrc"],
	},
	"binary": {
		languages: ["code-text-binary"],
		extensions: ["bin", "exe", "msi", "dll", "lib", "so", "dylib", "o", "obj", "a", "jfr"],
	},
	"biome": {
		names: ["biome.json", "biome.jsonc", ".biome.json", ".biome.jsonc"],
	},
	"bun-lock": {
		names: ["bun.lock", "bun.lockb"],
	},
	"bun": {
		names: ["bunfig.toml"],
	},
	"c-header": {
		extensions: ["h"],
	},
	"c": {
		languages: ["c"],
		extensions: ["c", "i", "mi"],
	},
	"caddy": {
		names: ["Caddyfile"],
	},
	"changelog": {
		names: [
			"changelog",
			"changelog.md",
			"changelog.rst",
			"changelog.txt",
			"changes",
			"changes.md",
			"changes.rst",
			"changes.txt",
		],
	},
	"clojure": {
		languages: ["clojure"],
		extensions: ["clj", "cljs", "cljc", "edn"],
	},
	"cmake": {
		names: ["CMakeLists.txt", "CMakeCache.txt"],
		extensions: ["cmake"],
		languages: ["cmake", "cmake-cache"],
	},
	"code-of-conduct": {
		names: [
			"code_of_conduct",
			"code_of_conduct.md",
			"code_of_conduct.txt",
			"contributing",
			"contributing.md",
			"contributing.txt",
			"contributing.rst",
			"funding.yml",
		],
	},
	"codeowners": {
		names: ["codeowners", "owners"],
	},
	"config": {
		languages: [
			// TODO: design icons for these
			"editorconfig",
			"ini",
			"properties",
			"spring-boot-properties",
		],
		extensions: [
			"config.json",
			"config.yaml",
			"config.yml",
			"config.toml",
			"config.js",
			"config.cjs",
			"config.mjs",
			"config.ts",
			"config.cts",
			"config.mts",
			"config.lua",
			"config.luau",
			"ini",
			"dlc",
			"config",
			"conf",
			"properties",
			"prop",
			"settings",
			"option",
			"props",
			"prefs",
			"sln.dotsettings",
			"sln.dotsettings.user",
			"cfg",
			// TODO: design icons for these
			"env",
			"envrc",
		],
		names: [
			// TODO: design icons for these
			"cspell.json",
			".cspell.json",
			".commitlintrc",
			".commitlintrc.js",
			".commitlintrc.cjs",
			".commitlintrc.ts",
			".commitlintrc.cts",
			".commitlintrc.json",
			".commitlintrc.yaml",
			".commitlintrc.yml",
			".commitlint.yaml",
			".commitlint.yml",
			".editorconfig",
			".env.defaults",
			".env.example",
			".env.sample",
			".env.template",
			".env.schema",
			".env.local",
			".env.dev",
			".env.development",
			".env.alpha",
			".env.e2e",
			".env.qa",
			".env.dist",
			".env.prod",
			".env.production",
			".env.stage",
			".env.staging",
			".env.preview",
			".env.test",
			".env.testing",
			".env.development.local",
			".env.qa.local",
			".env.production.local",
			".env.staging.local",
			".env.test.local",
			".env.uat",
			".env.cat",
			"esbuild.js",
			"esbuild.ts",
			"esbuild.cjs",
			"esbuild.mjs",
			".firebaserc",
			"fvm_config.json",
			"gatsby-config.js",
			"gatsby-config.mjs",
			"gatsby-config.ts",
			"jvm.options",
			".jvmopts",
			".huskyrc",
			".huskyrc.json",
			".huskyrc.js",
			".huskyrc.yaml",
			".huskyrc.yml",
			"lest.toml",
		],
	},
	"cpp-header": {
		extensions: ["hh", "hpp", "hxx", "h++", "hp", "tcc", "inl"],
	},
	"cpp": {
		languages: ["cpp"],
		extensions: ["cc", "cpp", "cxx", "c++", "cp", "mii", "ii"],
	},
	"cs": {
		languages: ["csharp"],
		extensions: ["cs", "csx", "csharp"],
	},
	"css": {
		languages: ["css"],
		extensions: ["css", "css.map", "less"],
	},
	"csv": {
		languages: ["csv", "tsv", "psv"],
		extensions: ["csv", "tsv", "psv"],
	},
	"dart": {
		languages: ["dart"],
		extensions: ["dart", "freezed.dart", "g.dart"],
	},
	"database": {
		languages: ["sql"],
		extensions: ["pdb", "sql", "pks", "pkb", "sqlite", "sqlite3", "pgsql", "postgres", "plpgsql", "psql", "db", "db3", "dat", "cql", "cypher", "aql", "bson", "rdb", "duckdb", "tsql", "pls", "ldif"],
	},
	"docker": {
		languages: ["dockerfile", "dockercompose"],
		extensions: [
			"dockerfile",
			"containerfile",
			"dockerignore",
			"containerignore",
			"docker-compose.yml",
			"docker-compose.yaml",
			"compose.yaml",
			"compose.yml",
		],
		names: [
			"dockerfile",
			"dockerfile.prod",
			"dockerfile.production",
			"dockerfile.alpha",
			"dockerfile.beta",
			"dockerfile.stage",
			"dockerfile.staging",
			"dockerfile.dev",
			"dockerfile.development",
			"dockerfile.local",
			"dockerfile.test",
			"dockerfile.testing",
			"dockerfile.ci",
			"dockerfile.web",
			"dockerfile.worker",

			"containerfile",
			"containerfile.prod",
			"containerfile.production",
			"containerfile.alpha",
			"containerfile.beta",
			"containerfile.stage",
			"containerfile.staging",
			"containerfile.dev",
			"containerfile.development",
			"containerfile.local",
			"containerfile.test",
			"containerfile.testing",
			"containerfile.ci",
			"containerfile.web",
			"containerfile.worker",

			"docker-compose.yml",
			"docker-compose.override.yml",
			"docker-compose.prod.yml",
			"docker-compose.production.yml",
			"docker-compose.alpha.yml",
			"docker-compose.beta.yml",
			"docker-compose.stage.yml",
			"docker-compose.staging.yml",
			"docker-compose.dev.yml",
			"docker-compose.development.yml",
			"docker-compose.local.yml",
			"docker-compose.test.yml",
			"docker-compose.testing.yml",
			"docker-compose.ci.yml",
			"docker-compose.web.yml",
			"docker-compose.worker.yml",

			"docker-compose.yaml",
			"docker-compose.override.yaml",
			"docker-compose.prod.yaml",
			"docker-compose.production.yaml",
			"docker-compose.alpha.yaml",
			"docker-compose.beta.yaml",
			"docker-compose.stage.yaml",
			"docker-compose.staging.yaml",
			"docker-compose.dev.yaml",
			"docker-compose.development.yaml",
			"docker-compose.local.yaml",
			"docker-compose.test.yaml",
			"docker-compose.testing.yaml",
			"docker-compose.ci.yaml",
			"docker-compose.web.yaml",
			"docker-compose.worker.yaml",

			"compose.yaml",
			"compose.override.yaml",
			"compose.prod.yaml",
			"compose.production.yaml",
			"compose.alpha.yaml",
			"compose.beta.yaml",
			"compose.stage.yaml",
			"compose.staging.yaml",
			"compose.dev.yaml",
			"compose.development.yaml",
			"compose.local.yaml",
			"compose.test.yaml",
			"compose.testing.yaml",
			"compose.ci.yaml",
			"compose.web.yaml",
			"compose.worker.yaml",

			"compose.yml",
			"compose.override.yml",
			"compose.prod.yml",
			"compose.production.yml",
			"compose.alpha.yml",
			"compose.beta.yml",
			"compose.stage.yml",
			"compose.staging.yml",
			"compose.dev.yml",
			"compose.development.yml",
			"compose.local.yml",
			"compose.test.yml",
			"compose.testing.yml",
			"compose.ci.yml",
			"compose.web.yml",
			"compose.worker.yml",

			"podman-compose.yaml",
			"podman-compose.yml",
			"devcontainer.json",
		],
	},
	"drizzle-orm": {
		names: ["drizzle.config.ts", "drizzle.config.js", "drizzle.config.mts", "drizzle.config.cts", "drizzle.config.mjs", "drizzle.config.cjs"],
	},
	"eslint": {
		names: [
			".eslintignore",
			".eslintcache",
			".eslintrc.js",
			".eslintrc.cjs",
			".eslintrc.yaml",
			".eslintrc.yml",
			".eslintrc.json",
			".eslintrc-md.js",
			".eslintrc-jsdoc.js",
			".eslintrc",
			"eslint.config.js",
			"eslint.config.cjs",
			"eslint.config.mjs",
			"eslint.config.ts",
			"eslint.config.cts",
			"eslint.config.mts",
		],
	},
	"event": {
		extensions: ["zap", "blink"],
	},
	"excel": {
		extensions: ["xls", "xlsx", "xlsm", "xltx", "xltm", "xlsb", "ods"],
	},
	"font": {
		extensions: ["woff", "woff2", "ttf", "eot", "suit", "otf", "bmap", "fnt", "odttf", "ttc", "font", "fonts", "sui", "ntf", "mrf"],
	},
	"fortran-fixed": {
		extensions: ["f", "for", "f77"],
	},
	"fortran": {
		extensions: ["f90", "f95", "f03", "f08"],
	},
	"git": {
		languages: ["git", "git-commit", "git-rebase", "ignore"],
		extensions: ["patch", "gitlab-ci.yml", "gitlab-ci.yaml"],
		names: [
			".git",
			".gitignore",
			".gitmessage",
			".gitignore-global",
			".gitignore_global",
			".gitattributes",
			".gitattributes-global",
			".gitattributes_global",
			".gitconfig",
			".gitmodules",
			".gitkeep",
			".keep",
			".gitpreserve",
			".gitinclude",
			".git-blame-ignore",
			".git-blame-ignore-revs",
			".git-for-windows-updater",
			"git-history",
			".gitpod.yml",
		],
	},
	"gleam": {
		languages: ["gleam"],
		extensions: ["gleam"],
		names: ["gleam.toml"],
	},
	"go-mod": {
		names: ["go.mod", "go.sum", "go.work", "go.work.sum"],
	},
	"go": {
		languages: ["go", "templ"],
		extensions: ["go", "tmpl", "templ", "gotmpl", "gohtml", "go.tmp", "go.html"],
	},
	"godot-assets": {
		extensions: ["godot", "tres", "tscn", "gdns", "gdnlib", "gdshader", "gdshaderinc", "gdextension"],
		names: [".gdignore", "._sc_", "_sc_"],
	},
	"godot": {
		languages: ["gdscript"],
		extensions: ["gd"],
	},
	"gradle": {
		names: ["build.gradle", "build.gradle.kts", "settings.gradle", "settings.gradle.kts", "init.gradle", "init.gradle.kts", "gradlew", "gradlew.bat", "gradle.properties"],
	},
	"grafana": {
		names: ["grafana.ini", "grafana.yaml", "grafana.yml"],
	},
	"graphql": {
		languages: ["graphql"],
		extensions: ["graphql", "gql", "graphqls"],
		names: [
			".graphqlconfig",
			".graphqlrc",
			".graphqlrc.json",
			".graphqlrc.js",
			".graphqlrc.cjs",
			".graphqlrc.ts",
			".graphqlrc.toml",
			".graphqlrc.yaml",
			".graphqlrc.yml",
		],
	},
	"groovy": {
		languages: ["groovy"],
		extensions: ["groovy", "gvy", "gy", "gsh"],
	},
	"hcl": {
		languages: ["hcl"],
		extensions: ["hcl"],
	},
	"helm": {
		names: ["Chart.yaml"],
	},
	"html": {
		languages: ["html"],
		extensions: ["htm", "html", "xhtml", "html_vm", "asp"],
	},
	"image": {
		extensions: [
			"png",
			"jpeg",
			"jpg",
			"gif",
			"ico",
			"tif",
			"tiff",
			"psd",
			"psb",
			"ami",
			"apx",
			"avif",
			"bmp",
			"bpg",
			"brk",
			"cur",
			"dds",
			"dng",
			"exr",
			"fpx",
			"gbr",
			"img",
			"jbig2",
			"jb2",
			"jng",
			"jxr",
			"pgf",
			"pic",
			"raw",
			"webp",
			"eps",
			"afphoto",
			"ase",
			"aseprite",
			"clip",
			"cpt",
			"heif",
			"heic",
			"kra",
			"mdp",
			"ora",
			"pdn",
			"reb",
			"sai",
			"tga",
			"xcf",
			"jfif",
			"ppm",
			"pbm",
			"pgm",
			"pnm",
			"icns",
		],
	},
	"java": {
		languages: ["java"],
		extensions: ["jar", "java", "class", "jsp", "war", "ear"],
	},
	"javascript-config": {
		names: ["jsconfig.json"],
		extensions: ["jsconfig.json", "js.map", "mjs.map", "cjs.map"],
	},
	"javascript": {
		languages: ["javascript"],
		extensions: ["esx", "js", "cjs", "mjs"],
	},
	"jenkins": {
		names: ["Jenkinsfile"],
	},
	"jest": {
		names: ["jest.config.ts", "jest.config.tsx", "jest.config.lua", "jest.setup.ts", "jest.setup.tsx", "jest.setup.lua", "jest.teardown.ts", "jest.teardown.tsx", "jest.teardown.lua", "jest.config.luau", "jest.setup.luau", "jest.teardown.luau", "jest.config.js", "jest.config.jsx", "jest.setup.js", "jest.setup.jsx", "jest.teardown.js", "jest.teardown.jsx", "jest.config.mjs", "jest.config.mts", "jest.config.cjs", "jest.config.cts", "jest.config.json", ".jestrc", ".jestrc.json", ".jestrc.js"],
	},
	"json": {
		languages: ["json", "jsonl", "jsonc", "hjson", "snippets"],
		extensions: ["json", "jsonc", "tsbuildinfo", "json5", "jsonl", "ndjson", "hjson", "webmanifest"],
		names: [".jscsrc", ".jshintrc", ".jsbeautifyrc", ".esformatter", "cdp.pid", ".lintstagedrc", ".whitesource"],
	},
	"julia": {
		languages: ["julia", "juliamarkdown"],
		extensions: ["jl"],
	},
	"just": {
		extensions: ["just"],
		names: ["justfile", ".justfile"],
	},
	"key": {
		extensions: ["pub", "key", "pem", "asc", "gpg", "passwd", "keystore"],
		names: [".htpasswd"],
	},
	"kotlin": {
		languages: ["kotlin"],
		extensions: ["kt", "kts"],
	},
	"kubb": {
		names: ["kubb.config.ts", "kubb.config.js", "kubb.config.mjs", "kubb.config.cts", "kubb.config.mts", "kubb.config.cjs"],
	},
	"latex": {
		languages: ["tex", "doctex", "latex", "latex-expl3"],
		extensions: ["tex", "sty", "dtx", "ltx"],
	},
	"license": {
		extensions: ["cer", "cert", "crt", "pfx"],
		names: [
			"copying",
			"copying.md",
			"copying.rst",
			"copying.txt",
			"copyright",
			"copyright.md",
			"copyright.rst",
			"copyright.txt",
			"license",
			"license-agpl",
			"license-apache",
			"license-bsd",
			"license-mit",
			"license-gpl",
			"license-lgpl",
			"unlicense",
			"license.md",
			"license.rst",
			"license.txt",
			"licence",
			"licence-agpl",
			"licence-apache",
			"licence-bsd",
			"licence-mit",
			"licence-gpl",
			"licence-lgpl",
			"unlicence",
			"licence.md",
			"licence.rst",
			"licence.txt",
		],
	},
	"liquid": {
		languages: ["liquid"],
		extensions: ["liquid"],
	},
	"lock": {
		extensions: ["lock"],
	},
	"loki": {
		names: ["loki.yaml", "loki.yml"],
	},
	"lua-config": {
		names: [
			".luacheckrc",
			"stylua.toml",
			".stylua.toml",
			".styluaignore",
			"selene.toml",
			"selene_defs.yml",
			"selene_defs.yaml",
			"selene-defs.yml",
			"selene-defs.yaml",
			"selene_definitions.yml",
			"selene_definitions.yaml",
			"selene-definitions.yml",
			"selene-definitions.yaml",
			"js-to-lua.config.js",
		],
	},
	"lua": {
		languages: ["lua"],
		extensions: ["lua"],
	},
	"luau-config": {
		names: [
			".luaurc",
			".robloxrc",
			".luau-analyze.json",
			"luau-analyze.json",
			".luau-lsp.json",
			"luau-lsp.json",
		],
	},
	"luau-def": {
		extensions: ["d.luau", "h.luau"],
	},
	"luau": {
		languages: ["luau"],
		extensions: ["luau"],
	},
	"makefile": {
		languages: ["makefile"],
		extensions: ["mk"],
		names: ["makefile", "gnumakefile", "kbuild"],
	},
	"markdown": {
		languages: ["markdown"],
		extensions: ["md", "markdown", "rst"],
	},
	"markdownx": {
		extensions: ["mdx"],
	},
	"maven": {
		names: ["pom.xml", "mvnw", "mvnw.cmd"],
	},
	"moonwave": {
		names: ["moonwave.toml"],
	},
	"nest-const": {
		extensions: ["const.ts", "constants.ts"],
	},
	"nest-controller": {
		extensions: ["controller.ts"],
	},
	"nest-decorator": {
		extensions: ["decorator.ts"],
	},
	"nest-dto": {
		extensions: ["dto.ts"],
	},
	"nest-entity": {
		extensions: ["entity.ts"],
	},
	"nest-enum": {
		extensions: ["enum.ts"],
	},
	"nest-exception": {
		extensions: ["exception.ts"],
	},
	"nest-factory": {
		extensions: ["factory.ts"],
	},
	"nest-filter": {
		extensions: ["filter.ts"],
	},
	"nest-gateway": {
		extensions: ["gateway.ts"],
	},
	"nest-guard": {
		extensions: ["guard.ts"],
	},
	"nest-interceptor": {
		extensions: ["interceptor.ts"],
	},
	"nest-interface": {
		extensions: ["interface.ts"],
	},
	"nest-listener": {
		extensions: ["listener.ts"],
	},
	"nest-middleware": {
		extensions: ["middleware.ts"],
	},
	"nest-model": {
		extensions: ["model.ts"],
	},
	"nest-pipe": {
		extensions: ["pipe.ts"],
	},
	"nest-processor": {
		extensions: ["processor.ts"],
	},
	"nest-repository": {
		extensions: ["repository.ts"],
	},
	"nest-resolver": {
		extensions: ["resolver.ts"],
	},
	"nest-scheduler": {
		extensions: ["scheduler.ts"],
	},
	"nest-serializer": {
		extensions: ["serializer.ts"],
	},
	"nest-service": {
		extensions: ["service.ts"],
	},
	"nest-strategy": {
		extensions: ["strategy.ts"],
	},
	"nest-type": {
		extensions: ["type.ts"],
	},
	"nest-validator": {
		extensions: ["validator.ts"],
	},
	"nest": {
		names: ["nest-cli.json", ".nest-cli.json", "nestconfig.json", ".nestconfig.json"],
		extensions: ["module.ts"],
	},
	"next": {
		names: ["next.config.js", "next.config.mjs", "next.config.ts", "next.config.mts"],
	},
	"nginx": {
		names: ["nginx.conf"],
	},
	"nim": {
		languages: ["nim", "nimble"],
		extensions: ["nim", "nims", "nimble", "paths"],
	},
	"nitro": {
		names: ["nitro.config.ts", "nitro.config.js", "nitro.config.mjs", "nitro.config.cts", "nitro.config.cjs"],
	},
	"nix": {
		languages: ["nix"],
		extensions: ["nix"],
		names: ["flake.lock"],
	},
	"node": {
		names: [
			"package.json",
			".nvmrc",
			".esmrc",
			".node-version",
			// todo: design icons for these
			"pnpm-lock.yaml",
			"pnpm-workspace.yaml",
			".pnpmfile.cjs",
		],
	},
	"npm-lock": {
		names: ["package-lock.json"],
	},
	"npm": {
		names: [".npmignore", ".npmrc"],
	},
	"nuxt": {
		names: [
			".nuxtignore",
			".nuxtrc",
			"nuxt.config.js",
			"nuxt.config.ts",
			"nuxt.config.mjs",
			"nuxt.config.cjs",
			"nuxt.config.mts",
			"nuxt.config.cts",
			"app.vue",
			"error.vue",
		],
	},
	"objc": {
		languages: ["objective-c", "objective-cpp"],
		extensions: ["m", "mm"],
	},
	"odin": {
		extensions: ["odin"],
	},
	"onenote": {
		extensions: ["one", "onetoc2"],
	},
	"openapi": {
		names: ["openapi.yaml", "openapi.json", "openapi.yml", "swagger.yaml", "swagger.json", "swagger.yml"],
	},
	"otel": {
		names: ["otelcol.yaml", "otelcol.yml", "otel-collector.yaml", "otel-collector.yml"],
	},
	"package-config": {
		names: [
			"aftman.toml",
			"cargo.toml",
			"composer.json",
			"foreman.toml",
			"lpm.toml",
			"pesde.toml",
			"pixi.toml",
			"rokit.toml",
			"rotriever.toml",
			"uv.toml",
			// todo: design icons for these
			"deno.json",
			"deno.jsonc",
			"gemfile",
		],
	},
	"package-lock": {
		names: [
			"cargo.lock",
			"composer.lock",
			"lpm.lock",
			"pesde.lock",
			"pixi.lock",
			"poetry.lock",
			"rotriever.lock",
			"uv.lock",
			// todo: design icons for these
			"deno.lock",
			"gemfile.lock",
		],
	},
	"pcss": {
		languages: ["postcss"],
		extensions: ["pcss", "sss"],
		names: [
			"postcss.config.js",
			"postcss.config.cjs",
			"postcss.config.mjs",
			"postcss.config.ts",
			"postcss.config.cts",
			"postcss.config.mts",
			".postcssrc.js",
			".postcssrc.cjs",
			".postcssrc.ts",
			".postcssrc.cts",
			".postcssrc",
			".postcssrc.json",
			".postcssrc.yaml",
			".postcssrc.yml",
		],
	},
	"pdf": {
		extensions: ["pdf"],
	},
	"perl": {
		languages: ["perl", "perl6", "raku"],
		extensions: ["pl", "pm", "pod", "t", "psgi", "raku", "rakumod", "rakutest", "rakudoc", "nqp", "p6", "pl6", "pm6"],
	},
	"php": {
		languages: ["php"],
		extensions: ["php", "phtml"],
	},
	"powerpoint": {
		extensions: ["ppt", "pptx", "pptm", "potx", "potm", "ppsx", "ppsm", "odp"],
	},
	"powershell": {
		languages: ["bat", "powershell"],
		extensions: ["bat", "cmd", "ps1", "psm1", "psd1", "ps1xml", "psc1", "pssc"],
	},
	"prettier": {
		names: [".prettierrc", ".prettierrc.js", ".prettierrc.cjs", ".prettierrc.json", ".prettierrc.json5", ".prettierrc.yaml", ".prettierrc.yml", ".prettierrc.toml", ".prettierrc.mjs", ".prettierrc.ts", ".prettierrc.mts", ".prettierrc.cts", "prettier.config.js", "prettier.config.cjs", "prettier.config.mjs", "prettier.config.ts", "prettier.config.cts", "prettier.config.mts", ".prettierignore"],
	},
	"prisma": {
		languages: ["prisma"],
		extensions: ["prisma"],
		names: ["schema.prisma", "prisma.config.ts"],
	},
	"project": {
		extensions: ["mpp", "mpt", "mpx"],
	},
	"prometheus": {
		names: ["prometheus.yml", "prometheus.yaml"],
	},
	"proto": {
		languages: ["proto", "proto3", "protobuf"],
		extensions: ["proto"],
	},
	"pug": {
		languages: ["pug"],
		extensions: ["pug"],
	},
	"python": {
		languages: ["python"],
		extensions: ["py", "pyc", "pyo", "pyd"],
		names: ["pyproject.toml", "requirements.txt", "requirements-dev.txt", "requirements-test.txt", ".python-version"],
	},
	"react-typescript": {
		languages: ["typescriptreact"],
		extensions: ["tsx"],
	},
	"react": {
		languages: ["javascriptreact"],
		extensions: ["jsx"],
	},
	"readme": {
		names: ["readme.md", "readme.rst", "readme.txt", "readme"],
	},
	"renovate": {
		names: ["renovate.json", "renovate.json5", "renovate.config.ts", "renovate.config.js", "renovate.config.mjs", "renovate.config.cts", "renovate.config.mts", "renovate.config.cjs"],
	},
	"roblox-config": {
		extensions: ["project.json", "meta.json", "rbxp"],
		names: ["asphalt.toml", "tarmac.toml", "mantle.yml", "mantle.yaml"],
	},
	"roblox-lock": {
		extensions: ["rbxl.lock", "rbxlx.lock", "mantle-state.yml", "mantle-state.yaml"],
		names: ["asphalt.lock.toml", "tarmac-manifest.toml"],
	},
	"roblox-model": {
		extensions: ["rbxm", "rbxmx", "model.json"],
	},
	"roblox": {
		extensions: ["rbxl", "rbxlx"],
	},
	"ruby": {
		languages: ["ruby"],
		extensions: ["rb", "erb", "rbs"],
		names: [".ruby-version"],
	},
	"rust-config": {
		names: ["rustfmt.toml", ".rustfmt.toml", "rust-toolchain.toml", "clippy.toml", "rust-toolchain"],
	},
	"rust": {
		languages: ["rust"],
		extensions: ["rs", "ron"],
	},
	"sbt": {
		extensions: ["sbt"],
		names: ["build.sbt", "plugins.sbt"],
	},
	"scala": {
		languages: ["scala"],
		extensions: ["scala", "sc"],
	},
	"scss": {
		languages: ["scss", "sass"],
		extensions: ["scss", "sass"],
	},
	"security": {
		names: ["security.md", "security.txt", "security"],
	},
	"shadcn": {
		names: ["components.json"],
	},
	"shader": {
		languages: ["glsl", "hlsl", "wgsl"],
		extensions: ["glsl", "vert", "frag", "geom", "tesc", "tese", "comp", "hlsl", "hlsli", "wgsl", "metal", "slang", "cginc", "spvasm"],
	},
	"shell": {
		languages: ["shellscript", "awk"],
		extensions: ["sh", "ksh", "csh", "tcsh", "zsh", "bash", "awk", "fish"],
		names: [
			"applypatch-msg",
			"pre-applypatch",
			"post-applypatch",
			"pre-commit",
			"prepare-commit-message",
			"commit-msg",
			"post-commit",
			"pre-rebase",
			"post-checkout",
			"post-merge",
			"pre-receive",
			"update",
			"post-receive",
			"post-update",
			"pre-auto-gc",
			"post-rewrite",
			"pre-push",
		],
	},
	"storybook": {
		extensions: [
			"story.svelte",
			"stories.svelte",
			"story.vue",
			"stories.vue",
			"stories.js",
			"stories.jsx",
			"stories.mdx",
			"story.js",
			"story.jsx",
			"stories.ts",
			"stories.tsx",
			"storybook.ts",
			"storybook.tsx",
			"story.ts",
			"story.tsx",
			"story.mdx",
			"stories.lua",
			"stories.luau",
			"story.lua",
			"story.luau",
			"storybook.lua",
			"storybook.luau",
		],
	},
	"stylus": {
		languages: ["stylus"],
		extensions: ["styl"],
	},
	"svelte": {
		languages: ["svelte"],
		extensions: ["svelte"],
		names: ["svelte.config.js", "svelte.config.ts", "svelte.config.cjs", "svelte.config.mjs"],
	},
	"svg": {
		languages: ["svg"],
		extensions: ["svg"],
	},
	"swift": {
		languages: ["swift"],
		extensions: ["swift"],
	},
	"tailwind": {
		names: [
			"tailwind.js",
			"tailwind.ts",
			"tailwind.config.js",
			"tailwind.config.cjs",
			"tailwind.config.mjs",
			"tailwind.config.ts",
			"tailwind.config.cts",
			"tailwind.config.mts",
		],
	},
	"tanstack": {
		names: ["routeTree.gen.ts"],
	},
	"tempo": {
		names: ["tempo.yaml", "tempo.yml"],
	},
	"terraform": {
		languages: ["tf"],
		extensions: ["tf", "tf.json", "tfvars", "tfstate", "tfbackend", "tofu", "tofuvars"],
	},
	"test-blue": {
		extensions: [
			"spec.ts",
			"spec.cts",
			"spec.mts",
			"cy.ts",
			"e2e-spec.ts",
			"e2e-spec.cts",
			"e2e-spec.mts",
			"test.ts",
			"test.cts",
			"test.mts",
			"ts.snap",

			"spec-d.ts",
			"test-d.ts",

			"spec.tsx",
			"test.tsx",
			"tsx.snap",
			"cy.tsx",

			"spec.lua",
			"test.lua",

			"mock.ts",
			"mock.cts",
			"mock.mts",
			"fixture.ts",
			"fixture.cts",
			"fixture.mts",
		],
		names: ["spec.lua", "test.lua", "tests.lua"],
	},
	"test-teal": {
		extensions: [
			"spec.luau",
			"test.luau",
		],
		names: ["spec.luau", "test.luau", "tests.luau"],
	},
	"test-yellow": {
		extensions: [
			"spec.js",
			"spec.cjs",
			"spec.mjs",
			"e2e-spec.js",
			"e2e-spec.cjs",
			"e2e-spec.mjs",
			"test.js",
			"test.cjs",
			"test.mjs",
			"js.snap",
			"cy.js",
			"spec.jsx",
			"test.jsx",
			"jsx.snap",
			"cy.jsx",

			"mock.js",
			"mock.cjs",
			"mock.mjs",
			"fixture.js",
			"fixture.cjs",
			"fixture.mjs",
		],
	},
	"text": {
		languages: ["plaintext"],
		extensions: ["txt"],
	},
	"todo": {
		extensions: ["todo"],
		names: ["todo.md", "todos.md", "todo.txt", "todos.txt", "todo", "todos"],
	},
	"toml": {
		languages: ["toml"],
		extensions: ["toml"],
	},
	"typescript-config": {
		extensions: ["tsconfig.json"],
		names: [
			"tsconfig.json",
			"tsconfig.app.json",
			"tsconfig.editor.json",
			"tsconfig.spec.json",
			"tsconfig.base.json",
			"tsconfig.build.json",
			"tsconfig.eslint.json",
			"tsconfig.lib.json",
			"tsconfig.lib.prod.json",
			"tsconfig.node.json",
			"tsconfig.test.json",
			"tsconfig.e2e.json",
			"tsconfig.web.json",
			"tsconfig.webworker.json",
			"tsconfig.worker.json",
			"tsconfig.config.json",
			"tsconfig.vitest.json",
			"tsconfig.cjs.json",
			"tsconfig.esm.json",
			"tsconfig.mjs.json",
			"tsconfig.doc.json",
			"tsconfig.paths.json",
			"tsconfig.main.json",
			"tsconfig.cypress-ct.json",
			"tsconfig.components.json",
		],
	},
	"typescript-def": {
		extensions: ["d.ts", "d.cts", "d.mts"],
	},
	"typescript": {
		languages: ["typescript"],
		extensions: ["ts", "cts", "mts"],
	},
	"video": {
		extensions: [
			"webm",
			"mkv",
			"flv",
			"vob",
			"ogv",
			"gifv",
			"avi",
			"mov",
			"qt",
			"wmv",
			"yuv",
			"rm",
			"rmvb",
			"mp4",
			"m4v",
			"mpg",
			"mp2",
			"mpeg",
			"mpe",
			"mpv",
			"m2v",
		],
	},
	"visio": {
		extensions: ["vsd", "vsdm", "vsdx", "vssx", "vstx", "vss", "vst"],
	},
	"visual-studio": {
		languages: ["testOutput", "vb"],
		extensions: ["csproj", "ruleset", "sln", "slnx", "suo", "vb", "vbs", "vcxitems", "vcxitems.filters", "vcxproj", "vcxproj.filters"],
	},
	"vite": {
		names: [
			"vite.config.js",
			"vite.config.mjs",
			"vite.config.cjs",
			"vite.config.ts",
			"vite.config.cts",
			"vite.config.mts",
		],
	},
	"vitest": {
		names: ["vitest.config.ts", "vitest.config.mts", "vitest.config.cts", "vitest.config.js", "vitest.config.mjs", "vitest.config.cjs", "vitest.workspace.js", "vitest.workspace.ts", "vitest.workspace.json"],
	},
	"vscode": {
		names: [".vscodeignore"],
		extensions: ["vsixmanifest", "vsix", "code-workplace", "code-workspace", "code-profile", "code-snippets", ".vscode/json"],
	},
	"vue": {
		languages: ["vue"],
		extensions: ["vue"],
		names: [
			"vue.config.js",
			"vue.config.cjs",
			"vue.config.mjs",
			"vue.config.ts",
			"vue.config.cts",
			"vue.config.mts",
			".vuerc",
		],
	},
	"wally-lock": {
		names: ["wally.lock"],
	},
	"wally": {
		names: ["wally.toml"],
	},
	"web-assembly": {
		languages: ["wasm"],
		extensions: ["wasm", "wat"],
	},
	"word": {
		extensions: ["doc", "docx", "docm", "dot", "dotx", "dotm", "rtf", "odt"],
	},
	"workflow": {
		languages: ["github-actions-workflow"],
		extensions: [
			"workflows/yml",
			"workflows/yaml",
		],
		names: ["dependabot.yml"],
	},
	"xml": {
		languages: ["xml"],
		extensions: [
			"xml",
			"plist",
			"xsd",
			"dtd",
			"xsl",
			"xslt",
			"resx",
			"iml",
			"xquery",
			"tmLanguage",
			"manifest",
			"project",
			"xml.dist",
			"xml.dist.sample",
			"dmn",
			"jrxml",
			"xaml",
			"axaml",
		],
		names: [".htaccess"],
	},
	"yaml": {
		languages: ["yaml", "spring-boot-properties-yaml"],
		extensions: ["yml", "yaml"],
	},
	"yarn-lock": {
		names: ["yarn.lock"],
	},
	"yarn": {
		names: [
			".yarnrc",
			".yarnclean",
			".yarn-integrity",
			"yarn-error.log",
			".yarnrc.yml",
			".yarnrc.yaml",
			"yarn.config.cjs",
		],
	},
	"zig": {
		extensions: ["zig"],
	},
	"zip": {
		extensions: [
			"7z",
			"arj",
			"aseprite-extension",
			"bz",
			"bz2",
			"gz",
			"paq8n",
			"paq8o",
			"pkg",
			"rar",
			"tar",
			"tbz",
			"tbz2",
			"tgz",
			"xz",
			"z",
			"zip",
			"zpaq",
			"zst",
		],
	},
};

export const languageIds: { [key: string]: string } = {};
export const fileNames: { [key: string]: string } = {};
export const fileExtensions: { [key: string]: string } = {};

for (const [id, value] of Object.entries(fileIcons)) {
	if (value.languages) {
		for (const lang of value.languages) {
			languageIds[lang] = id;
		}
	}

	if (value.names) {
		for (const name of value.names) {
			fileNames[name] = id;
		}
	}

	if (value.extensions) {
		for (const ext of value.extensions) {
			fileExtensions[ext] = id;
		}
	}
}
