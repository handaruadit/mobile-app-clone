export type ButtonColor = 'primary' | 'secondary' | 'neutral' | 'approve' | 'white' | 'alert' | 'transparent';

export const getButtonColor = (color: ButtonColor): string => {
  switch (color) {
    case 'primary':
      return 'bg-slate-700 hover:bg-slate-800';
    case 'secondary':
      return 'bg-indigo-600 hover:bg-indigo-700';
    case 'neutral':
      return 'bg-slate-200 hover:bg-slate-300';
    case 'approve':
      return 'bg-emerald-400 hover:bg-emerald-500';
    case 'alert':
      return 'bg-rose-500 hover:bg-rose-600';
    case 'white':
      return 'bg-white hover:bg-slate-300';
    case 'transparent':
      return 'bg-transparent';
    default:
      return 'bg-emerald-400 hover:bg-emerald-500';
  }
};
