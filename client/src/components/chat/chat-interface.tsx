import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import ChatMessage from "@/components/chat/chat-message";
import { useChat } from "../../hooks/use-chat";
import { Send, Bot, Shield, Brain } from "lucide-react";

const ChatInterface = () => {
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { messages, sendMessage, isLoading } = useChat();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (message.trim() && !isLoading) {
      await sendMessage(message.trim());
      setMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Card className="shadow-lg overflow-hidden">
      {/* Chat Header */}
      <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-semibold">Pankaj AI Assistant</h3>
            <p className="text-xs opacity-90">Ready to answer questions about Pankaj's background</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          <span className="text-xs">Online</span>
        </div>
      </div>
      
      {/* Chat Messages Area */}
      <div className="h-96 overflow-y-auto p-6 space-y-4 bg-muted/20" data-testid="chat-messages-container">
        {messages.length === 0 && (
          <ChatMessage
            message={{
              id: "welcome",
              content: "Hello! I'm Pankaj's AI assistant. I can answer questions about his experience, technical skills, leadership capabilities, or any specific role you're considering him for. What would you like to know?",
              role: "assistant",
              timestamp: new Date()
            }}
          />
        )}
        
        {messages.map((msg: any) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div className="bg-card p-3 rounded-lg border border-border">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      {/* Chat Input */}
      <div className="border-t border-border p-4">
        <div className="flex gap-3">
          <Input 
            type="text" 
            placeholder="Ask about Pankaj's experience, skills, or specific role requirements..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
            disabled={isLoading}
            data-testid="input-chat-message"
          />
          <Button 
            onClick={handleSendMessage}
            disabled={!message.trim() || isLoading}
            data-testid="button-send-message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Shield className="h-3 w-3" />
              MCP Protocol Compatible
            </span>
            <span className="flex items-center gap-1">
              <Brain className="h-3 w-3" />
              Agentic RAG Powered
            </span>
          </div>
          <span>Press Enter to send</span>
        </div>
      </div>
    </Card>
  );
};

export default ChatInterface;
