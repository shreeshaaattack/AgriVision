import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  CheckCircle2, 
  AlertCircle, 
  HelpCircle,
  Sprout,
  Droplet,
  ShieldAlert,
  Layers,
  Leaf
} from 'lucide-react';
import { ChatMessage } from '../types';

const INITIAL_SUGGESTED_QUESTIONS = [
  'Which crop is suitable for my soil?',
  'How can I improve soil fertility organically?',
  'What should I consider before planting wheat or maize?',
  'How can I identify common crop diseases early?',
  'When is the most suitable time to irrigate?',
  'How can I manage common fall armyworm and aphids?',
];

export const AgriBotAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Hello! I am **AgriBot**, your AgriVision AI Farming Assistant. 

I can advise you on:
- Best crop selection for your specific soil pH and climate
- Organic composting, NPK balancing, and bio-fertilizers
- Irrigation scheduling and micro-drip efficiency
- Early detection and management of leaf blights, rusts, and insect pests
- Integrated Pest Management (IPM) without heavy chemical overuse

How can I assist your farm today? Tap one of the common questions below or type your inquiry!`,
      timestamp: 'Just now',
      source: 'AgriVision Intelligent Agronomy Engine',
    },
  ]);

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMessage: ChatMessage = {
      id: `usr_${Date.now()}`,
      role: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/agribot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          conversationHistory: messages.map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();

      const botMessage: ChatMessage = {
        id: `bot_${Date.now()}`,
        role: 'assistant',
        text: data.reply || "I'm sorry, I couldn't generate an answer at this moment.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: data.source,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error('AgriBot error:', err);
      const errorMessage: ChatMessage = {
        id: `bot_err_${Date.now()}`,
        role: 'assistant',
        text: `I couldn't connect to the AgriBot service just now. Please try again in a moment. If this keeps happening after deployment, check that the Vercel project has a valid GEMINI_API_KEY environment variable and review the Function Logs for /api/agribot.`, 
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: 'Local Fallback',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleResetChat = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: `Chat session reset. What farming topic would you like to explore? Feel free to ask about soil, seeds, diseases, or fertilizer timing.`,
        timestamp: 'Just now',
      },
    ]);
  };

  const toggleSpeech = (text: string) => {
    if (!window.speechSynthesis) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    // Strip markdown formatting for cleaner speech synthesis
    const plainText = text.replace(/[*#_`]/g, '');
    const utterance = new SpeechSynthesisUtterance(plainText);
    utterance.rate = 1.0;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header and Disclaimers */}
      <div className="bg-gradient-to-r from-[#082819] via-[#0e3b24] to-[#082819] rounded-2xl p-6 text-white border border-emerald-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-emerald-950 shadow-lg shadow-emerald-500/30">
            <Bot className="w-8 h-8 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-white">AgriBot AI Farming Assistant</h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500 text-emerald-950 uppercase">
                Gemini 3.8 Flash
              </span>
            </div>
            <p className="text-xs text-emerald-100/80 mt-0.5">
              24/7 Intelligent Agronomy & Crop Advisory System
            </p>
          </div>
        </div>

        <button
          onClick={handleResetChat}
          className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-emerald-200 border border-emerald-500/30 transition-all flex items-center gap-1.5 shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>New Conversation</span>
        </button>
      </div>

      {/* Advisory Legal Disclaimer */}
      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3 shadow-sm">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <span className="font-bold">Agricultural Advisory Notice:</span> AgriBot's guidance is intended for informational and educational support. Biological and climatic field conditions vary greatly; farmers should always verify major economic, fertilizer, and pesticide decisions with certified regional agricultural extension officers and local soil testing laboratories.
        </p>
      </div>

      {/* Chat Container */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-[650px]">
        
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg) => {
            const isBot = msg.role === 'assistant';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${isBot ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
              >
                {/* Avatar */}
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white ${
                    isBot ? 'bg-emerald-700 shadow-md shadow-emerald-700/20' : 'bg-gray-800'
                  }`}
                >
                  {isBot ? <Bot className="w-5 h-5" /> : <User className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div
                  className={`rounded-2xl p-4 text-sm leading-relaxed ${
                    isBot
                      ? 'bg-gray-50 border border-gray-200 text-gray-800'
                      : 'bg-emerald-600 text-white'
                  }`}
                >
                  {/* Text rendered with basic formatting */}
                  <div className="space-y-2 whitespace-pre-line font-sans">
                    {msg.text.split('\n\n').map((paragraph, idx) => (
                      <p key={idx}>
                        {paragraph.split('**').map((chunk, cIdx) => (
                          cIdx % 2 === 1 ? <strong key={cIdx} className="font-bold">{chunk}</strong> : chunk
                        ))}
                      </p>
                    ))}
                  </div>

                  {/* Metadata and Speech read-aloud button */}
                  <div
                    className={`mt-3 pt-2 border-t flex items-center justify-between text-[11px] ${
                      isBot ? 'border-gray-200 text-gray-400' : 'border-emerald-500/40 text-emerald-100'
                    }`}
                  >
                    <span>{msg.timestamp}</span>
                    {isBot && (
                      <div className="flex items-center gap-2">
                        {msg.source && <span className="text-[10px] text-emerald-700 font-mono">{msg.source}</span>}
                        <button
                          onClick={() => toggleSpeech(msg.text)}
                          title="Read response aloud"
                          className="hover:text-emerald-700 transition-colors p-1"
                        >
                          {isSpeaking ? <VolumeX className="w-3.5 h-3.5 text-emerald-600" /> : <Volume2 className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-center gap-3 mr-auto">
              <div className="w-9 h-9 rounded-xl bg-emerald-700 flex items-center justify-center text-white shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 flex items-center gap-2 text-xs text-gray-500">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]" />
                <span className="text-emerald-800 font-medium ml-1">AgriBot is analyzing agronomic data...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Questions Carousel */}
        <div className="px-4 py-2.5 bg-gray-50/90 border-t border-gray-100 overflow-x-auto">
          <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-emerald-600" />
            <span>Recommended Farmer Questions:</span>
          </p>
          <div className="flex items-center gap-2 pb-1">
            {INITIAL_SUGGESTED_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                disabled={isTyping}
                className="px-3 py-1.5 rounded-full bg-white hover:bg-emerald-50 border border-gray-200 hover:border-emerald-400 text-xs text-gray-700 hover:text-emerald-800 whitespace-nowrap transition-all shadow-2xs font-medium"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="p-3 sm:p-4 bg-white border-t border-gray-200">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask anything about crops, soil pH, irrigation, blights, or fertilizers..."
              disabled={isTyping}
              className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-gray-900 placeholder-gray-400"
            />
            <button
              type="submit"
              disabled={isTyping || !inputText.trim()}
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Ask AgriBot</span>
            </button>
          </div>
        </form>

      </div>

    </div>
  );
};
