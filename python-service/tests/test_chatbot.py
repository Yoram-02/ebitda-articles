import requests

BASE_URL = "http://localhost:8000"

def test_chat_ebitda():
    """Test avec requests directement"""
    response = requests.post(
        f"{BASE_URL}/chat",
        json={"message": "Qu'est-ce que l'EBITDA ?"}
    )
    
    assert response.status_code == 200
    data = response.json()
    assert "answer" in data
    assert "sources" in data
    print(f"Réponse: {data['answer']}")

def test_root():
    """Test de l'endpoint racine"""
    response = requests.get(f"{BASE_URL}/")
    assert response.status_code == 200
    data = response.json()
    assert data["message"] == "Hello, FastAPI!"