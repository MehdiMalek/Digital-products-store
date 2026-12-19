import "./FeatureItem.css";

function FeatureItem({ title, desc }) {
  return (
    <li className="feature-box">
      <h3>{title}</h3>
      <p>{desc}</p>
    </li>
  );
}

export default FeatureItem;
