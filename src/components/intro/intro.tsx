import { siteCopy } from '../../utils/i18n';
import type { Locale } from '../../utils/i18n';
import './intro.scss';

export default function Intro({ locale = 'es' }: { locale?: Locale }) {
  const t = siteCopy[locale];

  return (
    <div className="intro">
      <p className="intro-location">{t.introLocation}</p>
      <p className="intro-motto">{t.introMotto}</p>
    </div>
  );
}
