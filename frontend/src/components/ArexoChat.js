import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { 
  MessageCircle, 
  Send, 
  X, 
  Minimize2, 
  Maximize2,
  Bot,
  User,
  Sparkles,
  TrendingUp,
  PieChart,
  Calculator
} from 'lucide-react';

const ArexoChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initial greeting when chat opens
      setMessages([
        {
          id: '1',
          text: "Hi! I'm Arexo, your AI financial assistant! 🤖✨ I can help you with budgeting tips, expense analysis, and financial planning. How can I assist you today?",
          sender: 'arexo',
          timestamp: new Date(),
          suggestions: ['Budget tips', 'Expense analysis', 'Savings advice', 'Financial goals']
        }
      ]);
    }
  }, [isOpen]);

  const generateArexoResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    // Simple keyword-based responses for demo
    if (message.includes('budget') || message.includes('budgeting')) {
      return {
        text: "Great question about budgeting! 📊 Here are some tips:\n\n• Follow the 50/30/20 rule: 50% needs, 30% wants, 20% savings\n• Track all expenses for better awareness\n• Set specific, achievable financial goals\n• Review and adjust your budget monthly\n\nWould you like me to help you create a personalized budget plan?",
        suggestions: ['Create budget plan', 'Track expenses', 'Savings goals', 'Monthly review']
      };
    }
    
    if (message.includes('save') || message.includes('saving')) {
      return {
        text: "Smart thinking about savings! 💰 Here are proven strategies:\n\n• Automate your savings transfers\n• Start with small amounts and increase gradually\n• Use the 'pay yourself first' principle\n• Consider high-yield savings accounts\n• Track your progress visually\n\nWhat's your current savings goal?",
        suggestions: ['Emergency fund', 'Retirement savings', 'Vacation fund', 'Investment advice']
      };
    }
    
    if (message.includes('expense') || message.includes('spending')) {
      return {
        text: "Let's analyze your spending patterns! 📈 I can help you:\n\n• Identify unnecessary expenses\n• Find areas to cut costs\n• Categorize spending for better insights\n• Set spending limits by category\n• Track spending trends over time\n\nWant me to review your recent transactions?",
        suggestions: ['Review expenses', 'Cut costs', 'Spending categories', 'Monthly trends']
      };
    }
    
    if (message.includes('investment') || message.includes('invest')) {
      return {
        text: "Investing wisely builds wealth! 📈 Key principles:\n\n• Start early to benefit from compound interest\n• Diversify your portfolio\n• Consider low-cost index funds\n• Don't try to time the market\n• Think long-term (5+ years)\n\nRemember: I provide educational info, not financial advice. Consult a professional for personalized guidance!",
        suggestions: ['Index funds', 'Risk tolerance', 'Portfolio tips', 'Long-term planning']
      };
    }
    
    if (message.includes('debt') || message.includes('loan')) {
      return {
        text: "Tackling debt strategically! 💪 Two popular methods:\n\n**Debt Snowball:** Pay minimums on all debts, extra on smallest balance\n**Debt Avalanche:** Pay minimums on all debts, extra on highest interest rate\n\n• Consider debt consolidation if beneficial\n• Avoid taking on new debt\n• Create a realistic payoff timeline\n\nWhich debt strategy interests you most?",
        suggestions: ['Debt snowball', 'Debt avalanche', 'Consolidation', 'Payment plan']
      };
    }
    
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return {
        text: "Hello there! 👋 I'm excited to help you with your financial journey. Whether you need budgeting advice, want to understand your spending patterns, or planning for the future, I'm here to assist!\n\nWhat financial topic would you like to explore?",
        suggestions: ['Budget planning', 'Expense tracking', 'Savings tips', 'Investment basics']
      };
    }
    
    if (message.includes('help') || message.includes('what can you do')) {
      return {
        text: "I'm your personal financial AI assistant! 🤖 Here's what I can help you with:\n\n💰 **Budgeting & Planning**\n📊 **Expense Analysis**\n💡 **Savings Strategies**\n📈 **Investment Education**\n🎯 **Goal Setting**\n💳 **Debt Management**\n\nJust ask me anything about personal finance!",
        suggestions: ['Create a budget', 'Analyze spending', 'Savings plan', 'Investment tips']
      };
    }
    
    // Default response
    return {
      text: "That's an interesting question! 🤔 While I'd love to help with that, I specialize in personal finance topics like budgeting, saving, investing, and expense management.\n\nCould you ask me something related to your financial goals? I'm here to help you succeed! 💪",
      suggestions: ['Budget help', 'Savings advice', 'Expense tips', 'Financial goals']
    };
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const response = generateArexoResponse(inputMessage);
      const arexoMessage = {
        id: (Date.now() + 1).toString(),
        text: response.text,
        sender: 'arexo',
        timestamp: new Date(),
        suggestions: response.suggestions
      };

      setMessages(prev => [...prev, arexoMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000); // Random delay 1-2 seconds
  };

  const handleSuggestionClick = (suggestion) => {
    setInputMessage(suggestion);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 animate-pulse"
        >
          <MessageCircle className="w-8 h-8 text-white" />
        </Button>
        {/* Tooltip */}
        <div className="absolute bottom-20 right-0 bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-800 px-3 py-2 rounded-lg text-sm whitespace-nowrap shadow-lg">
          Chat with Arexo AI
          <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-800 dark:border-t-slate-200"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Card className={`transition-all duration-300 shadow-2xl border-0 ${
        isMinimized ? 'w-80 h-16' : 'w-96 h-[500px]'
      }`}>
        <CardHeader className="p-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <CardTitle className="text-lg font-bold">Arexo</CardTitle>
                <p className="text-purple-100 text-xs">AI Financial Assistant</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-white hover:bg-white/20 w-8 h-8 p-0"
              >
                {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 w-8 h-8 p-0"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {!isMinimized && (
          <CardContent className="p-0 flex flex-col h-[436px]">
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className="space-y-2">
                    <div className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`flex items-start gap-2 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          message.sender === 'user' 
                            ? 'bg-blue-500' 
                            : 'bg-gradient-to-r from-purple-500 to-blue-500'
                        }`}>
                          {message.sender === 'user' ? (
                            <User className="w-4 h-4 text-white" />
                          ) : (
                            <Sparkles className="w-4 h-4 text-white" />
                          )}
                        </div>
                        <div className={`px-3 py-2 rounded-lg ${
                          message.sender === 'user'
                            ? 'bg-blue-500 text-white'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white'
                        }`}>
                          <p className="text-sm whitespace-pre-line">{message.text}</p>
                          <p className="text-xs opacity-70 mt-1">
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Suggestions */}
                    {message.sender === 'arexo' && message.suggestions && (
                      <div className="flex flex-wrap gap-2 ml-10">
                        {message.suggestions.map((suggestion, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="text-xs h-7 px-2 border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/30"
                          >
                            {suggestion}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Typing indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-start gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      <div className="bg-slate-100 dark:bg-slate-700 px-3 py-2 rounded-lg">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div ref={messagesEndRef} />
            </ScrollArea>

            {/* Input area */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-700">
              <div className="flex gap-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask Arexo about budgeting, savings, investments..."
                  className="flex-1 focus:border-purple-500 dark:focus:border-purple-400"
                  disabled={isTyping}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex items-center gap-2 mt-2 text-xs text-slate-500 dark:text-slate-400">
                <Calculator className="w-3 h-3" />
                <span>Powered by Arexo AI - Your Financial Assistant</span>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
};

export default ArexoChat;