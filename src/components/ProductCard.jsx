import "./ProductCard.css";

function ProductCard({ name, image, price, onAddToCart }) {
  return (
    <article className="product-card">
      <img src={image} alt={name} width="640" height="640" loading="lazy" decoding="async" />
      <h3>{name}</h3>
      <p className="price">{price} تومان</p>
      <button type="button" className="btn" onClick={onAddToCart}>
        افزودن به سبد خرید
      </button>
    </article>
  );
}

export default ProductCard;
