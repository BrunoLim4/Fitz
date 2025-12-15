import React, { useState } from "react";
import "./styles.css";

// ⚠️ Importe suas imagens aqui
import logoFitz from "../../assets/fitz.png"; // Sua logo
// import mapImage from "../../assets/mapa.png"; // Coloque a imagem do mapa aqui

export default function Home() {
  // Estado para controlar o dia selecionado (apenas visual por enquanto)
  const [selectedDay, setSelectedDay] = useState("Ter");

  const days = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

  const meals = [
    { id: 1, title: "CAFÉ DA MANHÃ" },
    { id: 2, title: "ALMOÇO" },
    { id: 3, title: "LANCHE" },
  ];

  const exercises = [
    { id: 1, title: "Supino reto" },
    { id: 2, title: "Supino inclinado" },
    { id: 3, title: "CrossOver no cabo" },
    { id: 4, title: "Peck Deck" },
    { id: 5, title: "Flexão" },
    { id: 6, title: "Crucifixo inclinado" },
  ];

  return (
    <div className="home-container">
      {/* HEADER */}
      <header className="home-header">
        <img src={logoFitz} alt="Fitz" className="home-logo" />
        <div className="home-menu-icon">
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
      </header>

      {/* SEÇÃO DIETA */}
      <section className="home-section">
        <h2 className="section-title">SUA DIETA</h2>
        <p className="section-subtitle">Terça 28/05</p>

        {/* Seletor de Dias */}
        <div className="day-selector">
          {days.map((day) => (
            <div
              key={day}
              className={`day-pill ${selectedDay === day ? "active" : ""}`}
              onClick={() => setSelectedDay(day)}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Cards de Refeição (Scroll Horizontal) */}
        <div className="meal-scroll">
          {meals.map((meal) => (
            <div key={meal.id} className="meal-card">
              <span className="meal-title">{meal.title}</span>
            </div>
          ))}
        </div>

        <button className="recipe-btn">Receitas de hoje</button>
      </section>

      {/* SEÇÃO TREINO */}
      <section className="home-section">
        <h2 className="section-title">TREINO DE HOJE</h2>
        <p className="section-subtitle">Terça 28/05</p>

        {/* Reutilizando Seletor de Dias (Visual) */}
        <div className="day-selector">
          {days.map((day) => (
            <div
              key={day}
              className={`day-pill ${selectedDay === day ? "active" : ""}`}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Grid de Exercícios */}
        <div className="exercise-grid">
          {exercises.map((ex) => (
            <div key={ex.id} className="exercise-item">
              <div className="exercise-card">
                {/* Ícone de Play (SVG simples) */}
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 3L19 12L5 21V3Z"
                    fill="white"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="exercise-name">{ex.title}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SEÇÃO CORRIDA */}
      <section className="home-section map-section">
        <h2 className="section-title">Corrida ao ar Livre</h2>
        
        <div className="map-container">
          {/* Substitua o src abaixo pela sua imagem de mapa real */}
          <img 
            src="https://via.placeholder.com/350x250/e0e0e0/000000?text=MAPA" 
            alt="Mapa" 
            className="map-image" 
          />
          
          <div className="record-wrapper">
             <button className="record-btn">
                <div className="record-inner"></div>
             </button>
             <span className="record-text">Gravar</span>
          </div>
        </div>
      </section>
    </div>
  );
}