// Mapa explícito de cores vibrantes para garantir alto contraste com texto branco no projetor
const VIBRANT_TEAM_STYLES = {
  emerald: 'bg-emerald-600 border-emerald-700 shadow-emerald-600/30',
  blue: 'bg-blue-600 border-blue-700 shadow-blue-600/30',
  lime: 'bg-lime-600 border-lime-700 shadow-lime-600/30',
  teal: 'bg-teal-600 border-teal-700 shadow-teal-600/30',
  orange: 'bg-orange-600 border-orange-700 shadow-orange-600/30',
  cyan: 'bg-cyan-600 border-cyan-700 shadow-cyan-600/30',
  amber: 'bg-amber-600 border-amber-700 shadow-amber-600/30',
  fuchsia: 'bg-fuchsia-600 border-fuchsia-700 shadow-fuchsia-600/30',
};

/**
 * Retorna classes Tailwind vibrantes (fundo escuro + borda + sombra)
 * para garantir legibilidade do texto branco em projeções.
 */
export const getVibrantTeamStyle = (color, fallbackBg = 'bg-emerald-600') => {
  return VIBRANT_TEAM_STYLES[color] || `${fallbackBg} border-transparent`;
};
