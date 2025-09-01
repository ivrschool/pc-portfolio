import { Card } from "@/components/ui/card";
import { ChatMessage as ChatMessageType } from "@shared/schema";
import { Bot, User } from "lucide-react";

interface ChatMessageProps {
  message: ChatMessageType;
}

const ChatMessage = ({ message }: ChatMessageProps) => {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-3 ${isUser ? "justify-end" : ""}`}>
      {!isUser && (
        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
          <Bot className="h-4 w-4 text-white" />
        </div>
      )}
      
      <Card 
        className={`max-w-md ${
          isUser 
            ? "bg-primary text-primary-foreground" 
            : "bg-card border border-border"
        }`}
      >
        <div className="p-3">
          <p className={`text-sm ${isUser ? "text-primary-foreground" : "text-foreground"}`}>
            {message.content}
          </p>
          <p className={`text-xs mt-2 ${
            isUser ? "text-primary-foreground/70" : "text-muted-foreground"
          }`}>
            {message.timestamp.toLocaleTimeString()}
          </p>
        </div>
      </Card>
      
      {isUser && (
        <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
          <User className="h-4 w-4 text-muted-foreground" />
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
