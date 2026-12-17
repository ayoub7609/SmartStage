import Pattern from './Pattern';
import { SearchIcon, StarMark } from './icons';

export default function Hero({ query, onQuery }) {
  return (
    <header className="hero">
      <Pattern />
      <div className="hero__inner">
        <div className="brand">
          <StarMark />
          Cap Stage
        </div>
        <h1>Trouve le stage qui te ressemble.</h1>
        <p>Parcours les offres, filtre par ville et ajoute les tiennes en quelques secondes.</p>
        <div className="search">
          <SearchIcon />
          <label htmlFor="recherche" className="sr-only">Rechercher un stage</label>
          <input
            id="recherche"
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Poste, entreprise ou ville"
            autoComplete="off"
          />
        </div>
      </div>
    </header>
  );
}
