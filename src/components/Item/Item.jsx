import "./Item.css";

export const Item = ({ name, price, description, category, image, children }) => {
  const formattedCategory = category
    ? category.charAt(0).toUpperCase() + category.slice(1).toLowerCase()
    : "";

  return (
    <article className="card">
      <div className="card-image-wrapper">
        <img src={image} alt={name} />
        {formattedCategory && (
          <span className="card-category">{formattedCategory}</span>
        )}
      </div>
      <h3>{name}</h3>
      <p className="card-description">{description}</p>
      <p className="card-price">${price}</p>

      {children}
    </article>
  );
};