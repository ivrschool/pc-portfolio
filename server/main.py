from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import os
from .services.chat_service import ChatService
from .services.github_service import GitHubService
from .services.ai_service import AIService
from .services.mcp_server import MCPServer

app = FastAPI(title="Pankaj Kumar Portfolio API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
ai_service = AIService()
chat_service = ChatService(ai_service)
github_service = GitHubService()
mcp_server = MCPServer(chat_service)

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "pankaj-portfolio-api"}

@app.post("/chat/message")
async def chat_message(message: dict):
    try:
        content = message.get("content")
        if not content:
            raise HTTPException(status_code=400, detail="Message content is required")
        
        response = await chat_service.process_message(content)
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Chat processing failed: {str(e)}")

@app.get("/github/stats/{username}")
async def get_github_stats(username: str):
    try:
        stats = await github_service.get_user_stats(username)
        return stats
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"GitHub API error: {str(e)}")

@app.get("/mcp/config")
async def get_mcp_config():
    try:
        config = mcp_server.get_config()
        return config
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"MCP config error: {str(e)}")

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
