# Rebrand IKEA → POS SHOP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove every IKEA brand element and show "POS SHOP" instead.

**Architecture:** Direct in-place edits; a `node:test` guard (`src/lib/brand.test.mjs`) pins "no IKEA left". Icons generated once with `sharp` (already in node_modules) by a throwaway script in the scratchpad.

**Tech Stack:** Next.js 14.2 app router, next-intl, Tailwind, node:test.

**Spec:** `docs/superpowers/specs/2026-12-14-rebrand-pos-shop-design.md`

## Global Constraints

- Brand text: `POS SHOP`. Brand color: `#08418f` (= `--primary: 214, 90%, 30%`).
- No invented company facts on the help page.
- Do not touch `messages/*.json`, the sv flag, or the user's uncommitted changes (`SystemGate.jsx`, `messages/*`, `src/lib/supportUrl.mjs`, `src/lib/suspendedPage.test.mjs`). Commit by path only.

## Review Focus

1. Header logo at 50×50 with `object-contain` must stay legible → logo SVG is square-ish with large text.
2. Favicon at 16px must be readable → single "P" glyph.
3. `NEXT_PUBLIC_SITE_URL` unset must not crash `new URL()` → fallback `http://localhost:3000`.
4. Cart with shop name missing still shows a name → fallback `POS SHOP`.
5. Help page must still read naturally after removing IKEA facts.

---

### Task 1: Brand guard test

**Files:** Create `src/lib/brand.test.mjs`

- [ ] Test `no IKEA name in source`: walk `src/`, `public/`, `README.md`; no file content (text files) or file name matches `/ikea/i`.
- [ ] Test `no IKEA company facts on help page`: `src/app/[locale]/help/[id]/page.jsx` contains neither `สวีเดน` nor `460`.
- [ ] Test `IKEA blue removed`: `src/app/[locale]/layout.jsx` has no `#0051ba`, has `#08418f`, and has no `ikea-shop-online`.
- [ ] Run `node --test src/lib/brand.test.mjs` → FAIL.

### Task 2: Logo and favicon

**Files:** Create `public/images/pos-shop.svg`; replace `public/favicon.ico`, `src/app/[locale]/favicon.ico`; delete `public/images/ikea.svg`; modify `src/components/Home/Header.jsx` (src → `/images/pos-shop.svg`, alt `POS SHOP`).

- [ ] Logo: 100×100 rounded rect `#08418f`, white bold "POS" / "SHOP" on two lines.
- [ ] Favicon: rounded square `#08418f`, white "P"; ICO with PNG entries 16/32/48/256 via sharp.
- [ ] View rendered PNG to check.

### Task 3: Metadata and copy

**Files:** `src/app/[locale]/layout.jsx`, `src/components/AnimateBanner.jsx`, `src/app/[locale]/cart/page.jsx`, `src/app/[locale]/register/page.jsx`, `src/app/[locale]/help/[id]/page.jsx`.

- [ ] layout: names → `POS SHOP`; share title `POS SHOP - Online Shopping`, description `Shop online with POS SHOP`; colors → `#08418f`; `metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")`.
- [ ] Banner, cart fallback, register placeholder → `POS SHOP`.
- [ ] Help: `ยินดีต้อนรับสู่ POS SHOP`, `เกี่ยวกับ POS SHOP`; drop Sweden / 460 branches / 60 countries sentences; FAQ 1 answer without IKEA facts.
- [ ] `node --test src/lib/brand.test.mjs` → PASS; `pnpm build` → success.
- [ ] Commit by path.
