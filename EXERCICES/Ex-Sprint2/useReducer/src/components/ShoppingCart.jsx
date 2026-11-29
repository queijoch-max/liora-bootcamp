import { useReducer } from "react";
import { initialCartState, cartReducer } from "../reducers/cartReducer";

const PRODUCTS = [
  { id: 1, name: 'Pomme', price: 1.2 },
  { id: 2, name: 'Banane', price: 0.8 },
  { id: 3, name: 'Orange', price: 1.5 },
];

export default function ShoppingCart() {
    const [cart, dispatch] = useReducer(cartReducer, initialCartState);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <h2>Produits Disponibles</h2>
      <ul>
        {PRODUCTS.map(p => (
          <li key={p.id}>{p.name} - {p.price}€ 
          <button onClick={() => dispatch({ type: "ADD_ITEM", payload: p})}>
            Ajouter
          </button>
          </li>
        ))}
      </ul>
      <hr />
      <h2>Mon panier</h2>
      {cart.length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                {item.name} x {item.quantity} = {(item.price * item.quantity).toFixed(2)} €
                <div>
                  <button onClick={() => dispatch({ type: "DECREMENT_QUANTITY", payload: item.id })}>-</button>
                  <button onClick={() => dispatch({ type: "INCREMENT_QUANTITY", payload: item.id })}>+</button>
                  <button onClick={() => dispatch({ type: "REMOVE_ITEM", payload: item.id })}>Supprimer</button>
                </div>
              </li>
            ))}
          </ul>
          <p><strong>Total : {total.toFixed(2)} €</strong></p>
        </>
      )}
    </div>
  );
}