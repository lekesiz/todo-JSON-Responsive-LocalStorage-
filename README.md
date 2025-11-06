# To-Do List - Application Front-End

Application de gestion de tâches développée en Front-End utilisant HTML, CSS, JavaScript et l'API LocalStorage. Ce projet a été réalisé dans le cadre du cours de développement web à l'Université de Strasbourg.

## 🎯 Objectifs du Projet

Ce projet illustre les concepts fondamentaux du développement Front-End :
- Structure de données JSON
- Manipulation du DOM avec JavaScript
- Persistance des données avec LocalStorage
- Design responsive et moderne
- Gestion d'états et d'événements

## ✨ Fonctionnalités

### Gestion des Tâches
- ✅ **Ajout de tâches** avec titre, description, priorité et date d'échéance
- ✅ **Affichage des tâches** dans un tableau interactif
- ✅ **Marquage des tâches** comme terminées ou actives
- ✅ **Suppression de tâches** avec confirmation
- ✅ **Filtrage** : Toutes, Actives, Terminées
- ✅ **Tri** : Par date ou par priorité
- ✅ **Indicateur de retard** pour les tâches en retard

### Système de Priorités
- 🔴 **Importante** (rouge)
- 🟠 **Moyenne** (orange)
- 🟢 **Peu importante** (vert)

### Persistance des Données
- Toutes les données sont stockées dans le **LocalStorage** du navigateur
- Les données persistent même après fermeture du navigateur
- Pas besoin de base de données externe

## 🏗️ Structure du Projet

```
client/
├── public/
│   └── data.json           # Données initiales (priorités et tâches exemple)
├── src/
│   ├── components/
│   │   ├── TaskForm.tsx    # Formulaire d'ajout de tâches
│   │   └── TaskList.tsx    # Liste et gestion des tâches
│   ├── pages/
│   │   └── Home.tsx        # Page principale
│   ├── App.tsx             # Configuration de l'application
│   └── index.css           # Styles globaux et thème
```

## 📊 Structure des Données JSON

### Priorités
```json
{
  "id": 1,
  "label": "Importante",
  "color": "#ef4444"
}
```

### Tâches
```json
{
  "id": 1,
  "title": "Terminer le projet",
  "description": "Compléter toutes les étapes",
  "priority_id": 1,
  "date": "2025-11-10",
  "status": "active",
  "created_at": "2025-11-06T16:00:00Z"
}
```

## 🚀 Installation et Utilisation

### Prérequis
- Node.js (version 18 ou supérieure)
- pnpm (ou npm/yarn)

### Installation
```bash
# Cloner le projet
git clone <url-du-repo>

# Installer les dépendances
cd todo-list-frontend
pnpm install

# Lancer le serveur de développement
pnpm dev
```

L'application sera accessible sur `http://localhost:3000`

## 💻 Technologies Utilisées

### Front-End
- **React 19** - Bibliothèque JavaScript pour l'interface utilisateur
- **TypeScript** - Typage statique pour JavaScript
- **Tailwind CSS 4** - Framework CSS utilitaire
- **shadcn/ui** - Composants UI modernes et accessibles

### Outils de Développement
- **Vite** - Build tool rapide
- **Wouter** - Routeur léger pour React
- **Lucide React** - Icônes modernes

## 📱 Responsive Design

L'application est entièrement responsive et s'adapte à tous les écrans :
- 📱 **Mobile** : Design optimisé pour smartphones
- 💻 **Desktop** : Layout en colonnes pour une meilleure productivité
- 🖥️ **Tablette** : Interface adaptative

## 🎨 Design

Le design suit les principes modernes :
- **Palette de couleurs** : Thème violet/purple professionnel
- **Typographie** : Police sans-serif claire et lisible
- **Espacement** : Utilisation cohérente de l'échelle de Tailwind
- **Animations** : Transitions fluides pour une meilleure UX
- **Accessibilité** : Contraste suffisant et navigation au clavier

## 🔧 Fonctionnement Technique

### LocalStorage
L'application utilise l'API LocalStorage pour persister les données :

```javascript
// Lecture des tâches
const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

// Sauvegarde des tâches
localStorage.setItem("tasks", JSON.stringify(tasks));
```

### Gestion des IDs
Les IDs sont auto-incrémentés :
```javascript
const newId = tasks.length > 0 
  ? Math.max(...tasks.map(t => t.id)) + 1 
  : 1;
```

### Filtrage et Tri
- **Filtrage** : Par statut (active/completed)
- **Tri** : Par date d'échéance ou par priorité

## 📝 Étapes de Développement

### Étape 1 : Structure des Données JSON ✅
- Définition des structures pour priorités et tâches
- Création d'un jeu de données exemple
- Utilisation de clés primaires et étrangères

### Étape 2 : Formulaire de Saisie ✅
- Formulaire HTML avec tous les champs requis
- Design responsive et moderne
- Génération dynamique des options de priorité

### Étape 3 : Enregistrement LocalStorage ✅
- Lecture des valeurs du formulaire
- Gestion de l'auto-incrémentation
- Sauvegarde avec `JSON.stringify()`

### Étape 4 : Gestion des Tâches ✅
- Affichage en tableau
- Tri et filtrage
- Édition et suppression
- Dashboard ergonomique

## 🎓 Concepts Pédagogiques

Ce projet illustre :
- **Manipulation du DOM** : Création dynamique d'éléments
- **Événements JavaScript** : Gestion des interactions utilisateur
- **JSON** : Sérialisation et désérialisation des données
- **LocalStorage API** : Persistance côté client
- **Responsive Design** : Adaptation aux différents écrans
- **Composants React** : Architecture modulaire
- **TypeScript** : Typage pour éviter les erreurs

## 🌐 Hébergement

L'application peut être hébergée sur :
- **Vercel** (recommandé)
- **Netlify**
- **GitHub Pages**
- **AlwaysData**
- Tout serveur web statique

## 📚 Ressources

- [Documentation React](https://react.dev/)
- [Documentation Tailwind CSS](https://tailwindcss.com/)
- [API LocalStorage](https://developer.mozilla.org/fr/docs/Web/API/Window/localStorage)
- [JSON](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON)

## 👨‍🎓 Projet Académique

**Université** : Université de Strasbourg  
**Formation** : Développement Web Front-End  
**Année** : 2025  

## 📄 Licence

Ce projet est réalisé dans un cadre pédagogique.

---

**Note** : Ce projet démontre les principes d'une application Front-End pure. Une version Back-End avec PHP et MySQL sera développée ultérieurement.
