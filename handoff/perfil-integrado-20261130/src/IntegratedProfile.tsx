import { ProfileLetter } from './ProfileLetter';

/** Cabecera nueva; el componente aprobado se monta sin cambiar sus props visuales. */
export function IntegratedProfile() {
  return (
    <section className="v6-sec integrated-section" aria-labelledby="integrated-name">
      <div className="v6-sheet pa-a integrated-sheet">
        <header className="integrated-heading">
          <h1 id="integrated-name">Enrique Emmanuel Rios Chyrnia</h1>
          <p className="integrated-role">Desarrollador Full Stack <span className="role-separator" aria-hidden="true">·</span> <span>Arquitectura de soluciones en AWS</span></p>
        </header>
        <h2 className="sr-only">Quién soy y cómo trabajo</h2>
        <ProfileLetter experienceHref="http://localhost:5180/mesa#experiencia" />
      </div>
    </section>
  );
}
