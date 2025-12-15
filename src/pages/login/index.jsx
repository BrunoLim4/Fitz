import "./styles.css";

// ⚠️ Ajuste os caminhos conforme sua pasta de assets
import logoFitz from "../../assets/fitz.png";
import logoByFlxche from "../../assets/flxche.png";
import logoGoogle from "../../assets/google.png";
import logoApple from "../../assets/apple.png"; // <--- Adicione sua imagem da Apple aqui

export default function Login({ onRegister, onLogin }) {
  const handleLogin = () => {
    // aqui futuramente você pode validar login
    onLogin(); 
  };

  return (
    <div className="login-container">
      <div className="login-box">
        
        {/* LOGO PRINCIPAL */}
        <img 
          src={logoFitz} 
          alt="Fitz Logo" 
          className="login-logo-img" 
        />

        <input
          className="login-input"
          placeholder="Usuário"
          type="text"
        />

        <input
          className="login-input"
          type="password"
          placeholder="Senha"
        />

        <div className="login-forgot">Esqueceu a senha?</div>

        {/* BOTÃO ENTRAR */}
        <button
          type="button"
          className="login-btn"
          onClick={handleLogin}
        >
          ENTRAR
        </button>

        {/* BOTÃO GOOGLE */}
        <button type="button" className="login-social login-google">
        <img 
          src={logoGoogle} 
          alt="Google" 
          className="social-icon" 
        />
        {/* Envolva o texto num span para garantir o z-index correto */}
        <span>Continuar com Google</span>
      </button>
        {/* BOTÃO APPLE */}
        <button type="button" className="login-social login-apple">
           <img 
            src={logoApple} 
            alt="Apple" 
            className="social-icon" 
          />
          Continuar com Apple
        </button>

        <div className="login-footer-text">
          Ainda não tem uma conta?{" "}
          <span onClick={onRegister}>Cadastrar-se</span>
        </div>

        {/* FOOTER */}
        <div className="login-footer">
          <img 
            src={logoByFlxche} 
            alt="by flxche" 
            className="login-footer-img" 
          />
        </div>

      </div>
    </div>
  );
}