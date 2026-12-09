#!/usr/bin/env python3
"""Brings in what the site shows from the ycode repository: its changelog (changelog/<version>.<lang>.md) and the
credits page (README's acknowledgements, NOTICE, THIRD-PARTY-LICENSES.txt).

    scripts/sync-from-ycode.py [--ycode ../ycode]
"""
import argparse, os, re, shutil

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = ('en', 'zh')
CREDITS = {
    'en': ('Credits and licenses', 'YCode is licensed under the Apache License 2.0. It learned from these projects, and these libraries are built into it.',
           'Acknowledgements', 'Notice', 'Third-party licenses'),
    'zh': ('致谢与许可证', 'YCode 使用 Apache License 2.0。下面是它借鉴过的项目，以及编进它的第三方库。', '致谢', 'NOTICE', '第三方许可证'),
}


def fence(text):
    n = max([3] + [len(m) + 1 for m in re.findall(r'`{3,}', text)])
    return '`' * n + 'text\n' + text.rstrip() + '\n' + '`' * n + '\n'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--ycode', default=os.path.join(HERE, '..', 'ycode'))
    a = ap.parse_args()
    src = os.path.abspath(a.ycode)
    n = 0
    for f in sorted(os.listdir(os.path.join(src, 'changelog'))):
        m = re.fullmatch(r'(\d+\.\d+\.\d+)\.(en|zh)\.md', f)
        if m:
            d = os.path.join(HERE, 'content', m.group(2), 'changelog')
            os.makedirs(d, exist_ok=True)
            shutil.copy(os.path.join(src, 'changelog', f), os.path.join(d, m.group(1) + '.md'))
            n += 1
    readme = open(os.path.join(src, 'README.md'), encoding='utf-8').read()
    ack = readme.split('## Acknowledgements', 1)[1].split('\n## ', 1)[0].strip() if '## Acknowledgements' in readme else ''
    notice = open(os.path.join(src, 'NOTICE'), encoding='utf-8').read()
    third = open(os.path.join(src, 'THIRD-PARTY-LICENSES.txt'), encoding='utf-8').read()
    for lang in LANGS:
        t, intro, h1, h2, h3 = CREDITS[lang]
        page = '---\ntitle: "%s"\nurl: %s\n---\n%s\n\n## %s\n\n%s\n\n## %s\n\n%s\n## %s\n\n%s' % (
            t, '/credits/' if lang == 'en' else '/zh/credits/', intro, h1, ack, h2, fence(notice), h3, fence(third))
        with open(os.path.join(HERE, 'content', lang, 'credits.md'), 'w', encoding='utf-8') as f:
            f.write(page)
    print('sync-from-ycode: %d changelog files, credits in %d languages' % (n, len(LANGS)))


if __name__ == '__main__':
    main()
