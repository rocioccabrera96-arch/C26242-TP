import { Link } from "react-router-dom";

export const ProductFormUI = ({
  product,
  errors,
  loading,
  isEditing,
  onChange,
  onFileChange,
  onSubmit,
}) => {
  const normalizedCategory = product.category
    ? product.category.charAt(0).toUpperCase() +
      product.category.slice(1).toLowerCase()
    : "";

  return (
    <section>
      <form className="product-form" onSubmit={onSubmit}>
        <h2>{isEditing ? "Modificar michi" : "Agregar nuevo producto"}</h2>

        <div>
          <label>Nombre:</label>
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={onChange}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div>
          <label>Precio:</label>
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={onChange}
            min="0"
          />
          {errors.price && <p className="error">{errors.price}</p>}
        </div>

        <div>
          <label>Categoría:</label>
          <select
            name="category"
            value={normalizedCategory}
            onChange={onChange}
          >
            <option value="">Seleccionar categoría</option>
            <option value="Macho">Macho</option>
            <option value="Hembra">Hembra</option>
          </select>
          {errors.category && <p className="error">{errors.category}</p>}
        </div>

        <div>
          <label>Descripción:</label>
          <textarea
            name="description"
            value={product.description}
            onChange={onChange}
          />
          {errors.description && <p className="error">{errors.description}</p>}
        </div>

        <div>
          <label>
            {isEditing
              ? "Imagen (opcional si querés conservar la actual):"
              : "Imagen:"}
          </label>
          <input type="file" accept="image/*" onChange={onFileChange} />
          {errors.file && <p className="error">{errors.file}</p>}
        </div>

        <button className="btn bg-primary" type="submit" disabled={loading}>
          {loading
            ? "Guardando..."
            : isEditing
            ? "Guardar cambios"
            : "Guardar"}
        </button>

        <Link className="btn btn-secondary" to="/admin/dashboard">
          Volver al panel
        </Link>

        {errors.general && <p className="error">{errors.general}</p>}
      </form>
    </section>
  );
};