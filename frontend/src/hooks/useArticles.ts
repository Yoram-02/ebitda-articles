"use client"
import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { fetchArticles } from "@/lib/api";
import { Article } from "@/types/articles";


const useArtciles = ()=>{
const router = useRouter();
  const searchParams = useSearchParams();

  // États
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // Paramètres URL
  const query = searchParams.get("query") || "";
  const sort = (searchParams.get("sort") as "desc" | "asc") || "desc";
  const page = Number.parseInt(searchParams.get("page") || "1");

  // Fonction pour mettre à jour l'URL
  const updateURL = useCallback(
    (newQuery: string, newSort: string, newPage: number) => {
      const params = new URLSearchParams();

      if (newQuery) params.set("query", newQuery);
      if (newSort !== "desc") params.set("sort", newSort);
      if (newPage !== 1) params.set("page", newPage.toString());

      const url = params.toString()
        ? `/articles?${params.toString()}`
        : "/articles";
      router.push(url);
    },
    [router]
  );

  // Chargement des articles
  const loadArticles = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetchArticles({query, sort, page});
      setArticles(response.articles);
      setTotal(response.pagination.total);
      setTotalPages(response.pagination.totalPages);
    } catch (err) {
      setError("Erreur lors du chargement des articles");
      console.error("Error loading articles:", err);
    } finally {
      setLoading(false);
    }
  }, [query, sort, page]);

  // Charger les articles quand les paramètres changent
  useEffect(() => {
    loadArticles();
  }, [loadArticles]);

  // Gestionnaires d'événements
  const handleSearch = (newQuery: string) => {
    updateURL(newQuery, sort, 1); // Reset à la page 1 lors d'une recherche
  };

  const handleSortChange = (newSort: string) => {
    updateURL(query, newSort, 1);
  };

  const handlePageChange = (newPage: number) => {
    updateURL(query, sort, newPage);
  };

 

  return {
    articles,
    loading,
    error,
    total,
    totalPages,
    query,
    sort,
    page,
    handleSearch,
    handleSortChange,
    handlePageChange,
    loadArticles
  }
}


export default useArtciles;