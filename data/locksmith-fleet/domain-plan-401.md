# Domain plan — 401 locations (final mix, November 2026)

Five styles, ~20% each, pattern `{name}locksmith(s){location}` throughout:

- **Exact match** (81): `locksmith-aldershot.co.uk` style — taken wherever free, big cities fall to .uk/hyphenated shapes
- **Postcode** (80): only towns verified single-outcode by live sampling (e.g. `wa7`-style for Runcorn)
- **Local brand** (80): a term tied to the town (`wirelocksmithswarrington`, `enigma`/Bletchley, `brindley`/Birmingham)
- **Initials** (80): `mhdlocksmithsarnold.co.uk`, incl. 6 brand-only domains
- **Industry term** (80): `rapid-locksmiths-ashvale.co.uk` style

## Checks

- All 401 domains confirmed unregistered on two DNS resolvers (final registrar confirmation at the Cloudflare cart).
- 546 brand tokens screened at Companies House (74 discarded).
- **Every branded domain (240) individually web-vetted for same-or-similar-named locksmiths within ~15 miles of its town** (9 agent passes, ~290 searches). Conflicts found and replaced: Bushey (ACL Locksmiths exists → EDB), Birmingham (24/7 Brum Locksmiths → brindley), Sutton Coldfield (MKA Locksmiths nearby → WCS), Swinton (CJW Locksmiths in Bolton → MKS, re-vetted clear).
- Shared outcodes (WV14, WS10, DA11, TS17, NG17, PR1, SS7) excluded from postcode style; the two Ashfords disambiguated.

Full list: `domain-plan-401.csv` and the workbook shared in chat.