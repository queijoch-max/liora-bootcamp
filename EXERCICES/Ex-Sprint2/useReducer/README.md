# Exercice React — Gérer un état avec `useReducer`

**Sprint 2 · Frontend**

Trois exercices pour gérer un état avec **`useReducer`** : le composant envoie des **actions** avec `dispatch`, et le **reducer** est le seul à calculer le nouvel état. Chaque reducer est rangé dans son propre fichier, séparé de l'affichage. Les 3 exercices sont affichés les uns sous les autres dans `App`.

## Les exercices

| N° | Composant | État | Actions |
|:---:|---|---|---|
| 1 | `ToastExample` | `{ isVisible, message }` | `SHOW_TOAST` (avec le message en `payload`), `HIDE_TOAST` |
| 2 | `UserFetcher` | `{ status, data, error }` | `FETCH_START`, `FETCH_SUCCESS`, `FETCH_ERROR` |
| 3 | `ShoppingCart` | un tableau d'items `{ id, name, price, quantity }` | `ADD_ITEM`, `INCREMENT_QUANTITY`, `DECREMENT_QUANTITY`, `REMOVE_ITEM` |

### 1. Notification

Un bouton affiche une notification avec un message, et un bouton « Fermer » la masque.

### 2. Appel API simulé

Un `setTimeout` de 1,5 s simule un appel API, qui réussit une fois sur deux. Le `status` passe par `idle`, `loading`, puis `success` ou `error`, et l'affichage change selon le statut. Le bouton est désactivé pendant le chargement.

### 3. Panier d'achat

- **Ajouter** un produit : s'il est déjà dans le panier, sa quantité augmente, sinon il est ajouté avec une quantité de 1.
- Les boutons **+** et **−** changent la quantité. Un produit qui tombe à 0 est retiré du panier.
- **Supprimer** retire le produit.
- Le **total** est une valeur dérivée, calculée avec `reduce`.

## Notions travaillées

- `useReducer` : `const [state, dispatch] = useReducer(reducer, initialState)`
- Une action est un objet `{ type, payload }` : `payload` transporte la donnée utile
- Un reducer est une **fonction JavaScript pure** : il n'utilise pas de hook et ne modifie jamais l'état directement
- Copier un objet `{ ...state }` ou un tableau `[...state, nouvelItem]`
- Les méthodes de tableau dans le reducer : `find` (chercher), `map` (modifier une ligne), `filter` (supprimer) et un chaînage `map().filter()`
- Un seul `status` au lieu de plusieurs booléens : un seul état possible à la fois
- Les accolades `{ }` dans un `case` pour y déclarer une variable
- `reduce` pour le total, et `toFixed(2)` pour afficher deux décimales

## Structure

```
src/
├── reducers/
│   ├── toastReducer.js   # Exercice 1
│   ├── fetchReducer.js   # Exercice 2
│   └── cartReducer.js    # Exercice 3
├── components/
│   ├── ToastExample.jsx  # Exercice 1
│   ├── UserFetcher.jsx   # Exercice 2
│   └── ShoppingCart.jsx  # Exercice 3
├── App.jsx
├── index.css
└── main.jsx
```

## Lancer l'exercice

```bash
npm install      # la première fois seulement
npm run dev
```
