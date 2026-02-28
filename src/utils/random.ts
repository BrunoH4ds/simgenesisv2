// utils/random.ts

// Retorna 1 item aleatório
export function randomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

// Retorna N itens aleatórios SEM repetir
export function randomMany<T>(array: T[], quantity: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, quantity);
}

// Verifica se há conflito entre traços
export function hasConflict(
  traits: string[],
  conflicts: Set<string>[]
): boolean {
  return conflicts.some(conflict =>
    conflict.size === 2 &&
    traits.includes([...conflict][0]) &&
    traits.includes([...conflict][1])
  );
}
