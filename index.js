// Importa bibliotecas
import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

// Inicializa servidor
const app = express();
app.use(cors());
app.use(express.json());

// Porta
const PORT = process.env.PORT || 3000;

// Chave da OpenAI (vem do .env no Render)
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// Endpoint principal
app.post("/perguntar", async (req, res) => {
  try {
    const { pergunta } = req.body;

    const resposta = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: "Você é o CH-CHOCOBOT, divertido, prestativo e responde de forma clara." },
          { role: "user", content: pergunta }
        ]
      }),
    });

    const dados = await resposta.json();
    res.json({ resposta: dados.choices[0].message.content });
  } catch (erro) {
    console.error("Erro:", erro);
    res.status(500).json({ resposta: "⚠️ Erro no servidor da IA." });
  }
});

// Inicia servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});
