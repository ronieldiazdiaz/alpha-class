
import "./Features.css";

export default function Features() {
  return (
    <div className="features-container">
      <h2 className="features-title">Descubre nuestra funcionalidades</h2>
      <div className="features-list">
        <div className="feature-card">
          <img src="feature1.png" alt="Funcionalidad 1" />
          <h3>Funcionalidad 1</h3>
          <p>Descripción breve de la funcionalidad.</p>
          <button className="wave-btn"><span>Ver más</span></button>
        </div>
        <div className="feature-card">
          <img src="/alpha-class/feature2.png" alt="Funcionalidad 2" />
          <h3>Funcionalidad 2</h3>
          <p>Descripción breve de la funcionalidad.</p>
          <button className="wave-btn"><span>Ver más</span></button>
        </div>
      </div>
    </div>
  );
}