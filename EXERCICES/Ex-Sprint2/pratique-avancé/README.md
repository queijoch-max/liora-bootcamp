# Exercice React — Formulaire d'inscription en 3 étapes avec `useReducer`

**Sprint 2 · Frontend**

Formulaire d'inscription découpé en **3 étapes** (informations personnelles, mot de passe, récapitulatif). Tout l'état du formulaire est rassemblé dans **un seul objet**, géré par `useReducer`, au lieu d'une dizaine de `useState`.

## Fonctionnement

| Étape | Contenu | Validation avant « Suivant » |
|:---:|---|---|
| 1 | Nom d'utilisateur et email | Les deux champs doivent être remplis |
| 2 | Mot de passe et confirmation | Au moins 6 caractères, et les deux mots de passe identiques |
| 3 | Récapitulatif (nom et email) | Bouton « Confirmer » |

Après la confirmation, un message de bienvenue s'affiche, avec un bouton « Nouvelle inscription » qui remet tout à zéro. Les données envoyées sont affichées dans la console.

## Le reducer

Le reducer reçoit l'**état actuel** et une **action**, et renvoie le **nouvel état**. Toute la logique de mise à jour se trouve dans `formReducer.js`. Le composant se contente d'envoyer des actions avec `dispatch`.

| Action | Effet |
|---|---|
| `SET_FIELD` | Met à jour un champ (`username`, `email`, `password` ou `confirmPassword`) |
| `NEXT_STEP` | Passe à l'étape suivante et efface l'erreur |
| `PREV_STEP` | Revient à l'étape précédente et efface l'erreur |
| `SET_ERROR` | Affiche un message d'erreur |
| `SUBMIT` | Marque le formulaire comme envoyé |
| `RESET` | Remet l'état initial |

## Notions travaillées

- **`useReducer`** : `const [state, dispatch] = useReducer(reducer, initialState)`
- Un **état initial** unique qui décrit tout le formulaire (« source de vérité »)
- Une fonction **reducer** avec `switch` / `case` et un `default` qui renvoie l'état sans le modifier
- **Ne jamais modifier l'état directement** : on renvoie une copie avec le spread `{ ...state }`
- Les **noms de propriété calculés** `[action.field]` pour mettre à jour n'importe quel champ avec une seule action
- Un seul `handleChange` pour tous les champs, grâce à l'attribut `name` des inputs (`event.target.name`)
- Les exports nommés (`export const`, `export function`) importés avec des accolades
- L'affichage conditionnel par étape (`step === 1 && ...`) et la ternaire `Suivant` / `Confirmer`

## Structure

```
src/
├── reducers/
│   └── formReducer.js   # état initial + reducer (la logique)
├── components/
│   └── StepForm.jsx     # le formulaire (l'affichage)
├── App.jsx
├── index.css
└── main.jsx
```

## Lancer l'exercice

```bash
npm install      # la première fois seulement
npm run dev
```
