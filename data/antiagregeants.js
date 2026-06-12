// ════════════════════════════════════════════════════════════════
// FICHIER  : data/antiagregeants.js
// RÔLE     : Protocole de gestion des antiagrégants plaquettaires
//            en période périopératoire
//
// SOURCE   : Recommandations SFAR / HAS / ESC — à mettre à jour
//            selon les nouvelles recommandations en vigueur
//
// ── COMMENT MODIFIER ─────────────────────────────────────────────
//  • Modifiez les champs texte entre guillemets
//  • Le tableau "molecules" contient une entrée par molécule
//  • Le tableau "tableau_recapitulatif" alimente le tableau
//    de synthèse affiché dans l'app — gardez-le synchronisé
//  • Mettez à jour la date ci-dessous après chaque modification
//
// DERNIÈRE MISE À JOUR : 2026-04-02
// ════════════════════════════════════════════════════════════════

window.DATA_ANTIAGREGEANTS = {

  // ── Message d'avertissement général (affiché en haut du protocole) ──
  alerte_generale: "Toute décision d'arrêt ou de maintien d'un antiagrégant en période périopératoire doit résulter d'une CONCERTATION entre l'anesthésiste, le chirurgien et si possible le cardiologue. La décision doit être TRACÉE dans le dossier patient.",

  // ── Règle d'or (encadrée en rouge dans l'app) ──────────────────
  regle_or: "Double antiagrégation plaquettaire (DAP) dans les 12 mois suivant un SCA ou la pose d'un stent coronaire actif → NE JAMAIS ARRÊTER sans avis cardiologique. Le risque de thrombose de stent est supérieur au risque hémorragique dans la très grande majorité des chirurgies.",

  // ── Molécules ───────────────────────────────────────────────────
  // Champs :
  //   id             : identifiant (référencé dans tableau_recapitulatif)
  //   nom            : nom DCI + spécialité(s)
  //   doses          : dose usuelle antiagrégante
  //   delai_arret    : délai d'arrêt avant chirurgie
  //   delai_reprise  : délai de reprise postopératoire
  //   strategie      : objet avec 4 champs risque + exceptions[]
  //   alr            : compatibilité ALR périmédullaire
  //   notes          : notes complémentaires
  // ────────────────────────────────────────────────────────────────
  molecules: [

    {
      id: "aspirine",
      nom: "Aspirine — Aspégic®, Kardégic®, Aspirin®",
      doses: "75 à 160 mg/j (dose antiagrégante)",
      delai_arret: "5 jours",
      delai_reprise: "24 h post-opératoire (dès hémostase chirurgicale jugée satisfaisante)",
      strategie: {
        risque_faible:  "MAINTENIR — bénéfice cardiovasculaire > risque hémorragique pour la quasi-totalité des chirurgies à faible risque.",
        risque_modere:  "Discuter au cas par cas — maintenir si risque CV élevé (coronarien, ATCD AVC/AIT récent). Arrêter 5 j si risque CV faible.",
        risque_eleve:   "ARRÊT 5 jours avant — sauf avis cardiologique contraire (stent récent, coronarien instable).",
        exceptions: [
          "Neurochirurgie intracrânienne / rachidienne → arrêt 5 j impératif",
          "Chirurgie ophtalmologique vitrée → arrêt 5 j",
          "Urologie endoscopique (RTUP) → arrêt 5 j",
          "Patient avec stent actif < 3 mois → NE PAS ARRÊTER, avis cardio",
          "Patient avec stent actif 3-12 mois → avis cardio AVANT décision"
        ]
      },
      alr: "Compatible avec l'ALR périmédullaire selon recommandations SFAR 2023 (pas de délai d'arrêt obligatoire pour rachianesthésie).",
      notes: "L'aspirine à dose antiagrégante (≤ 160 mg) n'est plus une contre-indication formelle à la rachianesthésie selon SFAR 2023."
    },

    {
      id: "clopidogrel",
      nom: "Clopidogrel — Plavix®",
      doses: "75 mg/j",
      delai_arret: "5 jours",
      delai_reprise: "24 h post-opératoire",
      strategie: {
        risque_faible:  "Arrêt 5 jours — maintien possible si patient coronarien stable avec avis cardio.",
        risque_modere:  "ARRÊT 5 jours — sauf DAP récente (< 12 mois stent actif) → avis cardio impératif.",
        risque_eleve:   "ARRÊT 5 jours — avis cardio OBLIGATOIRE si DAP < 12 mois.",
        exceptions: [
          "DAP après SCA ou stent actif < 3 mois → reporter la chirurgie si possible",
          "DAP entre 3 et 12 mois → avis cardio impératif avant toute décision",
          "En DAP, ne jamais arrêter le clopidogrel seul sans discuter l'aspirine"
        ]
      },
      alr: "Délai d'arrêt minimum 5 jours avant ALR périmédullaire (rachianesthésie, péridurale). SFAR 2023.",
      notes: "Inhibition irréversible des récepteurs P2Y12. Durée de vie des plaquettes ≈ 10 j → récupération fonctionnelle en 5-7 j."
    },

    {
      id: "prasugrel",
      nom: "Prasugrel — Efient®",
      doses: "10 mg/j (5 mg si > 75 ans ou poids < 60 kg)",
      delai_arret: "7 jours",
      delai_reprise: "24 h post-opératoire",
      strategie: {
        risque_faible:  "ARRÊT 7 jours — inhibition plus puissante que le clopidogrel.",
        risque_modere:  "ARRÊT 7 jours — avis cardio si contexte DAP.",
        risque_eleve:   "ARRÊT 7 jours — avis cardio impératif si DAP < 12 mois.",
        exceptions: [
          "Jamais prescrit en cas d'ATCD d'AVC ou d'AIT (contre-indication absolue à la molécule)",
          "Contre-indication à l'ALR périmédullaire si arrêt < 7 j"
        ]
      },
      alr: "Délai d'arrêt minimum 7 jours avant ALR périmédullaire.",
      notes: "Inhibition plaquettaire plus puissante et plus rapide que le clopidogrel. Délai d'arrêt plus long."
    },

    {
      id: "ticagrelor",
      nom: "Ticagrélor — Brilique®",
      doses: "90 mg x 2/j",
      delai_arret: "5 jours",
      delai_reprise: "24 h post-opératoire",
      strategie: {
        risque_faible:  "ARRÊT 5 jours — inhibition réversible mais durée d'effet prolongée.",
        risque_modere:  "ARRÊT 5 jours — avis cardio si contexte DAP.",
        risque_eleve:   "ARRÊT 5 jours — avis cardio impératif si DAP < 12 mois.",
        exceptions: [
          "Inhibition réversible (différent du clopidogrel) mais durée d'effet longue",
          "Contre-indication ALR périmédullaire si arrêt < 5 j"
        ]
      },
      alr: "Délai d'arrêt minimum 5 jours avant ALR périmédullaire.",
      notes: "Seul antiagrégant P2Y12 à inhibition réversible. Peut causer une dyspnée bénigne (effet de classe, non allergique)."
    },

  ],

  // ── Tableau récapitulatif (synthèse affichée dans l'app) ────────
  // Gardez ce tableau synchronisé avec la section "molecules" ci-dessus
  tableau_recapitulatif: [
    { molecule: "Aspirine (≤ 160 mg)",   arret: "5 j",  reprise: "J1 post-op", alr: "Compatible (SFAR 2023)" },
    { molecule: "Clopidogrel (Plavix®)", arret: "5 j",  reprise: "J1 post-op", alr: "Délai 5 j minimum" },
    { molecule: "Prasugrel (Efient®)",   arret: "7 j",  reprise: "J1 post-op", alr: "Délai 7 j minimum" },
    { molecule: "Ticagrélor (Brilique®)",arret: "5 j",  reprise: "J1 post-op", alr: "Délai 5 j minimum" },
  ],

};
