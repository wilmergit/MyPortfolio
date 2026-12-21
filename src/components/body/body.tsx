import SocialLink from '../common/SocialLink';
import Experience from '../experience/experience';
import ProjectDeck from '../projects/ProjectDeck';
import { projects } from '../../data/projects';
import { siteCopy } from '../../utils/i18n';
import type { Locale } from '../../utils/i18n';
import { magneticProps } from '../../utils/magnetic';
import './body.scss';

const cvUrl = `${import.meta.env.BASE_URL}CV_Wilmer_Zeas_Rodriguez.pdf`;

/* 5x7 vector dot-matrix glyph map for Option B LED heading (ES: CONECTEMOS?, EN: CONNECT?) */
const NDOT_GLYPHS: Record<string, readonly string[]> = {
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  '?': ['01110', '10001', '00001', '00110', '00100', '00000', '00100'],
};

const NDOT_R = 1.18;

function buildNdotVector(word: string) {
  const cell = 3;
  const segments: string[] = [];
  let cursorX = 0;
  for (const char of word) {
    const glyph = NDOT_GLYPHS[char];
    if (!glyph) continue;
    const cols = glyph[0].length;
    for (let row = 0; row < glyph.length; row++) {
      for (let col = 0; col < cols; col++) {
        if (glyph[row][col] === '1') {
          const cx = (cursorX + col) * cell + cell / 2;
          const cy = row * cell + cell / 2;
          segments.push(
            `M${(cx - NDOT_R).toFixed(2)},${cy.toFixed(2)}a${NDOT_R},${NDOT_R} 0 1,0 ${(NDOT_R * 2).toFixed(2)},0a${NDOT_R},${NDOT_R} 0 1,0 -${(NDOT_R * 2).toFixed(2)},0`,
          );
        }
      }
    }
    cursorX += cols + 1;
  }
  return {
    path: segments.join(''),
    width: (word.length * 6 - 1) * cell,
    height: 7 * cell,
  };
}

const NDOT_WORD: Record<Locale, ReturnType<typeof buildNdotVector>> = {
  es: buildNdotVector('CONECTEMOS?'),
  en: buildNdotVector('CONNECT?'),
};

function ConectemosNdot({ locale }: { locale: Locale }) {
  const vector = NDOT_WORD[locale];
  return (
    <svg
      className="conectemos-ndot"
      viewBox={`0 0 ${vector.width} ${vector.height}`}
      aria-hidden="true"
    >
      <path d={vector.path} fill="currentColor" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg className="download-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 2.5v8M4.75 7.5 8 10.75 11.25 7.5M3 13.25h10" />
    </svg>
  );
}

export default function Body({ locale = 'es' }: { locale?: Locale }) {
  const t = siteCopy[locale];

  return (
    <section className="mosaic" aria-label={t.mosaicAria}>
      <ProjectDeck projects={projects} locale={locale} />
      <Experience locale={locale} />
      <section className="about-card tile">
        <h2>{t.aboutHeading}</h2>
        <p>{t.aboutBody}</p>
        <SocialLink className="text-link" href="https://github.com/wilmergit">
          {t.aboutGithubPrefix} <span translate="no">GitHub</span>
        </SocialLink>
      </section>
      <section className="contact-card tile" aria-labelledby="contact-heading">
        <div className="contact-top">
          <div className="contact-meta" aria-hidden="true">
            <span className="contact-status">
              <span className="contact-led" />
              <span>{t.contactMeta}</span>
            </span>
            <span className="contact-torx" />
          </div>
          <h2 id="contact-heading" className="contact-ndot-heading" aria-label={t.contactHeadingAria}>
            <ConectemosNdot locale={locale} />
          </h2>
        </div>
        <div className="contact-actions">
          <a
            className="cv-button magnetic"
            href={cvUrl}
            download="CV_Wilmer_Zeas_Rodriguez.pdf"
            {...magneticProps<HTMLAnchorElement>(0.24, 5)}
          >
            <span>{t.downloadCv} <span translate="no">CV</span></span>
            <DownloadIcon />
          </a>
          <SocialLink
            className="text-link contact-linkedin"
            href="https://www.linkedin.com/in/wilmer-zeas-rodriguez-084434252/"
          >
            <span translate="no">LINKEDIN</span>
          </SocialLink>
        </div>
      </section>
    </section>
  );
}
