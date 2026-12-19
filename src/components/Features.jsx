import "./Features.css";
import FeatureItem from "./FeatureItem.jsx";
import { features } from "../data/products.js";

function FeaturesSection() {
  return (
    <section className="features" id="about" aria-labelledby="features-title">
      <div className="container features-box">
        <h2 className="section-title" id="features-title">
          چرا فروشگاه ما؟
        </h2>

        <ul className="features-items">
          {features.map((feature) => (
            <FeatureItem key={feature.id} title={feature.title} desc={feature.desc} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default FeaturesSection;
