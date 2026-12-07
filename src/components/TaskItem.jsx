import { useState } from 'react';

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);

  function startEditing() {
    setDraft(task.text); // on repart du texte actuel
    setIsEditing(true);
  }

  function save(event) {
    event.preventDefault();
    const clean = draft.trim();
    if (clean) onEdit(task.id, clean);
    setIsEditing(false);
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') setIsEditing(false);
  }

  if (isEditing) {
    return (
      <li className="item">
        <form className="edit-form" onSubmit={save}>
          <input
            className="input"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Modifier la tâche"
            autoFocus
          />
          <button type="submit" className="btn btn-primary">
            Enregistrer
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setIsEditing(false)}>
            Annuler
          </button>
        </form>
      </li>
    );
  }

  return (
    <li className={task.done ? 'item done' : 'item'}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label={`Terminer : ${task.text}`}
      />
      <span className="item-text">{task.text}</span>
      <div className="actions">
        <button className="btn btn-ghost" onClick={startEditing}>
          Modifier
        </button>
        <button className="btn btn-ghost btn-danger" onClick={() => onDelete(task.id)}>
          Supprimer
        </button>
      </div>
    </li>
  );
}
