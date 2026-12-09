window.prodigiosTeachersContent = () => {
  const support = [
    ['person', 'Objetivos del alumno', 'Tu experiencia, tus gustos y lo que quieres aprender orientan el trabajo en clase.'],
    ['note', 'Técnica y repertorio', 'Ponemos en práctica lo aprendido con el instrumento o la voz y tu repertorio.'],
    ['clock', 'Seguimiento individual', 'Atención cercana para resolver dudas, practicar y avanzar a tu ritmo.']
  ];

  return `
  <section class="teachers-hero" aria-labelledby="teachers-title">
    <div class="home-container teachers-hero-layout">
      <div class="teachers-hero-copy">
        <p class="home-eyebrow">PROFESORES · PRODIGIOS</p>
        <h1 id="teachers-title">Profesores de <em>música</em></h1>
        <p>Conoce a quienes te acompañan a descubrir tu instrumento y tu voz. Clases presenciales en Tacna, con técnica, práctica y un trato cercano.</p>
        <div class="teachers-hero-actions">
          <a class="home-button home-button-gold" href="#equipo">Conoce al equipo <span class="home-button-arrow" aria-hidden="true">↓</span></a>
          <a class="teachers-text-link" href="cursos.html">Explora los cursos <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <figure class="teachers-photo faculty-hero-photo"><img src="assets/community.png" alt="Práctica musical en grupo" fetchpriority="high"></figure>
    </div>
  </section>

  <section class="teachers-team" id="equipo" aria-labelledby="teachers-team-title">
    <div class="home-container">
      <div class="teachers-team-heading teachers-reveal">
        <div><p class="home-eyebrow">NUESTRO EQUIPO</p><h2 id="teachers-team-title">Equipo docente</h2></div>
        <p>Formación y trayectoria de los profesores de la academia.</p>
      </div>
      <div class="teachers-profile-grid teachers-reveal">
         ${academyFaculty.map(person => `<article class="teachers-profile faculty-profile" id="${person.id}">
          <div class="faculty-frame">${facultyPortrait(person)}</div>
          <div class="teachers-profile-info">
            <p class="faculty-area">${person.area}</p>
            <h3>${person.name}</h3>
            <p>${person.bio}</p>
            ${person.experience ? `<details class="faculty-experience">
              <summary>Experiencia docente</summary>
              <ul>${person.experience.map(item => `<li>${item}</li>`).join('')}</ul>
            </details>` : ''}
            ${person.course ? `<a class="teachers-profile-action" href="cursos.html#${person.course}">Ver curso de ${person.area.toLowerCase()} <span aria-hidden="true">→</span></a>` : ''}
          </div>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <section class="teachers-support" aria-labelledby="teachers-support-title">
    <div class="home-container teachers-support-layout">
      <div class="teachers-support-copy teachers-reveal">
        <p class="home-eyebrow">ENSEÑANZA</p>
        <h2 id="teachers-support-title">Seguimiento del aprendizaje</h2>
        <p>Aprender lleva práctica y tiempo. En Prodigios trabajamos contigo para que entiendas lo que tocas, disfrutes del proceso y avances con confianza.</p>
        <ul class="teachers-support-list">
          ${support.map(([icon, title, description]) => `<li><span class="teachers-support-icon">${contactIcon(icon, 28)}</span><div><h3>${title}</h3><p>${description}</p></div></li>`).join('')}
        </ul>
        <a class="home-button home-button-gold" href="contacto.html#formulario">Consulta tu próxima clase <span class="home-button-arrow" aria-hidden="true">→</span></a>
      </div>
      <figure class="teachers-support-photo teachers-reveal"><img src="assets/community.png" width="1942" height="809" alt="Imagen ilustrativa de un profesor y dos alumnos compartiendo una práctica de guitarra" loading="lazy" decoding="async"></figure>
    </div>
  </section>`;
};

document.addEventListener('DOMContentLoaded', () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.animate(
        [{opacity: 0, transform: 'translateY(12px)'}, {opacity: 1, transform: 'translateY(0)'}],
        {duration: 300, easing: 'ease-out'}
      );
      observer.unobserve(entry.target);
    });
  }, {threshold: 0.12});
  document.querySelectorAll('.teachers-reveal').forEach(element => observer.observe(element));
});
