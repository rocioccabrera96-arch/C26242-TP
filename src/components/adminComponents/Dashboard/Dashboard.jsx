import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";
import { useAuth } from "../../../context/AuthContext";
import {
  deleteProduct,
  getOrders,
  getProducts,
} from "../../../services/productsService";
import Swal from "sweetalert2";

export const Dashboard = () => {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const [productsData, ordersData] = await Promise.all([
        getProducts(),
        getOrders(),
      ]);
      setProducts(productsData);
      setOrders(ordersData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (product) => {
    const result = await Swal.fire({
      title: `¿Eliminar a ${product.name}?`,
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#c94a4a",
      cancelButtonColor: "#8d6e63",
      background: "#fbf4ec",
      color: "#3e2723",
    });

    if (result.isConfirmed) {
      try {
        await deleteProduct(product.id);
        setProducts((prev) => prev.filter((item) => item.id !== product.id));
        Swal.fire({
          title: "Eliminado",
          text: `${product.name} fue quitado de la tienda.`,
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
          background: "#fbf4ec",
          color: "#3e2723",
        });
      } catch (error) {
        Swal.fire({
          title: "Error",
          text: "No se pudo eliminar el producto.",
          icon: "error",
          background: "#fbf4ec",
          color: "#3e2723",
        });
      }
    }
  };

  const formatDate = (dateValue) => {
    if (!dateValue) return "Sin fecha";
    if (dateValue.toDate) {
      return dateValue.toDate().toLocaleString("es-AR");
    }
    return new Date(dateValue).toLocaleString("es-AR");
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h2>Panel de administración</h2>

        <div className="header-actions">
          <Link className="btn btn-secondary" to="/">
            Volver a la tienda
          </Link>
          <button className="btn bg-delete primary" onClick={logout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      <section className="dashboard-actions">
        <h3>Acciones rápidas</h3>

        <div className="actions-grid">
          <Link to="/admin/products/new" className="action-card">
            ➕ Cargar michi
          </Link>

          <button
            type="button"
            data-cat="think"
            className={`action-card ${
              activeTab === "products" ? "active-tab" : ""
            }`}
            onClick={() => setActiveTab("products")}
          >
            ✏️ Modificar / Eliminar ({products.length})
          </button>

          <button
            type="button"
            className={`action-card ${
              activeTab === "orders" ? "active-tab" : ""
            }`}
            onClick={() => setActiveTab("orders")}
          >
            📦 Órdenes de compra ({orders.length})
          </button>
        </div>
      </section>

      {loading ? (
        <p className="dashboard-loading">Cargando datos...</p>
      ) : activeTab === "products" ? (
        <section className="dashboard-list-section">
          <h3>Michis publicados</h3>

          {products.length === 0 ? (
            <p className="dashboard-empty">No hay productos cargados.</p>
          ) : (
            <div className="dashboard-items-list">
              {products.map((item) => (
                <div key={item.id} className="dashboard-item-row">
                  <div className="dashboard-item-info">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="dashboard-item-thumb"
                    />
                    <div>
                      <h4>{item.name}</h4>
                      <span className="dashboard-item-meta">
                        ${item.price} · {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="dashboard-row-actions">
                    <Link
                      to={`/admin/products/edit/${item.id}`}
                      className="btn btn-edit"
                    >
                      ✏️ Modificar
                    </Link>
                    <button
                      type="button"
                      data-cat="think"
                      className="btn bg-delete primary"
                      onClick={() => handleDelete(item)}
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      ) : (
        <section className="dashboard-list-section">
          <h3>Órdenes registradas</h3>

          {orders.length === 0 ? (
            <p className="dashboard-empty">
              Todavía no hay órdenes de compra registradas.
            </p>
          ) : (
            <div className="dashboard-orders-list">
              {orders.map((order) => (
                <div key={order.id} className="dashboard-order-card">
                  <div className="order-card-top">
                    <div>
                      <strong>Orden #{order.id}</strong>
                      <p className="dashboard-item-meta">
                        {formatDate(order.date || order.createdAt)}
                      </p>
                    </div>
                    <span className="order-total-badge">
                      Total: ${order.total || 0}
                    </span>
                  </div>

                  {order.buyer && (
                    <p className="order-buyer-info">
                      Cliente: {order.buyer.name || "Sin nombre"}{" "}
                      {order.buyer.email ? `(${order.buyer.email})` : ""}
                    </p>
                  )}

                  {Array.isArray(order.items) && order.items.length > 0 && (
                    <ul className="order-items-ul">
                      {order.items.map((prod, idx) => (
                        <li key={idx}>
                          {prod.quantity || 1}x {prod.name} — $
                          {(prod.price || 0) * (prod.quantity || 1)}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};