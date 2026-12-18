#!/usr/bin/env node

/**
 * Generate OpenGraph Image (SVG and PNG) from Environment Variables
 *
 * Reads values from .env.local, .env, or system environment variables
 * and generates a pixel-perfect, modern OpenGraph banner at `public/og-image.svg` and `public/og-image.png`.
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const OUTPUT_SVG_PATH = path.join(ROOT_DIR, "public/og-image.svg");
const OUTPUT_PNG_PATH = path.join(ROOT_DIR, "public/og-image.png");

// Simple .env parser to avoid extra runtime dependencies
async function loadEnvConfig() {
  const envFiles = [".env.production.local", ".env.local", ".env.production", ".env"];
  const parsedEnv = {};

  for (const filename of envFiles) {
    try {
      const fullPath = path.join(ROOT_DIR, filename);
      const content = await fs.readFile(fullPath, "utf-8");
      const lines = content.split("\n");

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;

        const match = trimmed.match(/^([A-Z0-9_]+)=(.*)$/);
        if (match) {
          const key = match[1];
          let val = match[2].trim();
          if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
          }
          if (parsedEnv[key] === undefined) {
            parsedEnv[key] = val;
          }
        }
      }
    } catch {
      // file may not exist, skip
    }
  }

  return { ...parsedEnv, ...process.env };
}

function escapeXml(unsafe) {
  if (!unsafe) return "";
  return String(unsafe)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function extractDomain(urlStr, fallback = "amirkahdouii.com") {
  try {
    const url = new URL(urlStr);
    return url.hostname;
  } catch {
    return fallback;
  }
}

async function loadAvatarBase64(avatarSrc) {
  if (!avatarSrc) return null;
  try {
    let filePath = avatarSrc;
    if (avatarSrc.startsWith("/")) {
      filePath = path.join(ROOT_DIR, "public", avatarSrc.slice(1));
    }
    const ext = path.extname(filePath).toLowerCase();
    if (ext === ".webp") {
      // SVG renderers used for link previews may not decode embedded WebP files.
      const { default: sharp } = await import("sharp");
      const png = await sharp(filePath).resize({ height: 564 }).png().toBuffer();
      return `data:image/png;base64,${png.toString("base64")}`;
    }
    const mime =
      ext === ".png" ? "image/png" : ext === ".jpg" || ext === ".jpeg" ? "image/jpeg" : "image/svg+xml";
    const data = await fs.readFile(filePath);
    return `data:${mime};base64,${data.toString("base64")}`;
  } catch {
    return null;
  }
}

export function buildOgSvg(config, avatarDataUri = null) {
  const name = escapeXml(config.NEXT_PUBLIC_SITE_NAME || "امیر کهدویی");
  const title = escapeXml(config.NEXT_PUBLIC_SITE_TITLE || "Software Engineer");
  const headline = escapeXml(
    config.NEXT_PUBLIC_SITE_HEADLINE || "طراحی و توسعه نرم‌افزار برای کسب‌وکارها",
  );
  const domain = escapeXml(extractDomain(config.NEXT_PUBLIC_SITE_URL || "https://amirkahdouii.com"));
  const handle = escapeXml(
    config.NEXT_PUBLIC_INSTAGRAM_HANDLE || config.NEXT_PUBLIC_TELEGRAM_HANDLE || "@amirkahdouii",
  );

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="ground" x2="100%" y2="55%">
      <stop stop-color="#69645d"/><stop offset=".48" stop-color="#343230"/><stop offset="1" stop-color="#191817"/>
    </linearGradient>
    <linearGradient id="gold">
      <stop stop-color="#bc9661"/><stop offset="1" stop-color="#ffe5b2"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#ground)"/>
  <rect x="26" y="26" width="1148" height="578" rx="20" fill="none" stroke="#dbc08c" stroke-opacity=".42"/>
  <g font-family="Vazirmatn,DejaVu Sans,sans-serif">
    <rect x="63" y="64" width="1074" height="60" rx="30" fill="#ffe0aa" fill-opacity=".08" stroke="#ffe3b3" stroke-opacity=".3"/>
    <text x="1090" y="102" fill="#ffe2ad" text-anchor="end" font-size="23">${domain}</text>
    ${avatarDataUri ? `<image xlink:href="${avatarDataUri}" x="34" y="40" width="454" height="564" preserveAspectRatio="xMidYMin meet"/>` : ""}
    <text x="1110" y="292" font-size="88" font-weight="bold" fill="url(#gold)" direction="rtl">${name}</text>
    <text x="1110" y="365" text-anchor="end" font-size="44" font-weight="bold" fill="#ffe2ad">${title.toUpperCase()}</text>
    <text x="1110" y="442" font-size="28" fill="#f6f2ed" direction="rtl">${headline}</text>
    <text x="1110" y="543" text-anchor="end" font-size="24" fill="#e1bf8d">${handle}</text>
  </g>
</svg>`;
}

async function main() {
  try {
    const envConfig = await loadEnvConfig();
    const avatarDataUri = await loadAvatarBase64(
      envConfig.NEXT_PUBLIC_AVATAR_SRC || "/amir-portrait.webp",
    );
    const svgContent = buildOgSvg(envConfig, avatarDataUri);

    await fs.writeFile(OUTPUT_SVG_PATH, svgContent, "utf-8");
    console.log(`[og-image] Successfully generated: ${OUTPUT_SVG_PATH}`);

    // Generate PNG via sharp if available
    try {
      const sharpModule = await import("sharp");
      const sharp = sharpModule.default || sharpModule;
      await sharp(Buffer.from(svgContent)).png().toFile(OUTPUT_PNG_PATH);
      console.log(`[og-image] Successfully generated PNG: ${OUTPUT_PNG_PATH}`);
    } catch {
      console.log("[og-image] sharp not available, skipped PNG export.");
    }
  } catch (err) {
    console.error("[og-image] Error generating og-image:", err);
    process.exit(1);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
