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
            <p class="lede">Buenas, tengo 25 años y me apasiona la tecnología. Me gusta especialmente el backend y el entorno cloud. También suelo involucrarme en el diseño de soluciones y en el relevamiento de requisitos.</p>
            <p class="teamwork">Cuando trabajo en equipo, redacto contratos OpenAPI y especificaciones para organizar y repartir las tareas entre mis compañeros. Soy más eficiente cuando me encargo de módulos completos, aunque soy flexible y me adapto a la forma de trabajar del equipo.</p>
          </div>
          <div class="cards">
            <article class="card">
              <h2>Mi trabajo en Chambito</h2>
              <p>Desarrollo backend y diseño soluciones en AWS. Implementé módulos completos, integraciones de pagos y facturación automática.</p>
            </article>
            <article class="card">
              <h2>Lo que estoy aprendiendo</h2>
              <p>Estoy preparando certificaciones de AWS para profundizar y acreditar los conocimientos que aplico en el trabajo.</p>
            </article>
            <article class="card">
              <h2>Mi tesis: EmuRV</h2>
              <p>Estoy terminando Ingeniería Informática y desarrollando EmuRV como proyecto de tesis.</p>
              <a href="/emurv.html">Ver el proyecto <span aria-hidden="true">→</span></a>
            </article>
          </div>
        </div>
      </section>`;
  }
}
customElements.define('perfil-profesional', PerfilProfesional);
