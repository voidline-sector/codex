# THE VOIDLINE CODEX

Source and build for **codex.voidline.gg** — the philosophical and technical
north star for the Voidline stack.

`VOIDLINE_CODEX.md` is the only source of truth. Everything else in this repo
exists to publish it.

---

## Posture: this is a signal leak, not a broadcast

Nothing links here. Not the homepage, not Uplink, not any registry. The codex
is findable by anyone who holds the address and by nobody who does not — which
is §05's own description of a public space:

> **SIGNAL LEAK** — The faint broadcast emitted by a public space. Detectable.
> Not announced.

This is a deliberate position, not an oversight, and it is why the document
still carries `CLASSIFICATION: INTERNAL // NOT FOR EXTERNAL TRANSMISSION` while
being served over the open web. **If a link to this document is ever added to a
public surface, that header has to be amended in the same change.** A document
that announces it is not for external transmission, linked from the front door,
is a contradiction the reader will notice before you do.

---

## Amending the codex

The codex is a constitution, not a changelog. It does **not** move with the
Uplink commit stream — if it did, it would stop being something the code can be
measured against. The codex states its own amendment rule in §04:

> A sector that later wants either of them is choosing a different doctrine, and
> should amend this section before it amends the code.

**Amendment precedes implementation, as its own commit.** Three legitimate
triggers, and no others:

1. **A planned change contradicts a written section.** Amend first, then build.
2. **Vocabulary drift** — the app ships a term the lexicon does not have, or
   renames one it does. (`Static → NULL` in rev 03, `Threads → Arcs` in rev 05
   were both this.)
3. **A periodic alignment pass** — a deliberate read-through at a version
   milestone that produces either a codex amendment *or* a brief in the uplink
   repo, and names which side was wrong. Not two documents drifting toward each
   other.

### Section numbers are an API

`codex §NN` is cited **68 times across 20+ files** in the uplink repo —
in `CLAUDE.md`, `DIVERGENCES.md`, `docs/`, the plan briefs, and in source
comments. New work is still being written against those numbers.

- Amendments are **additive within a section**.
- A section number is **never reused** for a different topic.
- Renumbering silently breaks every citation. Don't.

The ten sections have been stable across all six revisions to date. Keep it that
way.

### Making an amendment

```bash
# 1. Edit the source, including the REVISION row in the front-matter table
$EDITOR VOIDLINE_CODEX.md

# 2. Tag the revision BEFORE building. The tag's message is the sentence the
#    page publishes in its revision record, so write it for a reader.
git tag -a rev-NN -m "One sentence: what this revision changed, and why it matters."

# 3. Rebuild — this also runs the integrity checks
npm run build

# 4. Commit source and render together, then move the tag onto that commit
#    (same message; it was resting on the previous commit until now)
git add VOIDLINE_CODEX.md index.html
git commit -m "rev NN — what changed"
git tag -fa rev-NN -m "One sentence: what this revision changed, and why it matters."

# 5. Push the commit and the tag together
git push --atomic origin main rev-NN
```

Pushing to `main` rebuilds and deploys via GitHub Pages.

Why this order:

- **The tag comes first** because the build reads the revision record from the
  annotated `rev-*` tags and refuses to run while the newest tag disagrees with
  the `REVISION` row. Bump the row without the tag and step 3 fails.
- **The message is published.** It is the revision record's text for that
  revision, word for word, so it is a sentence about the doctrine, not
  `Revision NN`. The build refuses that placeholder, an empty message and a
  lightweight tag (no `-a`). Look at the existing ones with
  `git tag -n1 'rev-*'`.
- **The date is the tag's**, so do steps 2–4 in one sitting. Re-tagging on a
  later day changes the date the page prints; rebuild and commit if it does,
  or CI's stale-render check fails.
- **One atomic push**, because CI checks out the tags to build. If the commit
  arrives before its tag, that run fails on the same mismatch as step 3. A
  plain `git push --tags` sends every local tag, not just this one.
- **Changing a pushed tag's message takes a second push**, with
  `git push --force origin rev-NN`. Until then CI builds from the old message
  and fails the stale-render check, even though GitHub lists a tag of that
  name. A tag push starts no deploy, so re-run the failed one afterwards. Other
  clones need `git fetch --tags --force`.

---

## Reading the history

Every revision is a commit against the same file, so the amendments diff
directly:

```bash
git log --oneline VOIDLINE_CODEX.md    # every revision
git diff rev-05 rev-06                 # one amendment
git diff rev-01 rev-06                 # the whole arc so far
```

Revisions 01–06 were seeded from snapshot files kept before this repo existed,
backdated to their real authoring times. `archive/` holds the two hand-authored
HTML renderings from before the build existed — `template.html`'s stylesheet is
copied verbatim from `VOIDLINE_CODEX-rev02.html`.

---

## The build

```bash
npm install
npm run build      # writes index.html
npm run check      # validates without writing
```

| File | Owns |
|---|---|
| `VOIDLINE_CODEX.md` | All content. The single source of truth. |
| `template.html` | All styling. The original stylesheet, copied verbatim, plus a clearly delimited additions block. |
| `build.mjs` | The mapping between them, and nothing else. |
| `index.html` | Generated. **Never hand-edited.** |
| the `rev-*` tags | The revision record at the foot of the page: number, tag date and tag message. |

The revision record is why the build needs git and a full clone: CI checks out
with `fetch-depth: 0`, and a local clone needs its tags (`git fetch --tags`).
It is deliberately not a numbered section and appears in neither the contents
nor the side nav, because the section numbers are cited elsewhere.

`build.mjs` classifies blocks by **structure**, not by section number, so
content can move between sections without breaking its rendering — a run of
`**TERM** — definition` paragraphs becomes a term grid wherever it appears. Two
renderings are genuinely bespoke (the three-layer stack cards and the openness
spectrum) and key on section *title*.

The build fails rather than publishing a broken document if a Contents entry
points at a section that does not exist, if the counts disagree, or if a lexicon
row is malformed; and since the revision record, if it cannot read the tags, if
a tag is lightweight, has no message or only says `Revision NN`, or if the
newest tag is not the `REVISION` row. The lexicon check exists because revision
05 shipped a `VOID` row missing its closing pipe, and a silent fallback to a
plain table is exactly how that survived unnoticed until the build was written.

---

*VOIDLINE SYSTEMS // SECTOR R-77 ENGINEERING & PHILOSOPHY DIVISION*
