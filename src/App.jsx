import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import "./App.css";

function App() {
  // Estados para gerenciar a pergunta, respostas e estado de carregamento
  const [pergunta, setPergunta] = useState("");
  const [respostas, setRespostas] = useState("");
  const [carregando, setCarregando] = useState(false);

  // Função para enviar a pergunta para a API e obter a resposta
async function enviarPergunta() {
  setCarregando(true);
  setRespostas("");

  // ⚠️ IMPORTANTE: A forma de acessar varia conforme o bundler:
  // - Create React App: process.env.REACT_APP_OPENAI_API_KEY
  // - Vite: import.meta.env.VITE_OPENAI_API_KEY
  
  // Para Vite (mais comum atualmente):
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  
  // Para Create React App:
  // const apiKey = process.env.REACT_APP_OPENAI_API_KEY;

  // Validação da chave
  if (!apiKey) {
    setRespostas("❌ Erro: Chave da API não configurada. Verifique seu arquivo .env");
    setCarregando(false);
    return;
  }

  try {
    const respostaAPI = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: pergunta,
          },
        ],
        temperature: 0.7, // Opcional: controla criatividade
        max_tokens: 1000, // Opcional: limita resposta
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
      }
    );

    const dados = respostaAPI.data;
    console.log("Resposta da API:", dados);
    
    const conteudo = dados.choices?.[0]?.message?.content;

    if (!conteudo) {
      setRespostas("Desculpe, não houve resposta da IA.");
    } else {
      setRespostas(conteudo);
    }

  } catch (error) {
    console.error("Erro ao obter resposta da API:", error);
    
    // Tratamento de erros mais específico
    if (error.response) {
      // Erro da API (401, 429, etc)
      const status = error.response.status;
      const message = error.response.data?.error?.message || "Erro desconhecido";
      
      if (status === 401) {
        setRespostas("❌ Erro: Chave da API inválida. Verifique suas credenciais.");
      } else if (status === 429) {
        setRespostas("❌ Erro: Limite de requisições atingido. Tente novamente mais tarde.");
      } else if (status === 500) {
        setRespostas("❌ Erro no servidor da OpenAI. Tente novamente em alguns instantes.");
      } else {
        setRespostas(`❌ Erro ${status}: ${message}`);
      }
    } else if (error.request) {
      // Requisição foi feita mas sem resposta
      setRespostas("❌ Erro de rede: Verifique sua conexão com a internet.");
    } else {
      // Outro erro
      setRespostas("❌ Erro inesperado: " + error.message);
    }
  } finally {
    setCarregando(false);
    setPergunta("");
  }
}


  return (
    <div className="app-container">
      <header className="header">
        <h1>Chat com IA</h1>
        <h2>Converse com uma inteligência artificial sobre qualquer assunto.</h2>
      </header>
      <div className="chat-box">
        {carregando ? (
          <strong>Carregando resposta...</strong>
        ) : (
          <div className="message"><ReactMarkdown>{respostas}</ReactMarkdown></div>
        )}
      </div>

      <textarea
        rows={3}
        value={pergunta}
        onChange={(e) => setPergunta(e.target.value)}
        placeholder="Digite sua mensagem..."
      />
      <button onClick={enviarPergunta} disabled={!pergunta ||carregando}>
        {carregando ? "Enviando..." : "Enviar"}
      </button>
    </div>
  );
}

export default App;