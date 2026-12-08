import assert from 'node:assert/strict';
import test from 'node:test';
import { changelogPage } from './convert-changelog.js';

test('gives the changelog a page title in place of its own heading', () => {
  const page = changelogPage('# Changelog\n\nIntro.\n\n## [Unreleased]\n\n### Added\n\n- New.\n');
  assert.match(page, /^---\ntitle: "Changelog"\n/);
  assert.doesNotMatch(page, /^# Changelog$/m);
  assert.match(page, /## \[Unreleased\]\n\n### Added\n\n- New\.\n$/);
});

test('points a link into the SharpMUSH repository at GitHub', () => {
  const page = changelogPage('# Changelog\n\nSee [the setup](docs/DOCKERHUB_SETUP.md#recovering).\n');
  assert.match(page, /\[the setup\]\(https:\/\/github\.com\/SharpMUSH\/SharpMUSH\/blob\/main\/docs\/DOCKERHUB_SETUP\.md#recovering\)/);
});

test('leaves web, site and in-page links alone', () => {
  const lines = '[a](https://sharpmush.com/) [b](/guides/roles/) [c](#added) [d](mailto:x@example.com)';
  assert.match(changelogPage(`# Changelog\n\n${lines}\n`), new RegExp(lines.replace(/[[\]().+/]/g, '\\$&')));
});

test('keeps link reference definitions for the version headings', () => {
  const definition = '[1.0.3]: https://github.com/SharpMUSH/SharpMUSH/compare/v1.0.2...v1.0.3';
  assert.match(changelogPage(`# Changelog\n\n## [1.0.3] - 2026-11-18\n\n${definition}\n`), new RegExp(definition.replace(/[[\].]/g, '\\$&')));
});

test('shows an argument written as a tag outside code', () => {
  const page = changelogPage('# Changelog\n\n- Says "You pemit to <name>." with `<name>` in code.\n');
  assert.match(page, /You pemit to &lt;name&gt;\." with `<name>` in code/);
});

test('points a link with a title into the SharpMUSH repository at GitHub', () => {
  const page = changelogPage('# Changelog\n\nSee [the setup](docs/SETUP.md "Setup") and [x](<docs/A B.md>).\n');
  assert.match(page, /\[the setup\]\(https:\/\/github\.com\/SharpMUSH\/SharpMUSH\/blob\/main\/docs\/SETUP\.md "Setup"\)/);
  assert.match(page, /\[x\]\(<https:\/\/github\.com\/SharpMUSH\/SharpMUSH\/blob\/main\/docs\/A B\.md>\)/);
});

test('points a relative link definition at GitHub', () => {
  assert.match(changelogPage('# Changelog\n\nSee [setup].\n\n[setup]: docs/SETUP.md\n'),
    /\[setup\]: https:\/\/github\.com\/SharpMUSH\/SharpMUSH\/blob\/main\/docs\/SETUP\.md/);
});

test('leaves a link written in code as it is', () => {
  const markdown = '# Changelog\n\nWrite `[setup](docs/SETUP.md)` for it.\n\n```md\n[setup](docs/SETUP.md)\n```\n';
  assert.doesNotMatch(changelogPage(markdown), /github\.com/);
});
