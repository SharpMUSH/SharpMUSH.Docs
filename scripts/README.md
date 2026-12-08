# Documentation Conversion Scripts

This directory contains scripts for automatically converting SharpMUSH documentation from the Git submodule into Starlight-compatible format.

## Files

### `convert-docs.js`

Converts the help files in `SharpMUSH-help/help` into Starlight-compatible documentation. `SharpMUSH-help` is a submodule that follows SharpMUSH's `help-export` branch, which holds the help as the game serves it: the engine's files and every shipped plugin's, with the plugin listings written in. The converter adds:

- **Filename-based titles**: Uses predefined titles based on filenames for consistent documentation structure
- **Frontmatter generation**: Adds Starlight-compatible YAML frontmatter with title and description
- **Heading level adjustment**: Converts H1 (`#`) to H2 (`##`) and H2 (`##`) to H3 (`###`) for better integration with Starlight navigation
- **Link conversion**: Converts SharpMUSH-style internal links (`[help TOPIC|DISPLAY]`) to Starlight navigation links
- **Release lines**: under the title of a function or command topic, and under each section that names its own, a line says which SharpMUSH release introduced it ("Since SharpMUSH 1.0.3", or "Unreleased"), read from `since` in the `help-article` block or a `<!-- since: 1.0.3 -->` line under the headings of a topic without one. The line is text on the page, so Sharpie's index of the committed pages reads it too.
- **One page per topic**: a help file with no `help-article` block that holds several topics (`sharpfunc.md`, `sharpcmd.md`, `sharpmedia.md` and the rest) is a collection. Each of its topics gets a page of its own, named as the engine names a topic file: `image()` is `image-function`, `@dig` is `dig-command`, anything else its slug, with punctuation spelled out when the name would be empty or is taken (`@@` is `at-command`, `+help` is `plus-help`). These pages are left out of the sidebar. The collection's own page lists its topics; each link carries the id the topic's heading had when the whole collection was one page, and a script in the site's head follows it, so an old link such as `sharpfunc/#mid` reaches `mid-function`.
- **Links by lookup**: A link goes to the page and heading whose `help-article` block names the topic as its lookup, an alias or a redirect, as the game finds it. Every page's `#` headings are lookups too, after the blocks; only a topic none of them names falls back to `doc-mappings.json`

### `convert-changelog.js`

Writes `src/content/docs/reference/changelog.md` from the `CHANGELOG.md` that SharpMUSH's `help-export` branch carries
(the `SharpMUSH-help` submodule). It swaps the file's own heading for the page title, points links into the
SharpMUSH repository at GitHub, and escapes argument tags outside code. `npm run convert-docs` runs it after
`convert-docs.js`, and the Sync help workflow commits the page with the help. Without a changelog in the submodule it
leaves the page as it is; `node scripts/convert-changelog.js <path>` converts another copy.

### `index-headers.js`

Analyzes all documentation files to generate comprehensive header mappings:

- **Header extraction**: Finds all `#` and `##` headers in documentation files
- **Normalization**: Converts headers to consistent format for matching
- **Mapping generation**: Creates topic-to-document mappings for accurate cross-references
- **JSON output**: Saves mappings to `doc-mappings.json` for use by the converter
- **Analysis reporting**: Provides statistics on headers found per document

#### Link Conversion Examples

- `[help @set|@set]` → `[@set](/reference/sharpmush-help/set-command/#set)`
- `[help nearby()|nearby()]` → `[nearby()](/reference/sharpmush-help/nearby-function/#nearby)`
- `[nearby()]` → `[nearby()](/reference/sharpmush-help/nearby-function/#nearby)`

### Exclusions

The converter intelligently excludes certain patterns from conversion:

- **Code blocks**: Content inside ``` fenced blocks and `backticks` is preserved
- **Comments**: The `help-article` block and any other HTML comment are left as they are
- **Function calls**: `[get(obj/attr)]`, `[function(arg1,arg2)]` are not converted
- **Paths and URLs**: Links containing `/`, `#`, `$`, `&` are skipped, except a known topic with a switch such as `[@THEME/LIST]`
- **Anchors**: a topic links to the id its heading gets on its page, so `@THEME` after `THEME()` on one page links to `#theme-1`; an alias links to its topic
- **Short patterns**: Single characters or very short strings (unless starting with @ or &)
- **Numbers**: Pure numeric content like `[123]` is ignored
- **Existing markdown**: Already converted links with `](` are skipped

#### Document Mapping

A topic no page names falls back to a collection by its name; the script categorizes topics into appropriate documents:

- **sharpattr**: Attribute-related topics (ATTRIBUTE FLAGS, ATTRIBUTE TREES, etc.)
- **sharpcmd**: Commands (topics starting with @)
- **sharpfunc**: Functions (topics ending with ())
- **sharpflag**: Flag-related topics
- **sharplock**: Lock-related topics
- **sharpmail**: Mail system topics
- **sharpchat**: Chat/channel topics
- **sharpevents**: Event system topics
- **sharphttp**: HTTP-related topics
- **sharpmedia**: HTML, command link and media topics
- **sharpconf**: Configuration and other topics (fallback)

#### File Titles

Document titles are mapped from filenames for consistency:

| Filename | Title |
|----------|-------|
| `sharpattr.md` | Attributes |
| `sharpchat.md` | Chat and Channels |
| `sharpcmd.md` | Commands |
| `sharpcode.md` | Coding and Programming |
| `sharpconf.md` | Configuration |
| `sharpevents.md` | Events |
| `sharpflag.md` | Flags |
| `sharpfunc.md` | Functions |
| `sharphttp.md` | HTTP Features |
| `sharplock.md` | Locks |
| `sharpmail.md` | Mail System |
| `sharpmedia.md` | HTML and Media |
| `sharptop.md` | Top-Level Topics |

## Usage

### Manual Conversion

```bash
npm run convert-docs
```

### Generate Header Mappings

```bash
npm run index-headers
```

### Update Submodule and Convert

```bash
npm run update-submodule
npm run index-headers
npm run convert-docs
```

### Automatic Conversion

The conversion runs automatically during:

- `npm run dev` (development server)
- `npm run build` (production build)
- `npm run start` (development server)

## Configuration

To modify the conversion behavior, edit the following sections in `convert-docs.js`:

- **FILE_TITLES**: Update filename-to-title mappings for consistent documentation structure
- **doc-mappings.json**: Generated header-to-document mappings (regenerate with `npm run index-headers`)
- **convertInternalLinks()**: Modify link conversion patterns
- **addFrontmatter()**: Customize frontmatter generation

### Updating Header Mappings

Header mappings are automatically generated from the source documentation:

```bash
# Regenerate mappings from current documentation
npm run index-headers
```

This creates/updates `scripts/doc-mappings.json` with:
- All headers found in documentation files
- Normalized header names for consistent matching
- Document assignments for each header
- Metadata about the generation process

### Updating File Titles

To change the title for a documentation file, update the `FILE_TITLES` object:

```javascript
const FILE_TITLES = {
  'sharpattr.md': 'New Attributes Title',
  'sharpcmd.md': 'New Commands Title',
  // ...
};
```

## Troubleshooting

### Submodule Not Found

If you get an error about the source directory not being found:

```bash
git submodule init
git submodule update
```

### Link Conversion Issues

If internal links aren't converting properly:

1. Check the topic name in the source markdown
2. Verify the mapping in `DOC_MAPPINGS`
3. Ensure the target document exists in the output directory

### Build Failures

If the build fails during conversion:

1. Ensure Node.js version 16+ is installed
2. Check that all source files are valid markdown
3. Verify file permissions in the output directory