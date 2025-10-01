# Projet Next.js + FastAPI – Articles & Chatbot FAQ Finance  

## 🚀 Installation et lancement


## ⚙️ Variables d’environnement

Copier dans un ficher `.env` ce qui se trouve dans `.env.example`:  

# Fontend
- **`NEXT_PUBLIC_CHAT_API_URL`** : URL pour appeler l’API FastAPI  
- **`DATABASE_URL`** : chemin de la base de données SQLite (ex: `file:./dev.db`)  

# Python-service
- **`FAQ_PATH`** : chemin du fichier `faq.json` contenant la base de connaissances  

---

### 1. Frontend Next.js avec Prisma
```bash
cd frontend
npm install
npx prisma migrate dev --name init
npx tsx prisma/seed.ts
npm run dev
```

### 2. Micro-service Python – Chatbot “FAQ Finance”
```bash
cd python-service
pip install -r requirements.txt
python main.py   # ou python3 main.py selon votre environnement
# Vérifier le port défini dans main.py (par défaut : 8000)
```

### 3. Tests
#### Lancer les tests côté backend Python
```bash
python -m pytest tests/test_chatbot.py -v
```

---

## 🛠️ Choix technologiques

- **Base de données : SQLite** → légère, ne nécessite pas de serveur séparé, intégration facile avec Prisma.  
- **UI : shadcn/ui** → composants accessibles, modulaires et personnalisables.  
- **Validation : Zod** → gestion automatique des erreurs avec messages clairs + inférence TypeScript.  
- **Backend : FastAPI** → simple à mettre en place, validation JSON avec Pydantic, API REST rapide.  
- **NLP : Scikit-learn (TF-IDF)** → support natif de TF-IDF + similarité cosinus, simplicité d’utilisation pour un petit dataset.  

---

## ⚠️ Limites actuelles

- Recherche frontend basée sur un simple `contains` dans le titre/résumé (peu robuste pour synonymes ou requêtes complexes).  
- TF-IDF + cosinus : efficace sur petit dataset, mais limité si le nombre de questions croît fortement.  
- Le chatbot ne comprend pas la sémantique ni les phrases complexes.  

---

## 🔮 Améliorations possibles

- Ajouter un **cache client** pour éviter des requêtes répétées.  
- Passer à un modèle NLP plus robuste (**spaCy**, **transformers** type BERT).  
- Implémenter un **rate limiting** pour sécuriser l’API.  
- Déployer sur un **cloud provider**  
