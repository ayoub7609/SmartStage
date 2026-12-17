import { PencilIcon, PinIcon, TrashIcon } from './icons';

export default function StageRow({ stage, confirming, onEdit, onAskDelete, onCancelDelete, onDelete }) {
  return (
    <li className={`row${confirming ? ' row--confirm' : ''}`}>
      <div className="row__info">
        <h3>{stage.titre}</h3>
        <p className="meta">
          {stage.entreprise && <span>{stage.entreprise}</span>}
          {stage.dureeMois && <span>{stage.dureeMois} mois</span>}
        </p>
        {stage.description && <p className="desc">{stage.description}</p>}
      </div>

      <div className="row__ville">
        <span className="ville"><PinIcon />{stage.ville}</span>
      </div>

      {confirming ? (
        <div className="confirm" role="alertdialog" aria-label="Confirmer la suppression">
          <span>Supprimer ce stage ?</span>
          <button className="btn btn--ghost btn--sm" onClick={onCancelDelete}>Annuler</button>
          <button className="btn btn--danger btn--sm" onClick={() => onDelete(stage.id)}>Supprimer</button>
        </div>
      ) : (
        <div className="actions">
          <button className="icon-btn" onClick={() => onEdit(stage)} aria-label={`Modifier ${stage.titre}`}>
            <PencilIcon />
          </button>
          <button className="icon-btn icon-btn--danger" onClick={() => onAskDelete(stage.id)} aria-label={`Supprimer ${stage.titre}`}>
            <TrashIcon />
          </button>
        </div>
      )}
    </li>
  );
}
