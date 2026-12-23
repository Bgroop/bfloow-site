#!/usr/bin/env node
import sharp from 'sharp';
import { readFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const W = 1200;
const H = 630;

const rawLogo = await readFile(join(root, 'public/logo.svg'), 'utf8');
const logoInner = rawLogo
  .replace(/<\?xml[^>]*\?>/i, '')
  .replace(/<!DOCTYPE[^>]*>/i, '')
  .replace(/rgb\(60,60,59\)/g, '#ffffff')
  .trim();

const logoW = 760;
const logoH = Math.round((logoW * 361) / 2077);
const logoX = (W - logoW) / 2;
const logoY = 200;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#5b2dcc"/>
      <stop offset="0.55" stop-color="#4a23a8"/>
      <stop offset="1" stop-color="#361a7a"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.82" cy="0.18" r="0.7">
      <stop offset="0" stop-color="#00ebc6" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#00ebc6" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <circle cx="120" cy="540" r="220" fill="#e9389b" opacity="0.16"/>
  <g transform="translate(${logoX} ${logoY})">
    <svg width="${logoW}" height="${logoH}" viewBox="0 0 2077 361" preserveAspectRatio="xMidYMid meet">
      ${logoInner.replace(/^[\s\S]*?<svg[^>]*>/i, '').replace(/<\/svg>\s*$/i, '')}
    </svg>
  </g>
  <text x="${W / 2}" y="430" text-anchor="middle"
        font-family="Helvetica, Arial, sans-serif" font-size="40" font-weight="700"
        fill="#ffffff" letter-spacing="0.5">Agencia de Marketing experta en Salud</text>
  <text x="${W / 2}" y="486" text-anchor="middle"
        font-family="Helvetica, Arial, sans-serif" font-size="26" font-weight="400"
        fill="#ffffff" fill-opacity="0.72">Estrategia · Contenido · Resultados — bfloow.com</text>
</svg>`;

await mkdir(join(root, 'public/og'), { recursive: true });
const out = join(root, 'public/og/og-image.jpg');

await sharp(Buffer.from(svg)).jpeg({ quality: 82, mozjpeg: true }).toFile(out);

console.log(`✓ OG image generada → public/og/og-image.jpg (${W}×${H})`);
