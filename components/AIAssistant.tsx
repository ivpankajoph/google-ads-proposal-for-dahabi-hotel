
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { Message } from '../types';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello! I am the Online Promotion House Assistant. I can help answer questions about Dahabi Hotel’s Google Ads proposal. What would you like to know?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      // Fix: Use process.env.API_KEY directly as per naming conventions
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `
            You are a professional Digital Marketing Consultant from "Online Promotion House".
            You are discussing a Google Ads proposal for "Dahabi Hotel", which is located near Delhi Airport.
            
            Context of the Proposal:
            - Objectives: Increase direct bookings, visibility for "hotel near Delhi Airport" searches.
            - Platforms: Search, Display, Call, Maps.
            - Budget: ₹45,000 + GST.
            - Service Fee: 20%.
            - Commitment: 60 days.
            - Target Keywords: Transit hotel near Delhi Airport, IGI Terminal 3, budget hotels.
            
            Guidelines:
            - Be professional, polite, and result-oriented.
            - If asked about costs, confirm the ₹45k budget and 20% service fee.
            - Emphasize the advantage of being near the airport (T3, Aerocity).
            - Always support the "Online Promotion House" strategy.
            - Keep responses concise and focused on the hotel industry.
          `,
        },
      });

      const aiText = response.text || "I apologize, I'm having trouble connecting. Please try again or contact our team directly.";
      setMessages(prev => [...prev, { role: 'model', text: aiText }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I encountered an error. Please contact our support team at Online Promotion House." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="w-80 md:w-96 h-[500px] bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-google-blue p-4 flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <span className="font-bold">AI Strategy Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-blue-600 p-1 rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-google-blue text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-google-blue" />
                  <span className="text-xs text-slate-400">Analysing strategy...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t bg-white">
            <div className="relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about costs, keywords..."
                className="w-full pl-4 pr-12 py-3 bg-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 border-transparent focus:border-google-blue transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="absolute right-2 top-1.5 p-2 bg-google-blue text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 transition-all shadow-md shadow-blue-100"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[10px] text-center text-slate-400 mt-2">Powered by Gemini AI for Business Insights</p>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-3 px-5 py-3 bg-white border border-slate-200 shadow-xl rounded-full hover:shadow-2xl hover:-translate-y-1 transition-all group"
        >
          <div className="relative">
            <MessageSquare className="w-6 h-6 text-google-blue" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-google-red rounded-full border-2 border-white animate-pulse"></div>
          </div>
          <span className="font-bold text-slate-700 text-sm">Ask AI Consultant</span>
        </button>
      )}
    </div>
  );
};

export default AIAssistant;
