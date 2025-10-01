"use client";

import { ArticlesList } from "@/components/articles-list";
import { ArticlesPagination } from "@/components/articles-pagination";
import { LoadingSpinner } from "@/components/loading-spinner";
import { ErrorState } from "@/components/error-state";
import { EmptyState } from "@/components/empty-state";
import { ArticlesSearch } from "@/components/articles-search";
import useArtciles from "@/hooks/useArticles";

export default function ArticlesPage() {
  const {
    articles,
    loading,
    error,
    // total,
    totalPages,
    query,
    sort,
    page,
    handleSearch,
    handleSortChange,
    handlePageChange,
  } = useArtciles();

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-balance">
            Articles Financiers
          </h1>
          <p className="text-muted-foreground text-lg">
            Découvrez nos analyses et insights sur les marchés financiers
          </p>
        </div>

        {/* Barre de recherche et tri */}
        <ArticlesSearch
          query={query}
          sort={sort}
          onSearch={handleSearch}
          onSortChange={handleSortChange}
        />

        <div className="min-h-96">
          {loading && <LoadingSpinner />}

          {error && <ErrorState message={error} />}

          {!loading && !error && articles.length === 0 && (
            <EmptyState query={query} />
          )}

          {!loading && !error && articles.length > 0 && (
            <>
              <ArticlesList articles={articles} />
              
              {/* Pagination */}
              {totalPages > 1 && (
                <ArticlesPagination
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
