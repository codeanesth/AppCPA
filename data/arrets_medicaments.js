// ════════════════════════════════════════════════════════════════
// FICHIER  : data/arrets_medicaments.js
// RÔLE     : Règles d'arrêt et de maintien des médicaments
//            en période périopératoire
//
// SOURCE   : Recommandations SFAR, SFC, SFENDOCRINO, HAS
//            Adapter selon protocoles institutionnels
//
// ── COMMENT MODIFIER ─────────────────────────────────────────────
//  • Chaque entrée correspond à une classe médicamenteuse
//  • Modifiez les champs "arret", "reprise", "pourquoi",
//    "exception" et "notes" selon vos recommandations
//  • niveau_urgence : "info" (bleu) | "warn" (orange) | "danger" (rouge)
//  • Pour ajouter une classe : copiez un bloc et changez l'id
//  • Mettez à jour la date ci-dessous après modification
//
// DERNIÈRE MISE À JOUR : 2026-04-02
// ════════════════════════════════════════════════════════════════

window.DATA_ARRETS_MED = [

  // ══ CARDIOVASCULAIRE ═════════════════════════════════════════

  {
    id: "iec_ara2",
    classe: "IEC / ARA2 (sartans)",
    exemples: ["Ramipril (Triatec®)", "Périndopril (Coversyl®)", "Énalapril (Renitec®)", "Irbesartan (Aprovel®)", "Valsartan (Tareg®)", "Olmésartan (Olmésar®)"],
    arret: "J0 matin — le matin même de l'intervention",
    reprise: "J1 post-opératoire si tension artérielle stable et diurèse conservée",
    niveau_urgence: "warn",
    pourquoi: "Risque d'hypotension réfractaire à l'induction anesthésique par vasodilatation prolongée. Peut nécessiter des amines vasopressives.",
    exception: "Maintenir si HTA non contrôlée sévère ou insuffisance cardiaque décompensée — décision avec cardiologue.",
    notes: "Prévenir le patient la veille au soir de ne pas prendre sa dose du matin."
  },

  {
    id: "diuretiques",
    classe: "Diurétiques",
    exemples: ["Furosémide (Lasilix®)", "Bumétanide (Burinex®)", "Hydrochlorothiazide", "Indapamide (Fludex®)", "Spironolactone (Aldactone®)"],
    arret: "J0 matin (selon décision individuelle)",
    reprise: "J1-J2 post-opératoire selon bilan hydrique, TA et kaliémie",
    niveau_urgence: "info",
    pourquoi: "Risque d'hypovolémie et d'hypokaliémie peropératoire. Les diurétiques thiazidiques à faible dose peuvent souvent être maintenus.",
    exception: "Insuffisance cardiaque avec surcharge hydrosodée : maintenir, adapter la reprise postopératoire.",
    notes: "Vérifier la kaliémie préopératoire. Corriger toute hypokaliémie avant chirurgie élective (objectif K+ > 3,5 mmol/L)."
  },

  {
    id: "betabloquants",
    classe: "Bêta-bloquants",
    exemples: ["Bisoprolol (Détensiel®, Cardensiel®)", "Aténolol", "Métoprolol (Seloken®)", "Carvédilol (Krédes®)", "Nébivolol (Temerit®)"],
    arret: "NE PAS ARRÊTER",
    reprise: "Continuer sans interruption jusqu'à J0 inclus",
    niveau_urgence: "danger",
    pourquoi: "L'arrêt brutal expose à un rebond adrénergique : hypertension réactionnelle, tachycardie, angor instable, voire syndrome coronarien aigu.",
    exception: "Aucune — maintenir impérativement à la même dose. Si voie orale impossible en postopératoire : relais IV ou patch selon disponibilité.",
    notes: "Donner le comprimé le matin de l'intervention avec une gorgée d'eau même à jeun."
  },

  {
    id: "statines",
    classe: "Statines (hypolipémiants)",
    exemples: ["Atorvastatine (Tahor®)", "Rosuvastatine (Crestor®)", "Simvastatine (Zocor®)", "Pravastatine (Elisor®)", "Fluvastatine (Lescol®)"],
    arret: "NE PAS ARRÊTER",
    reprise: "Continuer sans interruption",
    niveau_urgence: "info",
    pourquoi: "Les statines ont un effet pleiotrope bénéfique en périopératoire (stabilisation de plaque, anti-inflammatoire). Leur arrêt augmente le risque cardiovasculaire.",
    exception: "Aucune.",
    notes: "Maintenir jusqu'à J0 inclus. Reprendre dès que possible en postopératoire (dès reprise alimentaire)."
  },

  {
    id: "antiarythmiques",
    classe: "Antiarythmiques (digoxine, amiodarone…)",
    exemples: ["Digoxine (Digoxine Nativelle®)", "Amiodarone (Cordarone®)", "Flécaïnide (Flécaïne®)", "Dronedarone (Multaq®)"],
    arret: "NE PAS ARRÊTER — maintenir",
    reprise: "Continuer sans interruption",
    niveau_urgence: "warn",
    pourquoi: "Risque de récidive d'arythmie grave (FA, TV) à l'arrêt. L'amiodarone a une demi-vie très longue (> 50 jours).",
    exception: "Discuter avec le cardiologue si arythmie contrôlée et chirurgie élective à risque.",
    notes: "Dosage digoxinémie si doute. Surveiller kaliémie (potentialise les arythmies en cas d'hypokaliémie)."
  },


  // ══ ANTIDIABÉTIQUES ══════════════════════════════════════════

  {
    id: "metformine",
    classe: "Metformine (biguanides)",
    exemples: ["Metformine (Glucophage®, Stagid®)", "Sitagliptine/metformine (Janumet®)", "Vildagliptine/metformine (Eucreas®)", "Empagliflozine/metformine (Synjardy®)"],
    arret: "J-2 (48 h avant chirurgie programmée)",
    reprise: "48 h après la chirurgie, si fonction rénale normale (DFG contrôlé)",
    niveau_urgence: "warn",
    pourquoi: "Risque d'acidose lactique en cas d'insuffisance rénale aiguë périopératoire ou d'utilisation de produit de contraste iodé.",
    exception: "Urgence : arrêt immédiat. Si produit de contraste utilisé (scanner injecté) : arrêt 48 h AVANT et 48 h APRÈS.",
    notes: "Si produit de contraste utilisé : arrêt 48 h avant ET 48 h après, contrôle du DFG avant reprise."
  },

  {
    id: "insuline",
    classe: "Insuline",
    exemples: ["Insuline rapide (Novorapid®, Humalog®, Apidra®)", "Insuline basale (Lantus®, Levemir®, Toujeo®, Tresiba®)", "Insuline mixte (Novomix®, Humalog Mix®)"],
    arret: "Ne jamais arrêter complètement — adapter selon protocole",
    reprise: "Adapter selon glycémies per et postopératoires",
    niveau_urgence: "danger",
    pourquoi: "L'arrêt de l'insuline chez un diabétique insulinodépendant (DT1) risque une acidocétose. Chez le DT2 : hyperglycémie sévère.",
    exception: "DT1 : insuline basale maintenue à 80 % de la dose habituelle le matin J0. Pas d'insuline rapide à jeun. DT2 sous insuline basale : réduire de 20-50 % si à jeun.",
    notes: "Objectif glycémique périopératoire : 6-10 mmol/L (1,0-1,8 g/L). Contrôle glycémique toutes les heures en peropératoire si DT1 ou chirurgie lourde."
  },

  {
    id: "sulfamides_glinides",
    classe: "Sulfamides hypoglycémiants / Glinides",
    exemples: ["Gliclazide (Diamicron®)", "Glibenclamide (Daonil®)", "Glimépiride (Amarel®)", "Répaglinide (Novonorm®)"],
    arret: "J0 matin — ne pas prendre à jeun",
    reprise: "À la reprise d'une alimentation orale normale",
    niveau_urgence: "warn",
    pourquoi: "Risque d'hypoglycémie à jeun. Ces molécules stimulent la sécrétion d'insuline indépendamment de la glycémie.",
    exception: "Ne reprendre qu'une fois le patient alimenté correctement. Surveiller glycémie capillaire.",
    notes: "Surveillance glycémique rapprochée per et postopératoire. Ne pas reprendre si alimentation insuffisante."
  },

  {
    id: "inhibiteurs_sglt2",
    classe: "Inhibiteurs SGLT2 (gliflozines)",
    exemples: ["Empagliflozine (Jardiance®)", "Dapagliflozine (Forxiga®)", "Canagliflozine (Invokana®)", "Ertugliflozine (Steglatro®)"],
    arret: "J-3 ou J-4 (3 à 4 jours avant la chirurgie)",
    reprise: "Reprendre seulement quand : alimentation normale rétablie ET absence de déshydratation ET DFG contrôlé",
    niveau_urgence: "danger",
    pourquoi: "Risque d'acidocétose euglycémique périopératoire : acidocétose sans hyperglycémie marquée — diagnostic difficile car glycémie peut être normale. Risque de déshydratation.",
    exception: "Urgence : arrêt immédiat. Si clinique évocatrice (nausées, douleur abdominale, dyspnée) : doser pH, bicarbonates, corps cétoniques urinaires et sanguins.",
    notes: "⚠ L'acidocétose euglycémique peut survenir avec une glycémie normale ou peu élevée — y penser même si glycémie < 2 g/L. Informer IADE et équipe."
  },

  {
    id: "inhibiteurs_dpp4",
    classe: "Inhibiteurs de la DPP-4 (gliptines)",
    exemples: ["Sitagliptine (Januvia®)", "Vildagliptine (Galvus®)", "Saxagliptine (Onglyza®)", "Linagliptine (Trajenta®)"],
    arret: "J0 matin",
    reprise: "À la reprise d'une alimentation orale",
    niveau_urgence: "info",
    pourquoi: "Risque d'hypoglycémie faible (glucose-dépendant). Arrêt par précaution à jeun, mais tolérance généralement bonne.",
    exception: "Peuvent être maintenus si chirurgie très courte et reprise alimentaire rapide prévue.",
    notes: "Faible risque hypoglycémique comparé aux sulfamides. Reprendre dès reprise alimentaire."
  },

  {
    id: "analogues_glp1",
    classe: "Analogues du GLP-1 (injectables)",
    exemples: ["Liraglutide (Victoza®)", "Sémaglutide (Ozempic®)", "Dulaglutide (Trulicity®)", "Exénatide (Byetta®)"],
    arret: "Hebdomadaire : passer la dernière injection (J-7). Quotidien : arrêt J0",
    reprise: "À la reprise d'une alimentation normale",
    niveau_urgence: "warn",
    pourquoi: "Ralentissement de la vidange gastrique — risque de stase gastrique même après jeûne standard. Risque d'inhalation peropératoire.",
    exception: "Discuter prolongation du jeûne ou bilan gastrique si dernière injection < 7 jours pour forme hebdomadaire.",
    notes: "⚠ Risque de contenu gastrique résiduel même après jeûne de 6 h. Envisager une échographie gastrique préopératoire si injection récente."
  },


  // ══ NEUROLOGIE / PSYCHIATRIE ═════════════════════════════════

  {
    id: "imao",
    classe: "IMAO — Inhibiteurs de la MAO",
    exemples: ["Phénelzine", "Isocarboxazide", "Moclobémide (Moclamine®) — IMAO-A réversible", "Sélégiline (Déprényl®) — IMAO-B", "Rasagiline (Azilect®) — IMAO-B"],
    arret: "IMAO irréversibles (phénelzine, isocarboxazide) : 2 SEMAINES avant. IMAO-A réversibles (moclobémide) : 24 h avant",
    reprise: "Sur avis psychiatrique ou neurologique",
    niveau_urgence: "danger",
    pourquoi: "Interactions MAJEURES avec sympathomimétiques (éphédrine → crise hypertensive) et opioïdes (péthidine → syndrome sérotoninergique potentiellement fatal).",
    exception: "IMAO-B à faible dose (sélégiline, rasagiline pour Parkinson) : généralement maintenus si dose faible — discuter avec le neurologue.",
    notes: "⚠ SIGNALER IMPÉRATIVEMENT au IADE et à l'équipe. Éviter : péthidine, tramadol, éphédrine, phényléphrine. Morphine utilisable avec précaution. Dexaméthasone OK."
  },

  {
    id: "antiepileptiques",
    classe: "Antiépileptiques",
    exemples: ["Valproate (Dépakine®)", "Lamotrigine (Lamictal®)", "Lévétiracétam (Keppra®)", "Carbamazépine (Tégrétol®)", "Phénytoïne (Di-Hydan®)", "Lacosamide (Vimpat®)"],
    arret: "NE PAS ARRÊTER — maintenir avec relais IV si nécessaire",
    reprise: "Continuer sans interruption",
    niveau_urgence: "danger",
    pourquoi: "L'arrêt expose à un risque de crise convulsive peropératoire ou postopératoire, voire d'état de mal épileptique.",
    exception: "Aucune — maintenir absolument. Prévoir relais IV (valproate IV, lévétiracétam IV disponibles) si voie orale impossible.",
    notes: "Prévoir avec la pharmacie hospitalière les formes IV si chirurgie lourde. Donner le traitement le matin J0 avec une gorgée d'eau."
  },

  {
    id: "antiparkinsoniens",
    classe: "Antiparkinsoniens",
    exemples: ["Lévodopa/carbidopa (Sinemét®, Modopar®)", "Pramipexole (Sifrol®)", "Ropinirole (Requip®)", "Rotigotine patch (Neupro®)"],
    arret: "NE PAS ARRÊTER — respecter scrupuleusement les horaires habituels",
    reprise: "Reprendre sans délai dès que possible",
    niveau_urgence: "danger",
    pourquoi: "L'arrêt ou le retard de prise aggrave les symptômes parkinsoniens (rigidité, akinésie) et peut induire un syndrome malin des neuroleptiques si halopéridol associé.",
    exception: "Aucune. Si voie orale impossible : patch de rotigotine (Neupro®) en substitution. Avis neurologique.",
    notes: "⚠ Halopéridol et dropéridol sont CONTRE-INDIQUÉS. Pour NVPO : utiliser ondansétron 4 mg IV. Donner le traitement le matin J0 avec une gorgée d'eau même à jeun."
  },

  {
    id: "antidepresseurs_isrs",
    classe: "Antidépresseurs — ISRS / IRSN",
    exemples: ["Sertraline (Zoloft®)", "Escitalopram (Seroplex®)", "Fluoxétine (Prozac®)", "Venlafaxine (Effexor®)", "Duloxétine (Cymbalta®)"],
    arret: "NE PAS ARRÊTER en règle générale",
    reprise: "Continuer sans interruption",
    niveau_urgence: "info",
    pourquoi: "L'arrêt brutal expose à un syndrome de sevrage (vertiges, paresthésies, irritabilité). L'ISRS augmente légèrement le risque hémorragique (inhibition agrégation).",
    exception: "Fluoxétine (demi-vie très longue) : l'arrêt préopératoire est rarement justifié. Prévenir du risque hémorragique légèrement augmenté.",
    notes: "Risque de syndrome sérotoninergique si association tramadol, péthidine, fentanyl à forte dose. Informer l'équipe."
  },

  {
    id: "lithium",
    classe: "Lithium (thymorégulateur)",
    exemples: ["Lithium (Téralithe®, Neurolithium®)"],
    arret: "À discuter — lithiémie préopératoire indispensable",
    reprise: "Dès reprise hydrique normale, sous contrôle lithiémie",
    niveau_urgence: "warn",
    pourquoi: "Marge thérapeutique étroite. Risque de toxicité si déshydratation peropératoire (IEC, diurétiques, pertes). Lithiémie préop obligatoire.",
    exception: "Chirurgie légère avec hydratation normale : maintenir avec surveillance.",
    notes: "Contrôle lithiémie préopératoire (N = 0,6-1,2 mmol/L). Hydratation IV indispensable peropératoire. Surveiller lithiémie en postopératoire."
  },


  // ══ RHUMATOLOGIE / IMMUNOSUPPRESSEURS ════════════════════════

  {
    id: "corticoides",
    classe: "Corticoïdes (voie générale)",
    exemples: ["Prédnisolone (Solupred®)", "Méthylprednisolone (Médrol®)", "Dexaméthasone", "Bétaméthasone (Célestène®)"],
    arret: "NE PAS ARRÊTER — maintenir et couvrir le stress chirurgical",
    reprise: "Maintenir en continu + couvrir si chirurgie lourde",
    niveau_urgence: "warn",
    pourquoi: "L'arrêt d'une corticothérapie prolongée (> 3 semaines à dose > 5 mg/j prednisolone équivalent) expose à une insuffisance surrénalienne aiguë (crise addisonienne).",
    exception: "Corticothérapie courte (< 3 semaines) ou topique seule : pas de risque d'insuffisance surrénalienne.",
    notes: "Couverture du stress chirurgical : hydrocortisone 50-100 mg IV à l'induction, puis 100-150 mg/j pendant 24-48 h (chirurgie lourde). Chirurgie légère : dose habituelle suffit."
  },

  {
    id: "methotrexate",
    classe: "Méthotrexate",
    exemples: ["Méthotrexate (Novatrex®, Imeth®, Metoject® SC)"],
    arret: "Omettre la prise hebdomadaire de la semaine de l'intervention (J-7)",
    reprise: "1 à 2 semaines après l'intervention si cicatrisation satisfaisante",
    niveau_urgence: "warn",
    pourquoi: "Risque infectieux augmenté et retard de cicatrisation. L'arrêt bref (1 prise) est un compromis raisonnable.",
    exception: "Polyarthrite rhumatoïde très active : discuter avec le rhumatologue (risque de poussée vs risque infectieux).",
    notes: "Supplémenter en acide folique 5 mg/semaine à maintenir. Contrôle NFS + transaminases avant reprise."
  },

  {
    id: "biotherapies",
    classe: "Biothérapies (anti-TNF, anti-IL, anti-CD20…)",
    exemples: ["Adalimumab (Humira®)", "Infliximab (Remicade®)", "Rituximab (Mabthera®)", "Abatacept (Orencia®)", "Tocilizumab (Roactemra®)"],
    arret: "Espacer la dernière injection — reporter à après la cicatrisation si possible",
    reprise: "Après cicatrisation complète et absence de signe infectieux (4-6 semaines en règle)",
    niveau_urgence: "warn",
    pourquoi: "Immunosuppression augmentant le risque d'infections postopératoires et de retard de cicatrisation.",
    exception: "Chirurgie urgente : ne pas retarder — prévenir le risque infectieux, antibioprophylaxie adaptée.",
    notes: "Idéalement opérer en fin de cycle (avant la prochaine injection). Discuter avec le spécialiste prescripteur."
  },


  // ══ HÉMOSTASE ════════════════════════════════════════════════

  {
    id: "avk",
    classe: "Anticoagulants oraux — AVK",
    exemples: ["Warfarine (Coumadine®)", "Fluindione (Préviscan®)", "Acénocoumarol (Sintrom®)"],
    arret: "4 à 5 jours avant chirurgie — viser INR < 1,5 le matin J0",
    reprise: "Selon risque hémorragique chirurgical — en général J1-J2 post-op (dose habituelle)",
    niveau_urgence: "danger",
    pourquoi: "Risque hémorragique peropératoire si INR > 1,5. INR J0 matin indispensable pour décision finale.",
    exception: "Chirurgie à très faible risque hémorragique (dentaire, cataracte) : maintien possible si INR en zone thérapeutique. Discuter au cas par cas.",
    notes: "Relais HBPM curative si : FA avec ATCD embolique, valve mécanique mitrale, MTEV < 3 mois. Pas de relais systématique pour FA sans ATCD embolique. Contrôle INR J0 matin."
  },

  {
    id: "naco",
    classe: "Anticoagulants oraux — NACO / AOD",
    exemples: ["Rivaroxaban (Xarelto®)", "Apixaban (Eliquis®)", "Dabigatran (Pradaxa®)", "Edoxaban (Lixiana®)"],
    arret: "24 h (risque hémorragique faible) à 48 h (risque élevé) — selon molécule et DFG",
    reprise: "24 h (risque faible) à 48-72 h (risque élevé) post-opératoire",
    niveau_urgence: "danger",
    pourquoi: "Anticoagulation sans monitoring biologique standard. Le dabigatran est à 80 % à élimination rénale → adapter strictement au DFG.",
    exception: "Dabigatran : DFG > 50 → arrêt 24 h ; DFG 30-50 → arrêt 48 h ; DFG < 30 → contre-indiqué.",
    notes: "Pas de relais héparine systématique (sauf très haut risque thromboembolique). Rivaroxaban/Apixaban : arrêt 24 h (risque faible) ou 48 h (risque élevé). DFG préopératoire indispensable pour dabigatran."
  },

  {
    id: "heparine",
    classe: "Héparines (HBPM / HNF)",
    exemples: ["Enoxaparine (Lovenox®)", "Tinzaparine (Innohep®)", "Fondaparinux (Arixtra®)", "HNF (Héparine sodique IV)"],
    arret: "HBPM préventive : arrêt 12 h avant. HBPM curative : arrêt 24 h avant. HNF IV : arrêt 4-6 h avant",
    reprise: "HBPM préventive : 6-12 h post-op. HBPM curative : 24-48 h post-op (si hémostase satisfaisante)",
    niveau_urgence: "warn",
    pourquoi: "Risque hémorragique peropératoire. Le délai d'arrêt conditionne la sécurité de l'ALR périmédullaire.",
    exception: "ALR périmédullaire : délai minimum 12 h après dernière dose HBPM prophylactique, 24 h après dose curative.",
    notes: "Fondaparinux : demi-vie 17-21 h, élimination rénale → arrêt 36-48 h si DFG < 50 mL/min. Anti-Xa non interprétable pour HNF (utiliser TCA)."
  },

];
