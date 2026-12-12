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
const txt = v => String(v ?? '');
const borne = (v, min, max, d) => { const n = num(v); return n === null ? d : Math.min(max, Math.max(min, n)); };
const a = (o, k) => Object.hasOwn(o, k); // pas d'héritage : « constructor » ou « toString » ne sont pas des types
export function assainir(s) {
  const serie = x => ({ ...x, kg: num(x?.kg), reps: num(x?.reps), rir: num(x?.rir), faite: !!x?.faite, echauffement: !!x?.echauffement,
    degressive: x?.degressive ? { reps: num(x.degressive.reps), kgFin: num(x.degressive.kgFin) } : undefined, montre: undefined });
  const entree = e => ({ ...e, exerciseId: txt(e.exerciseId), nomExercice: txt(e.nomExercice), note: txt(e.note), supersetGroupe: e.supersetGroupe == null ? null : txt(e.supersetGroupe),
    series: (Array.isArray(e.series) ? e.series : []).map(serie) });
  const exercice = e => ({ ...e, id: txt(e.id), nom: txt(e.nom), note: txt(e.note), suivante: txt(e.suivante), rirCible: txt(e.rirCible),
    type: typeof e.type === 'string' && a(PROFILS, e.type) ? e.type : 'iso', materiel: typeof e.materiel === 'string' && a(MATERIELS, e.materiel) ? e.materiel : 'halteres',
    musclePrincipal: MUSCLES.includes(e.musclePrincipal) ? e.musclePrincipal : 'pectoraux',
    musclesSecondaires: (Array.isArray(e.musclesSecondaires) ? e.musclesSecondaires : []).filter(m => MUSCLES.includes(m)),
    sources: (Array.isArray(e.sources) ? e.sources : []).map(txt).filter(k => a(SOURCES, k)), parMain: !!e.parMain, archive: !!e.archive,
    repMin: borne(e.repMin, 1, 200, 8), repMax: borne(e.repMax, 1, 200, 12), series: borne(e.series, 1, 20, 3), reposSec: borne(e.reposSec, 0, 3600, 90),
    pasMateriel: borne(e.pasMateriel, 0.1, 100, 2), increment: num(e.increment) > 0 ? num(e.increment) : null, corps: borne(e.corps, 0, 1, 0) });
  const programme = t => ({ ...t, id: txt(t.id), nom: txt(t.nom), items: (Array.isArray(t.items) ? t.items : []).map(i => ({ ...i, exerciseId: txt(i.exerciseId),
    series: borne(i.series, 1, 20, 3), supersetGroupe: i.supersetGroupe == null ? null : txt(i.supersetGroupe), ...(i.transition != null ? { transition: num(i.transition, 0) } : {}) })) });
  const seance = w => ({ ...w, id: txt(w.id), nom: txt(w.nom), debut: txt(w.debut), fin: w.fin == null ? null : txt(w.fin), montre: undefined,
    entrees: (Array.isArray(w.entrees) ? w.entrees : []).map(entree) });
  // Réglages : chiffres bornés, listes filtrées (ils sont écrits dans les champs de l'écran Réglages).
  const st = s.settings && typeof s.settings === 'object' && !Array.isArray(s.settings) ? s.settings : {};
  const settings = { ...st, theme: ['auto', 'light', 'dark'].includes(st.theme) ? st.theme : undefined,
    musclesPrioritaires: (Array.isArray(st.musclesPrioritaires) ? st.musclesPrioritaires : []).filter(m => MUSCLES.includes(m)),
    dureeMax: borne(st.dureeMax, 30, 180, null), poidsCorps: borne(st.poidsCorps, 20, 300, null),
    halteresMax: borne(st.halteresMax, 1, 200, null), halteresMaxUn: borne(st.halteresMaxUn, 1, 200, null), elastiqueMax: borne(st.elastiqueMax, 1, 200, null),
    derniereSauvegarde: typeof st.derniereSauvegarde === 'string' ? st.derniereSauvegarde : undefined,
    rappelReporte: typeof st.rappelReporte === 'string' ? st.rappelReporte : undefined };
  return { ...s, settings, exercises: s.exercises.map(exercice), templates: s.templates.map(programme), workouts: s.workouts.map(seance),
    enCours: s.enCours ? seance(s.enCours) : null };
}

function notesAJour(s0) {
  const s = assainir(s0);
  const vu = s.settings.catalogue ?? 1, ids = new Set(s.exercises.map(e => e.id));
  const nouveaux = EXERCICES_INITIAUX.filter(e => (e.catalogue ?? 1) > vu && !ids.has(e.id));
  return { ...s, settings: { ...s.settings, catalogue: CATALOGUE },
    exercises: [...s.exercises.map(e => SEED[e.id] ? { ...e, ...corrections(SEED[e.id], vu), note: SEED[e.id].note, sources: SEED[e.id].sources } : e), ...structuredClone(nouveaux)] };
}

export function chargerEtat(storage = globalThis.localStorage) {
  let brut = null;
  try { brut = storage.getItem(CLE); } catch { /* stockage indisponible : on repart de l'état initial */ }
  if (!brut) return etatInitial();
  const s = JSON.parse(brut);
  if (!valide(s)) throw new Error('Données locales illisibles.');
  return notesAJour(s);
}

export function sauver(state, storage = globalThis.localStorage) {
  try { storage.setItem(CLE, JSON.stringify(state)); }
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
  try { s = JSON.parse(text); } catch { s = null; }
  if (!valide(s)) throw new Error('Fichier de sauvegarde invalide.');
  return notesAJour(s);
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
