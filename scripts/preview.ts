import { existsSync } from "node:fs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve, sep } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";
import { launch } from "puppeteer-core";
import { IconVariant } from "~/shared/constants";
import { listIcons } from "./listIcons";

function findBrowser(): string {
  const fromEnv = process.env.CHROME_PATH ?? process.env.PUPPETEER_EXECUTABLE_PATH;
  if (fromEnv) {
    return fromEnv;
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

  const browser = candidates.find((candidate) => existsSync(candidate));
  if (!browser) {
    throw new Error("No Chrome or Edge found. Set CHROME_PATH to a Chromium-based browser.");
  }
  return browser;
}

const colors = {
  base: { background: "#11151D", foreground: "#DFDFED" },
  light: { background: "#FBFDFF", foreground: "#000000" },
  soft: { background: "#1C2029", foreground: "#DFDFED" },
  warm: { background: "#121212", foreground: "#EDE3DF" },
} satisfies Record<IconVariant, { background: string; foreground: string }>;

try {
  console.info("Generating previews...");

  const allIcons = listIcons();
  const fileIcons = allIcons.filter((i) => !i.key.startsWith("folder_") && !i.key.startsWith("_"));
  const folderIcons = allIcons.filter(
    (i) => i.key.startsWith("folder_") && !i.key.endsWith("_open"),
  );

  function iconPath(icon: string, variant: IconVariant) {
    return `${resolve(join("dist", "themes", variant, "icons", icon))}`;
  }

  function generateHtml(variant: IconVariant) {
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
							color: ${colors[variant].foreground};
							background-color: ${colors[variant].background};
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
							${fileIcons
                .map(
                  (i) => `
								<div class="icon-block">
									<img class="icon" src="${iconPath(i.path, variant)}">
									${i.key}
								</div>
							`,
                )
                .join("\n")}
						</div>
						<div class="folder-grid">
							${folderIcons
                .map(
                  (i) => `
								<div class="icon-block">
									<img class="icon" src="${iconPath(i.path, variant)}">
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
    await Promise.all(
      Object.values(IconVariant).map(async (variant) => {
        const htmlPath = join(tmp, `${variant}.html`);
        const screenshotPath = join("assets", `${variant}.webp`) as `${IconVariant}.webp`;
        await writeFile(htmlPath, generateHtml(variant));
        const page = await browser.newPage();
        await page.goto(pathToFileURL(htmlPath).href);
        await page.evaluate("document.fonts.ready");
        await page.screenshot({
          type: "webp",
          path: screenshotPath,
          fullPage: true,
          omitBackground: true,
        });
        await page.close();
      }),
    );
  } finally {
    await browser.close();
    await rm(tmp, { recursive: true, force: true });
  }

  console.log("Previews generated.");
} catch (error) {
  console.error("Preview generation failed: ", error);
  process.exit(1);
}
