# amaeli on Proxmox (LXC)

Set up with the homelab runbook `add-a-site.md`, hostname `amaeli`. Nothing on
top of it: a static Astro build with no client-side routing, so no `try_files`.
Its `Caddyfile` has the site's own `Content-Security-Policy` and shows its 404
pages, one per language.

| File here | Goes to |
|---|---|
| `Caddyfile` | `/etc/caddy/Caddyfile` |

The workflow deploys only the build output. A change to the `Caddyfile` is
copied by hand, from the Mac, through the `amaeli` host alias in
`~/.ssh/config`:

```bash
scp deploy/Caddyfile amaeli:/etc/caddy/Caddyfile
ssh amaeli 'caddy validate --config /etc/caddy/Caddyfile && systemctl reload caddy'
```

Then run the checks below.

## Checks (from the Mac)

```bash
H=https://amaeli.se
curl -s -o /dev/null -w "home:       %{http_code}\n" $H/
curl -s -o /dev/null -w "Swedish:    %{http_code}\n" $H/sv/
curl -s -o /dev/null -w "no slash:   %{http_code} %{redirect_url}\n" $H/sv/integritet
curl -s -w "unknown:    %{http_code}\n" $H/does-not-exist | grep -oE "<title>[^<]*|unknown: .*"
curl -s -w "in Swedish: %{http_code}\n" $H/sv/does-not-exist | grep -oE "<title>[^<]*|in Swedish: .*"
curl -sI $H/ | grep -ic "^content-security-policy"
curl -sI $H/_astro/does-not-exist.js | grep -ic "^cache-control"
```

| Check | Should print |
|---|---|
| The CV in English | `home:       200` |
| The CV in Swedish | `Swedish:    200` |
| An address without its last slash | `no slash:   308 https://amaeli.se/sv/integritet/` |
| An address that does not exist | `<title>Page not found — Eliya Amanoeel` and `unknown:    404` |
| The same under `/sv/` | `<title>Sidan finns inte — Eliya Amanoeel` and `in Swedish: 404` |
| The rule for what a page may load is there | `1` |
| A missing file is not kept for a year | `0` |

## Deploying the move to Astro (done 2026-12-24, from the Mac, in this repo)

Not to be run again: step 1 would write over the copy of the old `Caddyfile`, and mix the new site into the copy of the
old one. The section stays for the way back, at the end.

The new `Caddyfile` stops the old site's styles, and the old one shows the new site without its 404 pages and its rule
for what a page may load. So the new `Caddyfile` waited on the container, checked, and went in as soon as the workflow
was done.

1. Keep what runs today, and put the new `Caddyfile` beside the old:

   ```bash
   ssh amaeli 'cp /etc/caddy/Caddyfile /root/Caddyfile.old && cp -a /var/www/amaeli /root/amaeli-site.old && ls /root/amaeli-site.old'
   scp deploy/Caddyfile amaeli:/root/Caddyfile.new
   ssh amaeli 'caddy validate --adapter caddyfile --config /root/Caddyfile.new'
   ```

   It must say `Valid configuration`.

2. Run the workflow, and as soon as it is green:

   ```bash
   ssh amaeli 'cp /root/Caddyfile.new /etc/caddy/Caddyfile && systemctl reload caddy && systemctl is-active caddy'
   ```

   It must print `active`.

3. Run the checks above.

To go back to the site as it was:

```bash
ssh amaeli 'rsync -a --delete /root/amaeli-site.old/ /var/www/amaeli/ && cp /root/Caddyfile.old /etc/caddy/Caddyfile && systemctl reload caddy'
```

When the new site has proved itself, remove the copies in `/root` and this section.
