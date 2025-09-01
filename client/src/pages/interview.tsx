import ChatInterface from "@/components/chat/chat-interface";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Book, Shield, Brain } from "lucide-react";

const Interview = () => {
  return (
    <div className="pt-20 pb-16 bg-background">
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h1 className="text-4xl font-bold text-foreground mb-4">Interview Me</h1>
            <p className="text-xl text-muted-foreground">Ask questions about my experience, skills, or any role you're considering me for</p>
            <div className="flex items-center justify-center gap-4 mt-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Brain className="h-4 w-4" />
                Powered by Agentic RAG
              </div>
              <div className="flex items-center gap-1">
                <Shield className="h-4 w-4" />
                MCP Protocol Compatible
              </div>
            </div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <ChatInterface />
            
            {/* MCP Integration Info */}
            <Card className="mt-8 bg-blue-50 border-blue-200 dark:bg-blue-950/20 dark:border-blue-800">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
                  MCP Protocol Integration
                </h3>
                <p className="text-blue-800 dark:text-blue-200 text-sm mb-4">
                  This chat interface can be exposed via MCP (Model Context Protocol) for integration with your own systems and datasets.
                </p>
                <div className="flex gap-4">
                  <Button 
                    className="bg-blue-600 text-white hover:bg-blue-700"
                    data-testid="button-export-mcp"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export MCP Config
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                    data-testid="button-integration-guide"
                  >
                    <Book className="h-4 w-4 mr-2" />
                    Integration Guide
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Interview;
