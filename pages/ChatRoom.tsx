
import React, { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, Bot, User as UserIcon, HelpCircle } from 'lucide-react';
import { ChatMessage } from '../types';
import { getGeminiHelp } from '../services/geminiService';

const ChatRoom = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', sender: 'System', content: 'Welcome to the Nexus Arena Community!', timestamp: Date.now() },
    { id: '2', sender: 'VandalViper', content: 'Anyone selling Immortal accounts today?', timestamp: Date.now() - 50000 },
    { id: '3', sender: 'Bot', content: "Hello! I'm Nexus AI. Ask me anything about account values or safe trading!", timestamp: Date.now() - 20000, isAi: true },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'You',
      content: input,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');

    // Check if it's a bot command or mention
    if (currentInput.toLowerCase().includes('@ai') || currentInput.toLowerCase().startsWith('ai:')) {
      setIsTyping(true);
      const aiResponse = await getGeminiHelp(currentInput);
      setIsTyping(false);
      
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'Nexus AI',
        content: aiResponse || "I couldn't process that request.",
        timestamp: Date.now(),
        isAi: true,
      };
      setMessages(prev => [...prev, botMsg]);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] max-h-[800px] bg-[#0d1117] rounded-2xl border border-[#30363d] overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 bg-[#161b22] border-b border-[#30363d] flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-white text-lg leading-tight">Nexus Community</h2>
            <p className="text-xs text-green-500 flex items-center">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5 animate-pulse" />
              1,245 Gamers Online
            </p>
          </div>
        </div>
        <button 
          title="How to use AI"
          className="p-2 text-gray-400 hover:text-indigo-400 transition-colors"
          onClick={() => alert("Mention @ai or start with 'ai:' to talk to Nexus AI!")}
        >
          <HelpCircle className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-grow p-4 overflow-y-auto space-y-4 no-scrollbar bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-fixed"
      >
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'You' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex items-start max-w-[85%] sm:max-w-[70%] space-x-2 ${msg.sender === 'You' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${msg.isAi ? 'bg-indigo-600' : 'bg-gray-700'}`}>
                {msg.isAi ? <Sparkles className="w-4 h-4 text-white" /> : <UserIcon className="w-4 h-4 text-gray-300" />}
              </div>
              <div className={`group relative p-3 rounded-2xl shadow-sm ${
                msg.sender === 'You' 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : msg.isAi 
                    ? 'bg-indigo-900/40 border border-indigo-500/30 text-indigo-50 rounded-tl-none' 
                    : 'bg-[#161b22] border border-[#30363d] text-gray-200 rounded-tl-none'
              }`}>
                <div className={`text-[10px] font-bold mb-1 uppercase tracking-widest opacity-60 ${msg.sender === 'You' ? 'text-right' : 'text-left'}`}>
                  {msg.sender}
                </div>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                <div className={`text-[9px] mt-1 opacity-40 ${msg.sender === 'You' ? 'text-left' : 'text-right'}`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-indigo-900/20 border border-indigo-500/20 p-3 rounded-2xl rounded-tl-none flex items-center space-x-2">
              <div className="flex space-x-1">
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
              <span className="text-xs text-indigo-300 font-medium">AI is thinking...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-4 bg-[#161b22] border-t border-[#30363d]">
        <div className="relative flex items-center bg-[#0d1117] rounded-xl border border-[#30363d] focus-within:border-indigo-500/50 transition-colors">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message or '@ai' for help..."
            className="w-full bg-transparent px-4 py-3 text-sm focus:outline-none text-white placeholder-gray-500"
          />
          <button 
            type="submit"
            className="p-2 mr-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors shadow-lg shadow-indigo-500/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatRoom;
