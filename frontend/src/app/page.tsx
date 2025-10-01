import {  buttonVariants } from "@/components/ui/button";
import { ArrowRight} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
              Votre référence en analyse financière
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty">
              Découvrez nos articles experts sur les indicateurs financiers, la
              performance d&apos;entreprise et l&apos;analyse de marché
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/articles" className={buttonVariants({ size: "lg", variant: "default" }) + " inline-flex items-center"}>
                {" "}
                Explorer les articles
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
