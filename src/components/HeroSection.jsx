import "./HeroSection.css";
import heroImage from "../assets/images/hero-headphone.webp";

function HeroSection() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-image">
          <img src={heroImage} alt="هدفون بی سیم IMLK" width="560" height="560" fetchPriority="high" />
        </div>
        <div className="hero-text">
          <h1 id="hero-title">جدیدترین محصولات دیجیتال</h1>
          <p>بهترین محصولات را با مناسب‌ترین قیمت از فروشگاه ما خریداری کنید.</p>
          <a href="#products" className="btn">
            مشاهده محصولات
          </a>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
