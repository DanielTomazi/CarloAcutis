import { BiographyChapter, Fact } from '../models/content';

export const BIOGRAPHY: BiographyChapter[] = [
  {
    id: 'primeiros-anos',
    title: 'Os primeiros anos',
    years: '1991',
    blocks: [
      {
        type: 'text',
        text: 'Carlo Acutis nasceu em Londres, Inglaterra, em 3 de maio de 1991, filho de Andrea Acutis e Antonia Salzano. Quando ainda era bebê, sua família se mudou para Milão, Itália, onde cresceu em uma família amorosa, mas inicialmente não muito religiosa.',
      },
      {
        type: 'quote',
        text: 'Desde pequeno, Carlo mostrava uma atração natural pelo sagrado e uma sede de Deus que surpreendia a todos ao seu redor.',
      },
    ],
  },
  {
    id: 'descoberta-da-fe',
    title: 'A descoberta da fé',
    years: '1994',
    blocks: [
      {
        type: 'text',
        text: 'Aos 3 anos de idade, Carlo começou a demonstrar uma atração inexplicável por igrejas e pelo Santíssimo Sacramento. Sempre que passava em frente a uma igreja, pedia para entrar e se ajoelhava diante do sacrário. Esta devoção precoce intrigava seus pais, que não entendiam de onde vinha essa religiosidade tão profunda.',
      },
    ],
  },
  {
    id: 'primeira-comunhao',
    title: 'Primeira Comunhão e transformação',
    years: '1998',
    blocks: [
      {
        type: 'text',
        text: 'Em 1998, aos 7 anos, Carlo recebeu sua Primeira Comunhão. Este momento marcou uma transformação ainda mais profunda em sua vida espiritual. A partir de então, começou a participar da Missa diariamente, sempre que possível, e desenvolveu uma devoção extraordinária à Eucaristia.',
      },
      {
        type: 'text',
        text: 'Carlo dizia que "a Eucaristia é a minha autoestrada para o céu" e considerava cada Missa como um encontro pessoal com Jesus. Sua mãe, Antonia, frequentemente relatava como era impressionante ver a concentração e devoção do menino durante a adoração eucarística.',
      },
    ],
  },
  {
    id: 'jovem-programador',
    title: 'O jovem programador',
    years: '2001',
    blocks: [
      {
        type: 'text',
        text: 'Paralelamente ao crescimento espiritual, Carlo desenvolvia também seus talentos para a tecnologia. Aos 10 anos, já mostrava habilidades excepcionais em programação e design de websites. Aprendeu sozinho e se tornou proficiente em:',
      },
      {
        type: 'list',
        items: [
          { text: 'HTML e CSS para criação de sites' },
          { text: 'Programação em várias linguagens' },
          { text: 'Design gráfico e edição de vídeo' },
          { text: 'Criação de apresentações multimídia' },
        ],
      },
    ],
  },
  {
    id: 'evangelizacao-digital',
    title: 'Evangelização digital',
    years: '2002',
    blocks: [
      {
        type: 'text',
        text: 'Carlo não via a tecnologia como um fim em si mesmo, mas como uma ferramenta poderosa para evangelização. Aos 11 anos, começou a criar um website sobre milagres eucarísticos ao redor do mundo. Este projeto se tornaria uma de suas maiores contribuições para a Igreja.',
      },
      {
        type: 'text',
        text: 'O site catalogava milagres eucarísticos documentados pela Igreja Católica, com descrições detalhadas, fotografias e informações históricas. Carlo visitou pessoalmente muitos dos locais onde ocorreram esses milagres, documentando tudo meticulosamente.',
      },
    ],
  },
  {
    id: 'vida-de-caridade',
    title: 'Vida de caridade',
    years: '1998 a 2006',
    blocks: [
      {
        type: 'text',
        text: 'Apesar de vir de uma família abastada, Carlo tinha um coração especialmente sensível aos pobres e necessitados. Ele regularmente:',
      },
      {
        type: 'list',
        items: [
          { text: 'Doava seu dinheiro de mesada para os pobres' },
          { text: 'Visitava e levava comida para moradores de rua' },
          { text: 'Ajudava crianças com dificuldades escolares' },
          { text: 'Participava de trabalhos voluntários em sua paróquia' },
        ],
      },
      {
        type: 'quote',
        text: 'Carlo ensinava pelo exemplo que a verdadeira riqueza está em dar, não em receber.',
      },
    ],
  },
  {
    id: 'devocoes',
    title: 'Devoções e práticas espirituais',
    years: '1998 a 2006',
    blocks: [
      {
        type: 'text',
        text: 'A vida espiritual de Carlo era rica e variada. Além da Missa diária, ele praticava:',
      },
      {
        type: 'list',
        items: [
          { label: 'Adoração eucarística', text: 'passava horas em adoração silenciosa' },
          { label: 'Rosário diário', text: 'tinha profunda devoção à Virgem Maria' },
          { label: 'Leitura espiritual', text: 'lia vidas de santos e textos doutrinários' },
          {
            label: 'Sacrifícios pessoais',
            text: 'oferecia pequenos sacrifícios pela conversão dos pecadores',
          },
        ],
      },
    ],
  },
  {
    id: 'doenca-e-partida',
    title: 'A doença e a partida',
    years: 'Outubro de 2006',
    blocks: [
      {
        type: 'text',
        text: 'Em outubro de 2006, Carlo começou a se sentir mal. Inicialmente pensou-se que fosse apenas uma gripe, mas logo descobriu-se que ele estava com leucemia fulminante. Durante toda a doença, manteve sua serenidade e ofereceu seus sofrimentos pela Igreja e pelo Papa.',
      },
      {
        type: 'text',
        text: 'Nos últimos dias, continuou a se preocupar com seus projetos de evangelização e pediu que seu website sobre milagres eucarísticos fosse terminado. Faleceu em 12 de outubro de 2006, aos 15 anos, após apenas três dias de hospitalização.',
      },
      { type: 'text', text: 'Pouco antes de morrer, disse à sua mãe:' },
      {
        type: 'quote',
        text: 'Mãe, estou morrendo feliz porque vivi minha vida sem desperdiçar nem um minuto dela em coisas que não agradassem a Deus.',
      },
    ],
  },
  {
    id: 'legado',
    title: 'De Milão aos altares',
    years: '2006 a 2025',
    blocks: [
      {
        type: 'text',
        text: 'Depois de sua morte, a influência de Carlo só cresceu. Foi beatificado em Assis em 10 de outubro de 2020 e proclamado santo pelo Papa Leão XIV em 7 de setembro de 2025, na Praça São Pedro. Seu exemplo inspira jovens ao redor do mundo a:',
      },
      {
        type: 'list',
        items: [
          { text: 'Usar a tecnologia de forma positiva e evangelizadora' },
          { text: 'Desenvolver uma vida de oração profunda' },
          { text: 'Praticar a caridade ativa com os necessitados' },
          { text: 'Buscar a santidade na vida cotidiana' },
        ],
      },
      {
        type: 'text',
        text: 'Carlo nos ensina que a santidade não é um privilégio de poucos, mas um chamado universal que pode ser vivido em qualquer época e com qualquer profissão. Ele mostrou que é possível ser jovem, moderno, conectado com a tecnologia e, ao mesmo tempo, santo.',
      },
    ],
  },
];

export const BIOGRAPHY_FACTS: Fact[] = [
  { label: 'Nascimento', value: '3 de maio de 1991' },
  { label: 'Local', value: 'Londres, Inglaterra' },
  { label: 'Falecimento', value: '12 de outubro de 2006' },
  { label: 'Causa', value: 'Leucemia' },
  { label: 'Beatificação', value: '10 de outubro de 2020' },
  { label: 'Canonização', value: '7 de setembro de 2025' },
];

export const DEVOTIONS = [
  'Santíssimo Sacramento',
  'Virgem Maria',
  'São Francisco de Assis',
  'São Domingos Sávio',
  'São Tarcísio',
];
export const PATRONAGES = [
  'Programadores',
  'Jovens católicos',
  'Internet e comunicação digital',
  'Catequistas',
];
