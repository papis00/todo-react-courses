import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import TaskForm from './components/TaskForm.jsx';
import SearchBar from './components/SearchBar.jsx';
import TaskList from './components/TaskList.jsx';

const STORAGE_KEY = 'ilaria-todo-tasks';

// Lue une seule fois, au premier rendu (initialisation paresseuse)
function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return []; // données corrompues ou stockage bloqué
  }
}
// JSON.parse() et JSON.stringify()

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [query, setQuery] = useState('');

  // Effet 1 : sauvegarder à chaque changement de la liste
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);



  const remaining = tasks.filter((t) => !t.done).length;

  // Effet 2 : afficher le nombre de tâches restantes dans l'onglet
  useEffect(() => {
    document.title = remaining > 0 ? `(${remaining}) Ma Todo List` : 'Ma Todo List';
  }, [remaining]);

  function addTask(text) {
    const task = { id: Date.now(), text, done: false };
    setTasks([task, ...tasks]);
  }

  function toggleTask(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  function editTask(id, text) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text } : t)));
  }

  const search = query.trim().toLowerCase();
  const visibleTasks = tasks.filter((t) => t.text.toLowerCase().includes(search));
  const done = tasks.length - remaining;

  return (
    <div className="app">
      <Header total={tasks.length} done={done} />
      <main className="card">
        <TaskForm onAdd={addTask} />
        <SearchBar value={query} onChange={setQuery} />
        <TaskList
          tasks={visibleTasks}
          isSearching={search !== ''}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />
      </main>
    </div>
  );
}
