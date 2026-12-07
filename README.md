# Ma Todo List (React + Vite)

Application de liste de tâches : ajouter, terminer, modifier, supprimer, rechercher.
Les données sont conservées dans le `localStorage` du navigateur.

## Lancer le projet
```bash
npm install
npm run dev      # http://localhost:5173
```

## Structure
```
src/
  main.jsx               point d'entrée
  App.jsx                état (tasks, query), localStorage, assemblage
  index.css              styles (variables, thème sombre, responsive)
  components/
    Header.jsx           titre, compteur, barre de progression
    TaskForm.jsx         formulaire d'ajout
    SearchBar.jsx        champ de recherche
    TaskList.jsx         liste ou message « vide »
    TaskItem.jsx         une tâche (cocher, modifier, supprimer)
```
Notions : composants, props, `useState`, `useEffect`, rendu de listes, formulaires contrôlés.
