export default function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <label htmlFor="search" className="sr-only">
        Rechercher une tâche
      </label>
      <input
        id="search"
        type="search"
        className="input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="🔍 Rechercher une tâche…"
        autoComplete="off"
      />
    </div>
  );
}
