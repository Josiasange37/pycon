import type { Metadata } from 'next';
import { PageIntro, PageScope } from '../../components/ui';
import { T } from '../../components/T';
import { chapters, COLORS, COMPONENTS, FILES, MEASURES, toHtml, TYPE } from '../../lib/brand';
import { CopyValue, Preview } from './client';
import '../pages.css';
import './brand.css';

export const metadata: Metadata = {
  title: 'Brand guide',
  robots: { index: false, follow: false },
};

/** Which component groups illustrate which chapter. */
const GROUPS: Record<string, string[]> = {
  'visual-identity': ['Brand marks'],
  'digital-product': ['Building blocks', 'Digital product'],
  applications: ['Starter layouts'],
};

const FONT_VARS: Record<string, string> = {
  inter: '--font-inter',
  sans: '--font-sans',
  tag: '--font-tag',
  serif: '--font-serif',
  mono: '--font-mono',
  edition: '--font-display',
};

const isImage = (file: string) => !file.endsWith('.pdf');
const onDark = (file: string) => /cream|white|paper\.svg/.test(file);

function Prose({ text }: { text: string }) {
  return <div className="brand-prose" dangerouslySetInnerHTML={{ __html: toHtml(text) }} />;
}

function Colours() {
  return (
    <div className="brand-block">
      <h3>Colour values</h3>
      <p className="brand-hint">Day on the left, Night on the right. Press a value to copy it.</p>
      <ul className="brand-colours">
        {COLORS.map((color) => (
          <li key={color.name}>
            <div className="brand-chip" aria-hidden="true">
              <span style={{ background: color.day }} />
              <span style={{ background: color.night }} />
            </div>
            <strong>{color.name}</strong>
            <div className="brand-values">
              <CopyValue value={color.day} />
              {color.night !== color.day && <CopyValue value={color.night} />}
            </div>
            <p>{color.usage}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Typography() {
  return (
    <div className="brand-block">
      <h3>Type styles</h3>
      {TYPE.map((group) => (
        <div key={group.name} className="brand-type">
          <h4>
            {group.name} <span>{group.font}</span>
          </h4>
          {group.styles.map((style) => (
            <div key={style.name} className="brand-type__row">
              <p
                className="brand-type__sample"
                style={{
                  fontFamily: `var(${FONT_VARS[group.family]})`,
                  fontSize: `min(${style.fontSize}, 12vw)`,
                  lineHeight: Math.max(1, Number(style.lineHeight) || 1.2),
                  fontWeight: style.fontWeight,
                  letterSpacing: style.letterSpacing,
                  fontStyle: group.family === 'serif' ? 'italic' : undefined,
                }}
              >
                {style.sample ?? 'Came for the code'}
              </p>
              <p className="brand-type__meta">
                <strong>{style.name}</strong> {style.fontSize} / {style.lineHeight} · {style.fontWeight}
                {style.letterSpacing && ` · ${style.letterSpacing}`}
              </p>
              <p className="brand-hint">{style.usage}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Measures() {
  return (
    <div className="brand-block brand-prose">
      <h3>Space, corners, shadows and tilts</h3>
      <div className="brand-table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Value</th>
              <th>Use</th>
            </tr>
          </thead>
          <tbody>
            {MEASURES.map((measure) => (
              <tr key={measure.name}>
                <td>
                  <code>{measure.name}</code>
                </td>
                <td>{measure.value}</td>
                <td>{measure.usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Components({ group }: { group: string }) {
  return (
    <div className="brand-block">
      <h3>{group}</h3>
      {COMPONENTS.filter((component) => component.group === group).map((component) => (
        <article key={component.name} className="brand-component">
          <h4>{component.name}</h4>
          <Preview name={component.name} label={component.name} height={component.height} />
          <Prose text={component.note} />
        </article>
      ))}
    </div>
  );
}

function Downloads() {
  return (
    <>
      {FILES.map((group) => (
        <div key={group.name} className="brand-block">
          <h3>{group.name}</h3>
          <Prose text={group.note} />
          <ul className={`brand-files${group.name === 'Icons' ? ' brand-files--small' : ''}`}>
            {group.files.map((file) => (
              <li key={file.href}>
                <a href={file.href} download={file.name}>
                  <span className={`brand-files__frame${onDark(file.name) ? ' is-dark' : ''}`}>
                    {/* the original file, not an optimised copy: this is what gets downloaded */}
                    {isImage(file.name) ? <img src={file.href} alt="" loading="lazy" decoding="async" /> : <span className="brand-files__pdf">PDF</span>}
                  </span>
                  <span className="brand-files__name">{file.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

export default function BrandPage() {
  const list = chapters();
  return (
    <>
      <PageScope name="inner brand">
        <PageIntro
          label={<T en="Brand guide" fr="Guide de marque" />}
          title={{ en: 'Woven\nin Douala.', fr: 'Tissé\nà Douala.' }}
          lede={
            <>
              <p>
                <T
                  en="The logo, colours, type, words and files of PyCon Cameroon 2027, for everyone who designs for it."
                  fr="Le logo, les couleurs, les polices, les mots et les fichiers de PyCon Cameroon 2027, pour tous ceux qui créent pour l’événement. Le guide est en anglais."
                />
              </p>
              <p className="brand-actions">
                <a className="btn btn--taxi" href="/brand/guide.md" download="pycon-cameroon-2027-brand-guide.md">
                  <T en="Download the guide (.md)" fr="Télécharger le guide (.md)" />
                </a>
                <a className="brand-actions__files" href="#guidelines-and-files">
                  <T en="Logos and files" fr="Logos et fichiers" />
                </a>
              </p>
            </>
          }
        />
      </PageScope>
      <PageScope name="brand">
        <div className="wrap brand-layout">
          <nav className="brand-nav" aria-label="Brand guide">
            <ol>
              {list.map((chapter) => (
                <li key={chapter.id}>
                  <a href={`#${chapter.id}`}>{chapter.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="brand-main" lang="en">
            {list.map((chapter) => (
              <section key={chapter.id} id={chapter.id} className="brand-chapter" aria-labelledby={`${chapter.id}-title`}>
                <h2 id={`${chapter.id}-title`}>{chapter.title}</h2>
                <Prose text={chapter.body} />
                {chapter.id === 'visual-identity' && (
                  <>
                    <Colours />
                    <Typography />
                  </>
                )}
                {chapter.id === 'digital-product' && <Measures />}
                {GROUPS[chapter.id]?.map((group) => (
                  <Components key={group} group={group} />
                ))}
                {chapter.id === 'guidelines-and-files' && <Downloads />}
              </section>
            ))}
          </div>
        </div>
      </PageScope>
    </>
  );
}
