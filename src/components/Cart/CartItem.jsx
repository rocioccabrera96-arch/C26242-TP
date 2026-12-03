import { useCart } from "../../context/CartContext";
import { Item } from "../Item/Item";
import Swal from "sweetalert2";

export const CartItem = ({ item }) => {
  const { removeItem, increaseQuantity, decreaseQuantity } = useCart();
  const quantity = item.quantity || 1;

  const handleRemove = () => {
    removeItem(item.id);

    Swal.fire({
      title: "Michi quitado 🐱",
      text: `${item.name} se quitó del carrito`,
      icon: "info",
      timer: 1500,
      showConfirmButton: false,
      background: "#fbf4ec",
      color: "#3e2723",
    });
  };

  return (
    <Item {...item}>
      <div className="cart-quantity-controls">
        <button
          type="button"
          className="qty-btn"
          onClick={() => decreaseQuantity(item.id)}
          aria-label="Restar michi"
        >
          -
        </button>
        <span className="qty-value">{quantity}</span>
        <button
          type="button"
          className="qty-btn"
          onClick={() => increaseQuantity(item.id)}
          aria-label="Sumar michi"
        >
          +
        </button>
      </div>

      <p className="cart-item-subtotal">
        Subtotal: ${Number(item.price) * quantity}
      </p>

      <button
        type="button"
        className="btn bg-delete primary"
        onClick={handleRemove}
      >
        Eliminar
      </button>
    </Item>
  );
};