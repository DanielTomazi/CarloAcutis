export interface NavItem {
  path: string;
  label: string;
  hint: string;
}

export const NAV_ITEMS: NavItem[] = [
  { path: '/', label: 'Início', hint: 'O começo da estrada' },
  { path: '/biografia', label: 'Biografia', hint: 'De Londres a Milão, em 15 anos' },
  { path: '/milagres', label: 'Milagres', hint: 'As curas no Brasil e na Itália' },
  { path: '/curiosidades', label: 'Curiosidades', hint: 'Videogames, animais e futebol' },
  { path: '/frases', label: 'Frases', hint: 'Suas palavras, por tema' },
  { path: '/eucaristia', label: 'Eucaristia', hint: 'O centro de tudo, em um globo' },
];
