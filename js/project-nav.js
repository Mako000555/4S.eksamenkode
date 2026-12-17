const projects = [
  { file: 'adidas.html', title: 'Powerzone Adidas Spec Commercial' },
  { file: 'magasin.html', title: 'Magasin du Nord - Campaign' },
  { file: 'sound.html', title: 'Feel the sound' },
  { file: 'summer.html', title: 'Endless Summer' },
  { file: 'loreal.html', title: "L'oreal" },
  { file: 'melt.html', title: 'MELT' }
];

const projectNavMount = document.querySelector('[data-project-nav]');
const currentProject = projects.findIndex(({ file }) => window.location.pathname.endsWith(file));

if (projectNavMount && currentProject !== -1) {
  const previous = projects[(currentProject - 1 + projects.length) % projects.length];
  const next = projects[(currentProject + 1) % projects.length];
  projectNavMount.innerHTML = `<nav class="project-nav" aria-label="Project navigation"><a class="project-nav__prev" href="${previous.file}"><span class="project-nav__arrow" aria-hidden="true"></span><span>${previous.title}</span></a><a class="project-nav__next" href="${next.file}"><span>${next.title}</span><span class="project-nav__arrow" aria-hidden="true"></span></a></nav>`;
}
