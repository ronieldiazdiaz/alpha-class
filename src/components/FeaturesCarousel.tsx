import React, { useEffect, useState } from "react";

const features = [
  {
    title: "Control de Gastos",
    description: "Visualiza y gestiona tu historial de gastos de manera sencilla.",
    img: "https://images.unsplash.com/photo-1515168833906-d2a3b82b1e6e?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Presupuestos",
    description: "Crea y administra tus presupuestos fácilmente.",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Gestión de Deudas",
    description: "Lleva un control claro de tus deudas y pagos pendientes.",
    img: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Personalización de Tarjetas",
    description: "Personaliza tus tarjetas según tus preferencias.",
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Congelar Tarjetas",
    description: "Congela tus tarjetas de manera rápida y segura.",
    img: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=600&q=80",
  },
];

const carouselStyle: React.CSSProperties = {
  width: "400px",
  margin: "40px auto",
  background: "#fff",
  borderRadius: "10px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  overflow: "hidden",
  position: "relative",
};

const imgStyle: React.CSSProperties = {
  width: "100%",
  maxHeight: "220px",
  objectFit: "cover",
  borderRadius: "8px",
};

const captionStyle: React.CSSProperties = {
  marginTop: "15px",
  textAlign: "center",
};

const FeaturesCarousel: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={carouselStyle}>
      <img
        src={features[current].img}
        alt={features[current].title}
        style={imgStyle}
      />
      <div style={captionStyle}>
        <h3>{features[current].title}</h3>
        <p>{features[current].description}</p>
      </div>
    </div>
  );
};

export default FeaturesCarousel;