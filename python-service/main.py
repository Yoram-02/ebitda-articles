import uvicorn
from fastapi import FastAPI
# from middleware.logging_middleware import log_requests
from middleware.cors_middleware import setup_middlewares
import logging
from routes import api_route


logging.basicConfig(level=logging.INFO,
                    format='%(asctime)s - %(levelname)s - %(message)s')

app = FastAPI(title="Finance Chatbot")

# Ajouter middleware
# app.middleware("http")(log_requests)
setup_middlewares(app)

app.include_router(api_route.router)

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)