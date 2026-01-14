import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Checkout() {
  const { cart } = useContext(CartContext);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      {cart.length === 0 && <p>No items in cart</p>}

      {cart.map((item, index) => (
        <div key={index} className="border p-2 mb-2">
          <p>{item.name}</p>
          <p>₹{item.price}</p>
        </div>
      ))}

      {cart.length > 0 && (
        <button className="bg-green-600 text-white px-4 py-2 mt-4 rounded">
          Place Order
        </button>
      )}
    </div>
  );
}
