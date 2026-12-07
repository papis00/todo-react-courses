import { useState } from 'react';

export default function TaskForm({ onAdd }) {
  const [text, setText] = useState('');

  function handleSubmit(event) {
    event.preventDefault(); // évite le rechargement de la page
    const clean = text.trim();
    if (!clean) return; // on refuse un texte vide
    onAdd(clean);
    setText(''); // on vide le champ
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label htmlFor="new-task" className="sr-only">
        Nouvelle tâche
      </label>
      <input
        id="new-task"
        className="input"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Ajouter une tâche…"
        autoComplete="off"
      />
      <button type="submit" className="btn btn-primary">
        Ajouter
      </button>
    </form>
  );
}
