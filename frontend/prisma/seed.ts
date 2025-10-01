import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const articles = [
    {
      id: 'a1',
      title: 'Qu\'est-ce que l\'EBITDA ?',
      date: new Date('2024-11-02'),
      summary: 'Définition et intérêt pour l\'analyse de performance.'
    },
    {
      id: 'a2',
      title: 'Marge brute vs marge nette',
      date: new Date('2025-01-15'),
      summary: 'Comprendre les niveaux de marge et leurs usages.'
    },
    {
      id: 'a3',
      title: 'Les indicateurs clés de performance financière',
      date: new Date('2024-09-20'),
      summary: 'KPI financiers essentiels pour piloter votre entreprise.'
    },
    {
      id: 'a4',
      title: 'Comprendre le cash-flow',
      date: new Date('2024-12-10'),
      summary: 'Analyse des flux de trésorerie et leur importance.'
    },
    {
      id: 'a5',
      title: 'Le retour sur investissement (ROI)',
      date: new Date('2025-02-01'),
      summary: 'Calcul et interprétation du ROI dans les projets d\'investissement.'
    },
    {
      id: 'a6',
      title: 'Gestion du fonds de roulement',
      date: new Date('2024-10-15'),
      summary: 'Optimisation du besoin en fonds de roulement.'
    },
    {
      id: 'a7',
      title: 'Analyse du seuil de rentabilité',
      date: new Date('2024-11-30'),
      summary: 'Calcul du point mort et analyse de la profitabilité.'
    },
    {
      id: 'a8',
      title: 'Les ratios financiers essentiels',
      date: new Date('2025-01-08'),
      summary: 'Liquidity, solvabilité, rentabilité : les ratios à connaître.'
    },
    {
      id: 'a9',
      title: 'Budget prévisionnel',
      date: new Date('2024-08-25'),
      summary: 'Élaboration et suivi du budget d\'entreprise.'
    },
    {
      id: 'a10',
      title: 'Contrôle de gestion',
      date: new Date('2025-02-20'),
      summary: 'Méthodes et outils pour un pilotage efficace.'
    }
  ];

  for (const article of articles) {
    await prisma.article.upsert({
      where: { id: article.id },
      update: {},
      create: article,
    });
  }

  console.log('Seed completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });