# Domain plan — 401 locations (November 2026)

One domain per location. Priority: **exact-match** (location + locksmith/locksmiths, .co.uk then .uk) when the domain is unregistered → **postcode style** for towns verified as wholly covered by one outcode → **local-flavour brand** → industry term → initials. All patterns follow `{name}locksmith(s){location}`.

## Verification performed

- **Availability**: every chosen domain returned NXDOMAIN on two independent resolvers (Cloudflare + Google DoH) on 2026-11-03. DNS is a very strong but not registrar-final signal — a small number of .uk domains can be registered without nameservers, so the Cloudflare Registrar cart gives the last word.
- **Exact-match sweep**: 4,803 domain variants checked across 12 shapes per town; 1,049 found registered (big cities are heavily taken, as expected — Birmingham/Leeds/Manchester hold all four concatenated shapes, so those fell through to .uk or hyphenated forms, still exact-match).
- **Single-outcode claims**: ring-sampled live postcodes around each town centre; 164 towns verified single-outcode, zero disagreements with the supplied outcodes. Outcodes shared by two list towns (WV14, WS10, DA11, TS17, NG17, PR1, SS7) are excluded from postcode-style use.
- **Name conflicts**: 546 candidate brand tokens searched against the Companies House register for existing "… locksmith …" businesses; 74 tokens had conflicts (e.g. Brunel, Castle, Chase, Claret) and were discarded before assignment. The two Ashfords are disambiguated (Kent takes the exact match; Ashford Surrey uses the River Ash brand).

**Result: 400 exact-match + 1 local-brand + 0 outcode + 0 industry + 0 initials = 401 domains (379 .co.uk / 22 .uk), all unique, all available at check time.**

Full list: `domain-plan-401.csv` (and the workbook shared in chat).