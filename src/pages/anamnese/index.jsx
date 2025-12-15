import React, { useState } from 'react';
import './styles.css'; // Confirme se o nome do arquivo CSS está correto

// ⚠️ Ajuste os caminhos das imagens se necessário
import logoFitz from "../../assets/fitz.png";
import logoByFlxche from "../../assets/flxche.png";

// 1. Recebemos a prop 'onFinish' aqui
const Anamnese = ({ onFinish }) => {
  const [formData, setFormData] = useState({
    dataNascimento: '',
    sexo: '',
    peso: '',
    altura: '',
    objetivo: '',
    frequenciaTempo: '',
    diasTreino: [],
    tempoTreino: '',
    restricoes: 'Não',
    preferencias: '',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox') {
      setFormData((prev) => ({
        ...prev,
        diasTreino: checked
          ? [...prev.diasTreino, value]
          : prev.diasTreino.filter((day) => day !== value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Dados da Anamnese:', formData);
    
    // Opcional: manter ou remover o alert
    // alert('Anamnese enviada com sucesso!');

    // 2. Chamamos a função para redirecionar para a Home
    if (onFinish) {
      onFinish();
    }
  };

  const diasSemana = [
    { label: 'Seg', value: 'Segunda' },
    { label: 'Ter', value: 'Terca' },
    { label: 'Qua', value: 'Quarta' },
    { label: 'Qui', value: 'Quinta' },
    { label: 'Sex', value: 'Sexta' },
    { label: 'Sáb', value: 'Sabado' },
    { label: 'Dom', value: 'Domingo' },
  ];

  return (
    <main className="anamnese-page">
      <section className="anamnese-wrapper">

        {/* Header com Logo FITZ (Imagem) */}
        <header className="anamnese-header">
          <img 
            src={logoFitz} 
            alt="Fitz Logo" 
            className="anamnese-logo-img" 
          />
          <h1 className="anamnese-heading">ANAMNESE</h1>
        </header>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="anamnese-form">

          {/* Dados Básicos */}
          <section className="anamnese-section">
            <h2 className="anamnese-section-title">Dados Básicos</h2>

            <div className="anamnese-input-row">
              <input
                type="date"
                name="dataNascimento"
                value={formData.dataNascimento}
                onChange={handleChange}
                className="anamnese-input"
                required
              />

              <input
                type="text"
                name="sexo"
                placeholder="Sexo"
                value={formData.sexo}
                onChange={handleChange}
                className="anamnese-input"
                required
              />
            </div>

            <div className="anamnese-input-row">
              <input
                type="number"
                name="peso"
                placeholder="Peso"
                value={formData.peso}
                onChange={handleChange}
                className="anamnese-input"
                step="0.1"
                required
              />

              <input
                type="number"
                name="altura"
                placeholder="Altura"
                value={formData.altura}
                onChange={handleChange}
                className="anamnese-input"
                required
              />
            </div>
          </section>

          {/* Objetivos */}
          <section className="anamnese-section">
            <h2 className="anamnese-section-title">Objetivos</h2>
            <div className="anamnese-radio-group">
              {['Hipertrofia', 'Condicionamento', 'Emagrecimento'].map((obj) => (
                <label key={obj} className="anamnese-radio">
                  <input
                    type="radio"
                    name="objetivo"
                    value={obj}
                    checked={formData.objetivo === obj}
                    onChange={handleChange}
                    required
                  />
                  {obj}
                </label>
              ))}
            </div>
          </section>

          {/* Frequência */}
          <section className="anamnese-section">
            <h2 className="anamnese-section-title">Frequência</h2>

            <p className="anamnese-question">Há quanto tempo treina?</p>
            <div className="anamnese-radio-group">
              {[
                { label: 'Iniciante (0 a 1 ano)', value: 'iniciante' },
                { label: 'Intermediário (1 a 2 anos)', value: 'intermediario' },
                { label: 'Avançado (2 anos ou mais)', value: 'avancado' },
              ].map((freq) => (
                <label key={freq.value} className="anamnese-radio">
                  <input
                    type="radio"
                    name="frequenciaTempo"
                    value={freq.value}
                    checked={formData.frequenciaTempo === freq.value}
                    onChange={handleChange}
                    required
                  />
                  {freq.label}
                </label>
              ))}
            </div>

            <p className="anamnese-question">Dias disponíveis para treino</p>
            <div className="anamnese-days">
              {diasSemana.map((day) => (
                <label key={day.value} className="anamnese-day">
                  <input
                    type="checkbox"
                    value={day.value}
                    checked={formData.diasTreino.includes(day.value)}
                    onChange={handleChange}
                  />
                  <span>{day.label}</span>
                </label>
              ))}
            </div>

            <p className="anamnese-question">Tempo diário disponível</p>
            <div className="anamnese-radio-group">
              {['30 min', '45 min', '1 hora ou mais'].map((tempo) => (
                <label key={tempo} className="anamnese-radio">
                  <input
                    type="radio"
                    name="tempoTreino"
                    value={tempo}
                    checked={formData.tempoTreino === tempo}
                    onChange={handleChange}
                    required
                  />
                  {tempo}
                </label>
              ))}
            </div>
          </section>

          {/* Restrições */}
          <section className="anamnese-section">
            <h2 className="anamnese-section-title">Restrições</h2>
            <div className="anamnese-radio-group">
              {['Sim', 'Não'].map((resp) => (
                <label key={resp} className="anamnese-radio">
                  <input
                    type="radio"
                    name="restricoes"
                    value={resp}
                    checked={formData.restricoes === resp}
                    onChange={handleChange}
                    required
                  />
                  {resp}
                </label>
              ))}
            </div>
          </section>

          {/* Preferências */}
          <section className="anamnese-section">
            <h2 className="anamnese-section-title">Preferências</h2>
            <div className="anamnese-radio-group">
              {['Musculação', 'Funcional', 'HIIT'].map((pref) => (
                <label key={pref} className="anamnese-radio">
                  <input
                    type="radio"
                    name="preferencias"
                    value={pref}
                    checked={formData.preferencias === pref}
                    onChange={handleChange}
                    required
                  />
                  {pref}
                </label>
              ))}
            </div>
          </section>

          <button type="submit" className="anamnese-submit">
            Finalizar Anamnese
          </button>

          {/* Footer com Logo FLXCHE (Imagem) */}
          <div className="anamnese-footer">
            <img 
              src={logoByFlxche} 
              alt="by flxche" 
              className="anamnese-footer-img" 
            />
          </div>

        </form>
      </section>
    </main>
  );
};

export default Anamnese;