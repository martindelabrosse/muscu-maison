// Réglages en 4 groupes : entraînement, matériel de la maison, mes données, l'app. Les détails s'ouvrent dans des feuilles.
import { exporterJSON, importerJSON } from '../store.js';
import { lireNombre } from '../seance.js';
import { MUSCLES, NOM_MUSCLE, appliquerReglagesMaison } from '../profils.js';
import { SOURCES } from '../seed.js';
import { esc, icon, ouvrirFeuille, fermerFeuille, confirmer, toast, telecharger, fmtDate } from '../ui.js';

// Une ligne de liste qui ouvre une feuille de détail.
const ligne = (attr, titre, droite = '') => `<li><button class="liste-ligne" ${attr}><span>${titre}</span>
  <span class="ligne-droite">${droite}${icon('chevron', 'icone chevron')}</span></button></li>`;

export function render(el, ctx) {
  const { settings } = ctx.state;
  const theme = settings.theme ?? 'auto';
  el.innerHTML = `<div class="page-header"><h1 class="page-title">Réglages</h1></div>

    <h2 class="groupe-titre">Entraînement</h2>
    <section class="card">
      <h3 class="card-title" style="font-size:16px;margin-bottom:4px">Muscles prioritaires</h3>
      <p class="faint" style="margin:0 0 10px">16 à 20 séries par semaine, au lieu de 10 à 20 pour les autres.</p>
      <div class="puces-grille" role="group" aria-label="Muscles prioritaires">${MUSCLES.map(m =>
        `<button data-prio="${m}" aria-pressed="${settings.musclesPrioritaires.includes(m)}">${esc(NOM_MUSCLE[m])}</button>`).join('')}</div>
      <div style="display:flex;align-items:center;gap:8px;margin-top:16px">
        <label for="duree-max" style="flex:1;font-size:14px;margin:0">Durée max d’une séance (min)<span class="faint" style="display:block;font-size:12px">Utilisée par « Analyser mes séances ». 80 par défaut.</span></label>
        <input id="duree-max" class="form-control" style="width:72px;height:36px;text-align:center" inputmode="numeric" data-duree-max
          value="${esc(settings.dureeMax ?? '')}" placeholder="80"></div>
    </section>

    <h2 class="groupe-titre">Matériel de la maison</h2>
    <section class="card">
      <div style="display:flex;align-items:center;gap:8px">
        <label for="poids-corps" style="flex:1;font-size:14px;margin:0">Ton poids de corps (kg)<span class="faint" style="display:block;font-size:12px">Sert aux analyses des pompes, tractions… 70 par défaut.</span></label>
        <input id="poids-corps" class="form-control" style="width:72px;height:36px;text-align:center" inputmode="decimal" data-poids-corps
          value="${esc(settings.poidsCorps ?? '')}" placeholder="70"></div>
      <div style="display:flex;align-items:center;gap:8px;margin-top:16px">
        <label for="halteres-max" style="flex:1;font-size:14px;margin:0">Charge max par main, avec deux haltères (kg)<span class="faint" style="display:block;font-size:12px">2 barres de 2 kg + 16 kg de disques partagés = 10 kg chacune. Au maximum, l’appli te fait monter en reps puis propose une variante plus dure.</span></label>
        <input id="halteres-max" class="form-control" style="width:72px;height:36px;text-align:center" inputmode="decimal" data-halteres-max
          value="${esc(settings.halteresMax ?? '')}" placeholder="10"></div>
      <div style="display:flex;align-items:center;gap:8px;margin-top:16px">
        <label for="halteres-max-un" style="flex:1;font-size:14px;margin:0">Charge max d’un seul haltère (kg)<span class="faint" style="display:block;font-size:12px">Goblet squat, extension triceps, rowing… : une barre avec tous les disques = 18 kg.</span></label>
        <input id="halteres-max-un" class="form-control" style="width:72px;height:36px;text-align:center" inputmode="decimal" data-halteres-max-un
          value="${esc(settings.halteresMaxUn ?? '')}" placeholder="18"></div>
      <div style="display:flex;align-items:center;gap:8px;margin-top:16px">
        <label for="elastique-max" style="flex:1;font-size:14px;margin:0">Résistance max de l’élastique (kg)<span class="faint" style="display:block;font-size:12px">Au maximum, l’appli te fait monter en reps.</span></label>
        <input id="elastique-max" class="form-control" style="width:72px;height:36px;text-align:center" inputmode="decimal" data-elastique-max
          value="${esc(settings.elastiqueMax ?? '')}" placeholder="25"></div>
    </section>

    <h2 class="groupe-titre">Mes données</h2>
    <section class="card">
      <p class="faint" style="margin:0 0 12px">Dernière sauvegarde : <b>${settings.derniereSauvegarde ? fmtDate(settings.derniereSauvegarde) : 'jamais'}</b>.
        Tes données restent sur ce téléphone : retirer l’app de l’écran d’accueil les efface.</p>
      <button class="btn btn-primary btn-bloc" data-act="exporter">${icon('telecharger')}Exporter la sauvegarde</button>
      <ul class="liste" style="margin-top:8px">${ligne('data-ouvrir="importer"', 'Importer…')}</ul>
    </section>

    <h2 class="groupe-titre">L’app</h2>
    <section class="card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;padding-left:8px"><span>Thème</span>
        <div class="seg" role="group" aria-label="Thème">${[['auto', 'Auto'], ['light', 'Clair'], ['dark', 'Sombre']].map(([k, l]) =>
          `<button data-theme="${k}" aria-pressed="${theme === k}">${l}</button>`).join('')}</div></div>
      <ul class="liste">
        <li><a class="liste-ligne" href="installer.html?partage"><span>Partager l’app (QR code)</span>${icon('chevron', 'icone chevron')}</a></li>
        ${ctx.demo ? '' : ligne('data-lancer-demo', 'Voir la démo')}
        ${ligne('data-ouvrir="sources"', 'Sources des conseils')}
      </ul>
    </section>
    <p class="faint" style="text-align:center" data-version></p>`;
  // La version est le nom du cache du service worker (VERSION dans sw.js).
  window.caches?.keys().then(k => { const v = k.find(x => x.startsWith('muscu-maison-')); const p = el.querySelector('[data-version]'); if (v && p) p.textContent = `Version ${v.replace('muscu-maison-', '')}`; }).catch(() => {});

  // Même gestionnaire pour l'écran et ses feuilles (ajoutées à <body>, hors de el).
  const clic = e => {
    // button : <html> porte aussi data-theme (thème Clair/Sombre choisi) ; sans ça, tout toucher redessinait l'écran.
    const t = e.target.closest('button[data-theme]')?.dataset.theme;
    if (t) { ctx.maj(s => ({ ...s, settings: { ...s.settings, theme: t } })); appliquer(t); }
    const p = e.target.closest('button[data-prio]')?.dataset.prio;
    if (p) ctx.maj(s => {
      const set = new Set(s.settings.musclesPrioritaires);
      set.has(p) ? set.delete(p) : set.add(p);
      return { ...s, settings: { ...s.settings, musclesPrioritaires: MUSCLES.filter(m => set.has(m)) } };
    });
    const o = e.target.closest('[data-ouvrir]')?.dataset.ouvrir;
    if (o) { const f = ouvrirFeuille(FEUILLES[o]()); f.addEventListener('click', clic); f.onchange = change; }
    if (e.target.closest('[data-act="exporter"]')) sauvegarder(ctx);
  };
  const change = async e => {
    const i = e.target;
    if ('dureeMax' in i.dataset) ctx.maj(s => {
      const n = lireNombre(i.value), { dureeMax, ...reste } = s.settings;
      return { ...s, settings: n == null ? reste : { ...reste, dureeMax: Math.min(180, Math.max(30, Math.round(n))) } };
    });
    for (const [attr, min, max] of [['poidsCorps', 20, 300], ['halteresMax', 1, 200], ['halteresMaxUn', 1, 200], ['elastiqueMax', 1, 200]])
      if (attr in i.dataset) ctx.maj(s => {
        const n = lireNombre(i.value), { [attr]: _, ...reste } = s.settings;
        const settings = n == null ? reste : { ...reste, [attr]: Math.min(max, Math.max(min, n)) };
        appliquerReglagesMaison(settings);
        return { ...s, settings };
      });
    if (i.dataset.fichier && i.files[0]) {
      const texte = await i.files[0].text();
      i.value = '';
      fermerFeuille(i.closest('.feuille'));
      importerSauvegarde(ctx, texte);
    }
  };
  el.onclick = clic;
  el.onchange = change;
}

const FEUILLES = {
  importer: () => ({ titre: 'Importer', corps: `<label class="btn btn-secondary" style="margin:0">${icon('importer')}Importer une sauvegarde<input type="file" accept=".json,application/json" data-fichier="sauvegarde" class="hidden"></label>
    <p class="faint" style="margin:10px 0 0">Une sauvegarde remplace toutes tes données.</p>` }),
  sources: () => ({ titre: 'Sources des conseils', corps: `<ul class="liste">${Object.entries(SOURCES).map(([k, s]) =>
    `<li><a class="liste-ligne" href="${esc(s.url)}" target="_blank" rel="noopener"><span><b>${k}</b> · ${esc(s.titre)}</span></a></li>`).join('')}</ul>` }),
};

function appliquer(t) {
  if (t === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
}

// Aussi appelée par le bandeau de rappel (app.js).
export async function sauvegarder(ctx) {
  if (ctx.demo) return toast('Mode démo : quitte la démo avant d’exporter, pour ne pas sauvegarder des données fictives.', 'error');
  if (!await telecharger(`muscu-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`, exporterJSON({ ...ctx.state, settings: { ...ctx.state.settings, derniereSauvegarde: new Date().toISOString(), rappelReporte: null } }))) return;
  ctx.maj(s => ({ ...s, settings: { ...s.settings, derniereSauvegarde: new Date().toISOString(), rappelReporte: null } }));
  toast('Sauvegarde exportée. Garde le fichier dans Fichiers ou iCloud Drive.');
}

async function importerSauvegarde(ctx, texte) {
  if (ctx.demo) return toast('Mode démo : quitte la démo avant d’importer, sinon tes vraies données seraient remplacées.', 'error');
  let s;
  try { s = importerJSON(texte); } catch (e) { return toast(e.message, 'error'); }
  if (!await confirmer(`Toutes tes données actuelles${ctx.state.enCours ? ' et ta séance en cours' : ''} seront remplacées par cette sauvegarde (${s.workouts.length} séances). Exporte d’abord une sauvegarde si besoin.`,
    { titre: 'Remplacer toutes les données ?', ok: 'Remplacer', danger: true })) return;
  ctx.remplacerEtat(s);
  toast('Sauvegarde importée.');
}
