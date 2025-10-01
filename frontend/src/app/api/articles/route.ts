
import { PrismaClient } from "@prisma/client";
import { articlesQuerySchema } from "@/lib/valiation";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req: Request, ) {
  try {
    const { searchParams } = new URL(req.url);

    const params = Object.fromEntries(searchParams.entries());
    
    // Validation des paramètres de requête
    const validatedData = articlesQuerySchema.parse(params);
    const { query, sort, page, limit } = validatedData;

    // Construction de la condition WHERE pour la recherche
    const whereCondition = query
      ? {
          OR: [
            {
              title: {
                contains: query,
              },
            },
            {
              summary: {
                contains: query,
              },
            },
          ],
        }
      : {};

    // Requête avec recherche et tri
    const articles = await prisma.article.findMany({
      where: whereCondition,
      orderBy: {
        date: sort,
      },
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true,
        title: true,
        date: true,
        summary: true,
      },
    });

    // Comptage du total pour la pagination
    const total = await prisma.article.count({
      where: whereCondition,
    });

    // Formatage des dates
    const formattedArticles = articles.map((article) => ({
      ...article,
      date: article.date.toISOString().split("T")[0], // Format YYYY-MM-DD
    }));

    return NextResponse.json({
      articles: formattedArticles,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {

    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json({
        error: "Validation error",
        details: error.message,
      },
      { status: 400 });
    }
   
    return NextResponse.json({
      error: "Internal server error",
      message: error,
    },
    { status: 500 });
  }
}
