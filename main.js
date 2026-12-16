/* =====================================================
   SHILO Global International Service — main.js (site public)
   Lit et écrit les données partagées avec l'espace administrateur
   (clé localStorage « shilo_demo_v1 »).
   ===================================================== */
(function () {
  'use strict';

  const CLE_STOCKAGE = 'shilo_demo_v1';
  const WHATSAPP_PAR_DEFAUT = '22900000000';
  const CV_ACTIF = false; // passera à true quand le dépôt de CV sera disponible (version PHP/MySQL)

  const LIBELLES_TYPE = {
    villa: 'Villa', appartement: 'Appartement', maison: 'Maison',
    terrain: 'Terrain', commerce: 'Local commercial'
  };
  const LIBELLES_CONTRAT = {
    cdi: 'CDI', cdd: 'CDD', stage: 'Stage', interim: 'Intérim',
    prestation: 'Prestation / mission', autre: 'Autre'
  };
  const LIBELLES_TRANSACTION = { location: 'Location', vente: 'Vente' };

  /* ---------- Données de départ (utilisées si rien n'est encore enregistré) ---------- */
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
      stocke = JSON.parse(localStorage.getItem(CLE_STOCKAGE));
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

  function sauvegarder() {
    try {
      localStorage.setItem(CLE_STOCKAGE, JSON.stringify(db));
    } catch (e) {
      console.warn("Impossible d'enregistrer les données localement.", e);
    }
  }

  let db = charger();

  /* ---------- Outils ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const el = (id) => document.getElementById(id);

  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const nouvelId = (liste) => liste.reduce((max, x) => Math.max(max, x.id), 0) + 1;
  const aujourdhui = () => new Date().toLocaleDateString('en-CA');
  const formatDate = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('fr-FR');
  const formatPrix = (b) => (b.prix == null
    ? 'Prix sur demande'
    : `${Number(b.prix).toLocaleString('fr-FR')} FCFA${b.transaction === 'location' ? ' / mois' : ''}`);
  const numeroWA = () => String(db.parametres.whatsapp || '').replace(/\D/g, '') || WHATSAPP_PAR_DEFAUT;
  const telLien = (t) => String(t || '').replace(/[^\d+]/g, '');
  const lienWhatsApp = (message) => `https://wa.me/${numeroWA()}?text=${encodeURIComponent(message)}`;
  const paragraphes = (texte) => String(texte || '')
    .split(/\n\s*\n/)
    .filter((p) => p.trim())
    .map((p) => `<p>${esc(p.trim())}</p>`)
    .join('');
  const listeLi = (items) => (items || []).map((x) => `<li>${esc(x)}</li>`).join('');
  const lignes = (texte) => String(texte || '').split('\n').map((x) => x.trim()).filter(Boolean);
  const emailValide = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const estPubliee = (o) => o.statut === 'publiee' && (!o.expiration || o.expiration >= aujourdhui());
  const biensPublies = () => db.biens.filter((b) => b.statutPublication === 'publie');
  const setText = (sel, texte) => {
    const e = $(sel);
    if (e) e.textContent = texte || '';
  };

  function afficherMessage(elt, texte, ok) {
    if (!elt) return;
    elt.textContent = texte;
    elt.classList.toggle('is-success', ok);
    elt.classList.toggle('is-error', !ok);
    elt.hidden = false;
  }

  function validerChamps(form, noms) {
    let premier = null;
    noms.forEach((nom) => {
      const champ = form.elements.namedItem(nom);
      if (!champ) return;
      const vide = !String(champ.value).trim();
      champ.setAttribute('aria-invalid', String(vide));
      if (vide && !premier) premier = champ;
    });
    if (premier) premier.focus();
    return !premier;
  }

  function afficherIntrouvable(lien, message, libelle) {
    const main = $('main');
    if (!main) return;
    main.innerHTML = `
      <section class="section">
        <div class="container narrow">
          <div class="empty-state">
            <p>${esc(message)}</p>
            <a href="${lien}" class="btn btn-primary">${esc(libelle)}</a>
          </div>
        </div>
      </section>`;
  }

  /* ---------- Menu mobile ---------- */
  function initMenu() {
    const bouton = $('.menu-toggle');
    const nav = el('main-nav');
    if (!bouton || !nav) return;
    bouton.addEventListener('click', () => {
      const ouvert = nav.classList.toggle('open');
      bouton.setAttribute('aria-expanded', String(ouvert));
    });
  }

  /* ---------- Textes modifiables (pages publiques) ---------- */
  function appliquerTextes() {
    const pa = db.pages;

    if ($('.hero')) {
      setText('.hero h1', pa.accueil.titre);
      setText('.hero-tagline', pa.accueil.slogan);
      setText('.hero-text', pa.accueil.introduction);
      const bloc = $('.about-preview-text');
      if (bloc && bloc.querySelector('h2')) {
        bloc.querySelectorAll('p').forEach((p) => p.remove());
        bloc.querySelector('h2').insertAdjacentHTML('afterend', paragraphes(pa.accueil.presentation));
      }
    }

    if (el('apropos-presentation')) {
      el('apropos-presentation').innerHTML = paragraphes(pa.apropos.presentation);
      el('apropos-historique').innerHTML = paragraphes(pa.apropos.historique);
      setText('#apropos-mission', pa.apropos.mission);
      setText('#apropos-vision', pa.apropos.vision);
      el('apropos-valeurs').innerHTML = lignes(pa.apropos.valeurs).map(carteValeur).join('');
      el('apropos-engagements').innerHTML = listeLi(lignes(pa.apropos.engagements));
    }

    if (el('form-offre-employeur')) {
      setText('.page-banner-text', pa.placement.introduction);
      setText('#employeurs .section-intro', pa.placement.employeurs);
      setText('#candidats .section-intro', pa.placement.candidats);
    }

    if (el('services-presentation')) {
      el('services-presentation').innerHTML = paragraphes(pa.services.presentation);
    }

    if (el('form-contact')) {
      setText('.page-banner-text', pa.contact.introduction);
    }
  }

  function carteValeur(ligne) {
    const i = ligne.indexOf(':');
    const titre = i < 0 ? ligne : ligne.slice(0, i).trim();
    const texte = i < 0 ? '' : ligne.slice(i + 1).trim();
    return `<article class="card value-card"><h3>${esc(titre)}</h3>${texte ? `<p>${esc(texte)}</p>` : ''}</article>`;
  }

  /* ---------- Paramètres du site (coordonnées, réseaux, logo, liens) ---------- */
  function appliquerParametres() {
    const p = db.parametres;

    if (p.logo) $$('.logo img').forEach((img) => { img.src = p.logo; });

    // Liens WhatsApp : on conserve le message prérempli, on change le numéro
    $$('a[href^="https://wa.me/"]').forEach((a) => {
      try {
        const url = new URL(a.href);
        url.pathname = '/' + numeroWA();
        a.href = url.toString();
      } catch (e) { /* lien mal formé : on le laisse tel quel */ }
    });

    // Liens téléphone
    $$('a[href^="tel:"]').forEach((a) => {
      if (telLien(p.telephone)) a.href = 'tel:' + telLien(p.telephone);
      if (/^[+\d\s]+$/.test(a.textContent.trim()) && p.telephone) a.textContent = p.telephone;
    });

    // Liens e-mail
    $$('a[href^="mailto:"]').forEach((a) => {
      if (!p.email) return;
      a.href = 'mailto:' + p.email;
      if (a.textContent.includes('@')) a.textContent = p.email;
    });

    // Réseaux sociaux : un réseau vide est masqué
    const reseaux = { facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn' };
    $$('.social-links li').forEach((li) => {
      const a = li.querySelector('a');
      if (!a) return;
      const cle = Object.keys(reseaux).find((k) => reseaux[k] === a.textContent.trim());
      if (!cle) return;
      li.hidden = !p[cle];
      if (p[cle]) a.href = p[cle];
    });
  }

  /* ---------- Page Contact : coordonnées, carte, horaires ---------- */
  function appliquerContact() {
    const p = db.parametres;

    const coord = el('contact-coordonnees');
    if (coord) {
      coord.innerHTML = `
        <li><span class="contact-label">Téléphone</span><a href="tel:${esc(telLien(p.telephone))}">${esc(p.telephone)}</a></li>
        <li><span class="contact-label">WhatsApp</span><a href="https://wa.me/${numeroWA()}" target="_blank" rel="noopener">${esc(p.whatsapp)}</a></li>
        <li><span class="contact-label">E-mail</span><a href="mailto:${esc(p.email)}">${esc(p.email)}</a></li>
        <li><span class="contact-label">Adresse</span><span id="contact-adresse">${esc(p.adresse)}</span></li>`;
    }

    // Carte : seul un code d'intégration Google Maps est accepté
    const sectionCarte = el('localisation');
    if (sectionCarte) {
      const iframe = sectionCarte.querySelector('iframe');
      const m = String(p.carte || '').match(/src="([^"]+)"/i);
      const src = m ? m[1].replace(/&amp;/g, '&') : '';
      if (iframe && src.startsWith('https://www.google.com/maps/')) {
        iframe.src = src;
        sectionCarte.hidden = false;
      } else {
        sectionCarte.hidden = true;
      }
    }

    // Horaires : ajoutés sous les coordonnées s'ils sont renseignés
    const infos = $('.contact-infos');
    if (infos) {
      const ancien = el('contact-horaires');
      if (ancien) ancien.remove();
      if (p.horaires) {
        infos.insertAdjacentHTML('beforeend',
          `<div id="contact-horaires"><h3>Horaires</h3><p>${lignes(p.horaires).map((l) => esc(l)).join('<br>')}</p></div>`);
      }
    }
  }

  /* ---------- Biens immobiliers ---------- */
  function carteBien(b) {
    return `
      <article class="card bien-card" data-type="${esc(b.type)}" data-localisation="${esc(b.localisation)}"
               data-transaction="${esc(b.transaction)}" data-prix="${b.prix ?? ''}">
        <img src="${esc(b.photos[0])}" alt="${esc(b.titre)}" class="bien-photo">
        <div class="bien-body">
          <span class="badge">${LIBELLES_TRANSACTION[b.transaction] || ''}</span>
          <span class="badge badge-muted">${LIBELLES_TYPE[b.type] || ''}</span>
          <h3>${esc(b.titre)}</h3>
          <p class="bien-localisation">📍 ${esc(b.localisation)}, Bénin</p>
          <p class="bien-prix">${formatPrix(b)}</p>
          <a href="details-bien.html?id=${b.id}" class="btn btn-outline btn-block">Voir les détails</a>
        </div>
      </article>`;
  }

  function filtrerBiens(biens, f) {
    return biens.filter((b) =>
      (!f.type || b.type === f.type) &&
      (!f.localisation || b.localisation.toLowerCase().includes(f.localisation.toLowerCase())) &&
      (!f.transaction || b.transaction === f.transaction) &&
      (!f.prixMax || b.prix == null || b.prix <= Number(f.prixMax))
    );
  }

  function initAccueil() {
    const zone = el('selection-immobiliere');
    if (!zone) return;
    zone.innerHTML = biensPublies().slice(0, 3).map(carteBien).join('');
  }

  function initImmobilier() {
    const liste = el('liste-biens');
    const form = el('filtres-immobilier');
    if (!liste || !form) return;
    const compteur = el('resultats-compteur');
    const aucun = el('aucun-resultat');

    const lireFiltres = () => ({
      type: form.elements.namedItem('type').value,
      localisation: form.elements.namedItem('localisation').value.trim(),
      transaction: form.elements.namedItem('transaction').value,
      prixMax: form.elements.namedItem('prixMax').value
    });

    const afficher = () => {
      const resultats = filtrerBiens(biensPublies(), lireFiltres());
      liste.innerHTML = resultats.map(carteBien).join('');
      compteur.textContent = resultats.length === 1 ? '1 bien trouvé' : `${resultats.length} biens trouvés`;
      aucun.hidden = resultats.length > 0;
    };

    form.addEventListener('submit', (e) => { e.preventDefault(); afficher(); });
    form.addEventListener('reset', () => setTimeout(afficher, 0));
    afficher();
  }

  function afficherGalerie(photos, titre) {
    const principale = el('photo-principale');
    const miniatures = el('miniatures');
    if (!principale || !miniatures) return;

    principale.src = photos[0];
    principale.alt = titre;
    miniatures.hidden = photos.length < 2;
    miniatures.innerHTML = photos.map((src, i) => `
      <button type="button" class="thumb${i === 0 ? ' active' : ''}" aria-label="Afficher la photo ${i + 1}">
        <img src="${esc(src)}" alt="">
      </button>`).join('');

    $$('.thumb', miniatures).forEach((btn, i) => {
      btn.addEventListener('click', () => {
        principale.src = photos[i];
        $$('.thumb', miniatures).forEach((t) => t.classList.toggle('active', t === btn));
      });
    });
  }

  function initFicheBien() {
    if (!el('fiche-bien')) return;

    const id = Number(new URLSearchParams(window.location.search).get('id'));
    const bien = db.biens.find((b) => b.id === id && b.statutPublication === 'publie');
    if (!bien) {
      return afficherIntrouvable('immobilier.html', "Ce bien n'est plus disponible.", 'Voir les autres biens');
    }

    document.title = `SHILO Global International Service | ${bien.titre}`;
    setText('#breadcrumb-titre', bien.titre);
    setText('#fiche-bien .bien-summary .badge', LIBELLES_TRANSACTION[bien.transaction]);
    setText('#bien-titre', bien.titre);
    setText('#bien-localisation', `📍 ${bien.localisation}, Bénin`);
    setText('#bien-prix', formatPrix(bien));
    setText('#bien-reference', bien.reference);
    el('bien-description').innerHTML = paragraphes(bien.description);
    el('bien-infos-complementaires').innerHTML = listeLi(bien.infos);
    el('bien-caracteristiques').innerHTML = bien.caracteristiques
      .map((c) => `<div><dt>${esc(c.label)}</dt><dd>${esc(c.valeur)}</dd></div>`).join('');
    el('bouton-whatsapp-bien').href = lienWhatsApp(
      `Bonjour SHILO, je suis intéressé(e) par le bien "${bien.titre}" (réf. ${bien.reference}).`
    );
    afficherGalerie(bien.photos, bien.titre);
  }

  /* ---------- Placement de personnel ---------- */
  function carteOffre(o) {
    const pluriel = o.postes > 1 ? 's' : '';
    return `
      <article class="card offre-card" data-contrat="${esc(o.contrat)}" data-localisation="${esc(o.localisation)}">
        <div class="offre-header">
          <span class="badge">${LIBELLES_CONTRAT[o.contrat] || ''}</span>
          <span class="offre-date">Publiée le ${formatDate(o.datePublication || o.date)}</span>
        </div>
        <h3>${esc(o.poste)}</h3>
        <p class="offre-localisation">📍 ${esc(o.localisation)}, Bénin</p>
        <p class="offre-postes">${o.postes} poste${pluriel} disponible${pluriel}</p>
        <p>${esc(o.resume)}</p>
        <a href="details-offre.html?id=${o.id}" class="btn btn-outline btn-block">Voir l'offre</a>
      </article>`;
  }

  function initListeOffres() {
    const liste = el('liste-offres');
    if (!liste) return;
    const champContrat = el('filtre-offre-contrat');
    const champLoc = el('filtre-offre-localisation');
    const compteur = el('offres-compteur');
    const aucune = el('aucune-offre');

    const afficher = () => {
      const contrat = champContrat.value;
      const loc = champLoc.value.trim().toLowerCase();
      const resultats = db.offres
        .filter(estPubliee)
        .filter((o) => (!contrat || o.contrat === contrat) &&
                       (!loc || o.localisation.toLowerCase().includes(loc)));
      liste.innerHTML = resultats.map(carteOffre).join('');
      compteur.textContent = resultats.length === 1 ? '1 offre disponible' : `${resultats.length} offres disponibles`;
      aucune.hidden = resultats.length > 0;
    };

    champContrat.addEventListener('change', afficher);
    champLoc.addEventListener('input', afficher);
    afficher();
  }

  function initFormOffreEmployeur() {
    const form = el('form-offre-employeur');
    if (!form) return;
    const feedback = el('feedback-offre-employeur');
    const v = (nom) => form.elements.namedItem(nom).value.trim();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const obligatoires = ['entreprise', 'responsable', 'telephone', 'poste', 'nombre',
                            'description', 'localisation', 'contrat'];
      if (!validerChamps(form, obligatoires)) {
        return afficherMessage(feedback, 'Merci de compléter les champs obligatoires.', false);
      }
      const email = v('email');
      if (email && !emailValide(email)) {
        return afficherMessage(feedback, 'Adresse e-mail invalide.', false);
      }

      // Enregistrée en « en attente » : invisible sur le site tant que SHILO ne la publie pas
      db.offres.push({
        id: nouvelId(db.offres),
        poste: v('poste'),
        contrat: v('contrat'),
        localisation: v('localisation'),
        postes: Number(v('nombre')) || 1,
        date: aujourdhui(),
        datePublication: null,
        expiration: null,
        statut: 'en_attente',
        resume: v('description').slice(0, 160),
        description: v('description'),
        missions: lignes(v('missions')),
        competences: lignes(v('competences')),
        experience: v('experience'),
        infos: v('infos'),
        employeur: {
          entreprise: v('entreprise'),
          responsable: v('responsable'),
          telephone: v('telephone'),
          email
        }
      });
      sauvegarder();
      form.reset();
      afficherMessage(feedback,
        'Votre demande a bien été enregistrée. Elle sera examinée par SHILO avant toute publication.', true);
    });
  }

  function initFicheOffre() {
    if (!el('fiche-offre')) return;

    const id = Number(new URLSearchParams(window.location.search).get('id'));
    const offre = db.offres.find((o) => o.id === id && estPubliee(o));
    if (!offre) {
      return afficherIntrouvable('placement.html#candidats', "Cette offre n'est plus disponible.", 'Voir les autres offres');
    }

    const pluriel = offre.postes > 1 ? 's' : '';
    document.title = `SHILO Global International Service | ${offre.poste}`;
    setText('#breadcrumb-poste', offre.poste);
    setText('#offre-contrat', LIBELLES_CONTRAT[offre.contrat] || '');
    setText('#offre-date', `Publiée le ${formatDate(offre.datePublication || offre.date)}`);
    setText('#offre-poste', offre.poste);
    setText('#offre-localisation', `📍 ${offre.localisation}, Bénin`);
    setText('#offre-postes', `${offre.postes} poste${pluriel} disponible${pluriel}`);
    setText('#offre-description', offre.description);
    el('offre-missions').innerHTML = listeLi(offre.missions);
    el('offre-competences').innerHTML = listeLi(offre.competences);
    setText('#offre-experience', offre.experience);
    setText('#offre-infos', offre.infos || 'Aucune information complémentaire.');
    el('cand-poste').value = offre.poste;
    el('form-candidature').dataset.offreId = offre.id;
    el('champ-cv').hidden = !CV_ACTIF;
  }

  function initFormCandidature() {
    const form = el('form-candidature');
    if (!form) return;
    const feedback = el('feedback-candidature');
    const v = (nom) => form.elements.namedItem(nom).value.trim();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validerChamps(form, ['nom', 'telephone', 'experience'])) {
        return afficherMessage(feedback, 'Merci de compléter les champs obligatoires.', false);
      }
      const email = v('email');
      if (email && !emailValide(email)) {
        return afficherMessage(feedback, 'Adresse e-mail invalide.', false);
      }

      const candidature = {
        id: nouvelId(db.candidatures),
        offreId: Number(form.dataset.offreId),
        poste: v('poste'),
        nom: v('nom'),
        telephone: v('telephone'),
        email,
        experience: v('experience'),
        motivation: v('motivation'),
        statut: 'nouvelle',
        date: aujourdhui()
      };
      db.candidatures.push(candidature);
      sauvegarder();

      const message = [
        `Bonjour SHILO, je souhaite postuler au poste de ${candidature.poste}.`,
        `Nom : ${candidature.nom}`,
        `Téléphone : ${candidature.telephone}`,
        email && `E-mail : ${email}`,
        `Expérience : ${candidature.experience}`,
        candidature.motivation && `Motivation : ${candidature.motivation}`
      ].filter(Boolean).join('\n');

      window.open(lienWhatsApp(message), '_blank', 'noopener');
      afficherMessage(feedback, "Votre candidature a été enregistrée. Terminez l'envoi dans WhatsApp.", true);
    });
  }

  /* ---------- Services internationaux ---------- */
  function carteService(s) {
    return `
      <article class="card service-card" id="service-${s.id}">
        <img src="${esc(s.image)}" alt="${esc(s.alt)}" class="service-photo">
        <div class="service-body">
          <h3>${esc(s.titre)}</h3>
          <p class="service-resume">${esc(s.resume)}</p>
          <a href="#service-${s.id}-detail" class="btn btn-outline btn-block">En savoir plus</a>
        </div>
      </article>`;
  }

  function detailService(s) {
    return `
      <div class="service-detail" id="service-${s.id}-detail">
        <h3>${esc(s.titre)}</h3>
        <div class="rich-text">${paragraphes(s.description)}</div>
        <h4>Conditions et informations complémentaires</h4>
        <ul class="check-list">${listeLi(s.conditions)}</ul>
        <a href="#contact-services" class="btn btn-outline">Demander des renseignements</a>
      </div>`;
  }

  function initServices() {
    const liste = el('liste-services');
    if (!liste) return;
    const services = db.services.filter((s) => s.publie);

    liste.innerHTML = services.map(carteService).join('');

    // La zone « Détail des services » est la section qui suit la liste
    const section = liste.closest('section');
    const zone = section && section.nextElementSibling
      ? section.nextElementSibling.querySelector('.container')
      : null;
    if (zone) {
      zone.querySelectorAll('.service-detail').forEach((d) => d.remove());
      const titre = zone.querySelector('h2');
      const html = services.map(detailService).join('');
      if (titre) titre.insertAdjacentHTML('afterend', html);
      else zone.insertAdjacentHTML('beforeend', html);
    }

    const coord = el('services-coordonnees');
    if (coord) {
      const p = db.parametres;
      coord.innerHTML = `
        <li>📞 <a href="tel:${esc(telLien(p.telephone))}">${esc(p.telephone)}</a></li>
        <li>✉️ <a href="mailto:${esc(p.email)}">${esc(p.email)}</a></li>`;
    }
  }

  /* ---------- Contact ---------- */
  function initFormContact() {
    const form = el('form-contact');
    if (!form) return;
    const feedback = el('feedback-contact');
    const v = (nom) => form.elements.namedItem(nom).value.trim();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validerChamps(form, ['nom', 'email', 'objet', 'message'])) {
        return afficherMessage(feedback, 'Merci de compléter les champs obligatoires.', false);
      }
      if (!emailValide(v('email'))) {
        return afficherMessage(feedback, 'Adresse e-mail invalide.', false);
      }

      db.messages.push({
        id: nouvelId(db.messages),
        nom: v('nom'),
        telephone: v('telephone'),
        email: v('email'),
        objet: v('objet'),
        message: v('message'),
        date: aujourdhui(),
        statut: 'nouveau'
      });
      sauvegarder();
      form.reset();
      afficherMessage(feedback, db.pages.contact.confirmation, true);
    });
  }

  /* ---------- Démarrage ---------- */
  function init() {
    initMenu();
    appliquerTextes();
    appliquerContact();
    appliquerParametres();
    initAccueil();
    initImmobilier();
    initFicheBien();
    initListeOffres();
    initFicheOffre();
    initFormOffreEmployeur();
    initFormCandidature();
    initServices();
    initFormContact();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();