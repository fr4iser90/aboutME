// GitHub language colors (linguist palette) for consistent dots/chips.
export const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572a5',
  Java: '#b07219',
  Vue: '#41b883',
  Shell: '#89e051',
  Nix: '#7eb8da',
  GDScript: '#478cbf',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Go: '#00add8',
  Rust: '#dea584',
}

export function langColor(language?: string | null): string {
  return (language && LANGUAGE_COLORS[language]) || '#6b7280'
}