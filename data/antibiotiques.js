// ════════════════════════════════════════════════════════════════
// FICHIER  : data/antibiotiques.js
// RÔLE     : Protocoles d'antibioprophylaxie chirurgicale
//
// SOURCE   : Recommandations SFAR 2017 — à adapter selon protocoles
//            institutionnels et antibiogrammes locaux
//
// ── COMMENT MODIFIER ─────────────────────────────────────────────
//  • Chaque protocole a un "id" référencé dans interventions.js
//    (champ "antibiop"). Ne changez pas les id existants.
//  • Modifiez dose_standard, dose_obese, delai, reinjecter et
//    allergie_penicilline selon vos protocoles locaux
//  • Pour ajouter un protocole : copiez un bloc, changez l'id
//  • Mettez à jour la date ci-dessous après modification
//
// DERNIÈRE MISE À JOUR : 2026-04-02
// ════════════════════════════════════════════════════════════════

window.DATA_ANTIBIOTIQUES = [

  // ── Format d'une entrée ──────────────────────────────────────
  // {
  //   id                  : référencé depuis interventions.js
  //   molecule            : DCI + spécialité(s)
  //   dose_standard       : dose adulte standard (< 80 kg)
  //   dose_obese          : dose si poids > 80 kg ou IMC > 35
  //   delai               : délai d'administration avant incision
  //   reinjecter          : conditions de réinjection peropératoire
  //   allergie_penicilline: alternative en cas d'allergie péni/cépha
  //   indication          : chirurgies concernées
  //   notes               : informations complémentaires
  // },
  // ────────────────────────────────────────────────────────────

  {
    id: "cefazoline_2g",
    molecule: "Céfazoline — Kefzol®, Céfacidal®",
    dose_standard: "2 g IV lente (15 min)",
    dose_obese: "3 g IV lente (si poids > 80 kg ou IMC > 35)",
    delai: "30 à 60 minutes avant l'incision",
    reinjecter: "Réinjection 1 g IV si durée opératoire > 4 h OU pertes sanguines > 1 500 mL",
    allergie_penicilline: "Clindamycine 900 mg IV — (cross-réactivité péni/cépha < 2 % ; une allergie documentée à la céfazoline spécifiquement impose une alternative)",
    indication: "Chirurgie propre et propre-contaminée : orthopédie avec implant, viscérale, endocrinienne, vasculaire, gynécologique sans contamination",
    notes: "Antibiotique de référence. Spectre : S. aureus, streptocoques, entérobactéries. Pas actif sur anaérobies."
  },

  {
    id: "amoxiclav_2g",
    molecule: "Amoxicilline-acide clavulanique — Augmentin®",
    dose_standard: "2 g IV (amox 1 g + clav 200 mg)",
    dose_obese: "2 g IV (pas d'adaptation validée pour le clavulanate)",
    delai: "30 à 60 minutes avant l'incision",
    reinjecter: "Réinjection 1 g IV si durée opératoire > 4 h",
    allergie_penicilline: "Métronidazole 500 mg IV + Gentamicine 1,5 mg/kg IV",
    indication: "Chirurgie colorectale, appendiculaire, gynécologique (hystérectomie), biliaire contaminée",
    notes: "Spectre élargi incluant anaérobies et entérobactéries. Préférer à la céfazoline pour chirurgie digestive contaminée."
  },

  {
    id: "gentamicine_uroP",
    molecule: "Gentamicine — Gentalline®",
    dose_standard: "1,5 mg/kg IV en dose unique",
    dose_obese: "Calculer sur le poids idéal théorique (PIT) : PIT homme = 50 + 0,91 × (taille cm − 152) ; femme = 45 + 0,91 × (taille cm − 152)",
    delai: "30 minutes avant l'incision (perfusion IV 30 min)",
    reinjecter: "Dose unique — pas de réinjection",
    allergie_penicilline: "Peut être utilisée en monothérapie (pas d'allergie croisée avec bêtalactamines)",
    indication: "Antibioprophylaxie urologique : RTUP, urétéroscopie, lithotritie endoscopique, cystoscopie avec geste",
    notes: "⚠ Adapter à la fonction rénale. Contre-indiqué si DFG < 30 mL/min. Risque ototoxicité et néphrotoxicité en cas de répétition ou association."
  },

  {
    id: "metronidazole_500",
    molecule: "Métronidazole — Flagyl®",
    dose_standard: "500 mg IV",
    dose_obese: "500 mg IV (pas d'adaptation recommandée)",
    delai: "30 à 60 minutes avant l'incision (perfusion 20 min)",
    reinjecter: "Réinjection 500 mg si durée > 4 h",
    allergie_penicilline: "Utilisé en association dans les protocoles alternatifs (pas d'allergie croisée avec bêtalactamines)",
    indication: "Complément aux bêtalactamines pour chirurgie colorectale et appendiculaire ; utilisé en association",
    notes: "Actif uniquement sur anaérobies. Toujours en association. Éviter l'alcool dans les 48 h (effet antabuse)."
  },

  {
    id: "vancomycine",
    molecule: "Vancomycine — Vancocin®",
    dose_standard: "15 mg/kg IV (maximum 2 g) — perfusion lente ≥ 60 min",
    dose_obese: "15 mg/kg IV sur le poids réel (maximum 3 g — perfusion ≥ 90 min)",
    delai: "60 à 120 minutes avant l'incision (débuter la perfusion tôt)",
    reinjecter: "Réinjection 15 mg/kg si durée > 6 h (demi-vie longue)",
    allergie_penicilline: "Indication principale : allergie grave (anaphylaxie) aux bêtalactamines",
    indication: "Allergie sévère aux pénicillines et céphalosporines ; suspicion ou risque SARM documenté ; chirurgie prothétique en zone à forte prévalence SARM",
    notes: "⚠ Perfusion LENTE obligatoire (≤ 1 mg/kg/min) pour éviter le 'Red Man Syndrome' (flush, hypotension). Adapter selon DFG. Monitoring concentrations si traitement prolongé."
  },

  {
    id: "clindamycine_900",
    molecule: "Clindamycine — Dalacine®",
    dose_standard: "900 mg IV (perfusion 30 min)",
    dose_obese: "900 mg IV (pas d'adaptation)",
    delai: "30 à 60 minutes avant l'incision",
    reinjecter: "Réinjection 600 mg si durée > 4 h",
    allergie_penicilline: "Indication principale en cas d'allergie documentée aux bêtalactamines",
    indication: "Alternative à la céfazoline en cas d'allergie aux bêtalactamines pour chirurgie orthopédique, viscérale propre, gynécologique",
    notes: "Spectre : cocci Gram+ (S. aureus, streptocoques), anaérobies. Pas actif sur entérobactéries. Risque de colite pseudo-membraneuse (C. difficile) avec usage prolongé."
  },

  {
    id: "aucun",
    molecule: "Pas d'antibioprophylaxie",
    dose_standard: "—",
    dose_obese: "—",
    delai: "—",
    reinjecter: "—",
    allergie_penicilline: "—",
    indication: "Chirurgie propre sans implant à très faible risque infectieux",
    notes: "Exemples : arthroscopie diagnostique, hernie sans prothèse, chirurgie cutanée superficielle propre."
  },

];
