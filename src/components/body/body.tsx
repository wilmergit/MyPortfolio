import Experience from '../experience/experience';
import ProjectCard from '../projects/ProjectCard';
import { projects } from '../../data/projects';
import './body.scss';

function InlineArrow() {
  return (
    <svg className="link-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
    </svg>
  );
}

export default function Body() {
  return (
    <section className="mosaic" aria-label="Proyectos, experiencia y presentación">
      {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      <Experience />
      <section className="about-card tile">
        <h2>Sobre mí.</h2>
        <p>Soy Wilmer, desarrollador web de Gran Canaria. Me interesa conectar el diseño de una interfaz con lo que ocurre detrás.</p>
        <a className="text-link has-arrow" href="https://github.com/wilmergit"><span>Mi código en <span translate="no">GitHub</span></span><InlineArrow /></a>
      </section>
      <section className="contact-card tile">
        <h2>¿Construimos algo juntos?</h2>
        <a className="text-link has-arrow" href="https://www.linkedin.com/in/wilmer-zeas-rodriguez-084434252/"><span>Hablemos en <span translate="no">LinkedIn</span></span><InlineArrow /></a>
      </section>
    </section>
  );
}
