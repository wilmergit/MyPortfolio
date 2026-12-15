import './intro.scss';

export default function Intro() {
  return (
    <section className="intro" aria-labelledby="intro-title">
      <div className="intro-identity">
        <h1 id="intro-title" translate="no">Wilmer Zeas</h1>
        <p className="intro-role">Desarrollador Web Full Stack</p>
        <p className="intro-location">Gran Canaria, España</p>
      </div>
      <p className="intro-motto">Del primer boceto a la última línea de código.</p>
    </section>
  );
}
