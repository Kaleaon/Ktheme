# Runtime-only themes

Four themes live only in `libs/ktheme-runtime/src/main/resources/themes/`
with no canonical `themes/examples/` source. They ship in the Android
runtime (and in `index.txt`) but the root does not govern them — the K7
audit lists them, it does not check them against a canonical copy.

Decided by queue K13 (2026-11-29). Four other runtime-only themes were
promoted to canonical in the same run — `lcars-tng`, `metro-cyan`,
`stargate-atlantis`, `stargate-sg1` — and are no longer listed here.
`metro-zune` was promoted later by queue K20 (2026-11-30, Joe's X3
ruling "align to published value"): its accent moved from the minted
`#D83B01` to the published WP7 Metro orange `#F09609` (WP7 Guide p. 62)
and it is canonical now — see `docs/metro-zune-study.md`.

## App-specific (owned by the Linkpoint app, exempt from the canonical set)

These four are Linkpoint-app built-ins: thin files (`createdAt`
2026-10-02, empty `adaptation`, tags `built-in`/`linkpoint`) imported
into the runtime directory. Their values are owned by the app, not by
Ktheme — fix drift or contrast in the app, not here. They pass the
theme schema and their on\*/base pairs today, so they stay shippable.

| Theme               | Owner         | Notes                                                                                                                                                                                                                                                          |
| ------------------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cleverferret-gold` | Linkpoint app | Elegant gold on dark; author CleverFerret. Also listed in the linkpoint-agy design-system package.                                                                                                                                                             |
| `firestorm`         | Linkpoint app | Firestorm third-party viewer look, fire orange on near-black.                                                                                                                                                                                                  |
| `linkpoint-default` | Linkpoint app | The default Linkpoint blue theme. Tertiary sits **2.48:1 on surface** — below the K7 3:1 advisory line for status-as-text, the worst of the 11 advisory pairs. That is the app's call to fix; there is nowhere to fix it at the root while it is app-specific. |
| `sl-classic`        | Linkpoint app | Classic Linden Lab viewer look, Linden blue on deep slate.                                                                                                                                                                                                     |

## Decided, no longer held

| Theme        | Decided by                          | Notes                                                                                                                                                                                                                                               |
| ------------ | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metro-zune` | DECISION X3, queue K20 (2026-11-30) | Joe ruled "align to published value": accent `#D83B01` → `#F09609` (WP7 Guide p. 62), onPrimary `#FFFFFF` → `#000000`, primaryContainer/inversePrimary `#9F6306`, and the theme promoted to canonical. Nothing is held pending a decision here now. |

## Rules for future runtime-only themes

- A theme lands here only by a queue decision (promote vs app-specific
  vs hold), recorded in this file — never by silent drift.
- App-specific themes are exempt from the canonical set: no PALETTES
  entry, no `dist/json` copy, no core/Swift sync, no KthemeProvider
  entry. They still have to pass the theme schema and their on\*/base
  WCAG AA pairs (the K7 audit checks both).
- If an app-specific theme is ever promoted, copy its file to
  `themes/examples/`, add a PALETTES entry under the K9 semantics, and
  rebuild — the build now creates the core/Swift copies for any new
  canonical theme.
