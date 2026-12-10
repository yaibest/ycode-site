#!/usr/bin/env python3
"""The newest ycode release from GitHub, as data/releases.json: {version, date, url, prerelease, assets: [{name, url,
size, sha256}]}; the SHA-256 from the release's SHA256SUMS file. No release yet (or no network): {}, and the download
page says to build from source.

Also the update manifests the app reads (ycode's core/update/update.c, docs/releasing.md): static/update/stable.json
from the newest published release that is not a preview, static/update/preview.json from the newest published one of
either kind, each with its .minisig, copied as the release has them (the app checks the signature; nothing here does).

    scripts/fetch-releases.py [--repo owner/ycode]       GITHUB_TOKEN, when set, lifts the API's rate limit
"""
import argparse, json, os, urllib.request

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def get(url, token):
    req = urllib.request.Request(url, headers={'Accept': 'application/vnd.github+json', 'User-Agent': 'ycode-site'})
    if token:
        req.add_header('Authorization', 'Bearer ' + token)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def manifests(rels, token):
    """static/update/{stable,preview}.json and .minisig from the newest published releases that have them"""
    out = os.path.join(HERE, 'static', 'update')
    os.makedirs(out, exist_ok=True)
    published = [r for r in rels if not r.get('draft')]
    for channel, pool in (('stable', [r for r in published if not r.get('prerelease')]), ('preview', published)):
        for rel in pool:
            assets = {x['name']: x['browser_download_url'] for x in rel.get('assets', [])}
            if 'update.json' in assets and 'update.json.minisig' in assets:
                for name, dest in (('update.json', channel + '.json'), ('update.json.minisig', channel + '.json.minisig')):
                    with open(os.path.join(out, dest), 'wb') as f:
                        f.write(get(assets[name], token))
                print('fetch-releases: %s update manifest from %s' % (channel, rel['tag_name']))
                break


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--repo', default=os.environ.get('YCODE_REPO', 'yaibest/ycode'))
    a = ap.parse_args()
    token = os.environ.get('GITHUB_TOKEN')
    out = {}
    try:
        rels = json.loads(get('https://api.github.com/repos/%s/releases?per_page=10' % a.repo, token))
        rel = next((r for r in rels if not r.get('draft')), None)
        if rel:
            sums = {}
            for asset in rel.get('assets', []):
                if asset['name'] == 'SHA256SUMS':
                    for line in get(asset['browser_download_url'], token).decode().splitlines():
                        parts = line.split()
                        if len(parts) == 2:
                            sums[parts[1].lstrip('*')] = parts[0]
            out = {'version': rel['tag_name'].lstrip('v'), 'date': rel.get('published_at', '')[:10], 'url': rel['html_url'],
                   'prerelease': rel.get('prerelease', False),
                   'assets': [{'name': x['name'], 'url': x['browser_download_url'], 'size': x['size'], 'sha256': sums.get(x['name'], '')}
                              for x in rel.get('assets', []) if x['name'] != 'SHA256SUMS']}
        manifests(rels, token)
    except Exception as e:   # (no network, no repository yet: the page says to build from source)
        print('fetch-releases: %s' % e)
    os.makedirs(os.path.join(HERE, 'data'), exist_ok=True)
    with open(os.path.join(HERE, 'data', 'releases.json'), 'w') as f:
        json.dump(out, f, indent=1)
    print('fetch-releases: %s' % (out.get('version') or 'none'))


if __name__ == '__main__':
    main()
