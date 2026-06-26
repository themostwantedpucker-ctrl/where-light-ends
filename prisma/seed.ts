import { PrismaClient } from '@prisma/client';
import { speciesData } from '../data/species';

const prisma = new PrismaClient();

async function main() {
  console.log('Clearing existing species data...');
  await prisma.species.deleteMany({});

  console.log('Seeding new species data...');
  for (const s of speciesData) {
    await prisma.species.create({
      data: {
        id: s.id,
        commonName: s.commonName,
        scientificName: s.scientificName,
        kingdom: s.kingdom,
        phylum: s.phylum,
        class: s.class,
        order: s.order,
        family: s.family,
        genus: s.genus,
        species: s.species,
        conservationStatus: s.conservationStatus,
        averageSize: s.averageSize,
        weight: s.weight,
        habitat: s.habitat,
        minDepth: s.minDepth,
        maxDepth: s.maxDepth,
        diet: s.diet,
        predators: s.predators,
        behavior: s.behavior,
        reproduction: s.reproduction,
        interestingFacts: s.interestingFacts,
        description: s.description,
        distributionMap: s.distributionMap,
        references: s.references,
      },
    });
  }

  console.log(`Seeding completed. Seeded ${speciesData.length} species.`);
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
