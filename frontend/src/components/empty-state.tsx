import { FileText, Search } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface EmptyStateProps {
  query: string
}

export function EmptyState({ query }: EmptyStateProps) {
  return (
    <div className="flex items-center justify-center py-12">
      <Card className="w-full max-w-md">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            {query ? (
              <>
                <Search className="h-12 w-12 text-muted-foreground mx-auto" />
                <div className="space-y-2">
                  <h3 className="font-semibold">Aucun résultat trouvé</h3>
                  <p className="text-sm text-muted-foreground">
                    Aucun article ne correspond à votre recherche &quot;{query}&quot;.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Essayez avec d'autres mots-clés ou vérifiez l'orthographe.
                  </p>
                </div>
              </>
            ) : (
              <>
                <FileText className="h-12 w-12 text-muted-foreground mx-auto" />
                <div className="space-y-2">
                  <h3 className="font-semibold">Aucun article disponible</h3>
                  <p className="text-sm text-muted-foreground">Il n'y a actuellement aucun article à afficher.</p>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
