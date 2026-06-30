# Baron's Car - Assistente Virtual de RH

Este é um **Chatbot de Recursos Humanos** completo, interativo e altamente customizado para a empresa **Baron's Car**. O assistente foi desenvolvido sob medida para responder de forma precisa a dúvidas de colaboradores com base estrita no **Manual de RH e Regulamento Interno** oficial da empresa.

O projeto foi estilizado com o tema **Natural Tones**, oferecendo um visual acolhedor, profissional e moderno usando tons terrosos suaves e verdes floresta elegantes.

---

## 🚀 Funcionalidades Principais

1. **Atendimento Direto e Grounding Preciso**:
   - Respostas do chatbot são estritamente embasadas no regulamento interno de 20 regras, horários de expediente e atestados da Baron's Car.
   - O assistente cita as regras associadas (Ex: *Regra 5*, *Regra 14*) diretamente na resposta.

2. **Diretrizes de Conduta Rigorosas**:
   - O assistente trata os usuários estritamente pelo termo **"colaborador"** (ou **"colaboradores"**).
   - O assistente **nunca pergunta "tudo bem?"** ou termos semelhantes, indo direto ao assunto de maneira cordial e altamente corporativa.
   - Para temas confidenciais ou não constantes no regulamento, o assistente encaminha o colaborador educadamente para o setor de RH físico ou para seu respectivo gestor.

3. **Explorador Interativo de Regulamentos (Sidebar)**:
   - Uma barra lateral elegante que funciona como base de conhecimento rápida, listando todas as 20 regras oficiais.
   - Permite expandir cada regra individualmente para leitura rápida ou clicar para perguntar instantaneamente sobre ela no chat.
   - Informações rápidas de expediente e horário de almoço sempre visíveis na interface.

4. **Sugestões de Perguntas Rápidas (FAQ)**:
   - Na tela inicial, o colaborador dispõe de botões com as principais dúvidas frequentes (prazos de atestado, horas extras, descontos legais, holerite) para interagir com um único clique.

5. **Limpador de Conversa (New Chat)**:
   - Permite reiniciar o atendimento a qualquer momento de forma limpa.

---

## 🛠️ Stack Tecnológica

O projeto adota uma arquitetura moderna **Full-Stack (Client + Server)** para garantir total segurança de chaves de API ocultas do navegador:

* **Frontend**:
  - **React 19** (com Hooks e State Management limpo).
  - **TypeScript** para máxima consistência e segurança de tipos de dados.
  - **Tailwind CSS v4** integrado nativamente para estilização responsiva e customização minuciosa do tema *Natural Tones*.
  - **Lucide React** para iconografia limpa, minimalista e leve.
  - **Vite** como empacotador de alta performance para o ambiente de desenvolvimento.

* **Backend / API**:
  - **Express** (Node.js + TypeScript através de `tsx` em desenvolvimento e compilado via `esbuild` para produção).
  - **Google GenAI SDK** (`@google/genai` na versão `^2.4.0`) para integração oficial com os modelos Gemini da Google.
  - **Gemini 3.5 Flash** como motor principal de Inteligência Artificial para análise do regulamento interno com baixa temperatura de criatividade (`temperature: 0.2`) assegurando consistência factual absoluta e conformidade ao prompt de sistema.

---

## 📂 Estrutura do Projeto

* `server.ts` - Servidor Express contendo as rotas de API do chatbot, injeção estruturada do manual de RH no prompt do Gemini, e diretrizes de conduta.
* `src/App.tsx` - Interface principal do Chatbot, contendo o Explorador de Regras (Sidebar), FAQ, Renderizador nativo de Markdown e controles do histórico de mensagens.
* `src/manualData.ts` - Estruturação de dados contendo o texto bruto e mapeamento detalhado das 20 regras do Manual de RH e Regulamento Interno da Baron's Car extraídos do documento fornecido.
* `src/index.css` - Estilos globais e definição do tema de cores customizado (Inter, JetBrains Mono e variáveis de cores).
* `package.json` - Scripts de desenvolvimento (`tsx`), compilação (`vite` + `esbuild`) e declaração das dependências instaladas.

---

## 🏃 Como Executar a Aplicação

### Pré-requisitos
Certifique-se de configurar a variável de ambiente no seu painel de Secrets ou no arquivo `.env`:
```env
GEMINI_API_KEY="SUA_CHAVE_API_DO_GEMINI"
```

### Inicialização em Desenvolvimento
```bash
# Instalar dependências (caso necessário)
npm install

# Iniciar servidor e cliente simultaneamente
npm run dev
```
A aplicação estará disponível em `http://localhost:3000`.
