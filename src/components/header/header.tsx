import './header.scss';

function Wordmark() {
  return (
    <svg className="wordmark-mark" viewBox="0 0 76 38" fill="none" aria-hidden="true">
      <path d="M2 7H7.2L11 24.4L15 12H19.4L23.4 24.4L27.2 7H32.4L26.1 31H21.2L17.2 18.6L13.2 31H8.3L2 7Z" fill="currentColor" />
      <path className="wordmark-slash" d="M42.8 2H47.6L37.2 36H32.4L42.8 2Z" />
      <path d="M51 7H72V11.8L58.4 26.2H72V31H50.2V26.2L63.8 11.8H51V7Z" fill="currentColor" />
    </svg>
  );
}

export default function Header({ isHome = false }: { isHome?: boolean }) {
  return (
    <header className="hdr">
      <a className="wordmark" href="#/" aria-label="Wilmer Zeas, inicio" translate="no">
        <Wordmark />
      </a>
      <span className="header-pill">
        <span className="header-led" aria-hidden="true" />
        <span className="header-note">Portfolio / Desarrollo web</span>
      </span>
      <nav aria-label="Navegación principal">
        <a href="#/" aria-current={isHome ? 'page' : undefined}>Proyectos</a>
        <a href="https://www.linkedin.com/in/wilmer-zeas-rodriguez-084434252/">Hablemos</a>
      </nav>
    </header>
  );
}
