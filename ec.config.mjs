import { defineEcConfig } from '@astrojs/starlight/expressive-code';
import { sharpBracketColours } from './src/syntax/sharp-brackets.js';
import { loadSharpLanguage } from './src/syntax/sharp-language.js';

export default defineEcConfig({
  shiki: {
    langs: [loadSharpLanguage],
    transformers: [sharpBracketColours()],
  },
});
