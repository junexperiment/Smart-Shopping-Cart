import { Send, Mic, ArrowLeft, Bot, User, MapPin, Clock, Info } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { useState } from "react";

interface ChatbotScreenProps {
  onNavigate: (screen: string) => void;
}

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: string;
  type?: 'text' | 'location' | 'product' | 'suggestion';
}

export function ChatbotScreen({ onNavigate }: ChatbotScreenProps) {
  const [message, setMessage] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hi! I'm your smart shopping assistant. I can help you find products, check prices, get directions, or answer questions about your shopping list. How can I assist you today?",
      sender: 'bot',
      timestamp: '10:30 AM',
      type: 'text'
    },
    {
      id: '2',
      content: "Where can I find organic bananas?",
      sender: 'user',
      timestamp: '10:31 AM',
      type: 'text'
    },
    {
      id: '3',
      content: "Organic bananas are located in the Produce section, Aisle 1. They're currently $2.99/lb and on sale today! Would you like me to guide you there?",
      sender: 'bot',
      timestamp: '10:31 AM',
      type: 'product'
    },
    {
      id: '4',
      content: "Yes, please guide me there",
      sender: 'user',
      timestamp: '10:32 AM',
      type: 'text'
    },
    {
      id: '5',
      content: "Perfect! I've activated navigation to guide you to the organic bananas in Aisle 1. Your cart will follow the green path. It should take about 2 minutes.",
      sender: 'bot',
      timestamp: '10:32 AM',
      type: 'location'
    }
  ]);

  const quickSuggestions = [
    { text: "Where is the dairy section?", icon: MapPin },
    { text: "What's on sale today?", icon: Info },
    { text: "Check my shopping list", icon: Clock },
    { text: "Find gluten-free products", icon: Info },
  ];

  const sendMessage = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        content: message.trim(),
        sender: 'user',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'text'
      };
      
      setMessages([...messages, newMessage]);
      setMessage("");
      
      // Simulate bot response
      setTimeout(() => {
        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          content: "I understand you're looking for help with that. Let me check our store database and get back to you with the best information!",
          sender: 'bot',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          type: 'text'
        };
        setMessages(prev => [...prev, botResponse]);
      }, 1000);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setMessage(suggestion);
  };

  const toggleListening = () => {
    setIsListening(!isListening);
    // Simulate voice input
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
      }, 3000);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-smart-blue-light to-smart-green-light">
      {/* Header */}
      <div className="bg-white/70 backdrop-blur-lg border-b border-black/10 p-6 pt-12 flex-shrink-0">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => onNavigate('back')}
            className="p-2 hover:bg-white/50"
          >
            <ArrowLeft size={20} />
          </Button>
          <div className="flex items-center gap-3 flex-1">
            <div className="w-10 h-10 bg-smart-blue rounded-full flex items-center justify-center">
              <Bot className="text-white" size={20} />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">AI Assistant</h1>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-smart-green rounded-full animate-pulse"></div>
                <span className="text-sm text-muted-foreground">Online</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-32">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex items-start gap-3 max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.sender === 'user' ? 'bg-smart-green' : 'bg-smart-blue'
              }`}>
                {msg.sender === 'user' ? 
                  <User className="text-white" size={16} /> : 
                  <Bot className="text-white" size={16} />
                }
              </div>
              <Card className={`${
                msg.sender === 'user' 
                  ? 'bg-smart-green text-white' 
                  : 'bg-white/70 backdrop-blur-sm'
              } border-0 shadow-lg`}>
                <div className="p-3">
                  <p className="text-sm">{msg.content}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className={`text-xs ${
                      msg.sender === 'user' ? 'text-white/70' : 'text-muted-foreground'
                    }`}>
                      {msg.timestamp}
                    </span>
                    {msg.type === 'location' && (
                      <Badge variant="secondary" className="text-xs ml-2">
                        <MapPin size={10} className="mr-1" />
                        Navigation
                      </Badge>
                    )}
                    {msg.type === 'product' && (
                      <Badge variant="secondary" className="text-xs ml-2">
                        <Info size={10} className="mr-1" />
                        Product Info
                      </Badge>
                    )}
                  </div>
                </div>
              </Card>
            </div>
          </div>
        ))}
        
        {/* Typing indicator */}
        {isListening && (
          <div className="flex justify-start">
            <div className="flex items-start gap-3 max-w-[80%]">
              <div className="w-8 h-8 bg-smart-blue rounded-full flex items-center justify-center">
                <Mic className="text-white animate-pulse" size={16} />
              </div>
              <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
                <div className="p-3">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-smart-blue rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-smart-blue rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-smart-blue rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <span className="ml-2 text-sm text-muted-foreground">Listening...</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>

      {/* Quick Suggestions */}
      <div className="absolute bottom-24 left-0 right-0 p-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {quickSuggestions.map((suggestion, index) => {
            const Icon = suggestion.icon;
            return (
              <Button
                key={index}
                variant="outline"
                onClick={() => handleSuggestionClick(suggestion.text)}
                className="flex-shrink-0 bg-white/70 backdrop-blur-sm border-smart-blue/30 hover:bg-smart-blue-light text-sm"
              >
                <Icon size={14} className="mr-1" />
                {suggestion.text}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Input Area */}
      <div className="fixed bottom-20 left-0 right-0 bg-white/70 backdrop-blur-lg border-t border-black/10 p-4">
        <div className="flex items-center gap-3 max-w-md mx-auto">
          <Button
            onClick={toggleListening}
            variant="outline"
            size="sm"
            className={`p-3 ${
              isListening 
                ? 'bg-smart-blue text-white border-smart-blue' 
                : 'bg-white/50 border-smart-blue/30 hover:bg-smart-blue-light'
            }`}
          >
            <Mic size={16} className={isListening ? 'animate-pulse' : ''} />
          </Button>
          
          <Input
            placeholder="Ask me anything..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            className="flex-1 bg-white/50 border-smart-green/30 focus:border-smart-green"
          />
          
          <Button
            onClick={sendMessage}
            className="bg-smart-green hover:bg-smart-green/90 text-white p-3"
            disabled={!message.trim()}
          >
            <Send size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}