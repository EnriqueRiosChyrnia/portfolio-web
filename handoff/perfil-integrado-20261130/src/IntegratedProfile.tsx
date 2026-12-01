import { ProfileLetter } from './ProfileLetter';

/** Cabecera nueva; el componente aprobado se monta sin cambiar sus props visuales. */
export function IntegratedProfile() {
  return (
    <section className="v6-sec integrated-section" aria-labelledby="integrated-name">
      <div className="v6-sheet pa-a integrated-sheet">
        <header className="integrated-heading">
          <div className="integrated-identity">
            <h1 id="integrated-name">Enrique Chyrnia</h1>
            <p>Desarrollador Full Stack</p>
          </div>
          <div className="integrated-direction">
            <p>Con preferencia por el backend y los servicios cloud, especialmente AWS.</p>
            <nav aria-label="Explorar mi trabajo">
              <a href="http://localhost:5180/mesa#proyectos">Ver proyectos <span aria-hidden="true">→</span></a>
              <a href="http://localhost:5180/mesa#contacto">Contactar <span aria-hidden="true">→</span></a>
            </nav>
          </div>
        </header>
        <h2 className="sr-only">Quién soy y cómo trabajo</h2>
        <ProfileLetter experienceHref="http://localhost:5180/mesa#experiencia" />
      </div>
    </section>
  );
}
