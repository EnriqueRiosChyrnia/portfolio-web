// Componente aislado para revisar contenido, sin dependencias del home.
class PerfilProfesional extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = 'true';
    this.innerHTML = `
      <section aria-labelledby="perfil-titulo" class="profile">
        <header class="section-heading">
          <span class="section-number" aria-hidden="true">DOC. 01</span>
          <h1 id="perfil-titulo">Quién soy y cómo trabajo</h1>
        </header>
        <div class="sheet">
          <div class="introduction">
            <p class="lede">Buenas, tengo 25 años y me apasiona la tecnología. Me gusta especialmente el backend y el entorno cloud. También participo en el diseño de soluciones y el relevamiento de requisitos.</p>
            <p class="teamwork">Cuando trabajo en equipo, redacto contratos OpenAPI y especificaciones para repartir las tareas. Soy más eficiente cuando me encargo de módulos completos, aunque me adapto a cómo se organiza el equipo.</p>
          </div>
          <div class="cards">
            <article class="card">
              <h2>Mi trabajo en Chambito</h2>
              <p>Trabajo en backend y arquitectura de soluciones en AWS.</p>
              <a href="http://localhost:5180/mesa#experiencia">Ver mi experiencia <span aria-hidden="true">→</span></a>
            </article>
            <article class="card">
              <h2>Lo que estoy aprendiendo</h2>
              <p>Estoy preparando certificaciones de AWS para respaldar lo que vengo aprendiendo en el trabajo.</p>
            </article>
            <article class="card">
              <h2>Mi tesis: EmuRV</h2>
              <p>Estoy terminando Ingeniería Informática. Mi tesis es EmuRV, un emulador educativo de RISC-V.</p>
              <a href="/emurv.html">Ver el proyecto <span aria-hidden="true">→</span></a>
            </article>
          </div>
        </div>
      </section>`;
  }
}
customElements.define('perfil-profesional', PerfilProfesional);
