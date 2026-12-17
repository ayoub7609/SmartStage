import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const stages = [
  { titre: 'Stage React', ville: 'Rabat', entreprise: 'Atlas Digital', dureeMois: 3, description: "Développement d'interfaces React pour une plateforme de suivi client." },
  { titre: 'Stage IA', ville: 'Casablanca', entreprise: 'Sahara Data Lab', dureeMois: 6, description: "Entraînement et évaluation de modèles de classification sur des données réelles." },
  { titre: 'Stage Web', ville: 'Rabat', entreprise: 'Bouregreg Studio', dureeMois: 2, description: "Intégration de maquettes et développement de pages web responsives." },
  { titre: 'Stage Data Engineering', ville: 'Casablanca', entreprise: 'Anfa Analytics', dureeMois: 4, description: "Construction de pipelines Spark et Delta Lake pour l'analyse de transactions." },
  { titre: 'Stage Développement mobile', ville: 'Marrakech', entreprise: 'Menara Apps', dureeMois: 3, description: "Création d'une application mobile de réservation avec React Native." },
  { titre: 'Stage Cybersécurité', ville: 'Rabat', entreprise: 'Hassan Secure', dureeMois: 4, description: "Audit de sécurité d'applications web et rédaction de recommandations." },
  { titre: 'Stage DevOps', ville: 'Tanger', entreprise: 'Détroit Cloud', dureeMois: 3, description: "Mise en place de pipelines CI/CD et conteneurisation avec Docker." },
  { titre: 'Stage UX/UI Design', ville: 'Fès', entreprise: 'Médina Design', dureeMois: 2, description: "Recherche utilisateur, wireframes et prototypes Figma." },
  { titre: 'Stage Backend NestJS', ville: 'Casablanca', entreprise: 'Corniche Tech', dureeMois: 5, description: "Conception d'API REST avec NestJS, Prisma et MySQL." },
  { titre: 'Stage Business Intelligence', ville: 'Agadir', entreprise: 'Souss Conseil', dureeMois: 3, description: "Tableaux de bord Power BI et modélisation de données décisionnelles." },
];

async function main() {
  await prisma.stage.deleteMany();
  await prisma.stage.createMany({ data: stages });
  console.log(`${stages.length} stages insérés.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
