import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { MessageSquare, Sparkles, Send, Bot, User, Trash2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const SUGGESTIONS = [
  "Does Arsenal or Man City have the stronger defense?",
  "Analyze Liverpool's attacking threat with Salah & Diaz",
  "How should Chelsea line up to counter a high press?",
  "Who is the most efficient FPL midfielder in your squad data?"
];

export default function ChatTab() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Greetings, tactile student of the beautiful game! I am Gaffer AI, your virtual manager, scout, and tactical advisor. Ask me anything about Premier League standings, player properties, line-up structures, or general match analyst perspectives!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const chatPayload = [...messages, userMsg].map(m => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ messages: chatPayload })
      });

      if (!res.ok) {
        throw new Error("Chat systems are momentarily busy. Please try again.");
      }

      const data = await res.json();
      if (data.success && data.response) {
        const modelMsg: ChatMessage = {
          id: `msg-model-${Date.now()}`,
          role: 'model',
          text: data.response,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, modelMsg]);
      } else {
        throw new Error(data.error || "Unsuccessful response from the Gaffer AI server");
      }

    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: `msg-error-${Date.now()}`,
        role: 'model',
        text: `⚠️ Deep analyst core has hit an issue: ${err?.message || "Connection refused"}. Please check your internet connectivity or key parameters.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: "Tactics sheet wiped clean. Ask me another question to kick off the scouting report!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      
      {/* Suggestions pane */}
      <div className="lg:col-span-1 space-y-4">
        <div className="bg-[#0d0d0d] border border-white/5 p-5 rounded-2xl shadow-2xl">
          <h3 className="text-xs font-mono tracking-widest text-blue-400 uppercase font-medium mb-3 flex items-center space-x-1">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span>Tactical Prompts</span>
          </h3>
          <p className="text-xs text-gray-400 mb-4 font-sans leading-relaxed">
            Click any prompt suggestion below to send it to Gaffer AI and kick off a tactical briefing:
          </p>
          <div className="space-y-2.5">
            {SUGGESTIONS.map((s, idx) => (
              <button
                key={`sugg-${idx}`}
                onClick={() => handleSendMessage(s)}
                className="w-full text-left bg-white/5 hover:bg-white/10 p-3 rounded-xl border border-white/5 text-xs text-gray-300 hover:text-blue-400 transition cursor-pointer flex items-start space-x-2"
              >
                <ArrowRight className="w-3.5 h-3.5 text-blue-400 mt-0.5 flex-shrink-0" />
                <span>{s}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleClear}
          className="w-full bg-white/5 border border-white/10 py-2.5 rounded-xl text-xs text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/20 transition flex items-center justify-center space-x-2 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Reset Session History</span>
        </button>
      </div>

      {/* Main chat terminal */}
      <div className="lg:col-span-3 bg-[#0d0d0d] border border-white/5 rounded-3xl overflow-hidden flex flex-col h-[520px] shadow-3xl relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-550/5 rounded-full blur-2xl" />
        
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/5 bg-white/5 flex justify-between items-center z-10">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center relative">
              <span className="w-2 h-2 rounded-full bg-blue-400 absolute top-0.5 right-0.5" />
              <Bot className="w-4.5 h-4.5 text-blue-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-display">Gaffer AI</h3>
              <p className="text-[10px] text-gray-500 font-mono uppercase tracking-wide">Elite Tactical Consultant • Live Context</p>
            </div>
          </div>
        </div>

        {/* Conversation Box */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 font-sans text-sm scroll-smooth">
          {messages.map((m) => {
            const isModel = m.role === 'model';
            return (
              <div
                key={m.id}
                className={`flex ${isModel ? 'justify-start' : 'justify-end'} items-start space-x-2.5`}
              >
                {isModel && (
                  <div className="w-7 h-7 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5 text-blue-400" />
                  </div>
                )}
                <div className={`max-w-[85%] rounded-2xl p-4 shadow-sm border ${
                  isModel 
                    ? 'bg-[#050505] border-white/5 text-gray-300 rounded-tl-none' 
                    : 'bg-blue-600 border-blue-500/35 text-white font-medium rounded-tr-none shadow-md'
                }`}>
                  <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>
                  <span className={`text-[9px] mt-2 block text-right ${isModel ? 'text-gray-500' : 'text-blue-200'}`}>
                    {m.timestamp}
                  </span>
                </div>
                {!isModel && (
                  <div className="w-7 h-7 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5 text-blue-300" />
                  </div>
                )}
              </div>
            );
          })}
          
          {loading && (
            <div className="flex justify-start items-start space-x-2.5">
              <div className="w-7 h-7 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5 text-blue-400" />
              </div>
              <div className="bg-[#050505] border border-white/5 text-gray-400 rounded-2xl rounded-tl-none p-4 max-w-[80%] flex items-center space-x-2.5">
                <div className="flex space-x-1">
                  <div className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="text-xs font-mono">Gaffer AI is formulating team report...</span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input box */}
        <div className="p-4 border-t border-white/5 bg-[#0d0d0d] z-10">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(input);
            }}
            className="flex items-center space-x-3 bg-[#050505] border border-white/10 p-2 rounded-2xl focus-within:border-blue-500 transition-all"
          >
            <input
              type="text"
              placeholder="Type your tactical inquiry (e.g. Is Chelsea's front line ready?)..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent px-3 text-sm text-gray-200 outline-none placeholder-gray-550 min-w-0"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition flex-shrink-0 disabled:opacity-40 cursor-pointer shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
