---
title: "wiki()"
description: "SharpMUSH documentation for wiki()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "wiki-function",
  "lookup": "wiki()",
  "since": "0.9.0",
  "aliases": [],
  "sections": [
    {"id": "fields", "heading": "Fields", "lookup": "wiki() fields"},
    {"id": "locales", "heading": "Locales", "lookup": "wiki() locales"},
    {"id": "examples", "heading": "Examples", "lookup": "wiki() examples"}
  ]
}
-->
## wiki()

<p class="help-since">Since SharpMUSH 0.9.0</p>


- `wiki(<page>)`
- `wiki(<page>, <field>)`
- `wiki(<page>, <field>, <locale>)`

Returns information about a wiki page. With one argument, returns the page's plain-text content. The page target accepts a namespace prefix (`wiki(help:markdown_guide)`), and a heading after a `#` (`wiki(dragons#habitat)`): then `text` and `markdown` answer that section alone, `section` answers its heading, as `@wiki <page>#<heading>` shows it (see [wiki sections](/reference/sharpmush-help/wiki/#sections-and-heading-links)), and every other field answers for the page.

Unpublished pages and unpublished translations are never reachable from `wiki()`. Softcode has no reader to check drafts against, so a draft page answers exactly as a missing one does; there is no field, not even `title`, that reveals it. Read a draft with `@wiki/view/draft` instead.

Pages you may not read (see [wiki permissions](/reference/sharpmush-help/wiki-administration/#wiki-permissions)) are treated the same way.

Returns #-1 NO SUCH WIKI PAGE when the page does not exist, is a draft, or is one you may not read, and #-1 NO SUCH WIKI SECTION when the page has no such heading.

- [wiki() fields](/reference/sharpmush-help/wiki-function/#fields): the fields the second argument selects
- [wiki() locales](/reference/sharpmush-help/wiki-function/#locales): the third argument, and fallback translations
- [wiki() examples](/reference/sharpmush-help/wiki-function/#examples): reading a title, a revision and a locale

### Fields

The optional second argument selects a field:
* `text` - plain text content (the default)
* `markdown` - the raw Markdown source
* `title` - the display title
* `section` - the heading named after a `#` in the page target, as the page writes it; empty without one
* `locale` - the locale actually served (see below)
* `categories` - the categories the page is in, as keys, space-separated. A translation has no categories of its own: every locale answers the same
* `above` - the pages above a subpage, outermost first, space-separated (see [wiki subpages](/reference/sharpmush-help/wiki/#subpages)). Empty for a page at the top
* `subpages` - the pages directly below it, space-separated, by name
* `namespace` - main, help, character, system, or category
* `revision` - the current revision number in the served locale
* `updated` - the last-edit time as a Unix timestamp (secs)
* `author` - the dbref of the page's creator
* `lock` - what the page itself requires of its readers, as one lock key: a permission is `perm^<permission>`. Empty when it requires nothing

### Locales

The optional third argument names a locale; it defaults to your `LOCALE`. `text`, `markdown`, `title`, `revision` and `locale` come from the translation in that locale; everything else is page metadata and is the same in every locale. When there is no translation you get the fallback version rather than an error, and the `locale` field is how softcode detects that: it returns the locale that was served, not the one you asked for. An unparseable locale is treated as if you had passed none.

### Examples

```sharp
> think wiki(home, title)
Home
> think wiki(help:markdown_guide, revision)
1
> think wiki(markdown_guide, locale, fr)
en
> think wiki(dragons#diet, markdown)
### Diet

Sheep, mostly.
> think wiki(help:house_rules, subpages)
help:house_rules/pets
> think wiki(dragons#diet, section)
Diet
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [WIKICATEGORY()](/reference/sharpmush-help/wikicategory-function/#wikicategory)
- [WIKILIST()](/reference/sharpmush-help/wikilist-function/#wikilist)
- [WIKISEARCH()](/reference/sharpmush-help/wikisearch-function/#wikisearch)
- [WIKIRECENT()](/reference/sharpmush-help/wikirecent-function/#wikirecent)
- [WIKIACCESS()](/reference/sharpmush-help/wikiaccess-function/#wikiaccess)
- [WIKIMEMBERS()](/reference/sharpmush-help/wikimembers-function/#wikimembers)
- [wiki](/reference/sharpmush-help/wiki/#wiki)
- [WIKIFACT()](/reference/sharpmush-help/wikifact-function/#wikifact)

</nav>

