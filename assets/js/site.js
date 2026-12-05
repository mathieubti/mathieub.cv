// thème clair / sombre (choix mémorisé dans le navigateur)
const themeBtn = document.getElementById('theme-toggle');
if (themeBtn) {
  const body = document.body;
  const maj = () => {
    const sombre = body.dataset.current === 'dark';
    const lbl = sombre ? themeBtn.dataset.toLight : themeBtn.dataset.toDark;
    themeBtn.setAttribute('aria-label', lbl); themeBtn.title = lbl;
    themeBtn.setAttribute('aria-pressed', sombre ? 'true' : 'false');
    themeBtn.firstElementChild.textContent = sombre ? '☀' : '☾';
  };
  maj();
  themeBtn.addEventListener('click', () => {
    const versSombre = body.dataset.current !== 'dark';
    body.className = body.className.replace(/theme-\w+/, 'theme-' + (versSombre ? body.dataset.dark : body.dataset.light));
    body.dataset.current = versSombre ? 'dark' : 'light';
    try { localStorage.setItem('tc-theme', versSombre ? 'dark' : 'light'); } catch (e) {}
    maj();
  });
}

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
  let scene = 0, enPause = false;
  montrerScene(scene);
  if (scenes.length > 1 && !reduireMouvement) {
    setInterval(() => { if (enPause) return; scene = (scene + 1) % scenes.length; montrerScene(scene); }, 5200);
  }
  // WCAG 2.2.2 : bouton pause pour l'animation automatique
  const pb = document.getElementById('console-pause');
  if (pb) {
    if (reduireMouvement || scenes.length < 2) { pb.hidden = true; }
    pb.addEventListener('click', () => {
      enPause = !enPause;
      pb.setAttribute('aria-pressed', String(enPause));
      pb.setAttribute('aria-label', enPause ? pb.dataset.play : pb.dataset.pause);
      pb.firstElementChild.textContent = enPause ? '▶' : '❚❚';
    });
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

// ===== BD : quiz et impression de la fiche =====
// quiz : correction douce, avec explications
document.querySelectorAll('form.quiz').forEach(form => {
  const sets = [...form.querySelectorAll('fieldset.bq')];
  const score = form.querySelector('.score');
  const reset = () => {
    sets.forEach(fs => {
      fs.classList.remove('qok', 'qko');
      const ex = fs.querySelector('.explain'); ex.hidden = true; ex.textContent = '';
      fs.querySelectorAll('.opt').forEach(o => o.classList.remove('good', 'bad'));
    });
    score.textContent = '';
  };
  form.addEventListener('reset', reset);
  form.addEventListener('submit', e => {
    e.preventDefault();
    let bons = 0, repondu = 0;
    sets.forEach(fs => {
      const ans = fs.dataset.answer;
      const ch = fs.querySelector('input:checked');
      const ex = fs.querySelector('.explain');
      fs.classList.remove('qok', 'qko');
      fs.querySelectorAll('.opt').forEach(o => o.classList.remove('good', 'bad'));
      if (!ch) { ex.hidden = false; ex.textContent = (form.dataset.pick || 'Choisis une réponse pour cette question.'); return; }
      repondu++;
      const bon = ch.value === ans;
      if (bon) bons++;
      fs.classList.add(bon ? 'qok' : 'qko');
      fs.querySelector('input[value="' + ans + '"]').closest('.opt').classList.add('good');
      if (!bon) ch.closest('.opt').classList.add('bad');
      ex.hidden = false;
      ex.textContent = (bon ? (form.dataset.ok || 'Bravo ! ') : (form.dataset.no || 'Pas tout à fait. La bonne réponse est en vert. ')) + ex.dataset.explain;
    });
    if (repondu < sets.length) {
      score.textContent = (form.dataset.need || '').replace(/\{t\}/g, sets.length).replace(/\{r\}/g, repondu);
    } else {
      score.textContent = bons === sets.length
        ? (form.dataset.perfect || '').replace(/\{n\}/g, bons).replace(/\{t\}/g, sets.length)
        : (form.dataset.retry || '').replace(/\{n\}/g, bons).replace(/\{t\}/g, sets.length);
    }
  });
});

// impression de la fiche mémo seule
document.querySelectorAll('[data-print="memo"]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.body.classList.add('print-memo');
    const done = () => { document.body.classList.remove('print-memo'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print();
  });
});
