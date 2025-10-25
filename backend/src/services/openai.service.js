import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const obterResposta = async (messages) => {
  try {

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
            role:"system",
            content: `Você é um assistente útil. Responda as perguntas do usuário de forma clara e concisa.`
        },

        {
            role:"user",
            content: messages
        }
        
      ],
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error("Erro ao obter resposta da OpenAI:", error);
    throw new Error('Erro ao obter resposta da OpenAI');
  }
};

export default obterResposta;   
