import { ArticlesResponse, FetchArticlesParams } from "@/types/articles";

export async function fetchArticles({
  query = "",
  sort = "desc",
  page = 1,
  limit = 5,
}: FetchArticlesParams = {}): Promise<ArticlesResponse> {
  // Construction des paramètres de requête
  const params = new URLSearchParams();

  if (query) params.append("query", query);
  if (sort !== "desc") params.append("sort", sort);
  if (page !== 1) params.append("page", page.toString());
  if (limit !== 10) params.append("limit", limit.toString());
  console.log({ params });

  const url = `/api/articles?${params.toString()}`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      // Gestion des erreurs HTTP
      if (response.status === 404) {
        throw new Error("API route non trouvée");
      } else if (response.status === 500) {
        throw new Error("Erreur serveur interne");
      } else {
        throw new Error(`Erreur ${response.status}: ${response.statusText}`);
      }
    }

    const data: ArticlesResponse = await response.json();

    // Validation basique de la réponse
    if (!data.articles || !Array.isArray(data.articles)) {
      throw new Error("Format de réponse invalide");
    }

    return data;
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === "TypeError" && error.message.includes("fetch")) {
        throw new Error("Erreur de connexion au serveur");
      }
      throw error;
    }
    throw new Error("Erreur inconnue lors du chargement des articles");
  }
}
