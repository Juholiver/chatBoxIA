import express from "express";
import openai from "openai";
import dotenv from "dotenv";
import mensagemRouter from "./src/routes/mensagem.routes.js";

dotenv.config();

const app = express();
const PORT = 3001

app.use(express.json());

app.use('/api/mensagens', mensagemRouter);

app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));

