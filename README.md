# Bettercap Website

<p align="center">
  <small>Join the project community on our server!</small>
  <br/><br/>
  <a href="https://discord.gg/https://discord.gg/btZpkp45gQ" target="_blank" title="Join our community!">
    <img src="https://dcbadge.limes.pink/api/server/https://discord.gg/btZpkp45gQ"/>
  </a>
</p>

<hr/>

The website for [bettercap](https://github.com/bettercap/bettercap).

## Documentation builds

Run `npm ci` and `npm run build` with the Node version from the Pages workflow.
The build generates the sitemap, link preview, search index and `llms.txt`.
The build check validates internal links, fragments, canonical URLs, metadata,
page schema and module links in the rendered articles. Run `npm run check` to
repeat it against an existing build or `npm run preview` to browse the site.

Keep the command name in `sidebar.label` and use a descriptive page title.
A new module needs a link in a relevant article as well as a sidebar entry.
For a new directory, update `src/navigation.ts` to keep the visible trail and
structured data aligned. Use a checkout with full Git history for accurate dates.
Uncommitted files have no new commit date yet.

## Release updates

1. Confirm the upstream tag, then update the documented release in `src/release.ts`.
2. Check platform tables, API defaults and development-only notices against that tag.
3. Link the affected pages from the release notes using their canonical URLs.
4. After publication, inspect the updated URLs and submit `/sitemap-index.xml` in
   Search Console and Bing Webmaster Tools. Check verified crawler responses at the CDN.
5. Compare complete 28-day periods for branded and unbranded queries. Record search
   impressions, clicks and citations separately from tool recommendations.
