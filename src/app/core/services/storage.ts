/** Acesso seguro ao localStorage, que pode estar bloqueado ou conter dados inválidos. */
export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    // Textos simples (como o tema) são gravados sem aspas.
    return (typeof fallback === 'string' || fallback === null ? raw : JSON.parse(raw)) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
  } catch {
    // Sem armazenamento disponível, o estado vale apenas para esta visita.
  }
}
