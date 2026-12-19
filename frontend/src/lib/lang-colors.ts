const MAP: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Nix: '#7e7eff',
  Python: '#3572A5',
  Vue: '#41b883',
  Shell: '#89e051',
  Rust: '#dea584',
  Go: '#00ADD8',
  CSS: '#663399',
  HTML: '#e34c26',
  PHP: '#4F5D95',
  Java: '#b07219',
  'C#': '#178600',
  Ruby: '#701516',
  Lua: '#000080',
  'Haskell': '#5e5086',
}

export function langColor(name: string | null): string {
  if (!name) return 'transparent'
  return MAP[name] || '#8f887b'
}