# Editing CIRWEL Research

Read this before changing a page. CIRWEL Research is the independent research
program and open-source front door behind UNITARES. The papers, data, and
software belong together: UNITARES is both an open-source MCP server people
can run themselves and the shared record studied in the papers.

## Write for the reader

Start with a problem an operator or developer can picture immediately, and
make clear what UNITARES is, which clients it works with, and how to try it.
Name who did what, what was observed, and what remains open. Let readers
inspect the source. Use the Oxford comma consistently across pages.

Keep personal attribution quiet and scholarly. `CIRWEL Research` and
`UNITARES` own the masthead, eyebrows, display headings, and share card.
Author attribution (Kenny Wang, ORCID) belongs in paper credits, the colophon
records, JSON-LD, `llms.txt`, and plain-text correspondence lines — never in
uppercase eyebrows or display headings. Use first person on the research page
where describing the research program, and address the reader directly in
setup instructions. Explain unfamiliar terms where they matter, avoid internal
shorthand (`governed writes`, `lease plane`) on public pages, and describe
other products factually without value judgments.

Keep titles useful in search. Pair UNITARES with its category — an open-source
MCP server for shared agent memory and cross-model review — so readers and
search engines distinguish it from the UN’s UNITAR. Use CIRWEL Research for
the program and CIRWEL Systems for the trade name. Keep navigation,
descriptions, structured data, share art, and `llms.txt` consistent with the
visible pages.

## Protect the facts

- The server owns the UNITARES tagline in its README and the technical
  definition and operator wording in `docs/PRODUCT_DEFINITION.md`. Keep the
  quoted text in sync with those sources and the checks in `src/data/claims.json`.
  Put the technical definition before the `"single-operator"` gloss so the
  explanation follows the phrase it defines.
- A single operator can be a person or a team. Independent runtimes use one
  operator-controlled server and their own transports. Accountability across
  operators with no shared authority is a separate research question.
- Distinguish a process from its display name, a self-report from independent
  evidence, advisory file claims from enforcement, and a recommendation from
  a policy action the server applied. Name the relevant client, version, and
  defaults when describing setup, and check the published release as well as
  the development branch.
- Use a real, attributable case on the homepage from code that still exists
  on `master` — never mask a retired or removed subsystem under a generic
  label. Verify the public record and keep the links in
  `src/data/example-record.json`. State only what the linked public record
  establishes, distinguish a record kept by UNITARES from a GitHub thread,
  keep private material private, and mark hypothetical teaching examples
  clearly.
- Identify CIRWEL’s own deployment when describing its use. Keep internal
  traffic counts off public pages and avoid implying outside adoption. State
  mechanisms directly and link to the server’s evidence ledger and threat
  model for scope. Keep experimental results and current status in the papers
  and versioned ledger, and keep dates, denominators, populations, and
  observational context with any measurements that appear on the site.
- For a factual change, update the corresponding source and wording checks
  in `src/data/claims.json` and log the correction in `src/data/corrections.json`.
  For a wording change, update affected checks without logging a correction.

## Typography and illustration

Use Bodoni Moda for display (weight 500 for headings, 400 for section marks),
EB Garamond for reading and uppercase labels (weight 500), and JetBrains Mono
for commands and identifiers. Use the shared scale in `src/styles/global.css`
and its `.lead`, `.label`, and `.note` styles. `PageIntro`, `Chapter` (with
`SectionRule` fleurons and `§ I` marks), and `PaperList` carry the common
layouts. Keep local layout rules with their components.

Light is the print: oxblood ink on cream. Dark is the copper plate that
printed it: a patinated green ground with copper as the only accent, and
Fig. I mirrored. Lead with pictures that explain the point on their own, and
keep the text beneath them short. The palette
in `tailwind.config.mjs` and `global.css` is mirrored by `cirwel.github.io`.
Prefer space and hairlines to boxes. Give each diagram glyph a distinct
semantic role rather than repeating identical ornament, keep labels readable
at phone widths, and keep diagrams usable without JavaScript.

## Publications

Run `python3 scripts/check-papers.py --sync` in a fresh checkout to discover
publications under Kenny Wang’s creator ORCID and follow tracked concept DOIs.
The daily sync proposes the catalog entry, verified public PDF, and both
sitemap URLs together on `sync/zenodo-papers`. Inspect unavailable or
ambiguous manuscripts in the output.

Keep Zenodo’s title, ordered author credits, and rights. Draft a short,
question-led catalog summary and a 2–3 paragraph plain-English abstract from
the verified manuscript. For standalone frozen empirical studies (`section:
"studies"`), state the question, setup, headline findings, and main boundary
conditions cleanly without CFP jargon or dense single-paragraph blocks of raw
counts. For system and framework papers tied to the evolving server (`section:
"papers"`), state the question, method, and scope while leaving dated
measurements in the PDF and live status in `EVIDENCE_AND_LIMITS.md`. Keep
release notes separate. Review the text, section, and source repository before
merging. Verify citations and downloads after deployment with
`python3 scripts/check-papers.py --live`.

## Before publishing

- Regenerate the share image with `node scripts/render-og.mjs` when its
  text or artwork changes. Set `CHROME` to your browser executable if needed.
- Run `npm run check`, `npm run build`, `npm run check:layout`,
  `python3 scripts/check-claims.py --self-test`, and
  `python3 scripts/check-papers.py --offline`. Inspect the homepage at
  390 and 1440 pixels, including the night palette.
- Keep a PR to one topic and name the editorial areas it touches.
  Run `python3 scripts/check-claims.py` against the live site after deployment.
