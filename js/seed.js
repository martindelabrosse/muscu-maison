// Exercices et programmes pour s'entraîner à la maison : poids du corps, haltères, barre de traction, élastiques.
// Adapté de l'app Muscu de Jules (salle) : même moteur, catalogue et conseils pensés pour la maison.
import { defautsProfil, MATERIELS } from './profils.js';

// extra : repMin/repMax/rirCible propres à l'exercice, corps = part du poids du corps soulevée (repère, sert aux analyses),
// suivante = variante plus dure proposée quand l'objectif de reps est atteint.
function ex(id, nom, materiel, type, musclePrincipal, musclesSecondaires, note, sources, extra = {}) {
  return {
    id, nom, materiel, type, musclePrincipal, musclesSecondaires,
    ...defautsProfil(type), series: 3,
    pasMateriel: MATERIELS[materiel].pas, parMain: false, increment: null, corps: 0, suivante: '',
    note, sources, archive: false, ...extra,
  };
}

const PDC = 'Saisis le lest ajouté dans la colonne « Lest » : 0 = poids du corps. ';

export const EXERCICES_INITIAUX = [
  // ---------- Haut du corps : poussée ----------
  ex('pompes', 'Pompes', 'poids_du_corps', 'poly_haut', 'pectoraux', ['triceps', 'delt_ant'],
    PDC + 'Des pompes menées près de l’échec font grossir les pectoraux autant qu’un développé couché léger. Mains un peu plus larges que les épaules, corps gainé, poitrine jusqu’au sol. Trop dur : mains sur une table (pompes inclinées). Trop facile : pieds sur une chaise, puis lest dans un sac à dos.',
    ['S38', 'S37'], { repMin: 8, repMax: 20, corps: 0.64, suivante: 'Pompes pieds surélevés' }),
  ex('developpe-sol', 'Développé au sol haltères (floor press)', 'halteres', 'poly_haut', 'pectoraux', ['triceps', 'delt_ant'],
    'Le développé couché sans banc : allongé au sol, les coudes touchent le sol en bas. L’amplitude est un peu réduite, mais c’est le meilleur polyarticulaire chargé pour les pectoraux sans banc. Quand tes haltères sont au max, monte en reps puis ralentis la descente.',
    ['S37', 'S30'], { parMain: true, repMin: 8, repMax: 15 }),
  ex('elevations-laterales', 'Élévations latérales haltères', 'halteres', 'iso_petit', 'delt_lat', [],
    'L’exercice clé pour la largeur des épaules. Avec des haltères maison, les sauts de charge sont gros (2 kg sur 8 kg = +25 %) : l’app te fait monter en reps avant d’augmenter.',
    ['S13'], { parMain: true }),
  ex('extension-triceps-tete', 'Extension triceps haltère au-dessus de la tête', 'halteres', 'iso', 'triceps', [],
    'Un haltère tenu à deux mains derrière la tête, assis ou debout. Le bras au-dessus de la tête étire la longue portion du triceps et donne plus d’hypertrophie qu’un bras le long du corps : c’est l’isolation triceps la plus étayée.',
    ['S8']),
  // ---------- Haut du corps : tirage ----------
  ex('tractions-negatives', 'Tractions négatives', 'poids_du_corps', 'poly_haut', 'dos', ['biceps'],
    PDC + 'Pour ceux qui ne font pas encore 5 tractions : saute ou monte sur une chaise menton au-dessus de la barre, puis descends lentement (3 à 5 s). Quand tu enchaînes 8 descentes lentes, passe aux tractions.',
    [], { repMin: 3, repMax: 8, rirCible: '1–2', corps: 1, suivante: 'Tractions pronation' }),
  ex('tractions', 'Tractions pronation', 'poids_du_corps', 'poly_haut', 'dos', ['biceps', 'delt_post'],
    PDC + 'Le meilleur exercice de dos à la maison. Mains en pronation un peu plus larges que les épaules, descente bras tendus. Au-delà de 12 reps, ajoute du lest (haltère entre les pieds ou sac à dos).',
    [], { repMin: 5, repMax: 12, corps: 1, suivante: 'Tractions lestées (même exercice, avec lest)' }),
  ex('chin-up', 'Tractions supination (chin-up)', 'poids_du_corps', 'poly_haut', 'dos', ['biceps'],
    PDC + 'Paumes vers toi, mains largeur d’épaules : un peu plus de biceps qu’en pronation. Suivi à part des tractions pronation.',
    [], { repMin: 5, repMax: 12, corps: 1, suivante: 'Chin-up lestés (même exercice, avec lest)' }),
  ex('rowing-haltere', 'Rowing haltère un bras (appui sur une chaise)', 'halteres', 'poly_haut', 'dos', ['biceps', 'delt_post'],
    'Main et genou en appui sur une chaise ou le lit, dos plat. Tire le coude vers la hanche. Saisis la charge d’un haltère ; fais le même nombre de reps de chaque côté.',
    [], { repMin: 8, repMax: 15 }),
  ex('face-pull-elastique', 'Face pull élastique', 'elastique', 'iso_petit', 'delt_post', ['trapezes'],
    'Élastique accroché à hauteur du visage (barre de traction, poignée de porte) : tire vers le front en écartant les mains. Deltoïde postérieur et haut du dos, utile pour équilibrer les pompes. Saisis la résistance indiquée sur l’élastique (ou un numéro d’élastique). Les élastiques font progresser en force autant que les haltères.',
    ['S39']),
  ex('curl-halteres', 'Curl haltères', 'halteres', 'iso', 'biceps', [],
    'Debout, paumes vers l’avant, sans balancer le buste. Descends jusqu’aux bras tendus : travailler en position étirée est au moins aussi bien qu’en position raccourcie.',
    ['S25'], { parMain: true }),
  ex('curl-marteau', 'Curl marteau', 'halteres', 'iso', 'biceps', ['avant_bras'],
    'Paumes face à face : cible le brachial et le brachio-radial, en complément du curl classique.',
    [], { parMain: true }),
  // ---------- Bas du corps ----------
  ex('goblet-squat', 'Goblet squat', 'halteres', 'poly_bas', 'quadriceps', ['fessiers', 'adducteurs'],
    'Un haltère tenu contre la poitrine, descends le plus bas possible en gardant le dos droit. Saisis le poids de l’haltère. Quand ton haltère le plus lourd devient trop léger, passe au squat bulgare : sur une jambe, la même charge pèse deux fois plus.',
    ['S37'], { repMin: 8, repMax: 20, suivante: 'Squat bulgare haltères' }),
  ex('squat-bulgare', 'Squat bulgare haltères', 'halteres', 'poly_bas', 'quadriceps', ['fessiers', 'adducteurs'],
    'Pied arrière posé sur une chaise ou le canapé, un haltère dans chaque main. C’est l’exercice de jambes le plus efficace avec peu de charge. Saisis le poids d’un haltère et les reps d’une jambe ; fais les deux côtés avant de te reposer.',
    ['S37'], { parMain: true, repMin: 8, repMax: 15 }),
  ex('rdl-halteres', 'Soulevé de terre roumain haltères', 'halteres', 'poly_bas', 'ischios', ['fessiers', 'lombaires'],
    'Charnière de hanche, genoux légèrement fléchis : descends les haltères le long des jambes jusqu’à sentir l’étirement des ischios, dos plat. Au max des haltères : passe à la version sur une jambe.',
    [], { parMain: true, repMin: 8, repMax: 15, rirCible: '2–3', suivante: 'Soulevé de terre roumain unijambiste' }),
  ex('leg-curl-glisse', 'Leg curl glissé (serviette au sol)', 'poids_du_corps', 'iso', 'ischios', ['fessiers'],
    PDC + 'Sur le dos, talons sur une serviette (parquet ou carrelage), bassin levé : ramène les talons vers les fesses puis repousse lentement. Le seul vrai leg curl sans machine. Trop facile : une jambe à la fois.',
    [], { repMin: 8, repMax: 20, suivante: 'Leg curl glissé une jambe' }),
  ex('mollets', 'Mollets debout une jambe (sur une marche)', 'halteres', 'iso', 'mollets', [],
    'Avant du pied sur une marche, un haltère dans la main du même côté. Descends le talon au maximum (étirement) puis monte sur la pointe, avec une pause d’une seconde en bas.',
    [], { repMin: 10, repMax: 20 }),
  // ---------- Abdos ----------
  ex('releves-genoux', 'Relevés de genoux à la barre', 'poids_du_corps', 'iso', 'abdos', [],
    PDC + 'Suspendu à la barre, monte les genoux vers la poitrine en enroulant le bassin, sans balancer. Trop facile : jambes tendues.',
    [], { repMin: 8, repMax: 20, suivante: 'Relevés de jambes tendues à la barre' }),
];
export const CATALOGUE = Math.max(...EXERCICES_INITIAUX.map(e => Math.max(e.catalogue ?? 1, e.corrige ?? 1)));

const item = (exerciseId, supersetGroupe = null) => ({ exerciseId, series: 3, supersetGroupe });

// Deux séances corps entier en alternance (A, B, A, B…) : chaque muscle travaille 2 fois par semaine environ,
// que tu fasses 3 ou 4 séances. Les supersets (même lettre) font gagner du temps sans rien perdre (S33).
export const PROGRAMMES_INITIAUX = [
  { id: 'full-a', nom: 'Corps entier A', items: [
    item('tractions'), item('pompes'), item('goblet-squat'), item('rdl-halteres'),
    item('elevations-laterales', 'A'), item('curl-halteres', 'A'),
    item('extension-triceps-tete', 'B'), item('releves-genoux', 'B'),
  ] },
  { id: 'full-b', nom: 'Corps entier B', items: [
    item('chin-up'), item('developpe-sol'), item('squat-bulgare'), item('rowing-haltere'),
    item('leg-curl-glisse', 'A'), item('mollets', 'A'),
    item('face-pull-elastique', 'B'), item('elevations-laterales', 'B'),
  ] },
];

export const SOURCES = {
  S2: { titre: 'ACSM 2009 — modèles de progression : +2 à 10 % quand on dépasse la cible de 1 à 2 reps', url: 'https://pubmed.ncbi.nlm.nih.gov/19204579/' },
  S3: { titre: 'Plotkin et al. 2022 — progresser en reps ou en charge (PeerJ)', url: 'https://doi.org/10.7717/peerj.14142' },
  S4: { titre: 'Schoenfeld, Ogborn & Krieger 2017 — dose-réponse du volume (J Sports Sci)', url: 'https://pubmed.ncbi.nlm.nih.gov/27433992/' },
  S5: { titre: 'Pelland et al. 2026 — volume, fréquence et comptage fractionnaire (Sports Med)', url: 'https://doi.org/10.1007/s40279-025-02344-w' },
  S6: { titre: 'Robinson et al. 2024 — proximité de l’échec (Sports Med)', url: 'https://doi.org/10.1007/s40279-024-02069-2' },
  S7: { titre: 'Lopez et al. 2021 — charge et hypertrophie (MSSE)', url: 'https://doi.org/10.1249/MSS.0000000000002585' },
  S8: { titre: 'Maeo et al. 2023 — extension triceps au-dessus de la tête', url: 'https://pubmed.ncbi.nlm.nih.gov/35819335/' },
  S9: { titre: 'Coleman et al. 2024 — une semaine sans entraînement ne fait pas perdre de muscle (un peu de force)', url: 'https://pubmed.ncbi.nlm.nih.gov/38274324/' },
  S10: { titre: 'Singer et al. 2024 — durée de repos', url: 'https://pubmed.ncbi.nlm.nih.gov/39205815/' },
  S11: { titre: 'Rodríguez-Ridao et al. 2020 — inclinaison du banc et EMG', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7579505' },
  S12: { titre: 'Rocha Júnior et al. 2007 — EMG développé vs pec deck (Rev Bras Med Esporte)', url: 'https://doi.org/10.1590/S1517-86922007000100012' },
  S13: { titre: 'Larsen et al. 2025 — élévations latérales haltères vs poulie (Front Physiol)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12277279/' },
  S14: { titre: 'Kassiano et al. 2025 — curl incliné vs pupitre (Int J Sports Med)', url: 'https://doi.org/10.1055/a-2517-0509' },
  S15: { titre: 'Pedrosa et al. 2023 — curl en amplitude initiale (Sports)', url: 'https://doi.org/10.3390/sports11020039' },
  S16: { titre: 'Maeo et al. 2021 — leg curl assis vs couché (MSSE)', url: 'https://doi.org/10.1249/MSS.0000000000002523' },
  S17: { titre: 'Pedrosa et al. 2022 — leg extension en position étirée (Eur J Sport Sci)', url: 'https://doi.org/10.1080/17461391.2021.1927199' },
  S18: { titre: 'Schoenfeld et al. 2016 — fréquence d’entraînement et hypertrophie', url: 'https://pubmed.ncbi.nlm.nih.gov/27102172/' },
  S19: { titre: 'ACSM 2026 — Currier et al., position officielle (la régularité compte le plus)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823/' },
  S20: { titre: 'Barbell Medicine (avis de coachs) — progression réactive ; une stagnation se juge sur 3–4 semaines', url: 'https://www.barbellmedicine.com/blog/novice-intermediate-advanced-strength-training/' },
  S21: { titre: 'Ratio poussée / tirage : repère de coachs, aucune étude sur les séries (Kolber 2017 porte sur des rapports de force de l’épaule)', url: 'https://pubmed.ncbi.nlm.nih.gov/27390859/' },
  S22: { titre: 'Schoenfeld, Grgic & Krieger 2019 — à volume égal, la fréquence change peu (J Sports Sci)', url: 'https://pubmed.ncbi.nlm.nih.gov/30558493/' },
  S23: { titre: 'Rogerson et al. 2024 — la décharge selon les coachs (consensus, pas un essai)', url: 'https://doi.org/10.1186/s40798-024-00691-y' },
  S24: { titre: 'Refalo et al. 2023 — aller jusqu’à l’échec n’apporte presque rien (Sports Med)', url: 'https://doi.org/10.1007/s40279-022-01784-y' },
  S25: { titre: 'Wolf et al. 2023 — amplitude partielle vs complète (méta-analyse, IJSC)', url: 'https://doi.org/10.47206/ijsc.v3i1.182' },
  S26: { titre: 'Larsen et al. 2025 — leg extension dossier incliné : plus de croissance du droit fémoral (J Sports Sci)', url: 'https://doi.org/10.1080/02640414.2024.2444713' },
  S27: { titre: 'Kassiano et al. 2026 — augmenter la charge en haut de la fourchette (MSSE)', url: 'https://doi.org/10.1249/MSS.0000000000003968' },
  S28: { titre: 'Essai de 10 semaines de développé couché : il fait aussi grossir le deltoïde antérieur (J Bodyw Mov Ther 2024)', url: 'https://pubmed.ncbi.nlm.nih.gov/39593465/' },
  S29: { titre: 'Saeterbakken & Fimland 2013 — développé épaules assis/debout, barre/haltères (EMG, JSCR)', url: 'https://pubmed.ncbi.nlm.nih.gov/23096062/' },
  S30: { titre: 'Haugen et al. 2023 — machines vs poids libres : même hypertrophie (méta-analyse)', url: 'https://doi.org/10.1186/s13102-023-00713-4' },
  S31: { titre: 'Chaves et al. 2020 — développé incliné : plus de croissance du haut des pectoraux (Int J Exerc Sci)', url: 'https://pubmed.ncbi.nlm.nih.gov/32922646/' },
  S32: { titre: 'Remmert, Pelland et al. 2025 (préprint) — au-delà de ~11 séries d’un muscle dans une même séance, plus de gain détectable', url: 'https://doi.org/10.51224/SRXIV.537' },
  S33: { titre: 'Zhang et al. 2025 — supersets : même croissance et même force, en moins de temps (méta-analyse)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12011898/' },
  S34: { titre: 'Baz-Valle et al. 2022 — 12 à 20 séries par muscle et par semaine chez des pratiquants entraînés ; au-delà de 20, pas mieux pour biceps et quadriceps (J Hum Kinet)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8884877/' },
  S35: { titre: 'Baz-Valle et al. 2021 — compter les séries proches de l’échec (6 à 20+ reps) mesure bien le volume (J Strength Cond Res)', url: 'https://pubmed.ncbi.nlm.nih.gov/30063555/' },
  S36: { titre: 'Schoenfeld et al. 2019 — chez des entraînés, plus de séries donne plus de muscle mais pas plus de force (Med Sci Sports Exerc)', url: 'https://pubmed.ncbi.nlm.nih.gov/30153194/' },
  S37: { titre: 'Schoenfeld et al. 2017 — charges légères ou lourdes : même hypertrophie si on va près de l’échec (méta-analyse, JSCR)', url: 'https://pubmed.ncbi.nlm.nih.gov/28834797/' },
  S38: { titre: 'Kikuchi & Nakazato 2017 — pompes et développé couché léger : même hypertrophie (J Exerc Sci Fit)', url: 'https://pubmed.ncbi.nlm.nih.gov/29541130/' },
  S39: { titre: 'Lopes et al. 2019 — élastiques vs haltères et machines : mêmes gains de force (méta-analyse, SAGE Open Med)', url: 'https://doi.org/10.1177/2050312119831116' },
};
