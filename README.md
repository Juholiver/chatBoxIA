# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

💬 Chat Box com IA (React)

Um projeto de chat interativo com Inteligência Artificial, desenvolvido em React.
Este projeto simula uma interface moderna de chat onde o usuário pode conversar com uma IA em tempo real.

🚀 Tecnologias Utilizadas

⚛️ React — biblioteca principal para a interface

💬 OpenAI API (ou outro modelo de IA) — motor de geração de respostas


🔄 Axios / Fetch — comunicação com a API

🧠 Vite — build tool rápida para desenvolvimento React




🧩 Estrutura do Projeto
📦 chatbox-ia-react
 ┣ 📂 src
 ┃ ┣ 📂 components
 ┃ ┃ ┣ ChatBox.jsx
 ┃ ┃ ┗ Message.jsx
 ┃ ┣ 📂 services
 ┃ ┃ ┗ openaiService.js
 ┃ ┣ App.jsx
 ┃ ┣ main.jsx
 ┃ ┗ index.css
 ┣ 📄 .env.example
 ┣ 📄 package.json
 ┗ 📄 README.md

💡 Funcionalidades

✅ Interface de chat simples e intuitiva
✅ Envio e exibição de mensagens em tempo real
✅ Conexão com API de IA para respostas automáticas
✅ Layout responsivo (mobile e desktop)
✅ Estilo limpo e moderno.

🧠 Como funciona

O usuário digita uma mensagem no campo de input.

A mensagem é enviada para a API (ex: OpenAI).

O servidor retorna uma resposta da IA.

A interface exibe a resposta no chat.

📸 Demonstração (opcional)

(Adicione aqui um print da interface ou um GIF mostrando o chat em ação)
Exemplo:

🛠️ Melhorias Futuras

🔊 Adicionar suporte a voz (speech-to-text e text-to-speech)

🕹️ Personalização de temas (modo claro/escuro)

💾 Histórico de conversas

🧑‍💻 Suporte a múltiplos modelos de IA

🧑‍💻 Autor

José Mario

📜 Licença

Este projeto está sob a licença MIT.
Sinta-se livre para usar e modificar como quiser.
