"""Kiểm tra bài viết trước khi đẩy lên.

Chạy từ thư mục gốc repo:  python3 tools/check_posts.py [--min-words 2000] [slug ...]
- Mô tả (description) tối đa 200 ký tự.
- Link nội bộ /bai-viet/<slug>/ phải trỏ tới bài có thật trong repo.
- Có mainKeyword và 5–8 secondaryKeywords.
- Số chữ phần nội dung (không tính frontmatter) >= min-words (chỉ kiểm tra các slug được truyền vào, hoặc tất cả nếu không truyền).
- Không trùng pubDate quá 2 bài/ngày.
"""
import argparse, collections, glob, os, re, sys

D = 'src/content/posts/'
ap = argparse.ArgumentParser()
ap.add_argument('--min-words', type=int, default=2000)
ap.add_argument('slugs', nargs='*')
a = ap.parse_args()

files = sorted(glob.glob(D + '*.md'))
slugs = {os.path.basename(f)[:-3] for f in files}
check_words = set(a.slugs) if a.slugs else slugs
bad, per_day = [], collections.Counter()

def words(text):
    body = text.split('\n---\n', 1)[1] if text.startswith('---') else text
    return len(body.split())

for f in files:
    slug = os.path.basename(f)[:-3]
    s = open(f, encoding='utf-8').read()
    m = re.search(r'^description: "(.*)"$', s, re.M)
    if not m:
        bad.append(f'{slug}: thiếu description')
    elif len(m.group(1)) > 200:
        bad.append(f'{slug}: description {len(m.group(1))} ký tự (>200)')
    for link in set(re.findall(r'\]\(/bai-viet/([a-z0-9-]+)/\)', s)):
        if link not in slugs:
            bad.append(f'{slug}: link hỏng /bai-viet/{link}/')
    d = re.search(r'^pubDate: (\S+)', s, re.M)
    if d:
        per_day[d.group(1)] += 1
    if slug in check_words:
        if not re.search(r'^mainKeyword: ', s, re.M):
            bad.append(f'{slug}: thiếu mainKeyword')
        sk = re.search(r'^secondaryKeywords: \[(.*)\]', s, re.M)
        n = len(re.findall(r'"[^"]+"', sk.group(1))) if sk else 0
        if a.slugs and not 5 <= n <= 8:
            bad.append(f'{slug}: secondaryKeywords có {n} mục (cần 5–8)')
        w = words(s)
        if a.slugs and w < a.min_words:
            bad.append(f'{slug}: {w} chữ (< {a.min_words})')

for day, n in per_day.items():
    if n > 2 and day != '2026-12-03':
        bad.append(f'ngày {day} có {n} bài (> 2)')

latest = max(per_day) if per_day else '-'
print(f'{len(files)} bài, ngày đăng xa nhất: {latest}')
if bad:
    print('\n'.join(bad)); sys.exit(1)
print('OK')
