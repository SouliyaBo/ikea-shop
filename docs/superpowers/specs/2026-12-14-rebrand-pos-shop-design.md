# Rebrand: IKEA → POS SHOP (short design)

**Intent:** Remove every IKEA brand element (name, logo, colors, IKEA company facts) and present the site as "POS SHOP". No logo exists yet, so a text placeholder is used.

**Goals**
- No "ikea" left in source (`git grep -i ikea` empty, lockfiles excepted).
- Text logo "POS SHOP" (white on app primary blue `#08418f`, rounded rect) replaces `public/images/ikea.svg` in the home header; `ikea.svg` deleted.
- Favicon (`public/favicon.ico`, `src/app/[locale]/favicon.ico`): white "P" on `#08418f`.
- `#0051ba` → `#08418f` (theme color, msapplication tile color).
- Site name "IKEA Shopping" → "POS SHOP"; share title → "POS SHOP - Online Shopping", description without furniture.
- AnimateBanner, cart fallback shop name, register placeholder → "POS SHOP".
- Help page: name → POS SHOP; remove IKEA facts ("Swedish company", "460 branches in 60 countries"); rest of copy unchanged. No invented company facts.
- `metadataBase` from `NEXT_PUBLIC_SITE_URL` (fallback `http://localhost:3000`), replacing `ikea-shop-online.com`.

**Non-goals:** translation files (no IKEA text), Swedish flag for the sv language picker, project folder name, empty apple-icon files.

**Approaches:** Only one sensible way — direct edits in place. A central brand-constants file was considered but rejected: few occurrences, no second brand planned yet.

**Verification:** `git grep -i ikea` empty; `next build` passes; visual check of home header and help page.
