import type { IconEntry } from "~/shared/types";
import { execSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve, sep } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";
import { launch } from "puppeteer-core";
import { IconVariant } from "~/shared/constants";
import { listIcons } from "./listIcons";

// Generates assets/extended-icons.webp and assets/original-icons.webp
// (base palette), classified by registry key against the v0.10.0
// baseline commit a422031: keys present there are "original", added
// keys are "extended". Needs full git history (the release workflow
// checks out with fetch-depth: 0); shallow checkouts skip with a warning.

const BASELINE_COMMIT = "a422031";

function findBrowser(): string {
  const fromEnv = process.env.CHROME_PATH ?? process.env.PUPPETEER_EXECUTABLE_PATH;
  if (fromEnv) {
    return fromEnv;
  }

  const cached: string[] = [];
  const cacheDir = join(process.env.HOME ?? "", ".cache", "puppeteer", "chrome");
  if (process.platform !== "win32" && existsSync(cacheDir)) {
    for (const entry of readdirSync(cacheDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) {
        continue;
      }
      if (process.platform === "darwin") {
        cached.push(
          join(
            cacheDir,
            entry.name,
            "chrome-mac-arm64",
            "Google Chrome for Testing.app",
            "Contents",
            "MacOS",
            "Google Chrome",
          ),
          join(
            cacheDir,
            entry.name,
            "chrome-mac-x64",
            "Google Chrome for Testing.app",
            "Contents",
            "MacOS",
            "Google Chrome",
          ),
        );
      } else {
        cached.push(join(cacheDir, entry.name, "chrome-linux64", "chrome"));
      }
    }
  }

  const candidates =
    process.platform === "win32"
      ? [
          join(process.env.PROGRAMFILES ?? "", "Google", "Chrome", "Application", "chrome.exe"),
          join(
            process.env["PROGRAMFILES(X86)"] ?? "",
            "Google",
            "Chrome",
            "Application",
            "chrome.exe",
          ),
          join(process.env.LOCALAPPDATA ?? "", "Google", "Chrome", "Application", "chrome.exe"),
          join(
            process.env["PROGRAMFILES(X86)"] ?? "",
            "Microsoft",
            "Edge",
            "Application",
            "msedge.exe",
          ),
          join(process.env.PROGRAMFILES ?? "", "Microsoft", "Edge", "Application", "msedge.exe"),
        ]
      : process.platform === "darwin"
        ? [
            "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
            "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
            "/Applications/Chromium.app/Contents/MacOS/Chromium",
          ]
        : [
            "/usr/bin/google-chrome",
            "/usr/bin/google-chrome-stable",
            "/usr/bin/chromium",
            "/usr/bin/chromium-browser",
            "/usr/bin/microsoft-edge",
          ];

  const browser = [...cached, ...candidates].find((candidate) => existsSync(candidate));
  if (!browser) {
    throw new Error("No Chrome or Edge found. Set CHROME_PATH to a Chromium-based browser.");
  }
  return browser;
}

try {
  console.info("Generating extended/original previews...");

  const allIcons = listIcons();
  const fileIcons = allIcons.filter((i) => !i.key.startsWith("folder_") && !i.key.startsWith("_"));
  const folderIcons = allIcons.filter(
    (i) => i.key.startsWith("folder_") && !i.key.endsWith("_open"),
  );

  let baseline: Set<string>;
  try {
    const out = execSync(`git ls-tree -r --name-only ${BASELINE_COMMIT} icons/`, {
      encoding: "utf8",
    });
    baseline = new Set(
      out
        .split("\n")
        .filter(Boolean)
        .map((p) =>
          p
            .replace(/^icons\//, "")
            .slice(0, -4)
            .replaceAll("/", "-"),
        ),
    );
  } catch {
    console.warn(
      `Baseline commit ${BASELINE_COMMIT} not found (shallow checkout?); skipping split sheets.`,
    );
    process.exit(0);
  }

  const split = (list: IconEntry[]) => ({
    extended: list.filter((i) => !baseline.has(i.key)),
    original: list.filter((i) => baseline.has(i.key)),
  });
  const splitFiles = split(fileIcons);
  const splitFolders = split(folderIcons);

  function iconPath(icon: string) {
    return `${resolve(join("dist", "themes", IconVariant.Base, "icons", icon))}`;
  }

  function generateHtml(files: IconEntry[], folders: IconEntry[]) {
    return `
			<html>
				<head>
					<link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Space%20Mono">
					<style>
						body {
							font-family: Space Mono, monospace;
							font-size: 20px;
							margin: 0;
						}
						.container {
							color: #DFDFED;
							background-color: #11151D;
							width: 1500px;
							display: flex;
							flex-direction: column;
							gap: 50px;
							padding: 30px;
							border-radius: 30px;
						}
						.icon-block {
							display: inline-flex;
							align-items: center;
							gap: 10px;
						}
						.icon {
							width: 32px;
							height: 32px;
						}
						.grid {
							display: grid;
							grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
							gap: 20px;
						}
						.folder-grid {
							display: grid;
							grid-template-columns: 1fr 1fr 1fr 1fr;
							gap: 20px;
						}
					</style>
				</head>
				<body>
					<div class="container">
						<div class="grid">
							${files
                .map(
                  (i) => `
								<div class="icon-block">
									<img class="icon" src="${iconPath(i.path)}">
									${i.key}
								</div>
							`,
                )
                .join("\n")}
						</div>
						<div class="folder-grid">
							${folders
                .map(
                  (i) => `
								<div class="icon-block">
									<img class="icon" src="${iconPath(i.path)}">
									${i.key}
								</div>
							`,
                )
                .join("\n")}
						</div>
					</div>
				</body>
			</html>
		`;
  }

  const tmp = await mkdtemp(join(tmpdir(), sep));
  const browser = await launch({
    executablePath: findBrowser(),
    args: ["--no-sandbox"],
  });

  try {
    for (const [name, files, folders] of [
      ["extended-icons", splitFiles.extended, splitFolders.extended],
      ["original-icons", splitFiles.original, splitFolders.original],
    ] as const) {
      const htmlPath = join(tmp, `${name}.html`);
      await writeFile(htmlPath, generateHtml(files, folders));
      const page = await browser.newPage();
      await page.goto(pathToFileURL(htmlPath).href);
      await page.evaluate("document.fonts.ready");
      await page.screenshot({
        type: "webp",
        path: join("assets", `${name}.webp`),
        fullPage: true,
        omitBackground: true,
      });
      await page.close();
    }
  } finally {
    await browser.close();
    await rm(tmp, { recursive: true, force: true });
  }

  console.log("Split previews generated.");
} catch (error) {
  console.error("Split preview generation failed: ", error);
  process.exit(1);
}
