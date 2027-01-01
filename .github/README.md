# GuinnGaming website (internal docs)

Plain HTML + CSS for guinngaming.com, hosted on GitHub Pages from main (/).
No build step, no cookies, no analytics or ad trackers, and no JavaScript (except the 3 legacy redirect scripts).

Internal documentation and page templates live under .github/ because GitHub Pages excludes .github/ even when .nojekyll is present, keeping internal publishing notes and templates out of the public site.

## Pages

- / — Studio homepage (Crewkeep hero, Available now, In development, Latest news, Studio blurb)
- /games/ — Full game catalog
- /about/ — Solo studio story & facts
- /contact/ — Support, bug reports, press & general contact
- /news/ — Studio updates
- /press/ — Press & creator kit
- /store/ — Official Fourthwall merch showcase
- /<game>/ & /<game>/privacy/ — Individual game pages and Google Play privacy policies
- /terms/ — Studio Terms of Service
- /app-ads.txt — AdMob verification file (do not alter without approval)
- Legacy redirects: /fill-the-void/, /fill-the-void/privacy/, /pocket-munch/privacy/

## Rules

- Never alter <main> wording on privacy policies or /terms/ without explicit approval.
- Keep /app-ads.txt byte-identical.
- Open a PR on a branch before publishing to main.
