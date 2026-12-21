import { siteCopy } from '../../utils/i18n';
import type { Locale } from '../../utils/i18n';
import './intro.scss';

export default function Intro({ locale = 'es' }: { locale?: Locale }) {
  const t = siteCopy[locale];

  return (
    <section className="intro" aria-labelledby="intro-title">
      <div className="intro-identity">
        <h1 id="intro-title">{t.introRole}</h1>
        <p className="intro-location">{t.introLocation}</p>
      </div>
      <p className="intro-motto">{t.introMotto}</p>
    </section>
  );
}
