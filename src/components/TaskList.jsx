import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, isSearching, onToggle, onDelete, onEdit }) {
  if (tasks.length === 0) {
    return (
      <p className="empty">
        {isSearching ? 'Aucune tâche ne correspond à votre recherche.' : 'Aucune tâche. Ajoutez la première ! ✨'}
      </p>
    );
  }

  return (
    <ul className="list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
