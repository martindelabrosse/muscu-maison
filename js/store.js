// État de l'app : un seul objet, sauvegardé à chaque modification.
import { EXERCICES_INITIAUX, PROGRAMMES_INITIAUX, CATALOGUE, SOURCES } from './seed.js';
import { PROFILS, MATERIELS, MUSCLES } from './profils.js';

export const CLE = 'muscu-maison:v1'; // clé à part : jamais mélangée avec les données de l'appli de Jules

export function etatInitial() {
  return structuredClone({
    version: 1,
    exercises: EXERCICES_INITIAUX,
    templates: PROGRAMMES_INITIAUX,
    workouts: [],
    sautees: [], // séances passées volontairement (semaine type)
    enCours: null,
    settings: { musclesPrioritaires: ['pectoraux'], ciblesVolume: {}, catalogue: CATALOGUE },
  });
}

// Imbrication maximale d'un fichier (parcours sans récursion) : un champ inconnu enfoui sur des milliers de niveaux ferait
// planter la copie (structuredClone) ou l'enregistrement.
const tropProfond = (racine, max = 64) => {
  const pile = [[racine, 1]];
  while (pile.length) {
    const [o, n] = pile.pop();
    if (o === null || typeof o !== 'object') continue;
    if (n > max) return true;
    for (const v of Object.values(o)) if (v !== null && typeof v === 'object') pile.push([v, n + 1]);
  }
  return false;
};
const valide = s => s && s.version === 1 && ['exercises', 'templates', 'workouts'].every(k => Array.isArray(s[k])) && s.settings && typeof s.settings === 'object' && !Array.isArray(s.settings);

// Notes et sources des exercices de départ : toujours celles du code (elles ne se modifient pas dans l'app),
// pour que les corrections de sources arrivent aussi dans les données déjà enregistrées.
// Exercices ajoutés au catalogue depuis le dernier chargement : ajoutés une seule fois (un exercice supprimé ne revient pas).
const SEED = Object.fromEntries(EXERCICES_INITIAUX.map(e => [e.id, e]));
// Fiche du catalogue corrigée après publication (seed : corrige = numéro du catalogue de la correction) :
// nom et matériel remis à jour une seule fois ; un renommage fait ensuite par l'utilisateur est gardé.
const corrections = (seed, vu) => (seed.corrige ?? 0) > vu
  ? { nom: seed.nom, materiel: seed.materiel, pasMateriel: seed.pasMateriel, parMain: seed.parMain, type: seed.type } : {};
// Données lues (stockage ou sauvegarde importée) : chiffres et listes de choix remis au bon type, pour qu'un fichier piégé
// ne puisse pas glisser du code dans les écrans (qui écrivent ces valeurs dans le HTML).
const num = (v, d = null) => v !== null && v !== '' && v !== undefined && Number.isFinite(Number(v)) ? Number(v) : d;
const txt = v => typeof v === 'string' ? v.slice(0, 2000) : typeof v === 'number' ? String(v) : ''; // jamais d'objet : String({toString:1}) plante
const borne = (v, min, max, d) => { const n = num(v); return n === null ? d : Math.min(max, Math.max(min, n)); };
const a = (o, k) => Object.hasOwn(o, k); // pas d'héritage : « constructor » ou « toString » ne sont pas des types
const isObj = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const objs = (v, max) => (Array.isArray(v) ? v : []).filter(isObj).slice(-max); // seulement des objets, les plus récents si trop nombreux
const date = v => typeof v === 'string' && Date.parse(v) >= 0 && Date.parse(v) < 4.1e12 ? v : undefined; // 1970 à 2100
export function assainir(s) {
  const serie = x => ({ ...x, kg: borne(x.kg, 0, 2000, null), reps: borne(x.reps, 0, 1000, null), rir: borne(x.rir, 0, 20, null),
    faite: !!x.faite, echauffement: !!x.echauffement, eff: undefined, montre: undefined,
    degressive: isObj(x.degressive) ? { reps: borne(x.degressive.reps, 0, 1000, null), kgFin: borne(x.degressive.kgFin, 0, 2000, null) } : undefined });
  const entree = e => ({ ...e, exerciseId: txt(e.exerciseId), nomExercice: txt(e.nomExercice), note: txt(e.note),
    supersetGroupe: e.supersetGroupe == null ? null : txt(e.supersetGroupe), transition: e.transition == null ? undefined : borne(e.transition, 0, 3600, 0),
    series: objs(e.series, 100).map(serie) });
  const repos = r => {
    if (!isObj(r)) return null;
    const fin = borne(r.fin, 0, 8.64e15, null), pause = borne(r.pause, 0, 3.6e6, null);
    return fin === null && pause === null ? null : { fin: fin ?? 0, duree: borne(r.duree, 0, 3600, 0), pause,
      ei: Number.isInteger(r.ei) ? r.ei : null, si: Number.isInteger(r.si) ? r.si : null };
  };
  const seance = (w, ids) => ({ ...w, id: txt(w.id), nom: txt(w.nom), debut: date(w.debut) ?? new Date(0).toISOString(),
    fin: w.fin == null ? null : date(w.fin) ?? null, templateId: w.templateId == null ? null : txt(w.templateId), repos: repos(w.repos), montre: undefined,
    entrees: objs(w.entrees, 100).map(entree).filter(e => !ids || ids.has(e.exerciseId)) });
  const exercice = e => ({ ...e, id: txt(e.id), nom: txt(e.nom), note: txt(e.note), suivante: txt(e.suivante), rirCible: txt(e.rirCible),
    type: typeof e.type === 'string' && a(PROFILS, e.type) ? e.type : 'iso', materiel: typeof e.materiel === 'string' && a(MATERIELS, e.materiel) ? e.materiel : 'halteres',
    musclePrincipal: MUSCLES.includes(e.musclePrincipal) ? e.musclePrincipal : 'pectoraux',
    musclesSecondaires: (Array.isArray(e.musclesSecondaires) ? e.musclesSecondaires : []).filter(m => MUSCLES.includes(m)),
    sources: (Array.isArray(e.sources) ? e.sources : []).map(txt).filter(k => a(SOURCES, k)), parMain: !!e.parMain, archive: !!e.archive,
    repMin: Math.round(borne(e.repMin, 1, 200, 8)), repMax: Math.max(Math.round(borne(e.repMin, 1, 200, 8)), Math.round(borne(e.repMax, 1, 200, 12))), series: Math.round(borne(e.series, 1, 20, 3)), reposSec: borne(e.reposSec, 0, 3600, 90),
    pasMateriel: borne(e.pasMateriel, 0.1, 20, 2), increment: num(e.increment) > 0 ? Math.min(20, num(e.increment)) : null, corps: borne(e.corps, 0, 1, 0) });
  const uniques = l => { const vus = new Set(); return l.filter(x => x.id !== '' && !vus.has(x.id) && vus.add(x.id)); }; // ni id vide ni doublon : sinon des données se mélangent
  const exercises = uniques(objs(s.exercises, 2000).map(exercice)), ids = new Set(exercises.map(e => e.id));
  const programme = t => ({ ...t, id: txt(t.id), nom: txt(t.nom), items: objs(t.items, 100).map(i => ({ ...i, exerciseId: txt(i.exerciseId),
    series: borne(i.series, 1, 20, 3), supersetGroupe: i.supersetGroupe == null ? null : txt(i.supersetGroupe),
    transition: i.transition == null ? undefined : borne(i.transition, 0, 3600, 0) })).filter(i => ids.has(i.exerciseId)) });
  // Réglages : chiffres bornés, listes filtrées, semaine type contrôlée (ils sont écrits dans l'écran Réglages et lus par le calendrier).
  const st = isObj(s.settings) ? s.settings : {};
  const semaine = isObj(st.semaine) ? { ...st.semaine,
    periodes: objs(st.semaine.periodes, 50).map(p => ({ ...p, ordre: (Array.isArray(p.ordre) ? p.ordre : []).slice(0, 50).map(txt), depuis: date(p.depuis) })).filter(p => p.depuis),
    courts: isObj(st.semaine.courts) ? Object.fromEntries(Object.entries(st.semaine.courts).slice(0, 100).map(([k, v]) => [k, txt(v)])) : {} } : undefined;
  const settings = { ...st, semaine, theme: ['auto', 'light', 'dark'].includes(st.theme) ? st.theme : undefined,
    musclesPrioritaires: (Array.isArray(st.musclesPrioritaires) ? st.musclesPrioritaires : []).filter(m => MUSCLES.includes(m)),
    dureeMax: borne(st.dureeMax, 30, 180, null), poidsCorps: borne(st.poidsCorps, 20, 300, null),
    halteresMax: borne(st.halteresMax, 1, 200, null), halteresMaxUn: borne(st.halteresMaxUn, 1, 200, null), elastiqueMax: borne(st.elastiqueMax, 1, 200, null),
    derniereSauvegarde: date(st.derniereSauvegarde), rappelReporte: date(st.rappelReporte) };
  return { version: s.version, settings, exercises, templates: uniques(objs(s.templates, 200).map(programme)), workouts: objs(s.workouts, 20000).map(w => seance(w)),
    sautees: objs(s.sautees, 1000).map(x => ({ id: txt(x.id), templateId: txt(x.templateId), date: date(x.date) })).filter(x => x.date),
    enCours: isObj(s.enCours) ? seance(s.enCours, ids) : null };
}

function notesAJour(s0) {
  const s = assainir(s0);
  const vu = s.settings.catalogue ?? 1, ids = new Set(s.exercises.map(e => e.id));
  const nouveaux = EXERCICES_INITIAUX.filter(e => (e.catalogue ?? 1) > vu && !ids.has(e.id));
  const r = { ...s, settings: { ...s.settings, catalogue: CATALOGUE },
    exercises: [...s.exercises.map(e => a(SEED, e.id) ? { ...e, ...corrections(SEED[e.id], vu), note: SEED[e.id].note, sources: SEED[e.id].sources } : e), ...structuredClone(nouveaux)] };
  return r;
}

export function chargerEtat(storage) {
  let brut = null;
  try { brut = (storage ?? globalThis.localStorage).getItem(CLE); } catch { /* stockage indisponible : on repart de l'état initial */ }
  if (!brut) return etatInitial();
  const s = JSON.parse(brut);
  if (!valide(s) || tropProfond(s)) throw new Error('Données locales illisibles.');
  return notesAJour(s);
}

export function sauver(state, storage) {
  try { (storage ?? globalThis.localStorage).setItem(CLE, JSON.stringify(state)); }
  catch { throw new Error('Stockage plein ou indisponible.'); }
}

export const exporterJSON = state => JSON.stringify(state, null, 2);

// Rappel de sauvegarde (iOS efface tout quand l'app est retirée de l'écran d'accueil) : 15 jours après la dernière
// sauvegarde, ou après la première séance s'il n'y en a jamais eu ; « Plus tard » le repousse (rappelReporte).
export function rappelSauvegarde(state, now = Date.now()) {
  const { derniereSauvegarde, rappelReporte } = state.settings;
  const depuis = derniereSauvegarde ?? state.workouts.map(w => w.debut).sort()[0];
  return !!depuis && now - Date.parse(depuis) >= 15 * 864e5 && !(rappelReporte && Date.parse(rappelReporte) > now);
}

export function importerJSON(text) {
  let s;
  if (typeof text !== 'string' || text.length > 2e7) throw new Error('Fichier de sauvegarde trop gros ou invalide.');
  try { s = JSON.parse(text); if (tropProfond(s)) s = null; } catch { s = null; } // refuse aussi les fichiers imbriqués à l'excès
  if (!valide(s)) throw new Error('Fichier de sauvegarde invalide.');
  const r = notesAJour(s);
  if (JSON.stringify(r).length > 6e6) throw new Error('Fichier de sauvegarde trop volumineux (6 Mo au plus).'); // seulement à l'import : une sauvegarde faite par l'appli doit toujours se recharger
  return r;
}

// Un exercice déjà utilisé (historique, programme ou séance en cours) est archivé, pas effacé.
export function supprimerExercice(state, id) {
  const utilise = state.workouts.some(w => w.entrees.some(e => e.exerciseId === id))
    || state.templates.some(t => t.items.some(i => i.exerciseId === id))
    || state.enCours?.entrees.some(e => e.exerciseId === id);
  const exercises = utilise
    ? state.exercises.map(e => e.id === id ? { ...e, archive: true } : e)
    : state.exercises.filter(e => e.id !== id);
  return { ...state, exercises };
}

export async function demanderPersistance() {
  try { if (navigator.storage?.persist) await navigator.storage.persist(); } catch { /* pas critique */ }
}
