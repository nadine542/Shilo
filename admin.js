/* =====================================================
   SHILO Global International Service — js/admin.js
   Espace administrateur (version démonstration).
   Données partagées avec js/main.js via localStorage (clé shilo_demo_v1).
   ===================================================== */
(function () {
  'use strict';

  /* ---------- Constantes ---------- */
  const CLE_DONNEES = 'shilo_demo_v1';
  const CLE_SESSION = 'shilo_admin_session';
  const PHOTO_MAX = 3 * 1024 * 1024;
  const LOGO_MAX = 2 * 1024 * 1024;
  const TYPES_IMAGE = ['image/jpeg', 'image/png'];

  // Compte de démonstration : à retirer dès la version PHP/MySQL (authentification côté serveur)
  const COMPTE_DEMO = { identifiant: 'admin', motdepasse: 'demo-shilo-2026' };

  const LIBELLES = {
    type: { villa: 'Villa', appartement: 'Appartement', maison: 'Maison', terrain: 'Terrain', commerce: 'Local commercial' },
    transaction: { location: 'Location', vente: 'Vente' },
    dispo: { disponible: 'Disponible', reserve: 'Réservé', vendu: 'Vendu / loué' },
    contrat: { cdi: 'CDI', cdd: 'CDD', stage: 'Stage', interim: 'Intérim', prestation: 'Prestation / mission', autre: 'Autre' },
    offre: { en_attente: 'En attente', acceptee: 'Acceptée', refusee: 'Refusée', publiee: 'Publiée', expiree: 'Expirée' },
    candidature: { nouvelle: 'Nouvelle', en_examen: "En cours d'examen", retenue: 'Retenue', non_retenue: 'Non retenue', traitee: 'Traitée' },
    message: { nouveau: 'Nouveau', lu: 'Lu', traite: 'Traité' },
    objet: { immobilier: 'Immobilier', placement: 'Placement de personnel', 'services-internationaux': 'Services internationaux', partenariat: 'Partenariat', autre: 'Autre demande' }
  };

  const CLASSES = {
    offre: { en_attente: 'status-attente', acceptee: 'status-acceptee', refusee: 'status-refusee', publiee: 'status-publie', expiree: 'status-expiree' },
    candidature: { nouvelle: 'status-nouvelle', en_examen: 'status-examen', retenue: 'status-retenue', non_retenue: 'status-non-retenue', traitee: 'status-traitee' },
    message: { nouveau: 'status-nouveau', lu: 'status-lu', traite: 'status-traitee' }
  };

  /* ---------- Données ---------- */
  function donneesParDefaut() {
    return {
      biens: [
        {
          id: 1, titre: 'Villa avec jardin', type: 'villa', transaction: 'vente', localisation: 'Cotonou',
          prix: 85000000, reference: 'SHI-IMM-001', disponibilite: 'disponible',
          photos: ['bien-1.jpg', 'bien-1-b.jpg', 'bien-1-c.jpg'],
          description: "Villa de plain-pied récemment construite, située dans un quartier calme de Cotonou.\n\nElle dispose d'un jardin arboré, d'un espace de vie lumineux et de finitions soignées.",
          caracteristiques: [{ label: 'Type de bien', valeur: 'Villa' }, { label: 'Chambres', valeur: '4' }, { label: 'Salles de bain', valeur: '3' }],
          infos: ['Accès facile aux axes principaux', 'Proximité des commerces et écoles', 'Disponibilité des visites sur rendez-vous'],
          statutPublication: 'publie'
        },
        {
          id: 2, titre: 'Appartement meublé', type: 'appartement', transaction: 'location', localisation: 'Calavi',
          prix: 150000, reference: 'SHI-IMM-002', disponibilite: 'disponible',
          photos: ['bien-2.jpg'],
          description: 'Appartement meublé, prêt à habiter, dans un immeuble sécurisé.',
          caracteristiques: [{ label: 'Type de bien', valeur: 'Appartement' }, { label: 'Chambres', valeur: '2' }],
          infos: ['Meublé', 'Eau et électricité à la charge du locataire'],
          statutPublication: 'publie'
        },
        {
          id: 3, titre: 'Terrain à bâtir', type: 'terrain', transaction: 'vente', localisation: 'Porto-Novo',
          prix: null, reference: 'SHI-IMM-003', disponibilite: 'disponible',
          photos: ['bien-3.jpg'],
          description: 'Terrain à bâtir viabilisé, situé dans une zone en développement.',
          caracteristiques: [{ label: 'Type de bien', valeur: 'Terrain' }, { label: 'Surface', valeur: 'À préciser' }],
          infos: ['Prix communiqué sur demande'],
          statutPublication: 'publie'
        }
      ],
      offres: [
        {
          id: 1, poste: 'Comptable', contrat: 'cdi', localisation: 'Cotonou', postes: 2,
          date: '2026-12-10', datePublication: '2026-12-10', expiration: '2027-01-31', statut: 'publiee',
          resume: 'Tenue de la comptabilité générale, suivi de la trésorerie et préparation des états financiers.',
          description: "Nous recherchons un comptable pour assurer la tenue de la comptabilité générale et le suivi de la trésorerie de l'entreprise.",
          missions: ['Saisie et contrôle des opérations comptables.', 'Suivi de la trésorerie et des règlements.', 'Préparation des états financiers.'],
          competences: ['Maîtrise des outils de comptabilité informatisée.', 'Bonne connaissance des règles comptables en vigueur.', "Rigueur et sens de l'organisation."],
          experience: 'Deux ans minimum dans un poste comparable.',
          infos: 'Poste à pourvoir dès que possible.',
          employeur: { entreprise: 'Entreprise exemple', responsable: 'M. Exemple', telephone: '+229 00 00 00 00', email: '' }
        },
        {
          id: 2, poste: "Agent d'accueil", contrat: 'cdd', localisation: 'Calavi', postes: 1,
          date: '2026-12-12', datePublication: '2026-12-12', expiration: '2027-02-28', statut: 'publiee',
          resume: 'Accueil de la clientèle, orientation des visiteurs et gestion des appels entrants.',
          description: 'Accueil de la clientèle, orientation des visiteurs et gestion des appels entrants.',
          missions: [], competences: [],
          experience: 'Une première expérience en accueil est appréciée.',
          infos: '',
          employeur: { entreprise: 'Autre entreprise', responsable: 'Mme Exemple', telephone: '+229 05 05 05 05', email: '' }
        }
      ],
      services: [
        { id: 1, publie: true, titre: 'Accompagnement administratif', resume: "Aide à la constitution et au suivi de dossiers administratifs à l'international.", description: 'Description complète du service, à rédiger avec le client.', conditions: ['Conditions à préciser avec le client.', 'Délais indicatifs à préciser.'], image: 'service-1.jpg', alt: "Illustration du service d'accompagnement administratif" },
        { id: 2, publie: true, titre: 'Orientation et mobilité', resume: "Conseils pour les projets d'études, de formation ou de travail à l'étranger.", description: 'Description complète du service, à rédiger avec le client.', conditions: ['Conditions à préciser avec le client.', 'Délais indicatifs à préciser.'], image: 'service-2.jpg', alt: "Illustration du service d'orientation" },
        { id: 3, publie: true, titre: 'Partenariats internationaux', resume: 'Mise en relation et accompagnement pour vos projets de coopération.', description: 'Description complète du service, à rédiger avec le client.', conditions: ['Conditions à préciser avec le client.', 'Délais indicatifs à préciser.'], image: 'service-3.jpg', alt: 'Illustration du service de partenariat' }
      ],
      candidatures: [],
      messages: [],
      pages: {
        accueil: {
          titre: 'SHILO Global International Service',
          slogan: "Votre partenaire pour l'immobilier, l'emploi et l'international",
          introduction: 'Nous accompagnons particuliers, entreprises et candidats dans leurs projets, avec sérieux, proximité et un suivi personnalisé à chaque étape.',
          presentation: "SHILO Global International Service est une entreprise dédiée à l'accompagnement de ses clients dans trois domaines complémentaires. Notre engagement : une relation de confiance fondée sur la transparence et la qualité de service."
        },
        apropos: {
          presentation: "SHILO Global International Service est une entreprise qui accompagne particuliers, entreprises et candidats dans trois domaines : l'immobilier, le placement de personnel et les services internationaux.\n\nNous mettons la rigueur, la transparence et la proximité au cœur de chacune de nos missions.",
          historique: "Texte de présentation de l'historique de l'entreprise, à compléter avec le client.",
          mission: 'Faciliter les projets immobiliers, professionnels et internationaux de nos clients en offrant des services fiables, accessibles et adaptés à chaque situation.',
          vision: "Devenir une référence reconnue pour la qualité de ses services et la confiance qu'elle inspire à ses clients, partenaires et candidats.",
          valeurs: 'Confiance : Une relation honnête et transparente avec chacun de nos interlocuteurs.\nProfessionnalisme : Un traitement rigoureux des demandes, dans le respect des délais annoncés.\nProximité : Une écoute attentive et un accompagnement personnalisé à chaque étape.',
          engagements: 'Répondre à chaque demande dans les meilleurs délais.\nPrésenter des informations claires et vérifiées.\nProtéger les données personnelles de nos clients, partenaires et candidats.\nAssurer un suivi régulier des dossiers confiés.'
        },
        placement: {
          introduction: 'Une passerelle entre les entreprises qui recrutent et les candidats qui cherchent un emploi.',
          employeurs: "Renseignez les informations ci-dessous. Votre demande est enregistrée avec le statut « En attente » et sera examinée par SHILO. Elle n'apparaîtra publiquement qu'après validation.",
          candidats: 'Ces offres ont été validées et publiées par SHILO. Sélectionnez une offre pour en consulter le détail et postuler.'
        },
        services: {
          presentation: "SHILO Global International Service vous accompagne dans vos projets internationaux.\n\nChaque demande est étudiée individuellement afin de vous proposer la solution la plus adaptée."
        },
        contact: {
          introduction: 'Une question, un projet, une demande ? Nous vous répondons dans les meilleurs délais.',
          confirmation: 'Merci, votre message a bien été envoyé. Nous vous répondrons dans les meilleurs délais.'
        }
      },
      parametres: {
        nom: 'SHILO Global International Service',
        logo: '',
        telephone: '+229 00 00 00 00',
        whatsapp: '+229 00 00 00 00',
        email: 'contact@shilo-global.com',
        adresse: 'Quartier, rue, ville, Bénin',
        carte: '',
        facebook: '',
        instagram: '',
        linkedin: '',
        horaires: 'Lundi au vendredi : 08h00 - 17h00\nSamedi : 09h00 - 13h00\nDimanche : fermé'
      },
      journal: []
    };
  }

  function charger() {
    const defaut = donneesParDefaut();
    let stocke = null;
    try {
      stocke = JSON.parse(localStorage.getItem(CLE_DONNEES));
    } catch (e) {
      stocke = null;
    }
    if (!stocke) return defaut;
    Object.keys(defaut).forEach((cle) => {
      if (stocke[cle] === undefined) stocke[cle] = defaut[cle];
    });
    stocke.pages = Object.assign({}, defaut.pages, stocke.pages);
    stocke.parametres = Object.assign({}, defaut.parametres, stocke.parametres);
    return stocke;
  }

  let db = charger();

  /* ---------- État de l'interface ---------- */
  let photosEnCours = [];
  let bienEnEdition = null;
  let offreEnEdition = null;
  let offreAffichee = null;
  let offreEnRefus = null;
  let candidatureAffichee = null;
  let serviceEnEdition = null;
  let imageServiceEnCours = '';
  let messageAffiche = null;
  let logoEnCours = null;
  let actionConfirmee = null;
  const etat = {
    biens: { recherche: '', type: '', transaction: '', publication: '' },
    offres: { recherche: '', statut: '', contrat: '' },
    candidatures: { recherche: '', statut: '', offre: '' },
    services: { recherche: '', publication: '' },
    messages: { recherche: '', statut: '', objet: '' }
  };

  /* ---------- Outils ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);

  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const nouvelId = (liste) => liste.reduce((max, x) => Math.max(max, x.id), 0) + 1;
  const aujourdhui = () => new Date().toLocaleDateString('en-CA');
  const ajouterJours = (iso, n) => {
    const d = new Date(iso + 'T00:00:00');
    d.setDate(d.getDate() + n);
    return d.toLocaleDateString('en-CA');
  };
  const formatDate = (iso) => (iso ? new Date(iso + 'T00:00:00').toLocaleDateString('fr-FR') : '—');
  const formatDateHeure = (iso) => new Date(iso).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' });
  const formatPrix = (b) => (b.prix == null
    ? 'Prix sur demande'
    : `${Number(b.prix).toLocaleString('fr-FR')} FCFA${b.transaction === 'location' ? ' / mois' : ''}`);
  const lignes = (t) => String(t || '').split('\n').map((x) => x.trim()).filter(Boolean);
  const paragraphes = (t) => String(t || '')
    .split(/\n\s*\n/)
    .filter((p) => p.trim())
    .map((p) => `<p>${esc(p.trim())}</p>`)
    .join('');
  const listeLi = (items) => (items || []).map((x) => `<li>${esc(x)}</li>`).join('');
  const telWA = (t) => String(t || '').replace(/\D/g, '');
  const lienWA = (numero, message) => `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;
  const emailValide = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const trouver = (liste, id) => liste.find((x) => x.id === id);

  function montrerMessage(el, texte, ok) {
    if (!el) return;
    el.textContent = texte;
    el.classList.toggle('is-success', ok);
    el.classList.toggle('is-error', !ok);
    el.hidden = false;
  }

  function masquer(el) {
    if (el) el.hidden = true;
  }

  function journaliser(texte) {
    db.journal.unshift({ date: new Date().toISOString(), texte });
    db.journal = db.journal.slice(0, 50);
  }

  function sauver() {
    try {
      localStorage.setItem(CLE_DONNEES, JSON.stringify(db));
      return true;
    } catch (e) {
      return false;
    }
  }

  function sauverOuAlerter() {
    if (!sauver()) {
      window.alert("L'enregistrement a échoué : l'espace de stockage du navigateur est plein. Supprimez des photos ou réduisez leur taille.");
    }
  }

  function enregistrer(feedbackEl, message) {
    if (sauver()) {
      montrerMessage(feedbackEl, message, true);
      return true;
    }
    montrerMessage(feedbackEl, "L'enregistrement a échoué : l'espace de stockage du navigateur est plein. Supprimez des photos ou réduisez leur taille.", false);
    return false;
  }

  function ouvrirModal(id, action) {
    actionConfirmee = action;
    const m = document.getElementById(id);
    if (m) m.hidden = false;
  }

  function fermerModal(id) {
    const m = document.getElementById(id);
    if (m) m.hidden = true;
    actionConfirmee = null;
  }

  function brancherModal(idModal, idConfirmer, idAnnuler) {
    const m = document.getElementById(idModal);
    if (!m) return;
    $('#' + idConfirmer).addEventListener('click', () => {
      const action = actionConfirmee;
      fermerModal(idModal);
      if (action) action();
    });
    $('#' + idAnnuler).addEventListener('click', () => fermerModal(idModal));
    m.addEventListener('click', (e) => {
      if (e.target === m) fermerModal(idModal);
    });
  }

  function lireFichier(fichier) {
    return new Promise((resolve, reject) => {
      const lecteur = new FileReader();
      lecteur.onload = () => resolve(lecteur.result);
      lecteur.onerror = () => reject(lecteur.error);
      lecteur.readAsDataURL(fichier);
    });
  }

  function afficherApercus(conteneur, sources, retirable) {
    if (!conteneur) return;
    conteneur.innerHTML = sources.map((src, i) => `
      <figure class="apercu-photo">
        <img src="${esc(src)}" alt="Aperçu ${i + 1}" class="table-thumb apercu-img">
        ${retirable ? `<button type="button" class="btn btn-ghost btn-small" data-retirer="${i}">Retirer</button>` : ''}
      </figure>`).join('');
  }

  /* ---------- Compteurs et statuts automatiques ---------- */
  function majCompteurs() {
    const set = (id, n) => {
      const el = document.getElementById(id);
      if (el) el.textContent = n;
    };
    set('nav-biens', db.biens.length);
    set('nav-offres', db.offres.filter((o) => o.statut === 'en_attente').length);
    set('nav-candidatures', db.candidatures.filter((c) => c.statut === 'nouvelle').length);
    set('nav-messages', db.messages.filter((m) => m.statut === 'nouveau').length);
  }

  function marquerExpirees() {
    const jour = aujourdhui();
    let change = false;
    db.offres.forEach((o) => {
      if (o.statut === 'publiee' && o.expiration && o.expiration < jour) {
        o.statut = 'expiree';
        journaliser(`Offre « ${o.poste} » expirée automatiquement`);
        change = true;
      }
    });
    if (change) sauver();
  }

  /* ---------- Connexion et session ---------- */
  function estConnecte() {
    return sessionStorage.getItem(CLE_SESSION) === '1';
  }

  function protegerPage() {
    const body = document.body;
    if (!body.classList.contains('admin-body') || body.classList.contains('admin-login-page')) return true;
    if (!estConnecte()) {
      window.location.replace('admin-connexion.html');
      return false;
    }
    return true;
  }

  function initConnexion() {
    const form = $('#form-connexion');
    if (!form) return;
    if (estConnecte()) {
      window.location.replace('admin-tableau-de-bord.html');
      return;
    }
    const bouton = $('#toggle-motdepasse');
    const champ = $('#admin-motdepasse');
    const feedback = $('#feedback-connexion');

    bouton.addEventListener('click', () => {
      const voir = champ.type === 'password';
      champ.type = voir ? 'text' : 'password';
      bouton.textContent = voir ? 'Masquer' : 'Afficher';
      bouton.setAttribute('aria-pressed', String(voir));
      bouton.setAttribute('aria-label', voir ? 'Masquer le mot de passe' : 'Afficher le mot de passe');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const identifiant = $('#admin-identifiant').value.trim();
      const motdepasse = champ.value;
      if (!identifiant || !motdepasse) {
        return montrerMessage(feedback, 'Merci de renseigner votre identifiant et votre mot de passe.', false);
      }
      if (identifiant.toLowerCase() !== COMPTE_DEMO.identifiant || motdepasse !== COMPTE_DEMO.motdepasse) {
        return montrerMessage(feedback, 'Identifiant ou mot de passe incorrect.', false);
      }
      sessionStorage.setItem(CLE_SESSION, '1');
      window.location.href = 'admin-tableau-de-bord.html';
    });
  }

  function initCommun() {
    const bouton = $('#bouton-deconnexion');
    if (bouton) {
      bouton.addEventListener('click', () => {
        sessionStorage.removeItem(CLE_SESSION);
        window.location.href = 'admin-connexion.html';
      });
    }
    majCompteurs();
  }

  /* ---------- Tableau de bord ---------- */
  function initTableauDeBord() {
    if (!$('#stat-biens-total')) return;
    const set = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.textContent = v;
    };
    set('stat-biens-total', db.biens.length);
    set('stat-biens-publies', db.biens.filter((b) => b.statutPublication === 'publie').length);
    set('stat-offres-total', db.offres.length);
    set('stat-offres-attente', db.offres.filter((o) => o.statut === 'en_attente').length);
    set('stat-offres-publiees', db.offres.filter((o) => o.statut === 'publiee').length);
    set('stat-candidatures', db.candidatures.length);
    set('stat-candidatures-nouvelles', db.candidatures.filter((c) => c.statut === 'nouvelle').length);
    set('stat-messages', db.messages.length);
    set('stat-messages-nouveaux', db.messages.filter((m) => m.statut === 'nouveau').length);

    const liste = $('#liste-operations');
    const vide = $('#operations-vide');
    if (liste) {
      liste.innerHTML = db.journal.slice(0, 8).map((j) => `
        <li><span>${esc(j.texte)}</span><span class="activity-date">${formatDateHeure(j.date)}</span></li>`).join('');
    }
    if (vide) vide.hidden = db.journal.length > 0;
  }

  /* ---------- Biens immobiliers ---------- */
  function renderBiens() {
    const tbody = $('#liste-biens-admin');
    if (!tbody) return;
    const f = etat.biens;
    const q = f.recherche.toLowerCase();
    const liste = db.biens.filter((b) =>
      (!f.type || b.type === f.type) &&
      (!f.transaction || b.transaction === f.transaction) &&
      (!f.publication || b.statutPublication === f.publication) &&
      (!q || [b.titre, b.localisation, b.reference].join(' ').toLowerCase().includes(q))
    );

    tbody.innerHTML = liste.map((b) => `
      <tr data-id="${b.id}">
        <td><img src="${esc(b.photos[0] || 'logo-shilo.png')}" alt="" class="table-thumb"></td>
        <td><strong>${esc(b.titre)}</strong><br><small>${esc(b.reference)}</small></td>
        <td>${esc(LIBELLES.type[b.type] || '')}</td>
        <td>${esc(LIBELLES.transaction[b.transaction] || '')}</td>
        <td>${esc(b.localisation)}</td>
        <td>${esc(formatPrix(b))}</td>
        <td>${esc(LIBELLES.dispo[b.disponibilite] || '')}</td>
        <td>
          <label class="switch">
            <input type="checkbox" data-publication="${b.id}" ${b.statutPublication === 'publie' ? 'checked' : ''}>
            <span class="switch-slider"><span class="visually-hidden">Publier ou dépublier ${esc(b.titre)}</span></span>
          </label>
        </td>
        <td>
          <div class="table-actions">
            <button type="button" class="btn btn-ghost btn-small" data-action="modifier" data-id="${b.id}">Modifier</button>
            <button type="button" class="btn btn-ghost btn-small" data-action="supprimer" data-id="${b.id}">Supprimer</button>
          </div>
        </td>
      </tr>`).join('');

    const vide = $('#biens-vide');
    if (vide) vide.hidden = liste.length > 0;
  }

  function ouvrirFormBien(id) {
    const form = $('#form-bien');
    form.reset();
    bienEnEdition = id ? trouver(db.biens, id) : null;
    $('#bien-id').value = bienEnEdition ? bienEnEdition.id : '';
    $('#titre-panneau-bien').textContent = bienEnEdition ? 'Modifier le bien' : 'Ajouter un bien';

    if (bienEnEdition) {
      const b = bienEnEdition;
      $('#bien-titre').value = b.titre;
      $('#bien-type').value = b.type;
      $('#bien-transaction').value = b.transaction;
      $('#bien-localisation').value = b.localisation;
      $('#bien-reference').value = b.reference;
      $('#bien-prix').value = b.prix ?? '';
      $('#bien-disponibilite').value = b.disponibilite || 'disponible';
      $('#bien-description').value = b.description;
      $('#bien-caracteristiques').value = b.caracteristiques.map((c) => `${c.label} : ${c.valeur}`).join('\n');
      $('#bien-infos').value = (b.infos || []).join('\n');
      $('#bien-publie').checked = b.statutPublication === 'publie';
      photosEnCours = [...b.photos];
    } else {
      $('#bien-disponibilite').value = 'disponible';
      $('#bien-publie').checked = true;
      photosEnCours = [];
    }

    afficherApercus($('#apercu-photos'), photosEnCours, true);
    $('#libelle-publication').textContent = $('#bien-publie').checked ? 'Publié sur le site public' : 'Non publié';
    masquer($('#feedback-bien'));
    $('#panneau-bien').hidden = false;
    $('#panneau-bien').scrollIntoView({ behavior: 'smooth' });
  }

  function fermerFormBien() {
    $('#panneau-bien').hidden = true;
    bienEnEdition = null;
    photosEnCours = [];
  }

  async function ajouterPhotos(e) {
    const feedback = $('#feedback-bien');
    const fichiers = Array.from(e.target.files || []);
    e.target.value = '';
    for (const f of fichiers) {
      if (!TYPES_IMAGE.includes(f.type)) {
        return montrerMessage(feedback, `« ${f.name} » doit être au format JPG ou PNG.`, false);
      }
      if (f.size > PHOTO_MAX) {
        return montrerMessage(feedback, `« ${f.name} » dépasse 3 Mo.`, false);
      }
      photosEnCours.push(await lireFichier(f));
    }
    afficherApercus($('#apercu-photos'), photosEnCours, true);
  }

  function enregistrerBien(e) {
    e.preventDefault();
    const form = e.target;
    const feedback = $('#feedback-bien');
    const v = (nom) => form.elements.namedItem(nom).value.trim();

    const manquant = ['titre', 'type', 'transaction', 'localisation', 'description'].find((n) => !v(n));
    if (manquant) {
      form.elements.namedItem(manquant).focus();
      return montrerMessage(feedback, 'Merci de compléter les champs obligatoires.', false);
    }
    if (photosEnCours.length === 0) {
      return montrerMessage(feedback, 'Ajoutez au moins une photo.', false);
    }

    const prixBrut = v('prix');
    const donnees = {
      titre: v('titre'),
      type: v('type'),
      transaction: v('transaction'),
      localisation: v('localisation'),
      reference: v('reference'),
      prix: prixBrut === '' ? null : Number(prixBrut),
      disponibilite: v('disponibilite') || 'disponible',
      description: v('description'),
      caracteristiques: lignes(v('caracteristiques')).map((l) => {
        const i = l.indexOf(':');
        return i < 0 ? { label: l, valeur: '' } : { label: l.slice(0, i).trim(), valeur: l.slice(i + 1).trim() };
      }),
      infos: lignes(v('infos')),
      photos: [...photosEnCours],
      statutPublication: form.elements.namedItem('publie').checked ? 'publie' : 'depublie'
    };

    if (bienEnEdition) {
      Object.assign(bienEnEdition, donnees);
      bienEnEdition.reference = donnees.reference || `SHI-IMM-${String(bienEnEdition.id).padStart(3, '0')}`;
      journaliser(`Bien « ${donnees.titre} » modifié`);
    } else {
      const id = nouvelId(db.biens);
      db.biens.push({ id, ...donnees, reference: donnees.reference || `SHI-IMM-${String(id).padStart(3, '0')}` });
      bienEnEdition = db.biens[db.biens.length - 1];
      $('#bien-id').value = bienEnEdition.id;
      $('#titre-panneau-bien').textContent = 'Modifier le bien';
      journaliser(`Bien « ${donnees.titre} » ajouté`);
    }

    if (!enregistrer(feedback, 'Le bien a été enregistré.')) return;
    renderBiens();
    majCompteurs();
  }

  function supprimerBien(id) {
    const bien = trouver(db.biens, id);
    if (!bien) return;
    db.biens = db.biens.filter((b) => b.id !== id);
    journaliser(`Bien « ${bien.titre} » supprimé`);
    sauverOuAlerter();
    if (bienEnEdition && bienEnEdition.id === id) fermerFormBien();
    renderBiens();
    majCompteurs();
  }

  function initBiens() {
    const tbody = $('#liste-biens-admin');
    if (!tbody) return;

    const lire = () => {
      etat.biens.recherche = $('#recherche-bien').value.trim();
      etat.biens.type = $('#filtre-admin-type').value;
      etat.biens.transaction = $('#filtre-admin-transaction').value;
      etat.biens.publication = $('#filtre-admin-publication').value;
      renderBiens();
    };
    const filtres = $('#filtres-admin-biens');
    filtres.addEventListener('input', lire);
    filtres.addEventListener('change', lire);
    filtres.addEventListener('submit', (e) => { e.preventDefault(); lire(); });

    $('#bouton-nouveau-bien').addEventListener('click', () => ouvrirFormBien(null));
    $('#bouton-annuler-bien').addEventListener('click', fermerFormBien);
    $('#bien-photos').addEventListener('change', ajouterPhotos);
    $('#bien-publie').addEventListener('change', (e) => {
      $('#libelle-publication').textContent = e.target.checked ? 'Publié sur le site public' : 'Non publié';
    });
    $('#apercu-photos').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-retirer]');
      if (!b) return;
      photosEnCours.splice(Number(b.dataset.retirer), 1);
      afficherApercus($('#apercu-photos'), photosEnCours, true);
    });
    $('#form-bien').addEventListener('submit', enregistrerBien);

    tbody.addEventListener('change', (e) => {
      const cb = e.target.closest('input[data-publication]');
      if (!cb) return;
      const bien = trouver(db.biens, Number(cb.dataset.publication));
      if (!bien) return;
      bien.statutPublication = cb.checked ? 'publie' : 'depublie';
      journaliser(`Bien « ${bien.titre} » ${cb.checked ? 'publié' : 'dépublié'}`);
      sauverOuAlerter();
      renderBiens();
    });

    tbody.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-action]');
      if (!b) return;
      const id = Number(b.dataset.id);
      if (b.dataset.action === 'modifier') ouvrirFormBien(id);
      if (b.dataset.action === 'supprimer') {
        const bien = trouver(db.biens, id);
        if (!bien) return;
        $('#suppression-titre').textContent = bien.titre;
        ouvrirModal('modal-suppression', () => supprimerBien(id));
      }
    });

    brancherModal('modal-suppression', 'bouton-confirmer-suppression', 'bouton-annuler-suppression');
    renderBiens();
  }

  /* ---------- Offres d'emploi ---------- */
  function actionsOffre(o) {
    const disponibles = {
      en_attente: ['accepter', 'refuser'],
      acceptee: ['publier'],
      publiee: ['depublier', 'expirer'],
      refusee: [],
      expiree: ['publier']
    }[o.statut] || [];
    const libelles = {
      accepter: 'Accepter', refuser: 'Refuser', publier: 'Publier',
      depublier: 'Dépublier', expirer: 'Marquer expirée'
    };
    return [['voir', 'Détails'], ...disponibles.map((a) => [a, libelles[a]]), ['modifier', 'Modifier'], ['supprimer', 'Supprimer']]
      .map(([action, libelle]) => `<button type="button" class="btn btn-ghost btn-small" data-action="${action}" data-id="${o.id}">${libelle}</button>`)
      .join('');
  }

  function renderOffres() {
    const tbody = $('#liste-offres-admin');
    if (!tbody) return;
    const f = etat.offres;
    const q = f.recherche.toLowerCase();
    const liste = db.offres.filter((o) =>
      (!f.statut || o.statut === f.statut) &&
      (!f.contrat || o.contrat === f.contrat) &&
      (!q || [o.poste, o.localisation, o.employeur?.entreprise].join(' ').toLowerCase().includes(q))
    );

    tbody.innerHTML = liste.map((o) => `
      <tr data-id="${o.id}">
        <td><strong>${esc(o.poste)}</strong></td>
        <td>${esc(o.employeur?.entreprise || '—')}<br><small>${esc(o.employeur?.responsable || '')}</small></td>
        <td>${esc(LIBELLES.contrat[o.contrat] || '')}</td>
        <td>${esc(o.localisation)}</td>
        <td>${o.postes}</td>
        <td>${formatDate(o.date)}</td>
        <td><span class="status ${CLASSES.offre[o.statut]}">${LIBELLES.offre[o.statut]}</span></td>
        <td><div class="table-actions">${actionsOffre(o)}</div></td>
      </tr>`).join('');

    const vide = $('#offres-vide');
    if (vide) vide.hidden = liste.length > 0;
  }

  function afficherDetailOffre(o) {
    offreAffichee = o.id;
    const set = (id, t) => {
      const el = document.getElementById(id);
      if (el) el.textContent = t;
    };
    const statut = $('#detail-statut');
    statut.textContent = LIBELLES.offre[o.statut];
    statut.className = `status ${CLASSES.offre[o.statut]}`;
    set('detail-poste', o.poste);
    set('detail-localisation', `📍 ${o.localisation}, Bénin`);
    set('detail-entreprise', o.employeur?.entreprise || '—');
    set('detail-responsable', o.employeur?.responsable || '—');
    set('detail-telephone', o.employeur?.telephone || '—');
    set('detail-email', o.employeur?.email || 'Non renseigné');
    $('#detail-description').innerHTML = paragraphes(o.description);
    $('#detail-missions').innerHTML = listeLi(o.missions);
    $('#detail-competences').innerHTML = listeLi(o.competences);
    set('detail-experience', o.experience || '—');
    set('detail-infos', o.infos || '—');
    set('detail-date-publication', o.datePublication ? formatDate(o.datePublication) : 'Non publiée');
    set('detail-date-expiration', o.expiration ? formatDate(o.expiration) : 'Aucune');
    $('#lien-candidatures-offre').href = `admin-candidatures.html?offre=${o.id}`;
    $('#panneau-detail-offre').hidden = false;
    $('#panneau-detail-offre').scrollIntoView({ behavior: 'smooth' });
  }

  function changerStatutOffre(o, statut, message) {
    o.statut = statut;
    journaliser(message);
    sauverOuAlerter();
    renderOffres();
    majCompteurs();
    if (offreAffichee === o.id) afficherDetailOffre(o);
  }

  function publierOffre(o) {
    const jour = aujourdhui();
    o.statut = 'publiee';
    o.datePublication = jour;
    if (!o.expiration || o.expiration < jour) o.expiration = ajouterJours(jour, 60);
    changerStatutOffre(o, 'publiee', `Offre « ${o.poste} » publiée`);
  }

  function ouvrirRefus(o) {
    offreEnRefus = o.id;
    $('#refus-offre-poste').textContent = o.poste;
    $('#motif-refus').value = '';
    $('#modal-refus-offre').hidden = false;
  }

  function ouvrirModifOffre(o) {
    offreEnEdition = o;
    $('#form-modifier-offre').reset();
    $('#modif-offre-id').value = o.id;
    $('#modif-poste').value = o.poste;
    $('#modif-nombre').value = o.postes;
    $('#modif-contrat').value = o.contrat;
    $('#modif-localisation').value = o.localisation;
    $('#modif-description').value = o.description;
    $('#modif-missions').value = (o.missions || []).join('\n');
    $('#modif-competences').value = (o.competences || []).join('\n');
    $('#modif-experience').value = o.experience || '';
    $('#modif-infos').value = o.infos || '';
    $('#modif-expiration').value = o.expiration || '';
    masquer($('#feedback-modifier-offre'));
    $('#panneau-modifier-offre').hidden = false;
    $('#panneau-modifier-offre').scrollIntoView({ behavior: 'smooth' });
  }

  function enregistrerModifOffre(e) {
    e.preventDefault();
    const form = e.target;
    const feedback = $('#feedback-modifier-offre');
    const v = (n) => form.elements.namedItem(n).value.trim();

    const manquant = ['poste', 'postes', 'localisation', 'description'].find((n) => !v(n));
    if (manquant) {
      form.elements.namedItem(manquant).focus();
      return montrerMessage(feedback, 'Merci de compléter les champs obligatoires.', false);
    }
    if (!offreEnEdition) return;

    const o = offreEnEdition;
    Object.assign(o, {
      poste: v('poste'),
      postes: Math.max(1, Number(v('postes')) || 1),
      contrat: v('contrat'),
      localisation: v('localisation'),
      description: v('description'),
      resume: v('description').slice(0, 160),
      missions: lignes(v('missions')),
      competences: lignes(v('competences')),
      experience: v('experience'),
      infos: v('infos'),
      expiration: v('expiration') || null
    });
    if (o.statut === 'publiee' && o.expiration && o.expiration < aujourdhui()) o.statut = 'expiree';

    journaliser(`Offre « ${o.poste} » modifiée`);
    if (!enregistrer(feedback, 'Les modifications ont été enregistrées.')) return;
    renderOffres();
    majCompteurs();
    if (offreAffichee === o.id) afficherDetailOffre(o);
  }

  function supprimerOffre(id) {
    const o = trouver(db.offres, id);
    if (!o) return;
    db.offres = db.offres.filter((x) => x.id !== id);
    journaliser(`Offre « ${o.poste} » supprimée`);
    sauverOuAlerter();
    if (offreAffichee === id) {
      offreAffichee = null;
      masquer($('#panneau-detail-offre'));
    }
    renderOffres();
    majCompteurs();
  }

  function initOffres() {
    const tbody = $('#liste-offres-admin');
    if (!tbody) return;

    const lire = () => {
      etat.offres.recherche = $('#recherche-offre').value.trim();
      etat.offres.statut = $('#filtre-offre-statut').value;
      etat.offres.contrat = $('#filtre-offre-contrat-admin').value;
      renderOffres();
    };
    const filtres = $('#filtres-admin-offres');
    filtres.addEventListener('input', lire);
    filtres.addEventListener('change', lire);
    filtres.addEventListener('submit', (e) => { e.preventDefault(); lire(); });

    tbody.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-action]');
      if (!b) return;
      const id = Number(b.dataset.id);
      const o = trouver(db.offres, id);
      if (!o) return;
      switch (b.dataset.action) {
        case 'voir': afficherDetailOffre(o); break;
        case 'accepter': changerStatutOffre(o, 'acceptee', `Offre « ${o.poste} » acceptée`); break;
        case 'publier': publierOffre(o); break;
        case 'depublier': changerStatutOffre(o, 'acceptee', `Offre « ${o.poste} » dépubliée`); break;
        case 'expirer': changerStatutOffre(o, 'expiree', `Offre « ${o.poste} » marquée expirée`); break;
        case 'refuser': ouvrirRefus(o); break;
        case 'modifier': ouvrirModifOffre(o); break;
        case 'supprimer':
          $('#suppression-offre-poste').textContent = o.poste;
          ouvrirModal('modal-suppression-offre', () => supprimerOffre(id));
          break;
      }
    });

    $('#bouton-fermer-detail').addEventListener('click', () => {
      offreAffichee = null;
      masquer($('#panneau-detail-offre'));
    });
    $('#bouton-annuler-modif-offre').addEventListener('click', () => masquer($('#panneau-modifier-offre')));
    $('#form-modifier-offre').addEventListener('submit', enregistrerModifOffre);

    $('#bouton-confirmer-refus').addEventListener('click', () => {
      const o = trouver(db.offres, offreEnRefus);
      fermerRefus();
      if (!o) return;
      o.statut = 'refusee';
      o.motif = $('#motif-refus').value.trim();
      journaliser(`Offre « ${o.poste} » refusée`);
      sauverOuAlerter();
      renderOffres();
      majCompteurs();
      if (offreAffichee === o.id) afficherDetailOffre(o);
    });
    $('#bouton-annuler-refus').addEventListener('click', fermerRefus);

    brancherModal('modal-suppression-offre', 'bouton-confirmer-suppression-offre', 'bouton-annuler-suppression-offre');
    renderOffres();
  }

  function fermerRefus() {
    $('#modal-refus-offre').hidden = true;
    offreEnRefus = null;
  }

  /* ---------- Candidatures ---------- */
  function renderCandidatures() {
    const tbody = $('#liste-candidatures-admin');
    if (!tbody) return;
    const f = etat.candidatures;
    const q = f.recherche.toLowerCase();
    const liste = db.candidatures.filter((c) =>
      (!f.statut || c.statut === f.statut) &&
      (!f.offre || String(c.offreId) === f.offre) &&
      (!q || [c.nom, c.poste, c.telephone, c.email].join(' ').toLowerCase().includes(q))
    );

    tbody.innerHTML = liste.map((c) => `
      <tr data-id="${c.id}">
        <td><strong>${esc(c.nom)}</strong><br><small>${esc(c.email || 'Sans e-mail')}</small></td>
        <td>${esc(c.poste)}</td>
        <td>${esc(c.telephone)}</td>
        <td>${formatDate(c.date)}</td>
        <td><span class="status ${CLASSES.candidature[c.statut]}">${LIBELLES.candidature[c.statut]}</span></td>
        <td>
          <div class="table-actions">
            <button type="button" class="btn btn-ghost btn-small" data-action="voir" data-id="${c.id}">Consulter</button>
            <button type="button" class="btn btn-ghost btn-small" data-action="supprimer" data-id="${c.id}">Supprimer</button>
          </div>
        </td>
      </tr>`).join('');

    const vide = $('#candidatures-vide');
    if (vide) vide.hidden = liste.length > 0;
  }

  function afficherDetailCandidature(c) {
    candidatureAffichee = c.id;
    const statut = $('#cand-statut-actuel');
    statut.textContent = LIBELLES.candidature[c.statut];
    statut.className = `status ${CLASSES.candidature[c.statut]}`;
    $('#cand-nom').textContent = c.nom;
    $('#cand-poste').textContent = c.poste;
    $('#cand-date').textContent = formatDate(c.date);
    $('#cand-telephone').textContent = c.telephone;
    $('#cand-email').textContent = c.email || 'Non renseigné';
    $('#cand-experience').innerHTML = paragraphes(c.experience);
    $('#cand-motivation').innerHTML = paragraphes(c.motivation || 'Aucun message de motivation.');
    $('#cand-nouveau-statut').value = c.statut;

    const numero = telWA(c.telephone);
    const wa = $('#cand-whatsapp');
    wa.href = lienWA(numero, `Bonjour ${c.nom}, nous avons bien reçu votre candidature pour le poste de ${c.poste}.`);
    wa.hidden = !numero;

    const mail = $('#cand-mail');
    mail.href = c.email ? `mailto:${c.email}?subject=${encodeURIComponent('Votre candidature : ' + c.poste)}` : '#';
    mail.hidden = !c.email;

    masquer($('#feedback-statut-candidature'));
    $('#panneau-detail-candidature').hidden = false;
    $('#panneau-detail-candidature').scrollIntoView({ behavior: 'smooth' });
  }

  function supprimerCandidature(id) {
    const c = trouver(db.candidatures, id);
    if (!c) return;
    db.candidatures = db.candidatures.filter((x) => x.id !== id);
    journaliser(`Candidature de « ${c.nom} » supprimée`);
    sauverOuAlerter();
    if (candidatureAffichee === id) {
      candidatureAffichee = null;
      masquer($('#panneau-detail-candidature'));
    }
    renderCandidatures();
    majCompteurs();
  }

  function initCandidatures() {
    const tbody = $('#liste-candidatures-admin');
    if (!tbody) return;

    const selectOffre = $('#filtre-cand-offre');
    selectOffre.innerHTML = '<option value="">Toutes les offres</option>' +
      db.offres.map((o) => `<option value="${o.id}">${esc(o.poste)}</option>`).join('');
    const preOffre = new URLSearchParams(window.location.search).get('offre') || '';
    etat.candidatures.offre = preOffre;
    selectOffre.value = preOffre;

    const lire = () => {
      etat.candidatures.recherche = $('#recherche-candidature').value.trim();
      etat.candidatures.statut = $('#filtre-cand-statut').value;
      etat.candidatures.offre = selectOffre.value;
      renderCandidatures();
    };
    const filtres = $('#filtres-admin-candidatures');
    filtres.addEventListener('input', lire);
    filtres.addEventListener('change', lire);
    filtres.addEventListener('submit', (e) => { e.preventDefault(); lire(); });

    tbody.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-action]');
      if (!b) return;
      const id = Number(b.dataset.id);
      const c = trouver(db.candidatures, id);
      if (!c) return;
      if (b.dataset.action === 'voir') afficherDetailCandidature(c);
      if (b.dataset.action === 'supprimer') {
        $('#suppression-candidature-nom').textContent = c.nom;
        ouvrirModal('modal-suppression-candidature', () => supprimerCandidature(id));
      }
    });

    $('#bouton-fermer-candidature').addEventListener('click', () => {
      candidatureAffichee = null;
      masquer($('#panneau-detail-candidature'));
    });

    $('#form-statut-candidature').addEventListener('submit', (e) => {
      e.preventDefault();
      const c = trouver(db.candidatures, candidatureAffichee);
      if (!c) return;
      c.statut = $('#cand-nouveau-statut').value;
      journaliser(`Candidature de « ${c.nom} » : statut « ${LIBELLES.candidature[c.statut]} »`);
      if (!enregistrer($('#feedback-statut-candidature'), 'Le statut a été mis à jour.')) return;
      afficherDetailCandidature(c);
      renderCandidatures();
      majCompteurs();
    });

    brancherModal('modal-suppression-candidature', 'bouton-confirmer-suppression-candidature', 'bouton-annuler-suppression-candidature');
    renderCandidatures();
  }

  /* ---------- Services internationaux ---------- */
  function renderServices() {
    const tbody = $('#liste-services-admin');
    if (!tbody) return;
    const f = etat.services;
    const q = f.recherche.toLowerCase();
    const liste = db.services.filter((s) =>
      (!f.publication || (f.publication === 'publie') === s.publie) &&
      (!q || [s.titre, s.resume, s.description].join(' ').toLowerCase().includes(q))
    );

    tbody.innerHTML = liste.map((s) => `
      <tr data-id="${s.id}">
        <td><img src="${esc(s.image)}" alt="" class="table-thumb"></td>
        <td><strong>${esc(s.titre)}</strong></td>
        <td>${esc(s.resume)}</td>
        <td>
          <label class="switch">
            <input type="checkbox" data-publier-service="${s.id}" ${s.publie ? 'checked' : ''}>
            <span class="switch-slider"><span class="visually-hidden">Publier ou dépublier ${esc(s.titre)}</span></span>
          </label>
        </td>
        <td>
          <div class="table-actions">
            <button type="button" class="btn btn-ghost btn-small" data-action="modifier" data-id="${s.id}">Modifier</button>
            <button type="button" class="btn btn-ghost btn-small" data-action="supprimer" data-id="${s.id}">Supprimer</button>
          </div>
        </td>
      </tr>`).join('');

    const vide = $('#services-vide');
    if (vide) vide.hidden = liste.length > 0;
  }

  function ouvrirFormService(id) {
    $('#form-service').reset();
    serviceEnEdition = id ? trouver(db.services, id) : null;
    $('#service-id').value = serviceEnEdition ? serviceEnEdition.id : '';
    $('#titre-panneau-service').textContent = serviceEnEdition ? 'Modifier le service' : 'Ajouter un service';

    if (serviceEnEdition) {
      const s = serviceEnEdition;
      $('#service-titre').value = s.titre;
      $('#service-resume').value = s.resume;
      $('#service-description').value = s.description;
      $('#service-conditions').value = (s.conditions || []).join('\n');
      $('#service-alt').value = s.alt || '';
      $('#service-publie').checked = s.publie;
      imageServiceEnCours = s.image;
    } else {
      $('#service-publie').checked = true;
      imageServiceEnCours = '';
    }

    $('#libelle-publication-service').textContent = $('#service-publie').checked ? 'Publié sur le site public' : 'Non publié';
    afficherApercus($('#apercu-service-image'), imageServiceEnCours ? [imageServiceEnCours] : [], false);
    masquer($('#feedback-service'));
    $('#panneau-service').hidden = false;
    $('#panneau-service').scrollIntoView({ behavior: 'smooth' });
  }

  function fermerFormService() {
    $('#panneau-service').hidden = true;
    serviceEnEdition = null;
    imageServiceEnCours = '';
  }

  async function choisirImageService(e) {
    const feedback = $('#feedback-service');
    const f = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!f) return;
    if (!TYPES_IMAGE.includes(f.type)) return montrerMessage(feedback, 'L\'image doit être au format JPG ou PNG.', false);
    if (f.size > PHOTO_MAX) return montrerMessage(feedback, 'L\'image dépasse 3 Mo.', false);
    imageServiceEnCours = await lireFichier(f);
    afficherApercus($('#apercu-service-image'), [imageServiceEnCours], false);
  }

  function enregistrerService(e) {
    e.preventDefault();
    const form = e.target;
    const feedback = $('#feedback-service');
    const v = (n) => form.elements.namedItem(n).value.trim();

    const manquant = ['titre', 'resume', 'description', 'alt'].find((n) => !v(n));
    if (manquant) {
      form.elements.namedItem(manquant).focus();
      return montrerMessage(feedback, 'Merci de compléter les champs obligatoires.', false);
    }
    if (v('resume').length > 200) {
      return montrerMessage(feedback, 'Le résumé ne doit pas dépasser 200 caractères.', false);
    }

    const donnees = {
      titre: v('titre'),
      resume: v('resume'),
      description: v('description'),
      conditions: lignes(v('conditions')),
      alt: v('alt'),
      image: imageServiceEnCours || 'logo-shilo.png',
      publie: form.elements.namedItem('publie').checked
    };

    if (serviceEnEdition) {
      Object.assign(serviceEnEdition, donnees);
      journaliser(`Service « ${donnees.titre} » modifié`);
    } else {
      const id = nouvelId(db.services);
      db.services.push({ id, ...donnees });
      serviceEnEdition = db.services[db.services.length - 1];
      $('#service-id').value = serviceEnEdition.id;
      $('#titre-panneau-service').textContent = 'Modifier le service';
      journaliser(`Service « ${donnees.titre} » ajouté`);
    }

    if (!enregistrer(feedback, 'Le service a été enregistré.')) return;
    renderServices();
  }

  function supprimerService(id) {
    const s = trouver(db.services, id);
    if (!s) return;
    db.services = db.services.filter((x) => x.id !== id);
    journaliser(`Service « ${s.titre} » supprimé`);
    sauverOuAlerter();
    if (serviceEnEdition && serviceEnEdition.id === id) fermerFormService();
    renderServices();
  }

  function initServices() {
    const tbody = $('#liste-services-admin');
    if (!tbody) return;

    const lire = () => {
      etat.services.recherche = $('#recherche-service').value.trim();
      etat.services.publication = $('#filtre-service-publication').value;
      renderServices();
    };
    const filtres = $('#filtres-admin-services');
    filtres.addEventListener('input', lire);
    filtres.addEventListener('change', lire);
    filtres.addEventListener('submit', (e) => { e.preventDefault(); lire(); });

    $('#bouton-nouveau-service').addEventListener('click', () => ouvrirFormService(null));
    $('#bouton-annuler-service').addEventListener('click', fermerFormService);
    $('#service-image').addEventListener('change', choisirImageService);
    $('#service-publie').addEventListener('change', (e) => {
      $('#libelle-publication-service').textContent = e.target.checked ? 'Publié sur le site public' : 'Non publié';
    });
    $('#form-service').addEventListener('submit', enregistrerService);

    tbody.addEventListener('change', (e) => {
      const cb = e.target.closest('input[data-publier-service]');
      if (!cb) return;
      const s = trouver(db.services, Number(cb.dataset.publierService));
      if (!s) return;
      s.publie = cb.checked;
      journaliser(`Service « ${s.titre} » ${cb.checked ? 'publié' : 'dépublié'}`);
      sauverOuAlerter();
      renderServices();
    });

    tbody.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-action]');
      if (!b) return;
      const id = Number(b.dataset.id);
      const s = trouver(db.services, id);
      if (!s) return;
      if (b.dataset.action === 'modifier') ouvrirFormService(id);
      if (b.dataset.action === 'supprimer') {
        $('#suppression-service-titre').textContent = s.titre;
        ouvrirModal('modal-suppression-service', () => supprimerService(id));
      }
    });

    brancherModal('modal-suppression-service', 'bouton-confirmer-suppression-service', 'bouton-annuler-suppression-service');
    renderServices();
  }

  /* ---------- Messages ---------- */
  function renderMessages() {
    const tbody = $('#liste-messages-admin');
    if (!tbody) return;
    const f = etat.messages;
    const q = f.recherche.toLowerCase();
    const liste = db.messages.filter((m) =>
      (!f.statut || m.statut === f.statut) &&
      (!f.objet || m.objet === f.objet) &&
      (!q || [m.nom, m.email, m.telephone, m.message].join(' ').toLowerCase().includes(q))
    );

    tbody.innerHTML = liste.map((m) => `
      <tr data-id="${m.id}" class="${m.statut === 'nouveau' ? 'ligne-non-lue' : ''}">
        <td><strong>${esc(m.nom)}</strong><br><small>${esc(m.email || m.telephone || '')}</small></td>
        <td>${esc(LIBELLES.objet[m.objet] || m.objet)}</td>
        <td>${esc(m.message.length > 90 ? m.message.slice(0, 90) + '…' : m.message)}</td>
        <td>${formatDate(m.date)}</td>
        <td><span class="status ${CLASSES.message[m.statut]}">${LIBELLES.message[m.statut]}</span></td>
        <td>
          <div class="table-actions">
            <button type="button" class="btn btn-ghost btn-small" data-action="voir" data-id="${m.id}">Lire</button>
            <button type="button" class="btn btn-ghost btn-small" data-action="supprimer" data-id="${m.id}">Supprimer</button>
          </div>
        </td>
      </tr>`).join('');

    const vide = $('#messages-vide');
    if (vide) vide.hidden = liste.length > 0;
  }

  function afficherDetailMessage(m) {
    messageAffiche = m.id;
    const statut = $('#message-statut-actuel');
    statut.textContent = LIBELLES.message[m.statut];
    statut.className = `status ${CLASSES.message[m.statut]}`;
    $('#message-objet').textContent = LIBELLES.objet[m.objet] || m.objet;
    $('#message-date').textContent = formatDate(m.date);
    $('#message-nom').textContent = m.nom;
    $('#message-telephone').textContent = m.telephone || 'Non renseigné';
    $('#message-email').textContent = m.email || 'Non renseigné';
    $('#message-texte').innerHTML = paragraphes(m.message);

    const numero = telWA(m.telephone);
    const mail = $('#message-repondre-mail');
    const wa = $('#message-repondre-whatsapp');
    mail.href = m.email ? `mailto:${m.email}?subject=${encodeURIComponent('Re : ' + (LIBELLES.objet[m.objet] || 'votre message'))}` : '#';
    mail.hidden = !m.email;
    wa.href = lienWA(numero, `Bonjour ${m.nom}, suite à votre message sur le site SHILO.`);
    wa.hidden = !numero;
    $('#message-sans-contact').hidden = Boolean(m.email || numero);

    $('#panneau-detail-message').hidden = false;
    $('#panneau-detail-message').scrollIntoView({ behavior: 'smooth' });
  }

  function changerStatutMessage(m, statut) {
    m.statut = statut;
    journaliser(`Message de « ${m.nom} » : ${LIBELLES.message[statut].toLowerCase()}`);
    sauverOuAlerter();
    renderMessages();
    majCompteurs();
    afficherDetailMessage(m);
  }

  function supprimerMessage(id) {
    const m = trouver(db.messages, id);
    if (!m) return;
    db.messages = db.messages.filter((x) => x.id !== id);
    journaliser(`Message de « ${m.nom} » supprimé`);
    sauverOuAlerter();
    if (messageAffiche === id) {
      messageAffiche = null;
      masquer($('#panneau-detail-message'));
    }
    renderMessages();
    majCompteurs();
  }

  function initMessages() {
    const tbody = $('#liste-messages-admin');
    if (!tbody) return;

    const lire = () => {
      etat.messages.recherche = $('#recherche-message').value.trim();
      etat.messages.statut = $('#filtre-message-statut').value;
      etat.messages.objet = $('#filtre-message-objet').value;
      renderMessages();
    };
    const filtres = $('#filtres-admin-messages');
    filtres.addEventListener('input', lire);
    filtres.addEventListener('change', lire);
    filtres.addEventListener('submit', (e) => { e.preventDefault(); lire(); });

    tbody.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-action]');
      if (!b) return;
      const id = Number(b.dataset.id);
      const m = trouver(db.messages, id);
      if (!m) return;
      if (b.dataset.action === 'voir') {
        if (m.statut === 'nouveau') {
          m.statut = 'lu';
          sauverOuAlerter();
          renderMessages();
          majCompteurs();
        }
        afficherDetailMessage(m);
      }
      if (b.dataset.action === 'supprimer') {
        $('#suppression-message-nom').textContent = m.nom;
        ouvrirModal('modal-suppression-message', () => supprimerMessage(id));
      }
    });

    $('#bouton-fermer-message').addEventListener('click', () => {
      messageAffiche = null;
      masquer($('#panneau-detail-message'));
    });
    $('#bouton-marquer-lu').addEventListener('click', () => {
      const m = trouver(db.messages, messageAffiche);
      if (m) changerStatutMessage(m, 'lu');
    });
    $('#bouton-marquer-traite').addEventListener('click', () => {
      const m = trouver(db.messages, messageAffiche);
      if (m) changerStatutMessage(m, 'traite');
    });

    brancherModal('modal-suppression-message', 'bouton-confirmer-suppression-message', 'bouton-annuler-suppression-message');
    renderMessages();
  }

  /* ---------- Paramètres du site ---------- */
  function remplirParametres() {
    const p = db.parametres;
    const champs = ['nom', 'telephone', 'whatsapp', 'email', 'adresse', 'carte', 'facebook', 'instagram', 'linkedin', 'horaires'];
    const form = $('#form-parametres');
    champs.forEach((c) => { form.elements.namedItem(c).value = p[c] || ''; });
    logoEnCours = null;
    afficherApercus($('#apercu-logo'), [p.logo || 'logo-shilo.png'], false);
  }

  function enregistrerParametres(e) {
    e.preventDefault();
    const form = e.target;
    const feedback = $('#feedback-parametres');
    const v = (n) => form.elements.namedItem(n).value.trim();

    const manquant = ['nom', 'telephone', 'whatsapp', 'email'].find((n) => !v(n));
    if (manquant) {
      form.elements.namedItem(manquant).focus();
      return montrerMessage(feedback, 'Merci de compléter les champs obligatoires.', false);
    }
    if (!emailValide(v('email'))) {
      return montrerMessage(feedback, "L'adresse e-mail publique est invalide.", false);
    }
    if (v('carte') && !/<iframe[\s>]/i.test(v('carte'))) {
      return montrerMessage(feedback, 'Le lien de carte doit être le code « Intégrer une carte » fourni par Google Maps.', false);
    }

    const p = db.parametres;
    ['nom', 'telephone', 'whatsapp', 'email', 'adresse', 'carte', 'facebook', 'instagram', 'linkedin', 'horaires'].forEach((c) => {
      p[c] = c === 'horaires' ? String(form.elements.namedItem(c).value).trim() : v(c);
    });
    if (logoEnCours) p.logo = logoEnCours;

    journaliser('Paramètres du site mis à jour');
    if (!enregistrer(feedback, 'Les paramètres ont été enregistrés.')) return;
    logoEnCours = null;
  }

  function initParametres() {
    const form = $('#form-parametres');
    if (!form) return;
    remplirParametres();

    form.addEventListener('reset', () => setTimeout(remplirParametres, 0));

    $('#param-logo').addEventListener('change', async (e) => {
      const feedback = $('#feedback-parametres');
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      if (!TYPES_IMAGE.includes(f.type)) return montrerMessage(feedback, 'Le logo doit être au format JPG ou PNG.', false);
      if (f.size > LOGO_MAX) return montrerMessage(feedback, 'Le logo dépasse 2 Mo.', false);
      logoEnCours = await lireFichier(f);
      afficherApercus($('#apercu-logo'), [logoEnCours], false);
    });

    form.addEventListener('submit', enregistrerParametres);
  }

  /* ---------- Pages du site (textes modifiables) ---------- */
  function lierFormulaire(idForm, idFeedback, champs, cible, messageJournal) {
    const form = document.getElementById(idForm);
    if (!form) return;
    const feedback = document.getElementById(idFeedback);

    champs.forEach(([nom, cle]) => {
      form.elements.namedItem(nom).value = cible[cle] ?? '';
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const manquant = champs.find(([nom, , requis]) => requis && !form.elements.namedItem(nom).value.trim());
      if (manquant) {
        form.elements.namedItem(manquant[0]).focus();
        return montrerMessage(feedback, 'Merci de compléter les champs obligatoires.', false);
      }
      champs.forEach(([nom, cle]) => {
        cible[cle] = form.elements.namedItem(nom).value.trim();
      });
      journaliser(messageJournal);
      enregistrer(feedback, 'Les modifications ont été enregistrées.');
    });
  }

  function initPages() {
    lierFormulaire('form-page-accueil', 'feedback-page-accueil', [
      ['titre', 'titre', true], ['slogan', 'slogan', true],
      ['introduction', 'introduction', false], ['presentation', 'presentation', false]
    ], db.pages.accueil, 'Page Accueil mise à jour');

    lierFormulaire('form-page-apropos', 'feedback-page-apropos', [
      ['presentation', 'presentation', true], ['historique', 'historique', false],
      ['mission', 'mission', true], ['vision', 'vision', true],
      ['valeurs', 'valeurs', false], ['engagements', 'engagements', false]
    ], db.pages.apropos, 'Page À propos mise à jour');

    lierFormulaire('form-page-placement', 'feedback-page-placement', [
      ['introduction', 'introduction', false], ['employeurs', 'employeurs', false], ['candidats', 'candidats', false]
    ], db.pages.placement, 'Page Placement de personnel mise à jour');

    lierFormulaire('form-page-services', 'feedback-page-services', [
      ['presentation', 'presentation', true]
    ], db.pages.services, 'Page Services internationaux mise à jour');

    lierFormulaire('form-presentation-services', 'feedback-presentation-services', [
      ['presentation', 'presentation', true]
    ], db.pages.services, 'Présentation des services internationaux mise à jour');

    lierFormulaire('form-page-contact', 'feedback-page-contact', [
      ['introduction', 'introduction', false], ['confirmation', 'confirmation', false]
    ], db.pages.contact, 'Page Contact mise à jour');
  }

  /* ---------- Démarrage ---------- */
  function init() {
    if (!protegerPage()) return;
    marquerExpirees();
    initConnexion();
    initCommun();
    initTableauDeBord();
    initBiens();
    initOffres();
    initCandidatures();
    initServices();
    initMessages();
    initParametres();
    initPages();

    const photos = $('#apercu-photos');
    if (photos) {
      photos.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-retirer]');
        if (!b) return;
        photosEnCours.splice(Number(b.dataset.retirer), 1);
        afficherApercus(photos, photosEnCours, true);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();