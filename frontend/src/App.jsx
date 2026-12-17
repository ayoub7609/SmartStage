import { useCallback, useEffect, useMemo, useState } from 'react';
import { createStage, deleteStage, getStages, updateStage } from './api';
import Hero from './components/Hero';
import StageDialog from './components/StageDialog';
import StageRow from './components/StageRow';
import { PlusIcon } from './components/icons';

const TOUTES = 'Toutes';

export default function App() {
  const [stages, setStages] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [query, setQuery] = useState('');
  const [ville, setVille] = useState(TOUTES);
  const [editing, setEditing] = useState(null); // null | {} (nouveau) | stage existant
  const [confirmId, setConfirmId] = useState(null);
  const [toast, setToast] = useState('');

  const load = useCallback(async () => {
    setStatus('loading');
    try {
      setStages(await getStages());
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(''), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const villes = useMemo(() => {
    const counts = new Map();
    stages.forEach((s) => counts.set(s.ville, (counts.get(s.ville) || 0) + 1));
    return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0], 'fr'));
  }, [stages]);

  useEffect(() => {
    if (ville !== TOUTES && !villes.some(([v]) => v === ville)) setVille(TOUTES);
  }, [villes, ville]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stages.filter((s) => {
      const okVille = ville === TOUTES || s.ville === ville;
      const okQuery = !q || [s.titre, s.entreprise, s.ville, s.description].some((v) => v?.toLowerCase().includes(q));
      return okVille && okQuery;
    });
  }, [stages, query, ville]);

  async function handleSave(data) {
    if (editing?.id) {
      const updated = await updateStage(editing.id, data);
      setStages((list) => list.map((s) => (s.id === updated.id ? updated : s)));
      setToast('Stage modifié');
    } else {
      const created = await createStage(data);
      setStages((list) => [created, ...list]);
      setToast('Stage ajouté');
    }
    setEditing(null);
  }

  async function handleDelete(id) {
    try {
      await deleteStage(id);
      setStages((list) => list.filter((s) => s.id !== id));
      setToast('Stage supprimé');
    } catch {
      setToast('Suppression impossible. Réessaie.');
    }
    setConfirmId(null);
  }

  function resetFilters() {
    setQuery('');
    setVille(TOUTES);
  }

  return (
    <>
      <Hero query={query} onQuery={setQuery} />

      <main className="page">
        <div className="toolbar">
          <div className="chips" role="group" aria-label="Filtrer par ville">
            <button className="chip" aria-pressed={ville === TOUTES} onClick={() => setVille(TOUTES)}>
              Toutes <small>{stages.length}</small>
            </button>
            {villes.map(([v, n]) => (
              <button key={v} className="chip" aria-pressed={ville === v} onClick={() => setVille(v)}>
                {v} <small>{n}</small>
              </button>
            ))}
          </div>
          <button className="btn btn--safran" onClick={() => setEditing({})}>
            <PlusIcon /> Ajouter un stage
          </button>
        </div>

        {status === 'ready' && (
          <p className="count" aria-live="polite">
            {filtered.length} {filtered.length > 1 ? 'stages' : 'stage'}
          </p>
        )}

        {status === 'loading' && (
          <ul className="list" aria-busy="true" aria-label="Chargement des stages">
            {[0, 1, 2, 3].map((i) => (
              <li key={i} className="row skeleton">
                <div className="row__info"><span className="sk sk--title" /><span className="sk sk--meta" /></div>
                <span className="sk sk--tag" />
              </li>
            ))}
          </ul>
        )}

        {status === 'error' && (
          <div className="state">
            <h3>Impossible de joindre le serveur</h3>
            <p>Vérifie que l'API NestJS tourne sur le port 3000 et que MySQL est démarré.</p>
            <button className="btn" onClick={load}>Réessayer</button>
          </div>
        )}

        {status === 'ready' && stages.length === 0 && (
          <div className="state">
            <h3>Aucun stage pour l'instant</h3>
            <p>Ajoute la première offre pour remplir la liste.</p>
            <button className="btn btn--safran" onClick={() => setEditing({})}>Ajouter un stage</button>
          </div>
        )}

        {status === 'ready' && stages.length > 0 && filtered.length === 0 && (
          <div className="state">
            <h3>Aucun stage ne correspond</h3>
            <p>Essaie un autre mot-clé ou une autre ville.</p>
            <button className="btn btn--ghost" onClick={resetFilters}>Effacer les filtres</button>
          </div>
        )}

        {status === 'ready' && filtered.length > 0 && (
          <ul className="list">
            {filtered.map((s) => (
              <StageRow
                key={s.id}
                stage={s}
                confirming={confirmId === s.id}
                onEdit={setEditing}
                onAskDelete={setConfirmId}
                onCancelDelete={() => setConfirmId(null)}
                onDelete={handleDelete}
              />
            ))}
          </ul>
        )}
      </main>

      <footer className="foot">
        Interface React, API NestJS, accès aux données par Prisma, base MySQL.
      </footer>

      {editing && (
        <StageDialog
          stage={editing}
          villes={villes.map(([v]) => v)}
          onClose={() => setEditing(null)}
          onSave={handleSave}
        />
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
