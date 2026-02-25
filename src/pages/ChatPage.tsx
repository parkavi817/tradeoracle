import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Database, TrendingUp, BarChart3 } from 'lucide-react';
import GlassCard from '../components/GlassCard';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  confidence?: number;
  sources?: string[];
  isTyping?: boolean;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content: 'Hello! I\'m your AI financial analyst. I can help you analyze market trends, portfolio risks, and provide insights based on real-time data. What would you like to know?',
      confidence: 98,
      sources: ['Market Data API', 'Historical Database'],
    },
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const simulateTyping = (text: string, messageId: number) => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        setMessages(prev =>
          prev.map(msg =>
            msg.id === messageId
              ? { ...msg, content: text.substring(0, index + 1) }
              : msg
          )
        );
        index++;
      } else {
        clearInterval(interval);
        setMessages(prev =>
          prev.map(msg =>
            msg.id === messageId ? { ...msg, isTyping: false } : msg
          )
        );
        setIsProcessing(false);
      }
    }, 20);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content: input,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsProcessing(true);

    setTimeout(() => {
      const responses = [
        {
          content: 'Based on current market analysis, I\'ve identified several key trends. The technology sector shows strong momentum with a 2.3% increase today. However, volatility indicators suggest caution in the next 48 hours.',
          confidence: 87,
          sources: ['Real-time Market Feed', 'Volatility Index', 'Sector Analysis Engine'],
        },
        {
          content: 'Your portfolio\'s risk profile indicates moderate exposure. I recommend diversifying into defensive stocks to hedge against potential market corrections. The current allocation shows 65% in growth stocks.',
          confidence: 92,
          sources: ['Portfolio Database', 'Risk Assessment Model', 'Historical Performance Data'],
        },
        {
          content: 'The anomaly detection system has flagged unusual trading patterns in three securities. This could indicate market-moving news or institutional activity. Would you like me to provide a detailed breakdown?',
          confidence: 79,
          sources: ['Anomaly Detection System', 'Trading Volume Analysis', 'News Sentiment API'],
        },
      ];

      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: 'assistant',
        content: '',
        confidence: randomResponse.confidence,
        sources: randomResponse.sources,
        isTyping: true,
      };

      setMessages(prev => [...prev, assistantMessage]);
      simulateTyping(randomResponse.content, assistantMessage.id);
    }, 800);
  };

  return (
    <div className="h-[calc(100vh-10rem)] flex flex-col">
      <h1 className="text-3xl font-bold text-white mb-6">AI Analyst</h1>

      <GlassCard className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto space-y-4 p-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.role === 'assistant' && (
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
              )}
              <div className={`max-w-[70%] space-y-2 ${message.role === 'user' ? 'order-first' : ''}`}>
                <div
                  className={`p-4 rounded-2xl ${
                    message.role === 'user'
                      ? 'bg-gradient-to-br from-cyan-500 to-blue-500 text-white'
                      : 'bg-white/5 border border-white/10 text-gray-100'
                  }`}
                >
                  <p className="text-sm leading-relaxed">
                    {message.content}
                    {message.isTyping && <span className="inline-block w-1 h-4 ml-1 bg-cyan-400 animate-pulse" />}
                  </p>
                </div>
                {message.role === 'assistant' && message.confidence && (
                  <div className="flex items-center gap-4 px-2 text-xs">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-green-400"></div>
                      <span className="text-gray-400">Confidence: {message.confidence}%</span>
                    </div>
                  </div>
                )}
                {message.role === 'assistant' && message.sources && (
                  <div className="px-2">
                    <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                      <Database className="w-3 h-3" />
                      <span>Data Sources:</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {message.sources.map((source, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-2 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400"
                        >
                          {source}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              {message.role === 'user' && (
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSubmit} className="border-t border-white/10 p-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about market trends, portfolio analysis, or risk assessment..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
              disabled={isProcessing}
            />
            <button
              type="submit"
              disabled={isProcessing || !input.trim()}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl text-white font-medium hover:shadow-lg hover:shadow-cyan-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>
      </GlassCard>
    </div>
  );
}
