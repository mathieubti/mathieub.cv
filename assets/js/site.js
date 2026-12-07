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

// taille du texte (4 niveaux, 1 par défaut = 18 px)
(function () {
  const up = document.getElementById('size-up'), down = document.getElementById('size-down'), st = document.getElementById('size-status');
  if (!up || !down) return;
  const root = document.documentElement;
  const lire = () => { const n = parseInt(root.dataset.size, 10); return isNaN(n) ? 1 : Math.min(3, Math.max(0, n)); };
  const maj = (annoncer) => {
    const n = lire(); root.dataset.size = String(n);
    down.disabled = n === 0; up.disabled = n === 3;
    if (annoncer && st) st.textContent = st.dataset.now + ' ' + (n + 1) + ' / 4';
  };
  const poser = (n) => { root.dataset.size = String(n); try { localStorage.setItem('tc-size', String(n)); } catch (e) {} maj(true); };
  up.addEventListener('click', () => poser(Math.min(3, lire() + 1)));
  down.addEventListener('click', () => poser(Math.max(0, lire() - 1)));
  maj(false);
})();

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
  let scene = 0, enPause = true; // animation calme : à l'arrêt par défaut, l'utilisateur peut la lancer
  montrerScene(scene);
  if (scenes.length > 1 && !reduireMouvement) {
    setInterval(() => { if (enPause) return; scene = (scene + 1) % scenes.length; montrerScene(scene); }, 5200);
  }
  // WCAG 2.2.2 : bouton pause pour l'animation automatique
  const pb = document.getElementById('console-pause');
  if (pb) {
    if (reduireMouvement || scenes.length < 2) { pb.hidden = true; }
    pb.setAttribute('aria-label', pb.dataset.play); pb.firstElementChild.textContent = '▶';
    pb.addEventListener('click', () => {
      enPause = !enPause;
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

// Accordéon de la version texte : s'ouvre avec le lien « Lire la BD en texte » et à l'impression
(function () {
  const d = document.getElementById('transcription-details');
  if (!d) return;
  const ouvrirSiCible = () => { if (location.hash === '#transcription') d.open = true; };
  ouvrirSiCible();
  window.addEventListener('hashchange', ouvrirSiCible);
  document.querySelectorAll('a[href="#transcription"]').forEach(a => a.addEventListener('click', () => { d.open = true; }));
  let etait = false;
  window.addEventListener('beforeprint', () => { etait = d.open; d.open = true; });
  window.addEventListener('afterprint', () => { d.open = etait; });
})();

// Écoute à voix haute (voix de l'appareil, sans fichier audio) — masqué si non pris en charge
(function () {
  const btn = document.getElementById('listen-btn');
  if (!btn || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return;
  const note = document.getElementById('listen-note');
  btn.hidden = false; if (note) note.hidden = false;
  const label = btn.querySelector('span');
  let actif = false;
  const arreter = () => { speechSynthesis.cancel(); actif = false; label.textContent = btn.dataset.start; };
  const textes = () => {
    const t = [];
    const h1 = document.querySelector('.ep-head h1'); if (h1) t.push(h1.textContent.trim());
    document.querySelectorAll('#transcription .panels li').forEach(li => {
      li.querySelectorAll('h3, .scene, .dial').forEach(n => t.push(n.textContent.trim()));
    });
    return t.filter(Boolean);
  };
  btn.addEventListener('click', () => {
    if (actif) { arreter(); return; }
    const lang = btn.dataset.lang, pref = lang.slice(0, 2);
    const voix = speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith(pref));
    const choisie = voix.find(v => v.lang.toLowerCase() === lang.toLowerCase().replace('_', '-')) || voix[0];
    actif = true; label.textContent = btn.dataset.stop;
    const liste = textes();
    liste.forEach((txt, i) => {
      const u = new SpeechSynthesisUtterance(txt);
      u.lang = lang; u.rate = 0.9; if (choisie) u.voice = choisie;
      if (i === liste.length - 1) u.onend = arreter;
      speechSynthesis.speak(u);
    });
  });
  window.addEventListener('pagehide', () => speechSynthesis.cancel());
})();

// « J'ai un doute » : une question à la fois (sans JavaScript, toute la page reste lisible et les liens fonctionnent)
(function () {
  const racine = document.getElementById('doute');
  if (!racine) return;
  const noeuds = Array.from(racine.querySelectorAll('.doute-n'));
  const depart = racine.dataset.start;
  racine.classList.add('doute-js');
  const afficher = (id, focus) => {
    const cible = noeuds.find(n => n.id === id.replace('#', '')) || noeuds.find(n => '#' + n.id === depart || n.id === depart);
    noeuds.forEach(n => { n.hidden = n !== cible; });
    if (focus && cible) { cible.focus({ preventScroll: true }); cible.scrollIntoView({ block: 'start' }); }
  };
  afficher(location.hash || depart, false);
  window.addEventListener('hashchange', () => afficher(location.hash || depart, true));
})();
