# Editing CIRWEL Research

Read this before changing a page. CIRWEL is Kenny Wang’s independent research
program. The papers, data and software belong together. UNITARES is one way
to study the questions and a tool people can run themselves.

## Write for the reader

Start with a problem someone can picture. Name who did what, what was
observed and what remains open. Let readers inspect the source. Write in
Kenny’s voice where he describes his work, and address the reader directly
in instructions. Explain unfamiliar terms where they matter. Describe other
products factually and leave out value judgments.

Choose the structure that fits the material. A case might follow a claim,
a challenge and an outcome. A paper might begin with the question it asks.
A setup guide should get the reader to a working example quickly. Headlines,
paragraphs and section order are editorial choices.

Keep the title useful in search. Pair UNITARES with its category, an
open-source MCP server for shared agent memory and cross-model review.
This helps readers and search engines distinguish it from the UN’s UNITAR.
Use CIRWEL Research for the program and CIRWEL Systems for the trade name.
Keep navigation, descriptions, structured data, share art and llms.txt
consistent with the visible pages.

## Protect the facts

- The server owns the UNITARES tagline in its README and the technical
  definition and operator wording in docs/PRODUCT_DEFINITION.md. Keep the
  quoted text in sync with those sources and the checks in src/data/claims.json.
  Elsewhere, explain the mechanism in your own words.
- A single operator can be a person or a team. Independent runtimes use one
  operator-controlled server and their own transports. Accountability across
  operators with no shared authority is a separate research question.
- Distinguish a process from its display name, a self-report from independent
  evidence, advisory file claims from enforcement, and a recommendation from
  a policy action the server applied. Name the relevant client, version and
  defaults when describing setup. Check the published release as well as the
  development branch.
- Use a real, attributable case for the homepage. Verify the public record
  and keep the links in src/data/example-record.json. Distinguish a review
  recorded by UNITARES from a discussion on GitHub. Keep private material
  private. Mark hypothetical examples in teaching material clearly.
- Identify CIRWEL’s own deployment when describing its use. Keep internal
  traffic counts off public pages and avoid implying outside adoption.
  State mechanisms directly. Link to the server’s evidence ledger and threat
  model for scope. Keep experimental results and current status in the
  papers and versioned ledger. Describe the question and method here.
  Keep dates, denominators, populations and observational context with
  any measurements that belong on the site.
- For a factual change, update the corresponding source and wording checks
  in src/data/claims.json and log the correction in src/data/corrections.json.
  For a wording change, update affected checks without logging a correction.

## Typography and illustration

Use Bodoni Moda for display, EB Garamond for reading and JetBrains Mono
for commands and identifiers. Use the shared scale in src/styles/global.css
and its lead, label and note styles. PageIntro, Chapter and PaperList carry
the common layouts. Keep local layout rules with their components.

Keep cream and oxblood by day, bistre and verdigris by night. The palette
in tailwind.config.mjs and global.css is mirrored by cirwel.github.io.
Prefer space and a hairline to a box. Let the engraving do a specific job.
Keep labels readable at phone widths and diagrams usable without JavaScript.

## Publications

Run `python3 scripts/check-papers.py --sync` in a fresh checkout to discover
publications under Kenny Wang’s creator ORCID and follow tracked concept DOIs.
The daily sync proposes the catalog entry, verified public PDF and both
sitemap URLs together on `sync/zenodo-papers`. Inspect unavailable or
ambiguous manuscripts in the output.

Keep Zenodo’s title, ordered author credits and rights. Draft a short summary
and a descriptive abstract from the verified manuscript. Keep release notes
separate. Review the text, section and source repository before merging.
Verify citations and downloads after deployment with
`python3 scripts/check-papers.py --live`.

## Before publishing

- Regenerate the share image with `node scripts/render-og.mjs` when its
  text or artwork changes. Set `CHROME` to your browser executable if needed.
- Run `npm run check`, `npm run build`, `npm run check:layout`,
  `python3 scripts/check-claims.py --self-test` and
  `python3 scripts/check-papers.py --offline`. Inspect the homepage at
  390 and 1440 pixels, including the night palette.
- Keep a PR to one topic and name the editorial areas it touches.
  Run `python3 scripts/check-claims.py` against the live site after deployment.
