export default function Header({ total, done }) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <header className="header">
      <h1>Ma Todo List</h1>
      <p>
        {total === 0
          ? 'Aucune tâche pour le moment'
          : `${done} terminée(s) sur ${total}`}
      </p>
      <div
        className="progress"
        role="progressbar"
        aria-label="Progression des tâches"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div className="progress-bar" style={{ width: `${percent}%` }} />
      </div>
    </header>
  );
}
