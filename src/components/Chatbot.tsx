import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, BrainCircuit, Loader2, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Markdown from 'react-markdown';

interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

const INITIAL_MESSAGES = {
  en: "Hello! I'm Ahmed's AI assistant. How can I help you explore his portfolio?",
  ar: "مرحباً! أنا المساعد الذكي لأحمد. كيف يمكنني مساعدتك في استكشاف سيرته الذاتية؟"
};

const SUGGESTIONS = {
  en: [
    "What is Ahmed's background?",
    "Tell me about his Mercedes-Benz experience",
    "What are his robotics achievements?"
  ],
  ar: [
    "ما هي خلفية أحمد الأكاديمية؟",
    "أخبرني عن خبرته في مرسيدس بنز",
    "ما هي إنجازاته في مجال الروبوتات؟"
  ]
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const [messages, setMessages] = useState<ChatMessage[]>([{
    role: 'model',
    parts: [{ text: INITIAL_MESSAGES.en }]
  }]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isComplexMode, setIsComplexMode] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'ar' : 'en';
    setLanguage(newLang);
    // Reset conversation on language change
    setMessages([{
      role: 'model',
      parts: [{ text: INITIAL_MESSAGES[newLang] }]
    }]);
    setInput('');
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
    // We don't auto-submit, let user decide, or we could auto-submit. Let's auto-submit for better UX.
    submitMessage(suggestion);
  };

  const submitMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', parts: [{ text: text.trim() }] };
    
    const history = messages.map(msg => ({
      role: msg.role === 'model' ? 'model' : 'user',
      parts: [{ text: msg.parts[0].text }]
    }));

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: userMessage.parts[0].text + (language === 'ar' ? ' (Please reply in Arabic)' : ' (Please reply in English)'),
          history: history.length > 1 ? history.slice(1) : [],
          isComplex: isComplexMode
        })
      });

      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantMessage = '';

      setMessages(prev => [...prev, { role: 'model', parts: [{ text: '' }] }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value);
        const lines = chunk.split('\n\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') break;
            
            try {
              const parsed = JSON.parse(data);
              if (parsed.text) {
                assistantMessage += parsed.text;
                setMessages(prev => {
                  const newMsgs = [...prev];
                  newMsgs[newMsgs.length - 1].parts[0].text = assistantMessage;
                  return newMsgs;
                });
              }
            } catch (e) {
              console.error("Error parsing stream chunk", e);
            }
          }
        }
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: language === 'en' ? 'Sorry, I encountered an error. Please try again.' : 'عذراً، حدث خطأ. يرجى المحاولة مرة أخرى.' }] }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitMessage(input);
  };

  const isRtl = language === 'ar';

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-900/20 hover:bg-emerald-500 transition-colors ${isOpen ? 'hidden' : 'flex'}`}
        aria-label="Open chat"
      >
        <MessageSquare className="w-6 h-6" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            dir={isRtl ? 'rtl' : 'ltr'}
            className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] h-[600px] max-h-[calc(100vh-6rem)] bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-900/50 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-200">{isRtl ? 'المساعد الذكي' : 'AI Assistant'}</h3>
                  <p className="text-xs text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {isRtl ? 'متصل' : 'Online'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={toggleLanguage}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-1 text-xs font-medium"
                  title={isRtl ? 'Switch to English' : 'التبديل للعربية'}
                >
                  <Globe className="w-4 h-4" />
                  {isRtl ? 'EN' : 'عربي'}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Mode Toggle */}
            <div className="px-4 py-2 border-b border-slate-800/50 bg-slate-900/20 flex justify-between items-center">
              <span className="text-xs font-mono text-slate-400">{isRtl ? 'وضع التفكير العميق' : 'Reasoning Mode'}</span>
              <button
                onClick={() => setIsComplexMode(!isComplexMode)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${isComplexMode ? 'bg-emerald-500' : 'bg-slate-700'}`}
              >
                <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${isComplexMode ? (isRtl ? 'translate-x-[-1.25rem]' : 'translate-x-5') : (isRtl ? 'translate-x-[-0.25rem]' : 'translate-x-1')}`} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'model' && (
                    <div className="w-8 h-8 rounded-full bg-emerald-900/30 border border-emerald-500/20 flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 text-emerald-400" />
                    </div>
                  )}
                  
                  <div
                    className={`max-w-[80%] rounded-2xl p-3 text-sm ${
                      msg.role === 'user'
                        ? 'bg-emerald-600 text-white rounded-tr-sm'
                        : 'bg-slate-800 text-slate-200 rounded-tl-sm border border-slate-700'
                    }`}
                  >
                    {msg.role === 'model' && isComplexMode && idx === messages.length - 1 && isLoading && (
                       <div className="flex items-center gap-2 mb-2 text-xs text-emerald-400 font-mono">
                         <BrainCircuit className="w-3 h-3 animate-pulse" />
                         {isRtl ? 'يفكر بعمق...' : 'Thinking deeply...'}
                       </div>
                    )}
                    <div className={`markdown-body text-sm prose prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-slate-900 prose-pre:border prose-pre:border-slate-700 ${isRtl ? 'text-right font-sans' : 'text-left'}`}>
                      <Markdown>{msg.parts[0].text}</Markdown>
                    </div>
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                      <User className="w-4 h-4 text-slate-400" />
                    </div>
                  )}
                </div>
              ))}
              
              {messages.length === 1 && !isLoading && (
                <div className="pt-4 flex flex-col gap-2">
                  <p className="text-xs text-slate-500 font-medium px-2">{isRtl ? 'مقترحات:' : 'Suggestions:'}</p>
                  {SUGGESTIONS[language].map((suggestion, i) => (
                    <button
                      key={i}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className={`text-left text-sm p-3 rounded-xl border border-slate-700 bg-slate-800/50 hover:bg-slate-700 hover:border-slate-600 text-slate-300 transition-colors ${isRtl ? 'text-right' : ''}`}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

              {isLoading && messages[messages.length - 1].role === 'user' && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-full bg-emerald-900/30 border border-emerald-500/20 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="bg-slate-800 rounded-2xl rounded-tl-sm border border-slate-700 p-4 flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
                    <span className="text-xs text-slate-400">
                      {isComplexMode 
                        ? (isRtl ? 'يحلل بعمق...' : 'Analyzing deeply...') 
                        : (isRtl ? 'يكتب...' : 'Typing...')}
                    </span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-slate-900 border-t border-slate-800">
              <form onSubmit={handleSubmit} className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isRtl ? 'اسأل أي شيء عن السيرة الذاتية...' : 'Ask anything about the portfolio...'}
                  className={`w-full bg-slate-950 border border-slate-700 rounded-xl py-3 ${isRtl ? 'pr-4 pl-12' : 'pl-4 pr-12'} text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors`}
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className={`absolute ${isRtl ? 'left-2' : 'right-2'} p-2 rounded-lg text-emerald-500 hover:bg-emerald-500/10 disabled:opacity-50 disabled:hover:bg-transparent transition-colors`}
                >
                  <Send className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
