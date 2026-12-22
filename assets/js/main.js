// MRCP — JS commun, léger. Chaque bloc ne s'exécute que si sa page contient l'élément visé.

// Live : hors de la plage 8h-20h, on affiche le message de repli au lieu du lecteur.
// shortcut: se base sur l'heure du visiteur, pas sur l'état réel du stream ; suffisant tant que le live suit ces horaires.
const lecteur = document.getElementById('lecteur-live');
if (lecteur) {
  const h = new Date().getHours();
  if (h < 8 || h >= 20) {
    lecteur.remove(); // remove plutôt que hidden : l'iframe ne charge plus en arrière-plan
    document.getElementById('hors-live').hidden = false;
  }
}

// Calendrier : lit assets/data/calendrier.json et affiche les événements à venir.
const liste = document.getElementById('liste-evenements');
if (liste) {
  const fmtJour = new Intl.DateTimeFormat('fr-FR', { day: 'numeric' });
  const fmtMois = new Intl.DateTimeFormat('fr-FR', { month: 'short', year: 'numeric' });
  const aujourdhui = new Date().toLocaleDateString('sv'); // AAAA-MM-JJ en heure locale

  fetch('assets/data/calendrier.json')
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((evenements) => {
      // Sans date = « à venir », affiché en dernier.
      const avenir = evenements
        .filter((e) => !e.date || e.date >= aujourdhui)
        .sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999'));

      if (!avenir.length) {
        liste.innerHTML = '<li class="carte">Aucun événement programmé pour le moment.</li>';
        return;
      }
      liste.replaceChildren(...avenir.map((e) => {
        const li = document.createElement('li');
        li.className = 'evenement';
        const d = e.date ? new Date(e.date + 'T12:00:00') : null;
        li.innerHTML = `
          <div class="evenement__date">${d ? `${fmtJour.format(d)}<span>${fmtMois.format(d)}</span>` : '<span>Date à venir</span>'}</div>
          <div>
            <div class="evenement__type"></div>
            <h3></h3>
            <p></p>
          </div>`;
        // textContent : le JSON est édité à la main, on n'injecte pas de HTML.
        li.querySelector('.evenement__type').textContent = e.type || '';
        li.querySelector('h3').textContent = e.titre;
        li.querySelector('p').textContent = e.description || '';
        // Lien optionnel (ex. inscription FFVRC) : https uniquement, ouvert dans un nouvel onglet.
        if (e.lien && /^https:\/\//.test(e.lien.url || '')) {
          const p = document.createElement('p');
          const a = document.createElement('a');
          a.href = e.lien.url;
          a.target = '_blank';
          a.rel = 'noopener';
          a.textContent = e.lien.texte || e.lien.url;
          p.append(a);
          li.querySelector('h3').parentElement.append(p);
        }
        return li;
      }));
    })
    .catch(() => {
      liste.innerHTML = '<li class="carte">Impossible de charger le calendrier pour le moment.</li>';
    });
}
