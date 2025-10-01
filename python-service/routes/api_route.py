from fastapi import APIRouter, HTTPException, Query
from chat.models import ChatRequest, ChatResponse
from chat.service import ChatBot
import logging
import os
from dotenv import load_dotenv


load_dotenv() 
router = APIRouter()

faq_path = os.getenv("FAQ_PATH", "./data/faq.json")

bot = ChatBot(faq_path)

@router.get("/")
def read_root():
    return {"message": "Hello, FastAPI!"}

@router.post("/chat", response_model=ChatResponse)
def chat_endpoint(request: ChatRequest):
    try:
        answer, sources = bot.get_answer(request.message)
        logging.info(f"[CHAT] Question: {request.message}  | Réponse: {answer}")
        return ChatResponse(answer=answer, sources=sources)
    except Exception as e:
          raise HTTPException(status_code=500, detail=str(e))