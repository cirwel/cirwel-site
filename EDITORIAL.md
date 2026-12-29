# EDITORIAL.md — the contract for anyone who edits cirwel.org

Read this before changing a page. It applies to every writer: a Codex
session, a Claude session, or the operator. The site has been rewritten by
many sessions; the churn came from each one re-deriving what "effective"
means. This file is that definition, written once. Change the file when the
definition changes; do not work around it in a page.

## 1. The sentence

The home page is written for a first-time reader who reads about thirty
words and has no reason yet to trust it. Above the fold it says what the
product is and why it matters in plain words, and shows checkable facts rather
than adjectives. Every plain line must still be true of the deployed system:
no "automatically", no "all of it", nothing the server docs do not support.
The precise definition is one scroll away, not the first thing read.

The definition of UNITARES is owned by the server's product page
(`cirwel/unitares`, `docs/PRODUCT_DEFINITION.md`; it moved there from the README
on 2026-12-21). Every surface copies it verbatim, and `src/data/claims.json`
pins it against that page so a rewrite that changes it fails the daily check.
The tagline is still owned by the server README.

Tagline (carried verbatim from the server README):

> Accountability infrastructure for long-running AI agents.

Definition (the three sentences that open the product page's "How it fits
together" section, beginning "UNITARES is self-hosted"):

> UNITARES is self-hosted. Its single-operator federation kernel connects
> independent runtimes to one operator-controlled server over MCP or HTTP,
> where they share a durable record while keeping their own models, tools, and
> loops. They interoperate with each other over their own transports or A2A;
> UNITARES is the record behind them, not the transport between them.

Headline (display only; the site's, not the README's):

> Many agents, one record.

Plain lead (the site's, not the README's; the home hero's two lines under the
headline):

> Your AI agents in Claude Code, Codex, Antigravity, Gemini CLI, Hermes, or any
> MCP client share one record of what they found, what was corrected, what was
> challenged, and what the tests showed. It survives restarts.
>
> For Claude Code, Codex, and Antigravity, the companion plugin adds advisory
> per-file edit leases: short-lived file claims that cooperating sessions
> check before editing, working beside Git, handoff notes, and scratchpads.

Where each goes: the headline is the home hero and the share card; the plain
lead follows the headline on the home page; the home page title pairs UNITARES
with its product category (`UNITARES — open-source MCP server for shared agent
memory & cross-model review — CIRWEL Research`, per KG `operator-decision`
`2026-12-25T08:59:27.519850+00:00`, to disambiguate UNITARES from UN's UNITAR
in search engines and LLMs); the tagline stays in the meta description, the
JSON-LD description, the share card subline, and the `og:image:alt`; the
definition's three sentences sit together, in order, in the home page's "In
precise terms" block, where "federation" and "kernel" are both defined. In
that block the second sentence's opening "Its" becomes "The UNITARES"; no
other word changes. To change any of
them, change its owner first, then this file, then the pages, then
`claims.json`, then re-render the card with `node scripts/render-og.mjs`.

Brand order: the product leads and CIRWEL Research endorses it. UNITARES is
the subject of the home title and the hero eyebrow; CIRWEL Research is the
masthead and the publisher. The navigation lists the product pages first
(Architecture, whose page describes itself as the UNITARES architecture, and
Build, for "Build on UNITARES"), then Research, Paper, Source, Contact. Keep
labels short enough that the phone header stays at two rows. The trade
name, CIRWEL Systems, stays in the colophon and the JSON-LD.

"Federation" is used in one plain sense on the product pages: independent
runtimes sharing one operator's server. That is why the definition says
"single-operator federation kernel", and the qualifier stays wherever the
product pages name the kernel. Accountability between operators who share no
root of trust is the other sense. When a product page mentions it, the page
says "cross-operator" or "multi-principal", as the server repository does. It
is a research question, answered in the papers the research page lists. Do
not let the two senses blur.

"Single-operator" reads as "one user" unless it is defined. The server's
product page defines it in one sentence near the top. The site carries that sentence
verbatim in two places: the home page's "In precise terms" block, after the
definition, and `llms.txt`, under 'What "federation" means here':

> The operator is whoever administers a deployment, one person or a team
> holding its operator credentials, so "single-operator" means one
> administrative root, not one user.

## 2. The spine

The only permitted "what it does" structure on the home and ecosystem pages
is the five questions from the server's `docs/PRODUCT_DEFINITION.md`:

1. Who said it?
2. What supports it?
3. Who challenged it?
4. What happened?
5. What can a successor recover?

Each gets one deployed mechanism and, if needed, one boundary. Do not
reintroduce the noun list ("identity, evidence, memory, runtime state, and
coordination"); it appeared nine times with a different membership each time.
Every product claim names what UNITARES itself actually records or coordinates,
worded at advisory strength where coordination depends on cooperating hosts.

## 3. Vocabulary

Allowed on the front door without definition: agent, operator, runtime,
record, evidence, review, outcome, handoff, restart, process, check-in.

Must be defined in the sentence that introduces them: lineage, provenance,
attestation, lease, harness, kernel, userland.

Kept off the product pages (home, ecosystem, build): resident (say
"long-running agent"), governed surface (say "a write the server can
refuse"), verdict (say "policy action"), proprioception, EISV.

"Agent" means software on the product pages. Where people are meant too, say
"people and agents". The research page uses "principals" for the human-or-
software case.

## 4. No hedge budget

The storefront states what is true, confidently, and lets the reader judge
(operator rule, 2026-09-19, reaffirmed 2026-10-21). No page prefaces a claim
with what has not been tested, who has not adopted it, or which single
deployment it came from, and no page implies adoption. Honest scoping lives in
the server repository: the evidence ledger (`docs/EVIDENCE_AND_LIMITS.md`) and
the scope and threat model (`docs/SCOPE_AND_THREAT_MODEL.md`). The build page
links to both; no page restates them, and the build page's §05 says where
UNITARES sits beside evals and guardrails rather than listing limits.

Three kinds of qualifier stay, because they are facts rather than apologies:

- a caveat that defines a number: its n, its slice, that it is
  observational, or the deployment it was measured on;
- a denominator;
- the single-operator disclosure, which the operator chose to promote: the
  "In use" receipts row on the home and architecture pages. It is stated in
  those rows and nowhere else.

No page shows live counts of the deployment's own traffic (events, sessions,
findings). On a single-operator deployment every one of them is
self-generated, so a count reads as adoption to anyone who does not stop to
ask what generated it, and the "In use" row already states the fact a count
was standing in for: the system has run since November 2025 as CIRWEL's own
record. Counts, with their denominators and dates, belong to the server's
production snapshot and evidence ledger.

Research results and their status are not restated anywhere on the site. They
move with the data, and a hand-kept copy drifts faster than any check can
follow. The research page lists the papers and the data, and links to the server's evidence ledger
(`cirwel/unitares`, `docs/EVIDENCE_AND_LIMITS.md`), which is versioned with the
code and is the one place current status lives. Do not copy a figure or a
status from the ledger or a paper onto a page; link to it.

Process rules (pre-registration, no re-runs, keeping withdrawn results, the
claims check) are how the repositories and the agents that edit them are kept
honest. They live in the repositories, not on the public pages: listed on a
page, they read as the researcher's confession rather than the system's
discipline. Do not attach a disclaimer
to a sentence that states a mechanism; "X, not Y" and "X rather than Y" at
most once per section. The honesty stays; the tic goes.

## 5. Voice

Product pages are impersonal. The research page is signed "I", on purpose.
Never "this site", "this page", or "our code"; never editorialize about other
products. A page does not talk about itself.

## 6. The register

The engraved register stays: cream and oxblood by day, bistre and verdigris by
night, Bodoni Moda display over EB Garamond text with JetBrains Mono for data,
hairlines and no cards. The palette lives in `tailwind.config.mjs` and
`src/styles/global.css`. `cirwel.github.io` mirrors the colors and checks the mirror.

Use the type scale in `src/styles/global.css`. Use the cover and paper title
variants for those page types. Let other headings and paragraphs inherit
their sizes. The classes `.lead`, `.label`, and `.note`
cover introductions, labels, and secondary text. Use `PageIntro` for a title
with references, `Chapter` for numbered sections, and `PaperList` for a
bibliography. Keep component layout in its scoped styles and use utilities
for local spacing.

Ornament must be load-bearing. Per page: one figure plate at most on the home
page (a real record from the deployment where UNITARES itself captured the
recorded step, claim to outcome, when one is published in
`src/data/example-record.json`; never an invented one or a GitHub-only review), one section rule per seam, no fact rendered twice (the deployment start
date lives in the receipts; nowhere else). Labels are literal:
the theme control says AUTO / LIGHT / DARK, the 404 says "Not found", the
navigation names pages. The print metaphor lives in the drawing, not in the
controls.

The way into the product is a real call to action in the display face (`.cta`),
not a 13 px tracked label.

## 7. Corrections

A change to a figure, a status, or a claim gets an entry in
`src/data/corrections.json` and a `claims.json` update in the same pull
request. Copy edits do not. The list lives in the repository; no page
renders it.

## 8. Before you push

- `node scripts/render-og.mjs` if the hero or tagline changed.
- `python3 scripts/check-claims.py --self-test`, then the live check after
  deploy.
- Build locally, run `npm run check:layout` (set `CHROME` to a browser
  executable if needed), and look at the home page at 390 px and 1440 px.
- One PR per topic; the PR body names which of the sections above it touches.

Run `python3 scripts/check-papers.py --sync` in a fresh checkout to find new Zenodo
publications under Kenny Wang’s creator ORCID and follow each tracked concept DOI.
The daily check proposes the catalog entry, verified public PDF, and both sitemap URLs
in one review PR on `sync/zenodo-papers`. New pages use Zenodo’s title, ordered author
credits, and rights. For the review PR, use the verified manuscript to draft a topic
summary and a descriptive abstract under §4. Keep release notes separate from the
abstract. The reviewer can edit the text, section, and source repository before merge.
New records with unavailable or ambiguous manuscripts appear in the command output
for review. After deployment, `python3 scripts/check-papers.py --live` checks the
citations and downloads from cirwel.org.
