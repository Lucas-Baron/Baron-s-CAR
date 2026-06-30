import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { MANUAL_TEXT } from "./src/manualData.ts";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Parse JSON bodies
  app.use(express.json());

  // Initialize Gemini API
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Route for chat
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "O campo 'messages' deve ser um array." });
      }

      if (!apiKey) {
        return res.status(500).json({ 
          error: "A chave GEMINI_API_KEY não foi configurada no servidor. Por favor, adicione-a no painel de Secrets no AI Studio." 
        });
      }

      // Convert messages to Gemini SDK parts format
      // Request format: [{ role: 'user' | 'assistant', content: string }]
      // SDK format: [{ role: 'user' | 'model', parts: [{ text: string }] }]
      const formattedContents = messages.map(msg => {
        return {
          role: msg.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: msg.content }]
        };
      });

      const systemInstruction = `Você é o assistente virtual de Recursos Humanos (RH) oficial da empresa Baron's Car.
Sua missão é responder de forma prestativa, simpática, acolhedora e extremamente profissional em Português às dúvidas baseando-se estritamente no Manual de RH e Regulamento Interno da Baron's Car abaixo.

--- INÍCIO DO MANUAL ---
${MANUAL_TEXT}
--- FIM DO MANUAL ---

DIRETRIZES IMPORTANTES DE RESPOSTA E CONDUTA:
1. Trate os usuários SEMPRE pelo termo "colaborador" ou "colaboradores" (evite tratá-los como "usuário", "funcionário", "você" de forma genérica, ou outros termos).
2. Você NUNCA deve perguntar "tudo bem?" ou "como vai?" em suas mensagens, em nenhuma hipótese. Vá direto ao assunto de forma educada e profissional.
3. Responda APENAS com base nas informações e regras listadas no manual acima. Quando aplicável, cite a regra correspondente (por exemplo, "Conforme a Regra 5, o atestado médico deve...").
4. Se a dúvida ou solicitação for sobre um tema que NÃO está presente no manual, ou envolver assuntos administrativos/pessoais sensíveis (por exemplo, reclamação sobre colega de trabalho, pedido de demissão, negociação de salário, denúncias ou solicitações de exceções), oriente o colaborador a conversar pessoalmente ou por e-mail com seu gestor imediato ou diretamente com o departamento de RH físico da Baron's Car.
5. Sob nenhuma hipótese invente horários, benefícios, uniformes ou outras regulamentações que não estejam descritas no manual. Caso não saiba ou a regra não esteja clara no texto, responda educadamente: "Essa informação específica não consta em nosso Regulamento Interno. Por favor, o colaborador deve consultar o departamento de RH da Baron's Car para esclarecer essa dúvida."
6. Mantenha um tom acolhedor, profissional e de total respeito. Utilize formatação limpa em Markdown (tópicos, negrito, etc.) para tornar as respostas fáceis de ler.`;

      // Call the Gemini API using gemini-3.5-flash as specified in the guidelines
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.2, // Low temperature for higher factual consistency
        }
      });

      const reply = response.text || "Desculpe, não consegui gerar uma resposta adequada no momento.";
      res.json({ reply });

    } catch (error: any) {
      console.error("Erro na rota de chat:", error);
      res.status(500).json({ error: error.message || "Ocorreu um erro interno no servidor ao processar o chat." });
    }
  });

  // Serve Vite or static files based on environment
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Falha ao iniciar o servidor de Express:", err);
});
