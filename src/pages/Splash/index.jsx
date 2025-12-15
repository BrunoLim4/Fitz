import "./styles.css";

// --- IMPORTANTE: AJUSTE OS CAMINHOS DAS IMAGENS ABAIXO ---
// Supondo que você salvou as imagens na pasta 'src/assets' e este arquivo está em 'src/pages/Splash'
import logoFitz from "../../assets/fitz.png"; // Nome do seu arquivo da logo principal
import logoByFlxche from "../../assets/flxche.png"; // Nome do seu arquivo "by flxche"

export default function Splash() {
  return (
    <div className="splash-container">
      <div className="logo-wrapper">
        {/* Substituímos o H1 pela imagem */}
        <img 
          src={logoFitz} 
          alt="Fitz Logo" 
          className="splash-logo-img" 
        />
      </div>

      {/* Substituímos o span pela imagem */}
      <img 
        src={logoByFlxche} 
        alt="by flxche" 
        className="splash-by-img" 
      />
    </div>
  );
}