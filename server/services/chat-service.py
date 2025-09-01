import sys
import json
import asyncio
from typing import Dict, Any
from langgraph.graph import StateGraph, END
from langgraph.graph.message import add_messages
from typing_extensions import TypedDict, Annotated
from .ai_service import AIService

class ChatState(TypedDict):
    messages: Annotated[list, add_messages]
    query: str
    context: list
    response: str

class ChatService:
    def __init__(self, ai_service: AIService):
        self.ai_service = ai_service
        self.graph = self.build_chat_graph()
    
    def build_chat_graph(self) -> StateGraph:
        """Build the LangGraph for Agentic RAG pipeline"""
        graph = StateGraph(ChatState)
        
        # Add nodes
        graph.add_node("understand_query", self.understand_query)
        graph.add_node("search_knowledge", self.search_knowledge)
        graph.add_node("generate_response", self.generate_response)
        graph.add_node("validate_response", self.validate_response)
        
        # Add edges
        graph.set_entry_point("understand_query")
        graph.add_edge("understand_query", "search_knowledge")
        graph.add_edge("search_knowledge", "generate_response")
        graph.add_edge("generate_response", "validate_response")
        graph.add_edge("validate_response", END)
        
        return graph.compile()
    
    async def understand_query(self, state: ChatState) -> ChatState:
        """Analyze and understand the user query"""
        query = state["query"]
        
        # Load interview prompt for query understanding
        try:
            with open("server/prompts/interview-prompt.txt", "r") as f:
                interview_prompt = f.read()
            
            # Enhance query understanding
            enhanced_query = f"{interview_prompt}\n\nUser Question: {query}"
            state["query"] = enhanced_query
            
        except Exception as e:
            print(f"Error loading interview prompt: {e}")
        
        return state
    
    async def search_knowledge(self, state: ChatState) -> ChatState:
        """Search the knowledge base for relevant information"""
        query = state["query"]
        context = self.ai_service.search_knowledge(query, k=5)
        state["context"] = context
        return state
    
    async def generate_response(self, state: ChatState) -> ChatState:
        """Generate response using AI service"""
        query = state["query"]
        context = state["context"]
        response = await self.ai_service.generate_response(query, context)
        state["response"] = response
        return state
    
    async def validate_response(self, state: ChatState) -> ChatState:
        """Validate and potentially refine the response"""
        # For now, just return the response as-is
        # In future, could add validation logic here
        return state
    
    async def process_message(self, message: str) -> str:
        """Process a chat message through the Agentic RAG pipeline"""
        try:
            initial_state = {
                "messages": [],
                "query": message,
                "context": [],
                "response": ""
            }
            
            final_state = await self.graph.ainvoke(initial_state)
            return final_state["response"]
            
        except Exception as e:
            print(f"Error processing message: {e}")
            return "I apologize, but I'm having trouble processing your question right now. Please try again later."

# Command line interface for standalone execution
async def main():
    if len(sys.argv) > 1:
        query = sys.argv[1]
        ai_service = AIService()
        chat_service = ChatService(ai_service)
        response = await chat_service.process_message(query)
        print(json.dumps({"response": response}))
    else:
        print(json.dumps({"error": "No query provided"}))

if __name__ == "__main__":
    asyncio.run(main())
