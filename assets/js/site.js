// menu mobile
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
if (burger && menu) {
  burger.addEventListener('click', () => {
    const ouvert = menu.classList.toggle('ouvert');
    burger.setAttribute('aria-expanded', ouvert);
    burger.textContent = ouvert ? '✕' : '☰';
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('ouvert');
    burger.setAttribute('aria-expanded', 'false');
    burger.textContent = '☰';
  }));
}

// apparitions au défilement
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08 });
  document.querySelectorAll('.revele').forEach(el => obs.observe(el));
} else {
  document.querySelectorAll('.revele').forEach(el => el.classList.add('visible'));
}

// console : scènes en cycle
const scenes = document.querySelectorAll('#console-demo .sc-scene');
if (scenes.length) {
  const reduireMouvement = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const montrerScene = i => {
    scenes.forEach(s => s.querySelectorAll('.sc-item').forEach(it => it.classList.remove('vis')));
    scenes[i].querySelectorAll('.sc-item').forEach((it, k) =>
      setTimeout(() => it.classList.add('vis'), reduireMouvement ? 0 : 350 + k * 650));
  };
  let scene = 0;
  montrerScene(scene);
  if (scenes.length > 1 && !reduireMouvement) {
    setInterval(() => { scene = (scene + 1) % scenes.length; montrerScene(scene); }, 5200);
  }
}

// formulaire : sans service configuré, ouvre le courriel de l'utilisateur
const form = document.getElementById('contact-form');
if (form && form.dataset.mailto) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const corps = `${d.get('message')}\n\n— ${d.get('nom')} (${d.get('courriel')})`;
    window.location.href = 'mailto:' + form.dataset.mailto +
      '?subject=' + encodeURIComponent(form.dataset.sujet || 'Demande') +
      '&body=' + encodeURIComponent(corps);
  });
}
if (form && form.action && location.search.includes('envoye=1')) {
  const ok = document.getElementById('envoye');
  if (ok) { ok.classList.add('visible'); form.style.display = 'none'; }
}
