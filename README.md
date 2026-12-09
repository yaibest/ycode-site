# ycode.dev

The website of [ycode](https://github.com/yuWorm/ycode): the home page, downloads, the changelog and the docs, in
English (`/`) and Chinese (`/zh/`). Hugo builds it, Pagefind makes its search, Cloudflare Pages serves it.

```sh
brew install hugo                       # 0.172 (CI pins the same)
scripts/build.sh ../ycode               # everything CI does, from a ycode checkout beside this one
hugo server                             # a preview (after scripts/build.sh once: media and data are in place)
```

| Where | What |
|---|---|
| `content/en`, `content/zh` | the pages' text: the docs (`docs/<group>/<page>.md`, same names in both), the download page |
| `i18n/en.toml`, `i18n/zh.toml` | the interface's text (navigation, the home page's sections, buttons); same keys in both |
| `layouts/` | the templates: `index.html` (home), `docs/`, `changelog/`, `download/`, `partials/` (`shot.html`, `clip.html`: a picture or video from `data/media.json`) |
| `assets/` | `css/site.css`, `js/site.js` (one script; each part runs only where its element is) |
| `scripts/` | `sync-from-ycode.py` (changelog, credits), `fetch-releases.py`, `sync-media.sh`, `check.py`, `build.sh` |

In a page, `{{< shot "turn-diff" "alt" >}}` and `{{< clip "annotate-video" "caption" >}}` show a picture or a video
that ycode's `tools/site/media.py` made (the names are its scenes', listed in `data/media.json`).

Not in this repository: the changelog's source (ycode's `changelog/`), the media (ycode's `tools/site/media.py`,
uploaded to R2 by its `tools/site/upload-media.sh`), the release data (GitHub). `scripts/check.py` fails the build when a
page lacks its other language, a link or picture does not resolve, an English page has Chinese in it, or the home page's
first load passes 300 KB.
