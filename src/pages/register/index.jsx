import "./styles.css";

// ⚠️ Ajuste os caminhos se necessário
import logoFitz from "../../assets/fitz.png";
import logoByFlxche from "../../assets/flxche.png";

export default function Register({ onBack, onNext }) {
  return (
    <div className="register-container">
      <div className="register-box">
        
        {/* LOGO PRINCIPAL */}
        <img 
          src={logoFitz} 
          alt="Fitz Logo" 
          className="register-logo-img" 
        />

        <input className="register-input" placeholder="Nome" />
        <input className="register-input" placeholder="Usuário" />
        <input
          className="register-input"
          type="password"
          placeholder="Senha"
        />

        <button 
          className="register-btn"
          onClick={onNext} // Simula o cadastro indo para próxima tela
        >
          CADASTRAR
        </button>

        {/* LINK VOLTAR ESTILIZADO */}
        <div className="register-back-text">
          Já tem uma conta?{" "}
          <span onClick={onBack}>Entrar</span>
        </div>

        {/* RODAPÉ BY FLXCHE */}
        <div className="register-footer">
           <img 
            src={logoByFlxche} 
            alt="by flxche" 
            className="register-footer-img" 
          />
        </div>
        
      </div>
    </div>
  );
}