import { speciesData, Species } from '../data/species';

/**
 * Species data access layer.
 *
 * Currently serves data from the high-fidelity static dataset.
 * When a PostgreSQL instance is configured and Prisma is generated,
 * this module can be updated to query the database with a fallback
 * to static data.
 */

/**
 * Fetches the list of all marine species, ordered by minimum depth.
 */
export async function getSpeciesList(): Promise<Species[]> {
  return [...speciesData].sort((a, b) => a.minDepth - b.minDepth);
}

/**
 * Fetches a single marine species by its unique ID.
 */
export async function getSpeciesById(id: string): Promise<Species | null> {
  return speciesData.find((x) => x.id === id) || null;
}
