import { useState } from "react";
import { Item } from "../Item/Item";
import { useCart } from "../../context/CartContext";
import "./ItemDetail.css";
import Swal from "sweetalert2";

export const ItemDetail = ({ item }) => {
  const { addItem } = useCart();
  const [count, setCount] = useState(1);

  const handleDecrease = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };

  const handleIncrease = () => {
    setCount(count + 1);
  };

  const handleAddToCart = () => {
    addItem(item, count);

    Swal.fire({
      title: "¡Listo! 🐾",
      text:
        count === 1
          ? `Agregaste 1 ${item.name} a tu carrito`
          : `Agregaste ${count} ${item.name} a tu carrito`,
      icon: "success",
      timer: 1800,
      showConfirmButton: false,
      background: "#fbf4ec",
      color: "#3e2723",
    });

    setCount(1);
  };

  return (
    <div className="detail-wrapper">
      <Item {...item}>
        <div className="detail-quantity-controls">
          <button
            type="button"
            className="detail-qty-btn"
            onClick={handleDecrease}
            aria-label="Restar michi"
          >
            -
          </button>
          <span className="detail-qty-value">{count}</span>
          <button
            type="button"
            className="detail-qty-btn"
            onClick={handleIncrease}
            aria-label="Sumar michi"
          >
            +
          </button>
        </div>

        <button
          type="button"
          className="btn bg-primary primary"
          onClick={handleAddToCart}
        >
          Agregar al carrito
        </button>
      </Item>
    </div>
  );
};