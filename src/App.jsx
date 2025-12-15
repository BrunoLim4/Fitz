import { useEffect, useState } from "react";

// Ajuste os caminhos conforme o nome real dos seus arquivos (index.jsx ou Nome.jsx)
import Splash from "./pages/Splash/index"; 
import Login from "./pages/login/index";
import Register from "./pages/register/index";
import Anamnese from "./pages/anamnese/index";
import Home from "./pages/home/index"; // <--- 1. IMPORT DA NOVA TELA

function App() {
  // Define qual tela está sendo exibida: 'splash', 'login', 'register', 'anamnese', 'home'
  const [screen, setScreen] = useState("splash");

  // Efeito para controlar o Splash e resetar o scroll
  useEffect(() => {
    // Sempre que mudar de tela, joga para o topo
    window.scrollTo(0, 0);

    // Lógica do Timer do Splash
    if (screen === "splash") {
      const timer = setTimeout(() => {
        setScreen("login");
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [screen]);

  // --- RENDERIZAÇÃO DAS TELAS ---

  if (screen === "splash") {
    return <Splash />;
  }

  if (screen === "login") {
    return (
      <Login
        // Passamos funções como props para o componente filho chamar
        onRegister={() => setScreen("register")}
        onLogin={() => setScreen("anamnese")} 
      />
    );
  }

  if (screen === "register") {
    return (
      <Register
        onBack={() => setScreen("login")}
        onNext={() => setScreen("anamnese")}
      />
    );
  }

  if (screen === "anamnese") {
    return (
      <Anamnese 
        // 2. AO FINALIZAR ANAMNESE, VAI PARA A HOME
        onFinish={() => setScreen("home")} 
      />
    );
  }

  // 3. TELA PRINCIPAL (DASHBOARD)
  if (screen === "home") {
    return <Home />;
  }

  return null;
}

export default App;