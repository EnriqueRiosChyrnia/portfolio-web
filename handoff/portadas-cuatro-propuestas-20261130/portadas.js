const home = 'http://localhost:5180/mesa';
const link = (destination, text, className = '') => `<a class="${className}" href="${home}#${destination}" target="_blank" rel="noopener">${text}<span aria-hidden="true">↗</span></a>`;
const variants = {
  a: `<article class="cover cover-a" aria-label="Portada A: nombre primero">
    <div class="cover-top"><span>Portafolio</span></div>
    <h2 class="name-display">Enrique<br>Chyrnia</h2>
    <div class="a-bottom"><p class="role-copy">Desarrollador Full Stack con preferencia por el backend y los servicios cloud, especialmente AWS.</p>
    <div class="actions">${link('proyectos', 'Ver proyectos', 'action-primary')}${link('contacto', 'Contactar', 'action-text')}</div></div>
  </article>`,
  b: `<article class="cover cover-b" aria-label="Portada B: perfil primero">
    <div class="cover-top"><span>Enrique Chyrnia</span><span>Portafolio</span></div>
    <h2 class="role-display">Desarrollador<br><em>Full Stack.</em></h2>
    <p class="focus-copy">Con preferencia por el backend y los servicios cloud, especialmente AWS.</p>
    <div class="b-bottom"><div class="actions">${link('experiencia', 'Ver mi experiencia', 'action-primary')}${link('proyectos', 'Explorar proyectos', 'action-text')}</div>${link('contacto', 'Contactar', 'action-text')}</div>
  </article>`,
  c: `<article class="cover cover-c" aria-label="Portada C: índice de navegación">
    <div class="cover-top"><span>Portafolio</span><span>Índice</span></div>
    <div class="index-layout"><div class="index-intro"><h2 class="name-serif">Enrique<br>Chyrnia</h2><p>Desarrollador Full Stack.<br>Backend y servicios cloud, especialmente AWS.</p></div>
    <nav class="index-links" aria-label="Explorar el trabajo de Enrique">
      ${link('experiencia', '<span class="index-number" aria-hidden="true">01</span><span>Experiencia laboral</span>')}
      ${link('proyectos', '<span class="index-number" aria-hidden="true">02</span><span>Proyectos propios</span>')}
      ${link('contacto', '<span class="index-number" aria-hidden="true">03</span><span>Contacto</span>')}
    </nav></div>
  </article>`,
  d: `<article class="cover cover-d" aria-label="Portada D: acceso al trabajo">
    <div class="d-heading"><h2>Enrique Chyrnia</h2><p>Desarrollador Full Stack</p></div>
    <p class="d-focus">Mi preferencia está en el backend y los servicios cloud, especialmente AWS.</p>
    <div class="work-entries">
      <a href="${home}#experiencia" target="_blank" rel="noopener"><span class="entry-title">Experiencia laboral</span><span class="entry-detail">Mi trabajo en Chambito</span><span class="entry-arrow" aria-hidden="true">↗</span></a>
      <a href="${home}#proyectos" target="_blank" rel="noopener"><span class="entry-title">Proyectos propios</span><span class="entry-detail">Ryguasu · Fil-Grama · EmuRV</span><span class="entry-arrow" aria-hidden="true">↗</span></a>
    </div>
    <div class="d-footer">${link('contacto', 'Contactar', 'action-text')}</div>
  </article>`,
};
class PortadaPropuesta extends HTMLElement {
  connectedCallback() {
    const variant = this.getAttribute('variante');
    if (variants[variant]) this.innerHTML = variants[variant];
  }
}
customElements.define('portada-propuesta', PortadaPropuesta);

const choices = [...document.querySelectorAll('[data-choice]')];
const options = [...document.querySelectorAll('.option')];
const compare = document.getElementById('compare');
const context = document.getElementById('context');
const status = document.getElementById('status');
let selected = 'a';
let showAll = false;
function render() {
  for (const option of options) option.hidden = !showAll && option.id !== `option-${selected}`;
  for (const button of choices) button.setAttribute('aria-pressed', String(button.dataset.choice === selected && !showAll));
  compare.setAttribute('aria-pressed', String(showAll));
  compare.textContent = showAll ? 'Volver a una propuesta' : 'Ver las cuatro';
  document.getElementById('profile-context').hidden = !context.checked;
  status.textContent = showAll ? 'Mostrando las cuatro propuestas. El segundo bloque se muestra una sola vez al final.' : `Mostrando ${document.querySelector(`#label-${selected}`).textContent}.`;
}
for (const button of choices) button.addEventListener('click', () => { selected = button.dataset.choice; showAll = false; render(); });
compare.addEventListener('click', () => { showAll = !showAll; render(); });
context.addEventListener('change', render);
render();
