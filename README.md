# Vital City chart tools

The buttons under every chart on vitalcitynyc.org: "See the data behind this chart", "Download the data", "Open full size" and "Link to this chart".

`vc-chart-tools.js` is loaded by one line in Ghost Admin > Settings > Code injection > Site footer:

```html
<script src="https://vital-city-nyc.github.io/vc-chart-tools/vc-chart-tools.js" defer></script>
```

It used to sit in the footer itself, but Ghost caps the footer at 65,535 characters and the footer filled up.

- Works on Flourish charts and Flourish stories. A story's data comes from its embed page (`flo.uri.sh/story/<id>/embed`), since stories have no public data file.
- Our own GitHub Pages embeds get no buttons, since they carry their own share and full-screen buttons. They still get an address (`#chart-<repo>-<file>`), so links to them keep working.
- `vc-chart-links-source.html` is the same code as one block (style + script), the form it had in the footer. Edit that, then rebuild `vc-chart-tools.js` from it.
- Keep both files plain ASCII: write special characters as `\uXXXX`.
- GitHub Pages caches for about 10 minutes, so a change shows up on the site within that.
