import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Article } from "@/types/articles"


interface ArticlesListProps {
  articles: Article[]
}


export function ArticlesList({ articles }: ArticlesListProps) {
  return (
    <div className="gap-6 grid grid-cols-1">
      {articles.map((article) => (
        <Card key={article.id} className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-3">
          
            <h2 className="text-xl font-semibold text-balance leading-tight">{article.title}</h2>
            <time className="text-sm text-muted-foreground">{article.date}</time>
          </CardHeader>
          <CardContent>
            <p className="text- leading-relaxed">{article.summary}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
