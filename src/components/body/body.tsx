import Experience from '../experience/experience';
import ProjectDeck from '../projects/ProjectDeck';
import { projects } from '../../data/projects';
import './body.scss';

const cvUrl = `${import.meta.env.BASE_URL}CV_Wilmer_Zeas_Rodriguez.pdf`;

/* 5x7 vector dot-matrix glyph map for Option B 'CONECTEMOS?' LED heading */
const NDOT_CONECTEMOS: readonly (readonly string[])[] = [
  ['01111', '10000', '10000', '10000', '10000', '10000', '01111'], // C
  ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], // O
  ['10001', '11001', '10101', '10011', '10001', '10001', '10001'], // N
  ['11111', '10000', '10000', '11110', '10000', '10000', '11111'], // E
  ['01111', '10000', '10000', '10000', '10000', '10000', '01111'], // C
  ['11111', '00100', '00100', '00100', '00100', '00100', '00100'], // T
  ['11111', '10000', '10000', '11110', '10000', '10000', '11111'], // E
  ['10001', '11011', '10101', '10101', '10001', '10001', '10001'], // M
  ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], // O
  ['01111', '10000', '10000', '01110', '00001', '00001', '11110'], // S
  ['01110', '10001', '00001', '00110', '00100', '00000', '00100'], // ?
];

const NDOT_DOTS: { cx: number; cy: number }[] = [];
{
  const cell = 3;
  let cursorX = 0;
  for (const glyph of NDOT_CONECTEMOS) {
    const cols = glyph[0].length;
    for (let row = 0; row < glyph.length; row++) {
      for (let col = 0; col < cols; col++) {
        if (glyph[row][col] === '1') {
          NDOT_DOTS.push({ cx: (cursorX + col) * cell + cell / 2, cy: row * cell + cell / 2 });
        }
      }
    }
    cursorX += cols + 1;
  }
}
const NDOT_VIEWBOX_W = (NDOT_CONECTEMOS.length * 6 - 1) * 3;
const NDOT_VIEWBOX_H = 7 * 3;

function ConectemosNdot() {
  return (
    <svg
      className="conectemos-ndot"
      viewBox={`0 0 ${NDOT_VIEWBOX_W} ${NDOT_VIEWBOX_H}`}
      aria-hidden="true"
    >
      {NDOT_DOTS.map((dot, index) => (
        <circle key={index} cx={dot.cx} cy={dot.cy} r="1.18" fill="currentColor" />
      ))}
    </svg>
  );
}

function InlineArrow() {
  return (
    <svg className="link-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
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

export default function Body() {
  return (
    <section className="mosaic" aria-label="Proyectos, experiencia y presentación">
      <ProjectDeck projects={projects} />
      <Experience />
      <section className="about-card tile">
        <h2>Sobre mí.</h2>
        <p>Soy Wilmer, desarrollador web de Gran Canaria. Me interesa conectar el diseño de una interfaz con lo que ocurre detrás.</p>
        <a className="text-link has-arrow" href="https://github.com/wilmergit"><span>Mi código en <span translate="no">GitHub</span></span><InlineArrow /></a>
      </section>
      <section className="contact-card tile" aria-labelledby="contact-heading">
        <div className="contact-top">
          <div className="contact-meta" aria-hidden="true">
            <span className="contact-status">
              <span className="contact-led" />
              <span>MOD-04 // CONTACTO</span>
            </span>
            <span className="contact-torx" />
          </div>
          <h2 id="contact-heading" className="contact-ndot-heading" aria-label="¿Conectemos?">
            <ConectemosNdot />
          </h2>
        </div>
        <div className="contact-actions">
          <a className="cv-button" href={cvUrl} download="CV_Wilmer_Zeas_Rodriguez.pdf">
            <span>DESCARGAR <span translate="no">CV</span></span>
            <DownloadIcon />
          </a>
          <a className="text-link has-arrow contact-linkedin" href="https://www.linkedin.com/in/wilmer-zeas-rodriguez-084434252/">
            <span translate="no">LINKEDIN</span>
            <InlineArrow />
          </a>
        </div>
      </section>
    </section>
  );
}
