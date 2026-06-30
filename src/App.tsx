/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  Send, 
  BookOpen, 
  Search, 
  MessageSquare, 
  Sparkles, 
  Clock, 
  AlertTriangle, 
  RefreshCw, 
  ChevronRight, 
  ChevronDown,
  User,
  Info,
  Menu,
  X
} from "lucide-react";
import { RULES, COMPANY_NAME, WORK_HOURS, Rule } from "./manualData";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const SUGGESTED_QUESTIONS = [
  { text: "Qual o prazo para enviar atestado médico?", icon: Clock },
  { text: "Qual o horário de trabalho e almoço?", icon: Clock },
  { text: "Posso fazer horas extras?", icon: Sparkles },
  { text: "Onde vejo meu holerite?", icon: Info },
  { text: "O que acontece se eu faltar sem justificar?", icon: AlertTriangle },
];

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Olá, colaborador! Seja bem-vindo ao portal de atendimento de RH da **Baron's Car**. \n\nEstou aqui para tirar qualquer dúvida que o colaborador tenha sobre o nosso **Manual de RH e Regulamento Interno** (horários, atestados, conduta, benefícios, etc.). Como posso ajudar o colaborador hoje?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRuleId, setSelectedRuleId] = useState<number | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Handle send message
  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || isLoading) return;

    setErrorMsg(null);
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    if (!textToSend) setInput("");
    setIsLoading(true);

    try {
      const history = [...messages, userMessage].map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ messages: history })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "Erro de conexão com o servidor de RH.");
      }

      const data = await response.json();
      
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.reply,
        timestamp: new Date()
      }]);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Não foi possível obter resposta. Verifique se o servidor está ativo.");
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "⚠️ **Ocorreu um erro ao processar sua pergunta.**\n\nNão consegui me conectar ao assistente de Inteligência Artificial. Por favor, verifique se a chave API do Gemini está devidamente configurada na aba de Secrets do AI Studio ou tente novamente em instantes.",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Pre-fill question from suggestion or rule card
  const handleAskSuggested = (question: string) => {
    handleSend(question);
  };

  const handleNewChat = () => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: "Olá, colaborador! Nova conversa iniciada. \n\nComo posso ajudar o colaborador hoje com dúvidas sobre o **Manual de RH e Regulamento Interno** da **Baron's Car**?",
        timestamp: new Date()
      }
    ]);
    setErrorMsg(null);
  };

  // Filter rules based on search
  const filteredRules = RULES.filter(rule => 
    rule.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    rule.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    `regra ${rule.id}`.includes(searchQuery.toLowerCase())
  );

  return (
    <div id="app-root" className="w-full h-screen bg-[#F5F5F0] flex overflow-hidden font-sans text-[#4A4A3A]">
      
      {/* Sidebar - Rules Explorer */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-80 bg-[#EBEBE0] border-r border-[#D6D6C2] flex flex-col p-5 transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `} id="sidebar-rules">
        
        {/* Sidebar Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#5A5A40] rounded-xl flex items-center justify-center shadow-sm">
              <BookOpen className="w-5 h-5 text-[#F5F5F0]" />
            </div>
            <div>
              <span className="font-serif text-lg font-bold tracking-tight text-[#2D2D24] block leading-tight">Baron's Car</span>
              <span className="text-[10px] uppercase tracking-widest text-[#5A5A40] font-semibold">Manual de RH</span>
            </div>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-1.5 rounded-lg text-[#5A5A40] hover:bg-white/40"
            id="close-sidebar-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Work Hours Quick Info */}
        <div className="mb-5 bg-white/40 p-3 rounded-xl border border-[#D6D6C2]/60 text-xs">
          <div className="flex items-center gap-1.5 text-[#5A5A40] font-bold mb-1">
            <Clock className="w-3.5 h-3.5" />
            <span>Horário de Funcionamento</span>
          </div>
          <p className="text-[#4A4A3A] font-medium leading-tight">Seg. a Sex: <span className="font-semibold text-[#2D2D24]">08:00 às 18:00</span> (1h almoço)</p>
          <p className="text-[#4A4A3A] font-medium leading-tight mt-0.5">Sábado: <span className="font-semibold text-[#2D2D24]">08:00 às 12:00</span></p>
        </div>

        {/* Rules Search Box */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#8A8A70]" />
          <input 
            type="text" 
            placeholder="Buscar regras ou temas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/80 border border-[#D6D6C2] rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-[#5A5A40] text-[#2D2D24]"
            id="search-rules-input"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-2.5 text-xs text-[#8A8A70] hover:text-[#5A5A40]"
            >
              Limpar
            </button>
          )}
        </div>

        {/* Rules List Container */}
        <div className="text-[10px] uppercase tracking-widest text-[#8A8A70] font-bold mb-2 px-1">
          Regulamento Interno ({filteredRules.length})
        </div>
        
        <div className="flex-1 overflow-y-auto space-y-2 pr-1" id="rules-scroll-area">
          {filteredRules.length > 0 ? (
            filteredRules.map((rule) => {
              const isSelected = selectedRuleId === rule.id;
              return (
                <div 
                  key={rule.id}
                  className={`
                    p-3 rounded-xl border transition-all cursor-pointer text-left
                    ${isSelected 
                      ? "bg-white border-[#5A5A40] shadow-sm" 
                      : "bg-white/30 hover:bg-white/60 border-transparent"}
                  `}
                  onClick={() => setSelectedRuleId(isSelected ? null : rule.id)}
                  id={`rule-card-${rule.id}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#5A5A40]">Regra {rule.id}</span>
                    {isSelected ? <ChevronDown className="w-3.5 h-3.5 text-[#5A5A40]" /> : <ChevronRight className="w-3.5 h-3.5 text-[#8A8A70]" />}
                  </div>
                  <h4 className="text-xs font-semibold text-[#2D2D24] mt-0.5">{rule.title}</h4>
                  
                  {isSelected && (
                    <div className="mt-2 text-xs text-[#4A4A3A] leading-relaxed border-t border-[#EBEBE0] pt-2 animate-fadeIn">
                      <p>{rule.description}</p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAskSuggested(`Me fale mais sobre a Regra ${rule.id}: ${rule.title}`);
                        }}
                        className="mt-2.5 w-full bg-[#5A5A40] hover:bg-[#4A4A30] text-white text-[10px] font-semibold py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                        id={`ask-rule-btn-${rule.id}`}
                      >
                        <MessageSquare className="w-3 h-3" />
                        Perguntar sobre esta regra
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-6 text-xs text-[#8A8A70]">
              Nenhuma regra encontrada para "{searchQuery}"
            </div>
          )}
        </div>

        {/* Sidebar Footer */}
        <div className="mt-4 pt-4 border-t border-[#D6D6C2]/60">
          <div className="p-3 bg-[#D6D6C2]/30 rounded-xl flex items-center gap-2.5 text-xs text-[#4A4A3A]">
            <div className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></div>
            <div className="flex-1">
              <span className="font-semibold block text-[#2D2D24]">Base Sincronizada</span>
              <span className="text-[10px] text-[#8A8A70]">PDF Manual de RH Baron's Car</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col bg-[#FDFBF7] h-full relative" id="chat-main-container">
        
        {/* Header */}
        <header className="h-20 px-4 md:px-8 flex items-center justify-between border-b border-[#EBEBE0] bg-white/40 backdrop-blur-sm z-10" id="chat-header">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 rounded-lg text-[#5A5A40] hover:bg-[#EBEBE0]"
              id="menu-toggle-btn"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-[#EBEBE0] border-2 border-[#5A5A40] flex items-center justify-center font-serif italic text-[#5A5A40] font-bold text-lg">
                B
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h1 className="text-sm font-bold text-[#2D2D24] flex items-center gap-1.5">
                Assistente de RH
                <span className="bg-[#5A5A40]/10 text-[#5A5A40] text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase">AI Studio</span>
              </h1>
              <p className="text-[10px] text-[#8A8A70]">Tire suas dúvidas sobre o Regulamento Interno da Baron's Car</p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={handleNewChat}
              className="px-3.5 py-1.5 md:px-4 md:py-2 rounded-full border border-[#D6D6C2] text-xs font-semibold text-[#5A5A40] bg-white hover:bg-[#F5F5F0] transition-all flex items-center gap-1.5"
              id="new-chat-btn"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Nova Conversa</span>
              <span className="sm:hidden">Nova</span>
            </button>
          </div>
        </header>

        {/* Chat History Section */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6" id="chat-messages-box">
          
          {messages.map((msg) => {
            const isBot = msg.role === "assistant";
            return (
              <div 
                key={msg.id} 
                className={`flex gap-3 max-w-3xl ${isBot ? "" : "ml-auto flex-row-reverse"}`}
                id={`msg-container-${msg.id}`}
              >
                {/* Avatar */}
                <div className={`
                  w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold shadow-sm
                  ${isBot ? "bg-[#5A5A40] text-white" : "bg-[#D6D6C2] text-[#4A4A3A]"}
                `}>
                  {isBot ? <Sparkles className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>

                {/* Message Body */}
                <div className={`
                  p-4 rounded-3xl max-w-[85%] md:max-w-[75%] shadow-sm leading-relaxed text-sm
                  ${isBot 
                    ? "bg-white border border-[#EBEBE0] text-[#2D2D24] rounded-tl-none" 
                    : "bg-[#5A5A40] text-white rounded-tr-none"}
                `}>
                  <div className="whitespace-pre-wrap select-text markdown-content">
                    {/* Render simple markdown bolding, lists and bullet points */}
                    {renderMarkdown(msg.content)}
                  </div>
                  <span className={`text-[9px] block text-right mt-2 ${isBot ? "text-[#8A8A70]" : "text-white/60"}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex gap-3 max-w-3xl" id="bot-loading-indicator">
              <div className="w-8 h-8 rounded-full bg-[#5A5A40] text-white flex items-center justify-center shadow-sm">
                <Sparkles className="w-4 h-4 animate-spin" />
              </div>
              <div className="bg-white border border-[#EBEBE0] p-4 rounded-3xl rounded-tl-none shadow-sm flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#5A5A40] animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-2 h-2 rounded-full bg-[#5A5A40] animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2 h-2 rounded-full bg-[#5A5A40] animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
                <span className="text-xs text-[#8A8A70] font-medium ml-1">Analisando o regulamento...</span>
              </div>
            </div>
          )}

          {/* Initial Suggestions (if only welcome message present) */}
          {messages.length === 1 && !isLoading && (
            <div className="pt-4 max-w-xl mx-auto text-center" id="sugestoes-iniciais">
              <span className="text-[10px] uppercase tracking-widest text-[#8A8A70] font-bold block mb-4">
                Dúvidas frequentes de colaboradores
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
                {SUGGESTED_QUESTIONS.map((q, idx) => {
                  const Icon = q.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleAskSuggested(q.text)}
                      className="p-3 bg-white hover:bg-[#F5F5F0] border border-[#EBEBE0] hover:border-[#D6D6C2] rounded-xl text-xs text-[#4A4A3A] hover:text-[#2D2D24] text-left transition-all duration-200 shadow-sm flex items-start gap-2.5"
                    >
                      <Icon className="w-4 h-4 text-[#5A5A40] shrink-0 mt-0.5" />
                      <span>{q.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Error Notification */}
        {errorMsg && (
          <div className="mx-4 md:mx-8 mb-2 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center justify-between shadow-sm animate-fadeIn" id="error-bar">
            <span className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </span>
            <button 
              onClick={() => handleSend()}
              className="px-2 py-1 bg-red-100 hover:bg-red-200 rounded text-[10px] font-bold uppercase transition-colors"
            >
              Reenviar
            </button>
          </div>
        )}

        {/* Input area */}
        <footer className="p-4 md:p-6 bg-white border-t border-[#EBEBE0]" id="chat-footer-input">
          <div className="max-w-4xl mx-auto">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="relative flex items-center"
            >
              <input 
                type="text" 
                placeholder="Pergunte sobre horários, atestados, conduta, faltas, uniformes..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                className="w-full bg-[#F5F5F0] border border-[#D6D6C2] rounded-2xl py-3.5 pl-5 pr-14 text-xs md:text-sm focus:outline-none focus:border-[#5A5A40] text-[#2D2D24] placeholder-[#8A8A70] disabled:opacity-75 shadow-inner"
                id="message-input-field"
              />
              <button 
                type="submit"
                disabled={!input.trim() || isLoading}
                className="absolute right-2.5 w-10 h-10 bg-[#5A5A40] hover:bg-[#4A4A30] disabled:bg-[#8A8A70]/30 disabled:text-[#8A8A70] rounded-xl flex items-center justify-center text-white shadow-md transition-all duration-200"
                id="send-message-btn"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            
            <p className="text-center mt-3 text-[10px] text-[#8A8A70]">
              O Assistente responde com base estrita no Regulamento Oficial da <strong>Baron's Car</strong>. Para casos omissos, consulte diretamente o RH.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

// Simple Markdown parser to safely render bold, italic and list elements natively
function renderMarkdown(text: string) {
  if (!text) return "";
  
  // Split by line to handle items
  const lines = text.split("\n");
  
  return lines.map((line, lineIndex) => {
    let content: React.ReactNode[] = [];
    let currentText = line;
    
    // Check if line is a bullet item
    const isBullet = currentText.trim().startsWith("- ") || currentText.trim().startsWith("* ");
    if (isBullet) {
      currentText = currentText.trim().substring(2);
    }
    
    // Process **bold** and *italic* structures
    let parts = currentText.split(/(\*\*.*?\*\*|\*.*?\*)/g);
    
    parts.forEach((part, partIndex) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        content.push(<strong key={partIndex} className="font-bold text-[#2D2D24] bg-[#5A5A40]/5 px-0.5 rounded">{part.slice(2, -2)}</strong>);
      } else if (part.startsWith("*") && part.endsWith("*")) {
        content.push(<em key={partIndex} className="italic">{part.slice(1, -1)}</em>);
      } else {
        content.push(part);
      }
    });

    if (isBullet) {
      return (
        <div key={lineIndex} className="flex items-start gap-2 ml-4 my-1">
          <span className="w-1.5 h-1.5 bg-[#5A5A40] rounded-full shrink-0 mt-1.5"></span>
          <span className="flex-1 text-[#2D2D24] leading-relaxed">{content}</span>
        </div>
      );
    }

    return (
      <p key={lineIndex} className={`${line.trim() === "" ? "h-3" : "my-1 text-[#2D2D24] leading-relaxed"}`}>
        {content}
      </p>
    );
  });
}
