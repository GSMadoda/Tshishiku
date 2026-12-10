#!/usr/bin/env python3
"""Regenerate every list of articles on the site from the article pages themselves.

Run from the repository root after adding or editing an article:

    python3 tools/build_articles.py

It reads articles/*.html (skipping index.html and files starting with "_"),
takes each page's og:title, description, article:published_time and
article:section, and rewrites:

  * articles/index.html  - full list           (<!-- articles:list --> ... <!-- /articles:list -->)
  * index.html           - latest 3 articles   (<!-- articles:latest --> ... <!-- /articles:latest -->)
  * each article         - 3 other articles    (<!-- articles:related --> ... <!-- /articles:related -->)
  * sitemap.xml          - every public page

Standard library only. Exits with an error if an article is missing metadata.
"""
import datetime
import html
import pathlib
import re
import sys

SITE = "https://www.tshishikuattorneys.co.za"  # change here if the final domain differs
ROOT = pathlib.Path(__file__).resolve().parent.parent
ART = ROOT / "articles"


def meta(page, attr, key):
    m = re.search(r'<meta\s+%s="%s"\s+content="([^"]*)"' % (attr, re.escape(key)), page)
    return html.unescape(m.group(1)).strip() if m else ""


def load():
    items, errors = [], []
    for f in sorted(ART.glob("*.html")):
        if f.name == "index.html" or f.name.startswith("_"):
            continue
        page = f.read_text(encoding="utf-8")
        a = {
            "file": f.name,
            "title": meta(page, "property", "og:title"),
            "desc": meta(page, "name", "description"),
            "date": meta(page, "property", "article:published_time"),
            "section": meta(page, "property", "article:section"),
        }
        missing = [k for k in ("title", "desc", "date", "section") if not a[k]]
        if "[" in a["title"] or "noindex" in page:
            missing.append("template placeholders or noindex still present")
        try:
            a["day"] = datetime.date.fromisoformat(a["date"])
        except ValueError:
            missing.append("date must be YYYY-MM-DD")
        if missing:
            errors.append(f"{f.name}: {', '.join(missing)}")
        else:
            items.append(a)
    if errors:
        sys.exit("Fix these articles first:\n  " + "\n  ".join(errors))
    return sorted(items, key=lambda a: (a["day"], a["file"]), reverse=True)


def card(a, prefix):
    e = html.escape
    when = f'{a["day"].day} {a["day"]:%B %Y}'
    return (f'<a class="acard" href="{prefix}{a["file"]}">'
            f'<span class="meta">{e(a["section"])} · <time datetime="{a["date"]}">{when}</time></span>'
            f'<h3>{e(a["title"])}</h3><p>{e(a["desc"])}</p>'
            f'<span class="more">Read article →</span></a>')


def grid(items, prefix):
    if not items:
        return '<p class="empty">New articles are on the way.</p>'
    return '<div class="cards">\n' + "\n".join(card(a, prefix) for a in items) + "\n</div>"


def splice(path, name, block):
    text = path.read_text(encoding="utf-8")
    pat = re.compile(r"(<!-- %s -->).*?(<!-- /%s -->)" % (name, name), re.S)
    if not pat.search(text):
        sys.exit(f"{path.relative_to(ROOT)} is missing the <!-- {name} --> markers")
    new = pat.sub(lambda m: m.group(1) + "\n" + block + "\n" + m.group(2), text, count=1)
    if new != text:
        path.write_text(new, encoding="utf-8")


def main():
    items = load()
    splice(ART / "index.html", "articles:list", grid(items, ""))
    if "<!-- articles:latest -->" in (ROOT / "index.html").read_text(encoding="utf-8"):
        splice(ROOT / "index.html", "articles:latest", grid(items[:3], "articles/"))
    for a in items:
        others = [b for b in items if b is not a][:3]
        block = ("" if not others else
                 '<section class="band related"><div class="wrap"><h2>More articles</h2>\n'
                 + grid(others, "") + "\n</div></section>")
        splice(ART / a["file"], "articles:related", block)

    today = datetime.date.today().isoformat()
    newest = items[0]["date"] if items else today
    urls = [(f"{SITE}/", today)] + [(f"{SITE}/{p}", today) for p in ("practice.html", "firm.html", "attorney.html", "process.html", "questions.html", "contact.html")]
    urls += [(f"{SITE}/articles/", newest), (f"{SITE}/privacy.html", "2026-12-10")]
    urls += [(f'{SITE}/articles/{a["file"]}', a["date"]) for a in items]
    xml = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    xml += [f"  <url><loc>{u}</loc><lastmod>{d}</lastmod></url>" for u, d in urls]
    xml.append("</urlset>")
    (ROOT / "sitemap.xml").write_text("\n".join(xml) + "\n", encoding="utf-8")
    print(f"{len(items)} article(s): listing, homepage, related blocks and sitemap.xml updated.")


if __name__ == "__main__":
    main()
