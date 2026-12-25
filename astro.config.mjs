// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import netlify from '@astrojs/netlify';
import { unified } from '@astrojs/markdown-remark';
import remarkInlineDiagrams from './scripts/remark-inline-diagrams.js';

// https://astro.build/config
export default defineConfig({
  site: 'https://sharpmush.com',
  // The HTML and media help file was sharppueb.md.
  redirects: {
    '/reference/sharpmush-help/sharppueb': '/reference/sharpmush-help/sharpmedia',
  },
  markdown: {
      processor: unified({ remarkPlugins: [remarkInlineDiagrams] }),
  },
  integrations: [
      starlight({
          title: 'SharpMUSH',
          description: 'Build and run your own multiplayer text world. Guides to hosting, softcode, packages and the SharpMUSH web portal.',
          head: [
              { tag: 'meta', attrs: { property: 'og:image', content: 'https://sharpmush.com/social/sharpie-docs.png' } },
              { tag: 'meta', attrs: { property: 'og:image:type', content: 'image/png' } },
              { tag: 'meta', attrs: { property: 'og:image:width', content: '1280' } },
              { tag: 'meta', attrs: { property: 'og:image:height', content: '640' } },
              { tag: 'meta', attrs: { property: 'og:image:alt', content: 'SharpMUSH Docs: guides for your next text world. Sharpie shows an illustrated world-building manual.' } },
              { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://sharpmush.com/social/sharpie-docs.png' } },
              { tag: 'meta', attrs: { name: 'twitter:image:alt', content: 'SharpMUSH Docs: guides for your next text world. Sharpie shows an illustrated world-building manual.' } },
              // A help collection's page (sharpfunc, sharpcmd, ...) keeps each topic's old heading id on the
              // link to the topic's own page, so a link such as sharpfunc/#image goes on to image()'s page.
              { tag: 'script', content: "addEventListener('DOMContentLoaded',()=>{let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}const a=id&&document.getElementById(id);if(a&&a.classList.contains('help-topic-moved'))location.replace(a.href)})" },
          ],
          logo: { src : './src/assets/logo.svg' },
          customCss: ['./src/styles/colors.css', './src/styles/diagrams.css', './src/styles/help.css'],
          social: [
              {
                  label: 'GitHub',
                  icon: 'github',
                  href: 'https://github.com/SharpMUSH/SharpMUSH',
              },
              {
                  label: 'Discord',
                  icon: 'discord',
                  href: 'https://discord.com/invite/jYErRbqaC9',
              },
          ],
          sidebar: [
              {
                label: 'Start Here',
                items: [
                    { label: 'What is SharpMUSH', slug: 'about/what-is' },
                    { label: 'Design Premise', slug: 'about/design-premise' },
                    { label: 'Get Started', slug: 'guides/get-started' },
                    { label: 'Try It on Your Computer', slug: 'guides/try-locally' },
                    { label: 'Games Running SharpMUSH', link: '/about/games/' },
                    { label: 'Live Example Game', link: 'https://mush.sharpmush.com', attrs: { target: '_blank', rel: 'noopener' } }
                ]
              },
              {
                  label: 'Play',
                  items: [
                      { label: 'Playing a Game', slug: 'guides/playing' },
                      { label: 'The Web Portal', slug: 'guides/web-portal' },
                      { label: 'Portal Navigation', slug: 'guides/portal-navigation' },
                      { label: 'The Command Palette', slug: 'guides/command-palette' },
                      { label: 'Chat Cards', slug: 'guides/chat-cards' },
                      { label: 'Alerts in Play', slug: 'guides/play-alerts' },
                      { label: 'Several Characters at Once', slug: 'guides/play-client' },
                      { label: 'Discord for Players', slug: 'guides/discord-players' },
                      { label: 'Apps That Act for You', slug: 'guides/connected-apps' },
                      { label: 'Screen Readers', slug: 'guides/screen-readers' },
                      { label: 'Colour Vision', slug: 'guides/colour-vision' },
                  ],
              },
              {
                  label: 'Build',
                  items: [
                      { label: 'Letting Your Players Build', slug: 'guides/player-building' },
                      { label: 'Furnishing a Room', slug: 'guides/furnishing-rooms' },
                      { label: 'Mapping Your Rooms', slug: 'guides/builder-graph' },
                      { label: 'The World Map', slug: 'guides/world-map' },
                      { label: 'Large Maps', slug: 'guides/large-maps' },
                      { label: 'Sight and Explored Land', slug: 'guides/map-sight' },
                      { label: 'Tile Maps', slug: 'guides/tile-maps' },
                      { label: 'Drawing a Tile Set', slug: 'guides/drawing-tile-sets' },
                  ],
              },
              {
                  label: 'Run a Game',
                  items: [
                      { label: 'Launch a Server', slug: 'guides/one-click-hosting' },
                      { label: 'Run with Docker', slug: 'guides/docker-quickstart' },
                      { label: 'Migrate from another MUSH', slug: 'guides/pennmush-migration' },
                      { label: 'Moving a RhostMUSH or TinyMUX Game', slug: 'guides/rhostmush-tinymux-import' },
                      { label: 'Conversion Pitfalls', slug: 'guides/conversion-pitfalls' },
                      { label: 'Operator Handbook', slug: 'guides/operator-handbook' },
                      { label: 'Staff Roles and Permissions', slug: 'guides/roles' },
                      { label: 'Moderation', slug: 'guides/moderation' },
                      { label: 'Deployment Reference', slug: 'guides/deployment' },
                      { label: 'Storage and History Retention', slug: 'guides/storage-and-retention' },
                      { label: 'Collecting Metrics', slug: 'guides/metrics' },
                      { label: 'Remote Backups in the Portal', slug: 'guides/remote-backups' },
                      { label: 'Updating from the Portal', slug: 'guides/component-updates' },
                      { label: 'Secrets', slug: 'guides/secrets' },
                      { label: 'Signing In with Discord or Google', slug: 'guides/sign-in-services' },
                      { label: 'Listing Your Game', slug: 'guides/mssp' },
                  ],
              },
              {
                  label: 'Portal Pages and Looks',
                  items: [
                      { label: 'Portal Applications', slug: 'guides/applications' },
                      { label: 'The Application Builder', slug: 'guides/app-builder' },
                      { label: 'Building Portal Applications', slug: 'guides/building-applications' },
                      { label: 'Debugging Portal Applications', slug: 'guides/debugging-applications' },
                      { label: 'Character Galleries', slug: 'guides/galleries' },
                      { label: 'Portal Themes', slug: 'guides/portal-themes' },
                      { label: 'Portal Layout Styles', slug: 'guides/portal-layout-styles' },
                      { label: 'Visual Layouts and Images', slug: 'guides/visual-layouts' },
                      { label: 'Cards, Tabs and Page Forms', slug: 'guides/page-forms' },
                      { label: 'Arranging a Whole Screen', slug: 'guides/arranging-screens' },
                      { label: 'Forms Players Fill In', slug: 'guides/fill-in-forms' },
                      { label: 'Times, Charts and Pictures', slug: 'guides/times-charts-pictures' },
                      { label: 'Layout Themes', slug: 'guides/layout-themes' },
                  ],
              },
              {
                  label: 'Write Softcode',
                  items: [
                      { label: 'Your first softcode command', slug: 'guides/your-first-softcode-command' },
                      { label: 'Using an AI coding assistant', slug: 'guides/using-an-ai-coding-assistant' },
                      { label: 'Softcode Packages', slug: 'guides/packages' },
                      { label: 'Versioning Packages', slug: 'guides/versioning' },
                      { label: 'Game Settings with +config', slug: 'guides/config' },
                      { label: 'Named Arguments', slug: 'guides/named-arguments' },
                      { label: 'Events', slug: 'guides/events' },
                      { label: 'Extension Points', slug: 'guides/extension-points' },
                      { label: 'Package Slots', slug: 'guides/package-slots' },
                      { label: 'Bridge Packages', slug: 'guides/bridge-packages' },
                      { label: 'Attribute Indexes', slug: 'guides/attribute-indexes' },
                      { label: 'Account Attributes and Attribute Keys', slug: 'guides/account-attributes' },
                      { label: 'Caching Slow Softcode', slug: 'guides/caching' },
                      { label: 'Calling Web Services', slug: 'guides/web-requests' },
                      { label: 'RhostMUSH Softcode', slug: 'guides/rhostmush-softcode' },
                      { label: 'TinyMUX Softcode', slug: 'guides/tinymux-softcode' },
                      { label: 'Softcode in Your Editor', slug: 'guides/editor-support' },
                      { label: 'Remote MCP and LSP Analysis', slug: 'guides/mcp' },
                  ],
              },
              {
                  label: 'Extend the Server',
                  items: [
                      { label: 'Writing Plugins', slug: 'guides/plugins' },
                      { label: 'Develop SharpMUSH', slug: 'guides/local-install' },
                  ],
              },
              {
                  label: 'Packages',
                  items: [
                      { label: 'Package Overview', slug: 'guides/package-library' },
                      {
                          label: 'Essentials',
                          collapsed: true,
                          items: [
                              { label: 'Game Help with +help', slug: 'guides/game-help' },
                              { label: 'Getting Started Checklist', slug: 'guides/onboarding' },
                              { label: 'Connect Screen and MOTD', slug: 'guides/game-messages' },
                              { label: 'The Line Editor', slug: 'guides/line-editor' },
                              { label: 'The Mail Composer', slug: 'guides/mail-composer' },
                          ],
                      },
                      {
                          label: 'Scenes',
                          collapsed: true,
                          items: [
                              { label: 'Scenes', slug: 'guides/scenes' },
                              { label: 'Scene Pose Types', slug: 'guides/scene-pose-types' },
                              { label: 'Scene Details', slug: 'guides/scene-details' },
                              { label: 'Scene Availability', slug: 'guides/scene-availability' },
                              { label: 'Scene Safety', slug: 'guides/scene-safety' },
                              { label: 'Scenes on a Phone', slug: 'guides/scenes-on-a-phone' },
                              { label: 'Highlights', slug: 'guides/highlights' },
                              { label: 'Pose Summaries', slug: 'guides/summary' },
                              { label: 'Duties', slug: 'guides/duties' },
                              { label: 'Time and Time Zones', slug: 'guides/time' },
                              { label: 'IC Dates and Timelines', slug: 'guides/timeline' },
                          ],
                      },
                      {
                          label: 'Characters',
                          collapsed: true,
                          items: [
                              { label: 'Character Applications', slug: 'guides/character-applications' },
                              { label: 'Finger Profiles', slug: 'guides/finger' },
                              { label: 'Descriptions and Outfits', slug: 'guides/multidescer' },
                              { label: 'Achievements', slug: 'guides/achievements' },
                              { label: 'Info Files and Journals', slug: 'guides/info' },
                              { label: 'Relationships', slug: 'guides/relationships' },
                              { label: 'Character Roster', slug: 'guides/roster' },
                              { label: 'Alts', slug: 'guides/alts' },
                          ],
                      },
                      {
                          label: 'Community',
                          collapsed: true,
                          items: [
                              { label: 'Who and Where', slug: 'guides/who-where' },
                              { label: 'Status', slug: 'guides/status' },
                              { label: 'Staff List', slug: 'guides/staff' },
                              { label: 'Census', slug: 'guides/census' },
                              { label: 'Watch List', slug: 'guides/watch' },
                              { label: 'Notifications', slug: 'guides/notifications' },
                              { label: 'Bulletin Boards', slug: 'guides/bboards' },
                              { label: 'Radio', slug: 'guides/radio' },
                              { label: 'Writing the Wiki', slug: 'guides/writing-the-wiki' },
                              { label: 'Reading the Wiki In-Game', slug: 'guides/wiki-reader' },
                              { label: 'Wiki Facts', slug: 'guides/wiki-facts' },
                              { label: 'Case files', slug: 'guides/casefiles' },
                              { label: 'Discord', slug: 'guides/discord' },
                          ],
                      },
                      {
                          label: 'Staff',
                          collapsed: true,
                          items: [
                              { label: 'Jobs', slug: 'guides/jobs' },
                              { label: 'Jobs That Run Themselves', slug: 'guides/jobs-automation' },
                              { label: 'Game Health', slug: 'guides/health' },
                          ],
                      },
                      {
                          label: 'MUD Clients',
                          collapsed: true,
                          items: [
                              { label: 'Supporting MUD Clients', slug: 'guides/mud-clients' },
                              { label: 'GMCP Packages', slug: 'guides/mud-kit' },
                              { label: "MudForge's Map", slug: 'guides/mudforge' },
                              { label: 'Sounds and GMCP Softcode', slug: 'guides/gmcp-softcode' },
                          ],
                      },
                  ],
              },
              {
                  label: 'Reference',
                  items: [
                    { label: 'Features', slug: 'reference/features'},
                    { label: 'Compatibility', slug: 'reference/compatibility'},
                    { label: 'Comparison', slug: 'reference/comparison'},
                    { label: 'Changelog', slug: 'reference/changelog'},
                    { label: 'Package Format', slug: 'reference/package-format'},
                    { label: 'Package Declarations', slug: 'reference/package-declarations'},
                    { label: 'Application, Plugin, UI and Theme Packages', slug: 'reference/package-kinds'},
                    { label: 'Portal Theme Parts', slug: 'reference/portal-theme-parts'},
                    {
                      label: 'Technical',
                      items: [
                        { label: 'Architecture', slug: 'technical/architecture' },
                        { label: 'Connections During Updates', slug: 'technical/connections' },
                        { label: 'How Plugins Load', slug: 'technical/plugin-system' },
                      ]
                    },
                    {
                      label: 'SharpMUSH Helpfiles',
                      collapsed: true,
                      items: [{ autogenerate: { directory: 'reference/sharpmush-help' } }],
                    },
                  ]
              },
          ],
      }),
	],

  adapter: netlify(),
});
