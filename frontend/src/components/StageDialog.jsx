import { useEffect, useRef, useState } from 'react';

const VILLES_COURANTES = ['Rabat', 'Casablanca', 'Marrakech', 'Tanger', 'Fès', 'Agadir', 'Kénitra', 'Meknès', 'Oujda', 'Tétouan'];

export default function StageDialog({ stage, villes, onClose, onSave }) {
  const ref = useRef(null);
  const isEdit = Boolean(stage?.id);
  const [form, setForm] = useState({
    titre: stage?.titre ?? '',
    ville: stage?.ville ?? '',
    entreprise: stage?.entreprise ?? '',
    dureeMois: stage?.dureeMois ?? '',
    description: stage?.description ?? '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const suggestions = [...new Set([...villes, ...VILLES_COURANTES])];

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await onSave({
        titre: form.titre.trim(),
        ville: form.ville.trim(),
        entreprise: form.entreprise.trim() || null,
        dureeMois: form.dureeMois === '' ? null : Number(form.dureeMois),
        description: form.description.trim() || null,
      });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="dialog-titre"
    >
      <form onSubmit={submit}>
        <div className="dialog__head">
          <h2 id="dialog-titre">{isEdit ? 'Modifier le stage' : 'Ajouter un stage'}</h2>
        </div>

        <div className="dialog__body">
          <div className="field">
            <label htmlFor="titre">Titre du stage</label>
            <input id="titre" value={form.titre} onChange={set('titre')} maxLength={150} required autoFocus placeholder="Stage développeur React" />
          </div>

          <div className="two">
            <div className="field">
              <label htmlFor="ville">Ville</label>
              <input id="ville" value={form.ville} onChange={set('ville')} maxLength={80} required list="villes" placeholder="Rabat" />
              <datalist id="villes">
                {suggestions.map((v) => <option key={v} value={v} />)}
              </datalist>
            </div>
            <div className="field">
              <label htmlFor="duree">Durée (mois)</label>
              <input id="duree" type="number" min="1" max="24" value={form.dureeMois} onChange={set('dureeMois')} placeholder="3" />
            </div>
          </div>

          <div className="field">
            <label htmlFor="entreprise">Entreprise</label>
            <input id="entreprise" value={form.entreprise} onChange={set('entreprise')} maxLength={120} placeholder="Nom de l'entreprise" />
          </div>

          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea id="description" rows="3" value={form.description} onChange={set('description')} maxLength={2000} placeholder="Missions, technologies, profil recherché" />
          </div>

          {error && <p className="form-error" role="alert">{error}</p>}
        </div>

        <div className="dialog__foot">
          <button type="button" className="btn btn--ghost" onClick={() => ref.current.close()}>Annuler</button>
          <button type="submit" className="btn" disabled={saving}>{saving ? 'Enregistrement…' : 'Enregistrer'}</button>
        </div>
      </form>
    </dialog>
  );
}
