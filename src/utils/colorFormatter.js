const colorStyles = {
  emerald: {
    bg: 'bg-emerald-100',
    border: 'border-emerald-300',
    text: 'text-emerald-800',
  },
  blue: {
    bg: 'bg-blue-100',
    border: 'border-blue-300',
    text: 'text-blue-800',
  },
  lime: {
    bg: 'bg-lime-100',
    border: 'border-lime-300',
    text: 'text-lime-800',
  },
  teal: {
    bg: 'bg-teal-100',
    border: 'border-teal-300',
    text: 'text-teal-800',
  },
  orange: {
    bg: 'bg-orange-100',
    border: 'border-orange-300',
    text: 'text-orange-800',
  },
  purple: {
    bg: 'bg-purple-100',
    border: 'border-purple-300',
    text: 'text-purple-800',
  },
  rose: {
    bg: 'bg-rose-100',
    border: 'border-rose-300',
    text: 'text-rose-800',
  },
  indigo: {
    bg: 'bg-indigo-100',
    border: 'border-indigo-300',
    text: 'text-indigo-800',
  },
  cyan: {
    bg: 'bg-cyan-100',
    border: 'border-cyan-300',
    text: 'text-cyan-800',
  },
  amber: {
    bg: 'bg-amber-100',
    border: 'border-amber-300',
    text: 'text-amber-800',
  },
  fuchsia: {
    bg: 'bg-fuchsia-100',
    border: 'border-fuchsia-300',
    text: 'text-fuchsia-800',
  },
  mist: {
    bg: 'bg-mist-100',
    border: 'border-mist-300',
    text: 'text-mist-800',
  },
  mauve: {
    bg: 'bg-mauve-100',
    border: 'border-mauve-300',
    text: 'text-mauve-800',
  },
};

export const colorFormatter = color => {
  const style = colorStyles[color] || colorStyles.emerald;
  return style;
};
