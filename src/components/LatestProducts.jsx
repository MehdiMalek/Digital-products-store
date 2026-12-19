import "./LatestProducts.css";
import ProductCard from "./ProductCard.jsx";
import { products } from "../data/products.js";

function LatestProducts({ onAddToCart }) {
  return (
    <section className="latest-products" id="products" aria-labelledby="products-title">
      <div className="container">
        <h2 className="section-title" id="products-title">
          جدیدترین هدفون ها
        </h2>

        <div className="products">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default LatestProducts;
