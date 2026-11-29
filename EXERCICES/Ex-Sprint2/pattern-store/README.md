# Exercice React — Le pattern « Store » natif (Context + useReducer)

**Sprint 2 · Frontend**

Trois **stores globaux** construits uniquement avec les outils de React, sans librairie externe. Chaque store associe **`useReducer`** (la logique) et l'**API Context** (le partage), pour que n'importe quel composant puisse lire l'état et le modifier, sans passer de props de parent en enfant (**prop drilling**).

## Les exercices

| N° | Context | État | Actions | Ce qui est exposé aux composants |
|:---:|---|---|---|---|
| 1 | `AuthContext` | `{ user: null }` | `LOGIN`, `LOGOUT` | `user`, `login(user)`, `logout()` |
| 2 | `NotificationContext` | `{ message: null, type: "info" }` | `SHOW_NOTIFICATION`, `HIDE_NOTIFICATION` | `message`, `type`, `showNotification(message, type)`, `hideNotification()` |
| 3 | `LocaleContext` | `{ lang: "fr" }` | `SET_LANGUAGE` | `lang`, `setLanguage(lang)`, `t(key)` |

### 1. Authentification

`LoginButton` affiche un bouton « Connexion ». Une fois connecté, il affiche « Bonjour Alice » et un bouton « Déconnexion ».

### 2. Notifications

`TriggerButton` déclenche une notification de type info, succès ou erreur, chacune avec sa couleur. `NotificationDisplay`, placé une seule fois en haut de l'application, affiche le message. Un `useEffect` dans le Provider la fait disparaître au bout de **3 secondes**, et le timer est annulé si un nouveau message arrive avant.

### 3. Langue

`Greeter` affiche « Bonjour ! » ou « Hello! », et `LanguageSwitcher` passe du français à l'anglais. La fonction `t(key)` renvoie le texte traduit dans la langue actuelle.

## Le squelette commun aux 3 stores

```jsx
function monReducer(state, action) { switch (action.type) { ... } }   // la logique

const MonContext = createContext(null);                             // 1. créer

export function MonProvider({ children }) {                         // 2. fournir
  const [state, dispatch] = useReducer(monReducer, etatInitial);
  const action = useCallback(() => dispatch({ type: "..." }), []);  // fonctions stables
  const value = useMemo(() => ({ ...state, action }), [state, action]);
  return <MonContext.Provider value={value}>{children}</MonContext.Provider>;
}

export function useMonContext() {                                   // 3. lire
  const context = useContext(MonContext);
  if (!context) throw new Error("À utiliser dans MonProvider");
  return context;
}
```

## Notions travaillées

- Le **prop drilling** et pourquoi l'éviter
- L'API Context : **`createContext`**, le **`Provider`** et sa `value`, **`useContext`**
- La prop **`children`** : le Provider enveloppe tout ce qui est placé entre ses balises
- Un **hook de consommation** (`useAuth`, `useNotification`, `useLocale`) qui lance une erreur claire s'il est utilisé hors de son Provider
- Context + `useReducer` = un **store global**
- Exposer des **fonctions métier** (`login`, `showNotification`…) plutôt que `dispatch` : les composants ne connaissent pas les actions
- `useCallback` et `useMemo` pour que la valeur du Context reste stable et éviter les re-renders inutiles
- Plusieurs Providers **imbriqués** dans `App`
- Un `useEffect` avec `setTimeout` et son nettoyage `clearTimeout`
- Une valeur par défaut de paramètre : `(message, type = "info")`
- Une classe CSS dynamique : `` `notification ${type}` ``

## Structure

```
src/
├── contexts/
│   ├── AuthContext.jsx           # Exercice 1
│   ├── NotificationContext.jsx   # Exercice 2
│   └── LocaleContext.jsx         # Exercice 3
├── components/
│   ├── LoginButton.jsx           # Exercice 1
│   ├── NotificationDisplay.jsx   # Exercice 2
│   ├── TriggerButton.jsx         # Exercice 2
│   ├── Greeter.jsx               # Exercice 3
│   └── LanguageSwitcher.jsx      # Exercice 3
├── App.jsx                       # les 3 Providers imbriqués
├── index.css
└── main.jsx
```

## Lancer l'exercice

```bash
npm install      # la première fois seulement
npm run dev
```
