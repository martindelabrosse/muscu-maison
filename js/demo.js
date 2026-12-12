// Données de démonstration : 12 semaines de corps entier A/B à la maison (poids du corps, haltères, élastiques).
// Chaque exercice a une « vraie » force qui progresse à son rythme ; à chaque séance, le pratiquant suit le conseil
// de l'app et fait autant de reps que sa force le permet (moins sa marge RIR). Les analyses ont ainsi une histoire à raconter :
// pompes et tractions qui gagnent des reps, rowing qui plafonne (stagnation puis décharge), élévations latérales bloquées
// par le saut de 2 kg, une séance manquée, du RIR saisi sur les premiers exercices.
import { etatInitial } from './store.js';
import { demarrer, modifierSerie, cocher, terminer } from './seance.js';
import { conseil, sessionsDe } from './moteur.js';

// Charge de départ (kg par haltère ou élastique) et progression de la vraie force par semaine (en fraction).
// Les exercices au poids du corps (pompes, tractions…) n'y sont pas : ils gagnent des reps sans charge.
const PROFIL = {
  'developpe-sol': [14, 0.009], 'elevations-laterales': [5, 0.006], 'extension-triceps-tete': [10, 0.008],
  'rowing-haltere': [18, 0.009], 'face-pull-elastique': [10, 0.006], 'curl-halteres': [8, 0.007],
  'goblet-squat': [16, 0.01], 'squat-bulgare': [10, 0.01], 'rdl-halteres': [14, 0.01], mollets: [10, 0.008],
};
const PLATEAU = { 'rowing-haltere': [3, 9] }; // semaines où la force s'effrite un peu (fatigue) avant de repartir
const SEANCES = [[0, 'full-a'], [2, 'full-b'], [3, 'full-a'], [5, 'full-b']]; // 4 séances par semaine, A et B en alternance

export function genererDemo(now = new Date()) {
  let graine = 42;
  const hasard = () => (graine = (graine * 16807) % 2147483647) / 2147483647;
  let s = etatInitial();
  const E = Object.fromEntries(s.exercises.map(e => [e.id, e]));
  const rirDe = ex => Number(String(ex.rirCible).split('–')[0]);
  // Force de départ calibrée pour faire repMin + 1 reps à la charge de départ, à la marge RIR près.
  const force0 = Object.fromEntries(Object.entries(PROFIL).map(([id, [kg]]) => [id, kg * (1 + (E[id].repMin + 1 + rirDe(E[id])) / 30)]));
  const forceA = (id, sem) => {
    const [, taux] = PROFIL[id], [p0, p1] = PLATEAU[id] ?? [99, 99];
    const semainesUtiles = Math.min(sem, p0) + Math.max(0, sem - p1);
    return force0[id] * (1 + taux * semainesUtiles - 0.005 * Math.max(0, Math.min(sem, p1) - p0));
  };

  const debut = new Date(now); debut.setHours(18, 0, 0, 0);
  debut.setDate(debut.getDate() - (debut.getDay() + 6) % 7 - 7 * 11); // lundi d'il y a 11 semaines
  for (let sem = 0; sem < 12; sem++) for (const [jour, prog] of SEANCES) {
    const d = new Date(debut); d.setDate(debut.getDate() + sem * 7 + jour);
    if (d >= now || (sem === 6 && jour === 5)) continue; // une séance manquée (ratée dans la semaine type)
    if (sem === 9 && jour === 2) { s = { ...s, sautees: [...s.sautees, { id: 'demo-saut', templateId: 'full-b', date: d.toISOString() }] }; continue; } // une séance passée
    let w = demarrer(s, prog, d);
    w.entrees.forEach((e, ei) => {
      const ex = E[e.exerciseId], f = PROFIL[e.exerciseId] ? forceA(e.exerciseId, sem + jour / 7) : 0;
      const decharge = !!PROFIL[e.exerciseId] && conseil(ex, sessionsDe(s, ex.id)).action === 'decharger'; // séance légère : reps conseillées, pas l'échec
      e.series.forEach((x, si) => {
        const pdc = !PROFIL[e.exerciseId]; // poids du corps : pas de charge, les reps montent peu à peu
        const kg = pdc ? 0 : x.kg ?? PROFIL[e.exerciseId][0];
        const possible = pdc ? ex.repMin + 1 + (ex.repMax - ex.repMin - 2) * (sem + jour / 7) / 12 - 0.4 * si + (hasard() - 0.5) * 1.5
          : 30 * (f / kg - 1) - rirDe(ex) - 0.4 * si + (hasard() - 0.5) * 1.2;
        const reps = decharge ? x.reps : Math.max(1, Math.min(ex.repMax + (pdc ? 0 : 3), Math.round(possible)));
        w = modifierSerie(modifierSerie(w, ei, si, 'kg', kg), ei, si, 'reps', reps);
        if (ei < 2) w = modifierSerie(w, ei, si, 'rir', Math.max(0, rirDe(ex) + Math.round((hasard() - 0.5) * 2)));
        w = cocher(w, ei, si, s, d);
      });
    });
    s = { ...s, enCours: w };
    const r = terminer(s, new Date(d.getTime() + (55 + Math.round(hasard() * 20)) * 60000));
    s = { ...s, enCours: null, workouts: [...s.workouts, r.workout] };
  }
  const lundi = new Date(debut); lundi.setHours(0, 0, 0, 0);
  return { ...s, settings: { ...s.settings, semaine: { periodes: [{ ordre: SEANCES.map(([, id]) => id), depuis: lundi.toISOString() }], courts: {} } } };
}
