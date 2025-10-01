import json
from typing import List, Tuple
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import logging
class ChatBot:
    def __init__(self, faq_file: str):
        try:
            with open(faq_file, "r", encoding="utf-8") as f:
                self.faq = json.load(f)
            
            self.questions = [entry["q"] for entry in self.faq]
            self.vectorizer = TfidfVectorizer()
            self.tfidf_matrix = self.vectorizer.fit_transform(self.questions)
            
        except Exception as e:
            logging.error(f"Erreur chargement FAQ: {e}")
            self.faq = []

    def get_answer(self, message: str) -> Tuple[str, List[str]]:
        try:
            threshold =  0.1
            message_vec = self.vectorizer.transform([message])
            sims = cosine_similarity(message_vec, self.tfidf_matrix)
            best_idx = sims.argmax()
            score = sims[0, best_idx]

            if score < threshold:
                return "Je ne sais pas répondre à cette question.", []

            entry = self.faq[best_idx]
            return entry["a"], [entry["id"]]
            
        except Exception:
            return "Désolé, une erreur s'est produite.", []
