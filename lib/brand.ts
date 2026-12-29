import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { Marked } from 'marked';
import components from '../content/brand/components.json';
import files from '../content/brand/files.json';
import tokens from '../content/brand/tokens.json';

/*
 * The brand guide. The chapters are the Markdown files of content/brand, in name order; the page
 * (app/brand) and the single .md download (app/brand/guide.md) are both built from them.
 */

const DIR = join(process.cwd(), 'content/brand');

export const COMPONENTS = components;
export const FILES = files;

type Themed = string | { light: string; dark: string };
const themed = (value: Themed, theme: 'light' | 'dark') => (typeof value === 'string' ? value : value[theme]);

const COLOR_VALUES = new Map(tokens.color.tokens.map((token) => [token.name, token.value as Themed]));

/** Follows `{other-token}` references down to a CSS colour. */
function resolve(value: string, theme: 'light' | 'dark'): string {
  const ref = /^\{(.+)\}$/.exec(value);
  return ref ? resolve(themed(COLOR_VALUES.get(ref[1]), theme), theme) : value;
}

export const COLORS = tokens.color.tokens.map(({ name, value, usage }) => ({
  name,
  usage,
  day: resolve(themed(value, 'light'), 'light'),
  night: resolve(themed(value, 'dark'), 'dark'),
}));

type TypeStyle = { name: string; fontSize: string; lineHeight: string | number; fontWeight: number; usage: string; letterSpacing?: string; sample?: string };

export const TYPE = tokens.type.groups.map((group) => ({
  name: group.name,
  family: group.family,
  font: (tokens.type.families as Record<string, string>)[group.family].split(',')[0].replace(/"/g, ''),
  styles: group.styles as TypeStyle[],
}));

export const MEASURES = [tokens.spacing, tokens.radius, tokens.shadow, tokens.titleShadow, tokens.tilt].flatMap((family) =>
  (family.tokens as { name: string; value: Themed; usage: string }[]).map(({ name, value, usage }) => ({ name, usage, value: themed(value, 'light') })),
);

export type Chapter = { id: string; title: string; body: string };

/** Each file is one chapter; its `# 1. Title` line gives the title, its file name the anchor. */
export function chapters(): Chapter[] {
  return readdirSync(DIR)
    .filter((file) => file.endsWith('.md'))
    .sort()
    .map((file) => {
      const text = readFileSync(join(DIR, file), 'utf8').trim();
      const title = /^# (.+)\n/.exec(text);
      return {
        id: file.replace(/^\d+-|\.md$/g, ''),
        title: title ? title[1] : 'Overview',
        body: title ? text.slice(title[0].length).trim() : text,
      };
    });
}

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const marked = new Marked({
  renderer: {
    // the page owns h1 and h2
    heading({ tokens: inline, depth }) {
      return `<h${depth + 1}>${this.parser.parseInline(inline)}</h${depth + 1}>`;
    },
    // a colour's name carries its swatch
    codespan({ text }) {
      const swatch = COLOR_VALUES.has(text) ? `<i style="background:${resolve(`{${text}}`, 'light')}"></i>` : '';
      return `<code>${swatch}${escape(text)}</code>`;
    },
  },
});

export const toHtml = (markdown: string) =>
  (marked.parse(markdown, { async: false }) as string)
    .replace(/<table>/g, '<div class="brand-table" tabindex="0"><table>')
    .replace(/<\/table>/g, '</table></div>');

const row = (cells: (string | number)[]) => `| ${cells.join(' | ')} |`;
const table = (head: string[], rows: (string | number)[][]) => [row(head), row(head.map(() => '---')), ...rows.map(row)].join('\n');

/** The whole guide as one Markdown document: chapters, every value, every component, every file. */
export function guideMarkdown(origin: string): string {
  return (
    [
      '# PyCon Cameroon 2027: brand guide',
      ...chapters().map(({ title, body }) => `# ${title}\n\n${body}`),
      `# Colour values\n\n${table(
        ['Name', 'Day', 'Night', 'Use'],
        COLORS.map((c) => [`\`${c.name}\``, `\`${c.day}\``, `\`${c.night}\``, c.usage]),
      )}`,
      `# Type styles\n\n${table(
        ['Name', 'Font', 'Size', 'Line height', 'Weight', 'Tracking', 'Use'],
        TYPE.flatMap((group) =>
          group.styles.map((s) => [`\`${s.name}\``, group.font, s.fontSize, s.lineHeight, s.fontWeight, s.letterSpacing ?? '0', s.usage]),
        ),
      )}`,
      `# Space, corners, shadows and tilts\n\n${table(
        ['Name', 'Value', 'Use'],
        MEASURES.map((m) => [`\`${m.name}\``, `\`${m.value}\``, m.usage]),
      )}`,
      `# Components and starting layouts\n\n${COMPONENTS.map((c) => `## ${c.name}\n\n${c.note}`).join('\n\n')}`,
      `# Files\n\n${FILES.map((g) => `## ${g.name}\n\n${g.note}\n\n${g.files.map((f) => `- [${f.name}](${origin}${f.href})`).join('\n')}`).join('\n\n')}`,
    ].join('\n\n') + '\n'
  );
}
