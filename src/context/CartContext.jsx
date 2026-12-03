import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { createOrder } from "../services/productsService";

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart debe usarse dentro de un CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  const isInCart = (id) => {
    return cart.some((element) => element.id === id);
  };

  const addItem = (item, quantity = 1) => {
    if (isInCart(item.id)) {
      const updatedCart = cart.map((element) =>
        element.id === item.id
          ? { ...element, quantity: (element.quantity || 1) + quantity }
          : element
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...item, quantity }]);
    }
  };

  const increaseQuantity = (id) => {
    const updatedCart = cart.map((element) =>
      element.id === id
        ? { ...element, quantity: (element.quantity || 1) + 1 }
        : element
    );
    setCart(updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cart
      .map((element) =>
        element.id === id
          ? { ...element, quantity: (element.quantity || 1) - 1 }
          : element
      )
      .filter((element) => element.quantity > 0);
    setCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter((element) => element.id !== id);
    setCart(updatedCart);
  };

  const clearCart = () => {
    setCart([]);
  };

  const getTotalItems = () => {
    return cart.reduce((acc, element) => acc + (element.quantity || 1), 0);
  };

  const getCartTotal = () => {
    return cart.reduce(
      (acc, element) => acc + Number(element.price) * (element.quantity || 1),
      0
    );
  };

  const checkout = async () => {
    if (cart.length === 0) return;

    const { value: buyerData } = await Swal.fire({
      title: "Completá tus datos para la orden 🐾",
      html: `
        <input id="swal-buyer-name" class="swal2-input" placeholder="Tu nombre">
        <input id="swal-buyer-email" type="email" class="swal2-input" placeholder="Tu email">
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: "Confirmar y pagar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#5c4033",
      cancelButtonColor: "#8d6e63",
      background: "#fbf4ec",
      color: "#3e2723",
      preConfirm: () => {
        const name = document.getElementById("swal-buyer-name").value.trim();
        const email = document.getElementById("swal-buyer-email").value.trim();
        if (!name || !email) {
          Swal.showValidationMessage("Por favor completá nombre y email");
          return false;
        }
        return { name, email };
      },
    });

    if (!buyerData) return;

    try {
      const order = {
        buyer: buyerData,
        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity || 1,
        })),
        total: getCartTotal(),
        date: new Date().toISOString(),
      };

      const orderId = await createOrder(order);

      window.open(
        "https://www.mercadopago.com.ar",
        "_blank",
        "noopener,noreferrer"
      );

      await Swal.fire({
        title: "¡Orden generada! 🎉",
        html: `Tu código de seguimiento es: <strong>${orderId}</strong><br><br>Se abrió Mercado Pago en una pestaña nueva para completar el pago.`,
        icon: "success",
        confirmButtonText: "Volver a la tienda",
        confirmButtonColor: "#5c4033",
        background: "#fbf4ec",
        color: "#3e2723",
      });

      clearCart();
      navigate("/");
    } catch (error) {
      Swal.fire({
        title: "Error al procesar la compra",
        text: "No se pudo guardar la orden. Intentá nuevamente.",
        icon: "error",
        background: "#fbf4ec",
        color: "#3e2723",
      });
    }
  };

  const values = {
    cart,
    addItem,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    removeItem,
    getCartTotal,
    getTotalItems,
    checkout,
  };

  return <CartContext.Provider value={values}>{children}</CartContext.Provider>;
};