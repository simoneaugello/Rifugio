/** Stato usato per i cani visibili solo in Adozione a Distanza (Come aiutarci). */
export const DISTANCE_ADOPTION_STATUS = 'Adozione a distanza';

export function isDistanceAdoptionAnimal(animal: { status?: string | null }): boolean {
  return (animal.status || '').trim() === DISTANCE_ADOPTION_STATUS;
}
