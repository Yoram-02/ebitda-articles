
import { AlertCircle} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface ErrorStateProps {
  message: string
}

export function ErrorState({ message }: ErrorStateProps) {
  return (
    <div className="flex items-center justify-center py-12">
      <Card className="w-full max-w-md">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <AlertCircle className="h-12 w-12 text-destructive mx-auto" />
            <div className="space-y-2">
              <h3 className="font-semibold">Une erreur s&apos;est produite</h3>
              <p className="text-sm text-muted-foreground">{message}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
