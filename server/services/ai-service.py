import os
import json
from typing import List, Dict, Any
from openai import OpenAI
from langchain.embeddings import OpenAIEmbeddings
from langchain.vectorstores import Chroma
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.schema import Document
import chromadb

class AIService:
    def __init__(self):
        # the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
        self.client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
        self.embeddings = OpenAIEmbeddings(openai_api_key=os.getenv("OPENAI_API_KEY"))
        self.chroma_client = chromadb.Client()
        self.collection = self.chroma_client.get_or_create_collection("pankaj_knowledge")
        self.initialize_knowledge_base()
    
    def initialize_knowledge_base(self):
        """Initialize the vector database with Pankaj's information"""
        try:
            # Load resume data
            with open("server/knowledge/resume-data.json", "r") as f:
                resume_data = json.load(f)
            
            # Split and embed the content
            text_splitter = RecursiveCharacterTextSplitter(
                chunk_size=500,
                chunk_overlap=50
            )
            
            documents = []
            for section, content in resume_data.items():
                if isinstance(content, str):
                    docs = text_splitter.create_documents([content], [{"section": section}])
                    documents.extend(docs)
                elif isinstance(content, list):
                    for item in content:
                        if isinstance(item, str):
                            docs = text_splitter.create_documents([item], [{"section": section}])
                            documents.extend(docs)
            
            # Add to vector store
            texts = [doc.page_content for doc in documents]
            metadatas = [doc.metadata for doc in documents]
            
            embeddings = self.embeddings.embed_documents(texts)
            
            self.collection.add(
                embeddings=embeddings,
                documents=texts,
                metadatas=metadatas,
                ids=[f"doc_{i}" for i in range(len(texts))]
            )
            
        except Exception as e:
            print(f"Error initializing knowledge base: {e}")
    
    def search_knowledge(self, query: str, k: int = 5) -> List[Dict[str, Any]]:
        """Search the knowledge base for relevant information"""
        try:
            query_embedding = self.embeddings.embed_query(query)
            results = self.collection.query(
                query_embeddings=[query_embedding],
                n_results=k
            )
            
            if results and "documents" in results and results["documents"]:
                return [
                    {
                        "content": doc,
                        "metadata": meta,
                        "distance": dist
                    }
                    for doc, meta, dist in zip(
                        results["documents"][0],
                        results["metadatas"][0],
                        results["distances"][0]
                    )
                ]
            return []
        except Exception as e:
            print(f"Error searching knowledge: {e}")
            return []
    
    async def generate_response(self, query: str, context: List[Dict[str, Any]]) -> str:
        """Generate response using OpenAI with context"""
        try:
            # Load system prompt
            with open("server/prompts/system-prompt.txt", "r") as f:
                system_prompt = f.read()
            
            # Prepare context
            context_text = "\n".join([item["content"] for item in context])
            
            messages = [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Context:\n{context_text}\n\nQuestion: {query}"}
            ]
            
            response = self.client.chat.completions.create(
                model="gpt-5",  # the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
                messages=messages,
                max_tokens=500,
                temperature=0.7
            )
            
            return response.choices[0].message.content
            
        except Exception as e:
            print(f"Error generating response: {e}")
            return "I apologize, but I'm having trouble processing your question right now. Please try again later."
