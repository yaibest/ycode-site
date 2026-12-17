# code.yai.best

The website of [ycode](https://github.com/yaibest/ycode): the home page, downloads, the changelog and the docs, in
English (`/`) and Chinese (`/zh/`). Hugo builds it, Pagefind makes its search, Cloudflare Pages serves it.

```sh
brew install hugo                       # 0.172 (CI pins the same)
scripts/build.sh ../ycode               # everything CI does, from a ycode checkout beside this one
hugo server                             # a preview (after scripts/build.sh once: media and data are in place)
```

CI (`.github/workflows/site.yml`) runs the same build, `scripts/ci-build.sh`, with the media from this repository's
release "media" (ycode's `tools/site/publish-media.sh` uploads it), and deploys to Cloudflare Pages: `main` to the site,
a pull request to a preview address. ycode's `tools/site/setup-cicd.sh` walks through setting it all up once.

The home page also reads two optional clips from the media release. The entries
`ycode-tour` and `dock-tour` in each language's dark manifest point to shared MP4s and JPEG
posters. Include the duration in seconds. The links are hidden if the entries are absent.
When replacing either film, update the matching Chinese track in `static/subtitles/`.
The homepage shows the localized `layout-bench` still over the inline player. On desktop, a short
muted excerpt from `dock-bottom-video` plays once when most of the player is visible unless reduced
motion or data saving is enabled. The film loads on click. The Dock section has a separate dialog.
Both films have direct MP4 links for visitors without JavaScript.

| Where | What |
|---|---|
| `content/en`, `content/zh` | the pages' text: the docs (`docs/<group>/<page>.md`, same names in both), the download page |
| `i18n/en.toml`, `i18n/zh.toml` | the interface's text (navigation, the home page's sections, buttons); same keys in both |
| `layouts/` | the templates: `index.html` (home), `docs/`, `changelog/`, `download/`, `partials/` (`shot.html`, `clip.html`: a picture or video from `data/media.json`) |
| `assets/` | `css/site.css`, `js/site.js` (one script; each part runs only where its element is) |
| `scripts/` | `ci-build.sh` (the whole build, CI's and yours), `build.sh` (it, from a ycode checkout beside this one), `sync-from-ycode.py` (changelog, credits), `fetch-releases.py`, `check.py` |

In a page, `{{< shot "turn-diff" "alt" >}}` and `{{< clip "annotate-video" "caption" >}}` show a picture or a video
that ycode's `tools/site/media.py` made (the names are its scenes', listed in `data/media.json`).

Not in this repository: the changelog's source (ycode's `changelog/`), the media (ycode's `tools/site/media.py`,
published as media.tar on this repository's release "media"), the release data (GitHub). `scripts/check.py` fails the build when a
page lacks its other language, a link or picture does not resolve, an English page has Chinese in it, or the home page's
first load passes 300 KB.
