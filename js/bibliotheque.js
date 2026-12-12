// Bibliothèque des exercices faisables à la maison : poids du corps, haltères, barre de traction, élastiques, kettlebell.
// Chaque ligne : nom | autres noms (anglais), séparés par « ; » : ils servent à la recherche | matériel | type | muscle | secondaires
// | part du poids du corps soulevée (facultatif) | variante plus dure (facultatif).
// Les noms identiques à ceux de seed.js renvoient vers tes exercices existants (pas de doublon).
// Pas d'exercices au temps (gainage) ni de tractions assistées à l'élastique (l'aide fait progresser le moteur à l'envers) :
// pour débuter les tractions, prends les tractions négatives.
import { MATERIELS, NOM_MUSCLE, nouvelExercice } from './profils.js';
import { norm } from './strong-import.js';

const LIGNES = `
Pompes inclinées (mains sur une table)|Incline Push Up;Pompes surélevées mains|poids_du_corps|poly_haut|pectoraux|triceps delt_ant|0.45|Pompes
Pompes sur les genoux|Knee Push Up|poids_du_corps|poly_haut|pectoraux|triceps delt_ant|0.49|Pompes inclinées (mains sur une table)
Pompes|Push Up;Push-up|poids_du_corps|poly_haut|pectoraux|triceps delt_ant|0.64|Pompes pieds surélevés
Pompes pieds surélevés|Decline Push Up;Feet Elevated Push Up|poids_du_corps|poly_haut|pectoraux|triceps delt_ant|0.72|Pompes en déficit (mains sur les haltères)
Pompes en déficit (mains sur les haltères)|Deficit Push Up|poids_du_corps|poly_haut|pectoraux|triceps delt_ant|0.66|
Pompes avec élastique|Banded Push Up|elastique|poly_haut|pectoraux|triceps delt_ant||
Pompes serrées (diamant)|Diamond Push Up;Close Grip Push Up|poids_du_corps|poly_haut|triceps|pectoraux delt_ant|0.64|
Pompes aux barres parallèles (grande amplitude)|Parallel Bar Push Up;Parallettes Push Up|poids_du_corps|poly_haut|pectoraux|triceps delt_ant|0.66|Pompes pieds surélevés aux barres parallèles
Pompes pieds surélevés aux barres parallèles|Feet Elevated Parallel Bar Push Up|poids_du_corps|poly_haut|pectoraux|triceps delt_ant|0.75|
Pompes pike (épaules)|Pike Push Up|poids_du_corps|poly_haut|delt_ant|triceps delt_lat|0.6|Pompes pike pieds surélevés
Pompes pike pieds surélevés|Elevated Pike Push Up|poids_du_corps|poly_haut|delt_ant|triceps delt_lat|0.75|
Dips entre deux chaises|Chair Dip;Dips|poids_du_corps|poly_haut|triceps|pectoraux delt_ant|0.7|
Dips jambes fléchies aux barres parallèles (pieds au sol)|Bent Knee Dip;Parallel Bar Dip|poids_du_corps|poly_haut|triceps|pectoraux delt_ant|0.75|
Développé au sol haltères (floor press)|Floor Press (Dumbbell);Dumbbell Floor Press|halteres|poly_haut|pectoraux|triceps delt_ant||
Écarté au sol haltères|Floor Fly (Dumbbell);Dumbbell Floor Fly|halteres|iso|pectoraux|delt_ant||
Écarté à l'élastique|Band Chest Fly;Band Fly|elastique|iso|pectoraux|delt_ant||
Pull-over haltère (au sol)|Pullover (Dumbbell);Dumbbell Pullover|halteres|iso|pectoraux|dos triceps||
Développé épaules haltères (assis)|Shoulder Press (Dumbbell);Seated Dumbbell Press|halteres|poly_haut|delt_ant|delt_lat triceps||
Développé Arnold|Arnold Press (Dumbbell);Arnold Press|halteres|poly_haut|delt_ant|delt_lat triceps||
Élévations latérales haltères|Lateral Raise (Dumbbell);Dumbbell Lateral Raise|halteres|iso_petit|delt_lat|||
Élévations latérales élastique|Lateral Raise (Band);Band Lateral Raise|elastique|iso_petit|delt_lat|||
Élévations latérales penché sur le côté (un bras)|Lean Away Lateral Raise|halteres|iso_petit|delt_lat|||
Oiseau haltères (buste penché)|Reverse Fly (Dumbbell);Bent Over Reverse Fly|halteres|iso_petit|delt_post|trapezes||
Face pull élastique|Face Pull (Band);Band Face Pull|elastique|iso_petit|delt_post|trapezes||
Écarté arrière élastique (pull-apart)|Band Pull Apart;Pull Apart|elastique|iso_petit|delt_post|trapezes||
Extension triceps haltère au-dessus de la tête|Overhead Triceps Extension (Dumbbell);Dumbbell Overhead Extension|halteres|iso|triceps|||
Extension triceps élastique au-dessus de la tête|Overhead Triceps Extension (Band)|elastique|iso|triceps|||
Barre au front haltères (au sol)|Skullcrusher (Dumbbell);Lying Triceps Extension (Dumbbell)|halteres|iso|triceps|||
Kickback triceps haltère|Triceps Kickback (Dumbbell)|halteres|iso|triceps|||
Pushdown élastique|Triceps Pushdown (Band);Band Pushdown|elastique|iso|triceps|||
Tractions négatives|Negative Pull Up;Eccentric Pull Up|poids_du_corps|poly_haut|dos|biceps|1|Tractions pronation
Tractions pronation|Pull Up;Pull-up;Pull Up (Weighted);Tractions|poids_du_corps|poly_haut|dos|biceps delt_post|1|
Tractions supination (chin-up)|Chin Up;Chin-up;Chin Up (Weighted)|poids_du_corps|poly_haut|dos|biceps|1|
Tractions prise neutre|Neutral Grip Pull Up;Hammer Grip Pull Up|poids_du_corps|poly_haut|dos|biceps|1|
Tractions prise large|Wide Grip Pull Up|poids_du_corps|poly_haut|dos|biceps delt_post|1|Tractions archer
Tractions prise serrée|Close Grip Pull Up|poids_du_corps|poly_haut|dos|biceps|1|Tractions archer
Tractions archer|Archer Pull Up|poids_du_corps|poly_haut|dos|biceps delt_post|1|
Rowing inversé sous une table|Inverted Row;Australian Pull Up|poids_du_corps|poly_haut|dos|biceps delt_post|0.6|Rowing inversé pieds surélevés
Rowing inversé aux barres parallèles|Parallel Bar Inverted Row|poids_du_corps|poly_haut|dos|biceps delt_post|0.6|Rowing inversé pieds surélevés
Rowing inversé pieds surélevés|Feet Elevated Inverted Row|poids_du_corps|poly_haut|dos|biceps delt_post|0.7|
Rowing haltère un bras (appui sur une chaise)|Bent Over One Arm Row (Dumbbell);Dumbbell Row;One Arm Dumbbell Row|halteres|poly_haut|dos|biceps delt_post||
Rowing haltères buste penché|Bent Over Row (Dumbbell);Dumbbell Bent Over Row|halteres|poly_haut|dos|biceps delt_post||
Rowing élastique|Band Row;Seated Band Row|elastique|poly_haut|dos|biceps delt_post||
Tirage vertical élastique (accroché à la barre)|Band Lat Pulldown|elastique|poly_haut|dos|biceps||
Pull-over élastique bras tendus|Band Straight Arm Pulldown;Straight Arm Pulldown (Band)|elastique|iso|dos|||
Curl haltères|Bicep Curl (Dumbbell);Dumbbell Curl|halteres|iso|biceps|||
Curl marteau|Hammer Curl (Dumbbell);Hammer Curl|halteres|iso|biceps|avant_bras||
Curl concentré|Concentration Curl|halteres|iso|biceps|||
Curl élastique|Bicep Curl (Band);Band Curl|elastique|iso|biceps|||
Shrug haltères|Shrug (Dumbbell);Dumbbell Shrug|halteres|iso|trapezes|||
Goblet squat|Goblet Squat;Goblet Squat (Dumbbell)|halteres|poly_bas|quadriceps|fessiers adducteurs||Squat bulgare haltères
Squat au poids du corps|Bodyweight Squat;Air Squat|poids_du_corps|poly_bas|quadriceps|fessiers|0.7|Goblet squat
Squat bulgare haltères|Bulgarian Split Squat (Dumbbell);Bulgarian Split Squat|halteres|poly_bas|quadriceps|fessiers adducteurs||
Fentes haltères|Lunge (Dumbbell);Dumbbell Lunge;Walking Lunge|halteres|poly_bas|quadriceps|fessiers adducteurs||
Step-up haltères (sur une chaise)|Step Up (Dumbbell);Dumbbell Step Up|halteres|poly_bas|quadriceps|fessiers||
Squat pistol (assisté ou complet)|Pistol Squat|poids_du_corps|poly_bas|quadriceps|fessiers|0.85|
Sissy squat|Sissy Squat|poids_du_corps|iso|quadriceps||0.6|
Soulevé de terre roumain haltères|Romanian Deadlift (Dumbbell);Dumbbell RDL|halteres|poly_bas|ischios|fessiers lombaires||Soulevé de terre roumain unijambiste
Soulevé de terre roumain unijambiste|Single Leg Romanian Deadlift (Dumbbell);Single Leg RDL|halteres|poly_bas|ischios|fessiers||
Leg curl glissé (serviette au sol)|Sliding Leg Curl;Slider Leg Curl|poids_du_corps|iso|ischios|fessiers||Leg curl glissé une jambe
Leg curl glissé une jambe|Single Leg Sliding Leg Curl|poids_du_corps|iso|ischios|fessiers||
Hip thrust haltère (épaules sur le canapé)|Hip Thrust (Dumbbell);Dumbbell Hip Thrust|halteres|poly_bas|fessiers|ischios||Hip thrust une jambe
Hip thrust une jambe|Single Leg Hip Thrust|poids_du_corps|poly_bas|fessiers|ischios||
Pont fessier|Glute Bridge|poids_du_corps|iso|fessiers|ischios||Hip thrust haltère (épaules sur le canapé)
Swing kettlebell|Kettlebell Swing|kettlebell|poly_bas|fessiers|ischios lombaires||
Mollets debout une jambe (sur une marche)|Single Leg Calf Raise (Dumbbell);Standing Calf Raise|halteres|iso|mollets|||
Relevés de genoux à la barre|Hanging Knee Raise;Knee Raise|poids_du_corps|iso|abdos|||Relevés de jambes tendues à la barre
Relevés de jambes tendues à la barre|Hanging Leg Raise|poids_du_corps|iso|abdos|||
Relevés de genoux en appui sur les barres parallèles|Parallel Bar Knee Raise;Captain's Chair Knee Raise|poids_du_corps|iso|abdos|||Relevés de jambes tendues en appui sur les barres parallèles
Relevés de jambes tendues en appui sur les barres parallèles|Parallel Bar Leg Raise|poids_du_corps|iso|abdos|||
Relevé de jambes au sol|Lying Leg Raise;Leg Raise|poids_du_corps|iso|abdos|||Relevés de genoux à la barre
Crunch|Crunch;Crunches|poids_du_corps|iso|abdos|||
Crunch à l'élastique (à genoux)|Band Crunch;Kneeling Band Crunch|elastique|iso|abdos|||
Roue abdominale|Ab Wheel;Ab Wheel Rollout|poids_du_corps|iso|abdos|||
Superman (lombaires au sol)|Superman;Back Extension (Floor)|poids_du_corps|iso|lombaires|fessiers||
`;

export const BIBLIOTHEQUE = LIGNES.trim().split('\n').map(l => {
  const [nom, strong, materiel, type, musclePrincipal, sec, corps, suivante] = l.split('|');
  return { nom, strong: strong.split(';'), materiel, type, musclePrincipal, musclesSecondaires: sec ? sec.split(' ') : [],
    corps: corps ? Number(corps) : 0, suivante: suivante ?? '' };
});

const texte = b => norm([b.nom, ...(b.strong ?? []), NOM_MUSCLE[b.musclePrincipal], MATERIELS[b.materiel].nom].join(' '));
// Chaque mot tapé doit apparaître (dans le nom français, un nom Strong, le muscle ou le matériel).
export function chercher(q, liste = BIBLIOTHEQUE) {
  const mots = norm(q).split(' ').filter(Boolean);
  return liste.filter(b => mots.every(m => texte(b).includes(m)));
}

// Nom Strong (anglais) ou français → fiche de la bibliothèque.
const PAR_NOM = new Map(BIBLIOTHEQUE.flatMap(b => [b.nom, ...b.strong].map(n => [norm(n), b])));
export const trouver = nom => PAR_NOM.get(norm(nom)) ?? null;

export const depuisBibliotheque = b => nouvelExercice(structuredClone(b));

// Nom inconnu (exercice perso de Strong) : gardé tel quel ; muscle et type pris sur la fiche qui partage le plus de mots,
// matériel lu dans le nom quand il y est. null si aucun mot en commun.
const MATERIEL_DU_NOM = [[/dumbbell|haltere/, 'halteres'], [/band|elastique/, 'elastique'],
  [/kettlebell/, 'kettlebell'], [/bodyweight|weighted|leste|poids du corps/, 'poids_du_corps']];
export function deviner(nom) {
  const n = norm(nom), mots = n.replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(m => m.length >= 3);
  let best = null, score = 0;
  for (const b of BIBLIOTHEQUE) {
    const t = texte(b), sc = mots.filter(m => t.includes(m)).length;
    if (sc > score) { best = b; score = sc; }
  }
  if (!best) return null;
  const materiel = MATERIEL_DU_NOM.find(([re]) => re.test(n))?.[1] ?? best.materiel;
  return { nom, materiel, type: best.type, musclePrincipal: best.musclePrincipal, musclesSecondaires: [...best.musclesSecondaires] };
}

// Import Strong : ton exercice du même nom d'abord, sinon la fiche de la bibliothèque (« biblio:<n° de ligne> »),
// sinon un exercice créé sous son nom Strong (« creer »), sinon rien.
export function correspondanceAvecBibliotheque(noms, state, auto) {
  return Object.fromEntries(noms.map(n => {
    if (auto[n]) return [n, auto[n]];
    const b = trouver(n);
    if (!b) return [n, deviner(n) ? 'creer' : null];
    const mien = state.exercises.find(e => !e.archive && norm(e.nom) === norm(b.nom));
    return [n, mien ? mien.id : 'biblio:' + BIBLIOTHEQUE.indexOf(b)];
  }));
}

// Remplace les « biblio:n » par de vrais exercices, créés une seule fois même si plusieurs noms Strong y mènent.
export function creerDepuisCorrespondance(corr) {
  const crees = {}, nouveaux = [];
  const out = Object.fromEntries(Object.entries(corr).map(([n, v]) => {
    if (v === 'creer') { const e = nouvelExercice(deviner(n)); nouveaux.push(e); return [n, e.id]; }
    if (!v?.startsWith('biblio:')) return [n, v];
    if (!crees[v]) { const e = depuisBibliotheque(BIBLIOTHEQUE[+v.slice(7)]); crees[v] = e.id; nouveaux.push(e); }
    return [n, crees[v]];
  }));
  return { corr: out, nouveaux };
}
