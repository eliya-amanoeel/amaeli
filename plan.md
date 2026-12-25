# amaeli: plan

**Status (2026-12-24):** the new site is live since 2026-12-24, with everything built so far, and nothing waits for a
deploy. Google is asked to index it in both languages.

This file holds only what is open. What was found, decided and done before is in its history in git
(`git log -p plan.md`).

## When the new site has proved itself

About a week after the deploy, so from 2026-12-31:

- [ ] On the server: the copies in `/root` (the old site and the two Caddyfiles) and the old `dist` in the runner's work
      folder removed. The section "Deploying the move to Astro" in `deploy/README.md` goes with them

## After Umami's month of trial

- [ ] If Umami is removed from the homelab: the sentences about it and the country taken out of the privacy page, in
      both languages, with a new date

## Any time

- [ ] Dependabot's alerts for `domutils` and `css-what`: both come with `svgo`, which Astro's build uses, and reach no
      visitor. They wait for an `svgo` version that takes the fixed ones (svg/svgo#2357). If that is a 4.x, updating the
      lockfile is enough; otherwise it takes a new Astro version too. voltio and solidev have the same. Until then
      Dependabot's own runs for them can fail under Actions
