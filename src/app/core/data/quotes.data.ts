import { Quote, QuoteTheme } from '../models/content';

export const QUOTE_THEMES: Record<QuoteTheme, string> = {
  Eucaristia:
    'A Eucaristia era o centro da vida de Carlo. Suas reflexões revelam uma compreensão profunda da presença real de Jesus.',
  Felicidade:
    'Carlo tinha uma visão muito clara sobre a verdadeira fonte da felicidade e o que causa tristeza na alma.',
  Santidade:
    'Para Carlo, a santidade é um chamado universal, possível em qualquer idade ou profissão.',
  'Virgem Maria':
    'Carlo tinha uma devoção especial à Virgem Maria, a quem recorria constantemente em oração.',
  Caridade: 'A caridade era fundamental na vida de Carlo, que via nos pobres o próprio Jesus.',
  'Vida e morte':
    'Mesmo jovem, Carlo tinha uma compreensão madura sobre o sentido da vida e da eternidade.',
  Tecnologia: 'Carlo via na tecnologia uma ferramenta poderosa para aproximar as pessoas de Deus.',
  Juventude: 'Carlo tinha uma visão especial sobre como os jovens podem viver e testemunhar a fé.',
};

export const QUOTES: Quote[] = [
  {
    id: 'autoestrada',
    theme: 'Eucaristia',
    text: 'A Eucaristia é a minha autoestrada para o céu.',
    context: 'Sua frase mais famosa, dita aos 11 anos',
  },
  {
    id: 'semelhantes',
    theme: 'Eucaristia',
    text: 'Quanto mais recebermos a Eucaristia, mais nos tornaremos semelhantes a Jesus, e já nesta terra teremos uma amostra do paraíso.',
  },
  {
    id: 'projeto',
    theme: 'Eucaristia',
    text: 'Estar sempre unido a Jesus, este é o meu projeto de vida.',
  },
  {
    id: 'sol',
    theme: 'Eucaristia',
    text: 'Quando nos colocamos diante do sol, ficamos bronzeados... mas quando nos colocamos diante de Jesus Eucaristia, tornamo-nos santos.',
  },
  {
    id: 'tristeza',
    theme: 'Felicidade',
    text: 'A tristeza é dirigir o olhar para si mesmo. A felicidade é dirigir o olhar para Deus.',
    context: 'Uma de suas reflexões mais profundas sobre a felicidade',
  },
  { id: 'santo-triste', theme: 'Felicidade', text: 'Um santo triste é um triste santo.' },
  { id: 'vivo', theme: 'Felicidade', text: 'Só quem está com Jesus está verdadeiramente vivo.' },
  {
    id: 'originais',
    theme: 'Santidade',
    text: 'Todos nascemos como originais, mas muitos morrem como fotocópias.',
  },
  {
    id: 'unico',
    theme: 'Santidade',
    text: 'Ser único e não homologado é possível só se Deus for o centro da nossa vida.',
  },
  {
    id: 'chamado',
    theme: 'Santidade',
    text: 'A santidade não é um privilégio de poucos, mas é um chamado universal.',
  },
  { id: 'maria', theme: 'Virgem Maria', text: 'A Virgem Maria é a única mulher de minha vida.' },
  {
    id: 'filho',
    theme: 'Virgem Maria',
    text: 'Nossa Senhora sempre nos leva a Jesus. Ela nunca se coloca no centro, mas sempre aponta para o Filho.',
  },
  {
    id: 'ressuscitar',
    theme: 'Caridade',
    text: 'Se queremos ressuscitar, devemos morrer. Morrer para o nosso egoísmo e viver para os outros.',
  },
  { id: 'dar', theme: 'Caridade', text: 'Dar sem calcular, amar sem medida.' },
  {
    id: 'pequeno',
    theme: 'Caridade',
    text: 'O amor de Deus é tão grande que se fez pequeno para nós.',
  },
  { id: 'paraiso', theme: 'Vida e morte', text: 'A vida é bela porque nos leva ao Paraíso.' },
  {
    id: 'nao-eu',
    theme: 'Vida e morte',
    text: 'Não eu, mas Deus! Assim devo viver cada momento da minha existência.',
  },
  {
    id: 'minuto',
    theme: 'Vida e morte',
    text: 'Estou morrendo feliz porque vivi minha vida sem desperdiçar nem um minuto dela em coisas que não agradassem a Deus.',
    context: 'Dita à sua mãe, pouco antes de morrer',
  },
  {
    id: 'internet',
    theme: 'Tecnologia',
    text: 'A Internet é um presente de Deus se usada para aproximar as pessoas dEle.',
  },
  {
    id: 'conhecam',
    theme: 'Tecnologia',
    text: 'Quero que todos conheçam Jesus e O amem como eu O amo.',
  },
  {
    id: 'futuro',
    theme: 'Juventude',
    text: 'Os jovens são o futuro, mas também o presente da Igreja.',
  },
  {
    id: 'idade',
    theme: 'Juventude',
    text: 'É possível ser jovem e santo ao mesmo tempo. A santidade não tem idade.',
  },
];

/** A mesma frase para todos durante o dia, mudando à meia-noite. */
export function quoteOfTheDay(date = new Date()): Quote {
  const days = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000,
  );
  return QUOTES[days % QUOTES.length];
}
