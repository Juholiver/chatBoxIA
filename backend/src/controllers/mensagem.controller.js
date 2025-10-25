import obterResposta from "../services/openai.service.js";

export const perguntar = async (req, res) => {
    try {
        const { mensagem } = req.body;

        if (!mensagem) {
            return res.status(400).json({ error: 'Mensagem é obrigatória' });
        }
            const resposta = await obterResposta(mensagem);
            res.json({ resposta });
        } catch (error) {
            res.status(500).json({ error: error.message });
    }
}