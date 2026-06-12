// ════════════════════════════════════════════════════════════════
// FICHIER  : data/interventions.js
// RÔLE     : Liste des interventions chirurgicales — codes CCAM,
//            examens préopératoires requis, antibioprophylaxie
//
// ── COMMENT MODIFIER ─────────────────────────────────────────────
//  1. Ouvrez ce fichier avec Notepad ou Notepad++
//  2. Chaque intervention est un bloc entre { ... },
//  3. Ne supprimez PAS les guillemets autour des valeurs texte
//  4. Pour ajouter une intervention : copiez un bloc existant,
//     collez-le, changez l'id et les valeurs
//  5. Après modification, rechargez l'app dans le navigateur (F5)
//  6. Mettez à jour la date ci-dessous
//
// DERNIÈRE MISE À JOUR : 2026-04-02
// ════════════════════════════════════════════════════════════════

window.DATA_INTERVENTIONS = [

  // ── Champs disponibles ────────────────────────────────────────
  // id          : identifiant unique sans espaces (ne pas modifier après création)
  // nom         : nom complet affiché dans l'app
  // specialite  : spécialité chirurgicale
  // ccam        : code CCAM principal (7 caractères)
  // ccam2       : codes CCAM secondaires (tableau, optionnel)
  // risque      : risque hémorragique — "faible" | "modere" | "eleve"
  // antibiop    : id du protocole dans antibiotiques.js
  // examens     : tableau des examens préopératoires requis
  // alr         : ALR possible ? (optionnel, texte)
  // notes       : notes libres pour l'équipe
  // ─────────────────────────────────────────────────────────────


  // ══ CHIRURGIE VISCÉRALE ══════════════════════════════════════

  {
    id: "cholecystectomie_coelio",
    nom: "Cholécystectomie cœlioscopique",
    specialite: "Viscérale",
    ccam: "HHFA016",
    risque: "faible",
    antibiop: "cefazoline_2g",
    examens: [
      "NFS / Plaquettes",
      "Ionogramme / Créatinine / DFG",
      "TP-TCA (si anticoagulant ou suspect)",
      "ECG (si > 45 ans ou ATCD cardio)"
    ],
    alr: "AG recommandée (pneumopéritoine)",
    notes: ""
  },

  {
    id: "appendicectomie",
    nom: "Appendicectomie",
    specialite: "Viscérale",
    ccam: "HHGA004",
    risque: "faible",
    antibiop: "amoxiclav_2g",
    examens: [
      "NFS / Plaquettes",
      "Ionogramme / Créatinine",
      "CRP",
      "ECG (si > 45 ans)"
    ],
    notes: "Urgence fréquente — prévoir estomac plein (ISR). ECBU si doute diagnostic chez la femme."
  },

  {
    id: "hernie_inguinale",
    nom: "Cure de hernie inguinale (laparoscopique ou ouverte)",
    specialite: "Viscérale",
    ccam: "LMMA007",
    risque: "faible",
    antibiop: "cefazoline_2g",
    examens: [
      "NFS / Plaquettes (si > 65 ans)",
      "ECG (si > 45 ans ou ATCD cardio)"
    ],
    alr: "Rachianesthésie possible (technique ouverte)",
    notes: ""
  },

  {
    id: "thyroidectomie_totale",
    nom: "Thyroïdectomie totale",
    specialite: "Viscérale / Endocrinienne",
    ccam: "BCFA003",
    risque: "modere",
    antibiop: "cefazoline_2g",
    examens: [
      "NFS / Plaquettes",
      "Ionogramme / Créatinine / Calcémie",
      "TP / TCA",
      "TSH (< 3 mois)",
      "ECG",
      "Laryngoscopie préopératoire (cordes vocales)"
    ],
    notes: "Surveillance calcémie en postopératoire (tétanie). Risque nerf récurrent — laryngoscopie préop obligatoire."
  },

  {
    id: "colectomie_droite",
    nom: "Colectomie droite (laparoscopique)",
    specialite: "Viscérale",
    ccam: "HHSA001",
    risque: "eleve",
    antibiop: "amoxiclav_2g",
    examens: [
      "NFS / Plaquettes",
      "Ionogramme / Créatinine / DFG",
      "TP / TCA",
      "Groupe sanguin + RAI (valide 72 h)",
      "ECG",
      "Bilan hépatique (ALAT, ASAT, bili, GGT)"
    ],
    notes: "Chirurgie colorectale — préparation colique selon protocole institutionnel. RAI valide 72 h."
  },

  {
    id: "sigmoidectomie",
    nom: "Sigmoïdectomie / Résection recto-sigmoïdienne",
    specialite: "Viscérale",
    ccam: "HHSA005",
    risque: "eleve",
    antibiop: "amoxiclav_2g",
    examens: [
      "NFS / Plaquettes",
      "Ionogramme / Créatinine / DFG",
      "TP / TCA",
      "Groupe sanguin + RAI (valide 72 h)",
      "ECG",
      "Bilan hépatique"
    ],
    notes: "Préparation colique selon protocole. RAI valide 72 h."
  },

  {
    id: "gastrectomie",
    nom: "Gastrectomie (partielle ou totale)",
    specialite: "Viscérale",
    ccam: "HGFA004",
    risque: "eleve",
    antibiop: "cefazoline_2g",
    examens: [
      "NFS / Plaquettes",
      "Ionogramme / Créatinine / DFG",
      "TP / TCA",
      "Groupe sanguin + RAI",
      "Bilan hépatique",
      "Albumine / Pré-albumine (état nutritionnel)",
      "ECG + EFR si ATCD respiratoire"
    ],
    notes: "Évaluation nutritionnelle préopératoire indispensable. Immunonutrition si dénutrition."
  },


  // ══ ORTHOPÉDIE ═══════════════════════════════════════════════

  {
    id: "pth",
    nom: "Prothèse totale de hanche (PTH)",
    specialite: "Orthopédie",
    ccam: "NBMA010",
    risque: "eleve",
    antibiop: "cefazoline_2g",
    examens: [
      "NFS / Plaquettes",
      "Ionogramme / Créatinine / DFG",
      "TP / TCA",
      "Groupe sanguin + RAI (valide 72 h)",
      "ECG",
      "Hb préop — optimisation si Hb < 13 g/dL (fer IV, EPO)"
    ],
    alr: "Rachianesthésie en première intention recommandée",
    notes: "Anticoagulation prolongée postopératoire (HBPM ou AOD). Bilan d'anémie préopératoire si Hb < 13."
  },

  {
    id: "ptg",
    nom: "Prothèse totale de genou (PTG)",
    specialite: "Orthopédie",
    ccam: "NFMA012",
    risque: "eleve",
    antibiop: "cefazoline_2g",
    examens: [
      "NFS / Plaquettes",
      "Ionogramme / Créatinine / DFG",
      "TP / TCA",
      "Groupe sanguin + RAI (valide 72 h)",
      "ECG",
      "Hb préop"
    ],
    alr: "Rachianesthésie en première intention recommandée",
    notes: "Garrot chirurgical — vérifier artériopathie des membres inférieurs. Anticoagulation prolongée postopératoire."
  },

  {
    id: "arthroscopie_genou",
    nom: "Arthroscopie du genou (méniscectomie, LCA…)",
    specialite: "Orthopédie",
    ccam: "NFCA003",
    risque: "faible",
    antibiop: "aucun",
    examens: [
      "ECG (si > 45 ans ou ATCD cardio)"
    ],
    alr: "Rachianesthésie ou AG selon durée prévue",
    notes: "Ambulatoire fréquent. Pas d'antibioprophylaxie systématique pour arthroscopie diagnostique simple."
  },

  {
    id: "osteosynthese_femur",
    nom: "Ostéosynthèse fémur / hanche (fracture)",
    specialite: "Orthopédie",
    ccam: "NBCA007",
    risque: "eleve",
    antibiop: "cefazoline_2g",
    examens: [
      "NFS / Plaquettes",
      "Ionogramme / Créatinine / DFG",
      "TP / TCA",
      "Groupe sanguin + RAI",
      "ECG",
      "Glycémie"
    ],
    alr: "Rachianesthésie privilégiée chez le sujet âgé (réduction du risque de confusion postopératoire)",
    notes: "Urgence relative — stabiliser avant chirurgie (hydratation, antalgiques, anticoagulation préventive). Sujet âgé souvent fragilisé."
  },


  // ══ UROLOGIE ═════════════════════════════════════════════════

  {
    id: "rtu_prostate",
    nom: "Résection transurétrale de la prostate (RTUP)",
    specialite: "Urologie",
    ccam: "JGFA010",
    risque: "modere",
    antibiop: "gentamicine_uroP",
    examens: [
      "NFS / Plaquettes",
      "Ionogramme / Créatinine / DFG",
      "TP / TCA",
      "ECBU (< 1 semaine — traiter si positif avant chirurgie)",
      "PSA (si disponible)",
      "ECG"
    ],
    alr: "Rachianesthésie recommandée (permet le diagnostic précoce du syndrome RTUP)",
    notes: "ECBU obligatoire. Toute infection urinaire doit être traitée avant chirurgie. Risque syndrome RTUP (hyponatrémie de dilution)."
  },

  {
    id: "nephrectomie",
    nom: "Néphrectomie (partielle ou totale, laparoscopique)",
    specialite: "Urologie",
    ccam: "JAFA001",
    risque: "eleve",
    antibiop: "cefazoline_2g",
    examens: [
      "NFS / Plaquettes",
      "Ionogramme / Créatinine / DFG",
      "TP / TCA",
      "Groupe sanguin + RAI",
      "ECG",
      "Bilan hépatique"
    ],
    notes: "Surveillance fonction rénale postopératoire indispensable si rein unique ou IRC préexistante."
  },


  // ══ GYNÉCOLOGIE ══════════════════════════════════════════════

  {
    id: "hysterectomie",
    nom: "Hystérectomie totale (laparoscopique ou abdominale)",
    specialite: "Gynécologie",
    ccam: "JNFC001",
    risque: "modere",
    antibiop: "amoxiclav_2g",
    examens: [
      "NFS / Plaquettes",
      "Ionogramme / Créatinine / DFG",
      "TP / TCA",
      "Groupe sanguin + RAI (valide 72 h)",
      "ECG (si > 45 ans)"
    ],
    notes: "RAI valide 72 h."
  },

  {
    id: "myomectomie",
    nom: "Myomectomie (laparoscopique ou ouverte)",
    specialite: "Gynécologie",
    ccam: "JNJD001",
    risque: "modere",
    antibiop: "cefazoline_2g",
    examens: [
      "NFS / Plaquettes (anémie fréquente sur ménorragies)",
      "Ionogramme / Créatinine",
      "TP / TCA",
      "Groupe sanguin + RAI",
      "Ferritine / Bilan martial si anémie"
    ],
    notes: "Corriger l'anémie préopératoire (fer IV si Hb < 11 g/dL). RAI valide 72 h."
  },


  // ══ OBSTÉTRIQUE ══════════════════════════════════════════════

  {
    id: "cesarienne",
    nom: "Césarienne (programmée ou urgence)",
    specialite: "Obstétrique",
    ccam: "JQGD001",
    risque: "modere",
    antibiop: "cefazoline_2g",
    examens: [
      "NFS / Plaquettes",
      "Ionogramme / Créatinine",
      "TP / TCA",
      "Groupe sanguin + RAI (valide 72 h)"
    ],
    alr: "Rachianesthésie en première intention — AG (ISR) si contre-indication ou urgence extrême",
    notes: "⚠ ESTOMAC PLEIN — ISR systématique si AG. Antiacide préopératoire (citrate de sodium ou IPP). Décubitus latéral gauche."
  },

];
