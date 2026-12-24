# Working in this repo

This repo holds amaeli.se, the personal CV site of Eliya Amanoeel. Eliya owns the repo and makes the decisions. Read
`README.md` first: it is the map of the repo. `plan.md` has the open work.

## Propose first, build after a go

- Naming something to work on is not a go. Look at what exists, present the findings and a proposal, and build only
  after Eliya says so.
- Build what was agreed, nothing more. Suggest extras; do not add them.
- Bring open choices as questions, one at a time, with a recommendation. Do not decide anything that changes the text,
  the look, the structure or the scope.
- Tick off `plan.md` in the same change as the work, and keep its status line current.

## Consistency

- Two similar problems are never solved in two different ways. voltioel.se (the voltio repo) and solidev.se (the solidev
  repo) are the same sort of site: look there first, and follow their solution unless there is a reason not to. If they
  differ, say so and recommend one.
- The voltio, solidev and homelab repos are read-only from here. If something must change there, write Eliya a prompt
  for that repo.
- Never patch around a problem. Find the cause and fix it at its source. If that is too big for now, stop and say so.
- Keep `README.md` and `deploy/README.md` true whenever something they describe changes.

## Housekeeping

When Eliya says "housekeeping", go through at least this, for the whole repo and not only the latest change. Fix what
is found, run the tests again and report:

- **The code matches the docs:** what is built is what was agreed in `plan.md`, `README.md` and `deploy/README.md`.
- **The docs are true:** all docs are consistent, in sync with each other, and tell the truth about how things are now.
- **Existing patterns are followed:** what was built uses the patterns already in the repo. Nothing is reinvented.
- **No leftovers:** nothing unused, temporary or no longer needed is left behind.

## Text

- The site is in English and Swedish. A change to one is made in the other too. Eliya speaks in first person ("I",
  "jag").
- Never invent claims, numbers, dates or skills: they are Eliya's to make. If text is missing, ask.
- An assignment is listed under Selected Work or under Experience, never both. Two assignments for the same client are
  still two assignments.
- What the site says about privacy describes what it really does. Whatever changes what is collected, logged, saved in
  the browser, sent or loaded from elsewhere changes that text too.

## Quality

- Meet WCAG 2.2 AA: contrast, keyboard use, alt text, and works well on mobile.
- Check the pages in a headless browser before calling them done: desktop and mobile, light and dark, both languages,
  and print. Run `npm test` in `site/` after a change to the site or the `Caddyfile`.
- Report plainly what was checked and what was not.

## Git and the server

- Commit only when Eliya asks. Push only when Eliya asks. Never rewrite history, force-push or delete branches.
- The repo is public: no passwords, and no addresses inside the homelab.
- Deploys are started by hand, by Eliya. The `Caddyfile` is copied to the server by hand (`deploy/README.md`).
