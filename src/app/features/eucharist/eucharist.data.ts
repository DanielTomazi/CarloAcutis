import type { IconName } from '../../shared/components/icon';
import { Fact } from '../../core/models/content';

export const ROUTINE: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'sunrise',
    title: 'Manhã',
    text: 'Acordava cedo para participar da Missa das 7h na igreja de Santa Maria Segreta, em Milão.',
  },
  {
    icon: 'clock',
    title: 'Preparação',
    text: 'Chegava sempre 15 minutos antes para se preparar em silêncio.',
  },
  {
    icon: 'heart',
    title: 'Comunhão',
    text: 'Recebia a Eucaristia com profunda reverência e recolhimento.',
  },
  {
    icon: 'sun',
    title: 'Ação de graças',
    text: 'Permanecia em adoração silenciosa por pelo menos 15 minutos após a Missa.',
  },
];

export const PROJECT_FEATURES: Fact[] = [
  { label: 'Mais de 150 milagres', value: 'catalogados em vários continentes' },
  { label: 'Documentação fotográfica', value: 'de cada local e relíquia' },
  { label: 'Pesquisa histórica', value: 'com fontes oficiais da Igreja' },
  { label: 'Interface multilíngue', value: 'para alcançar jovens do mundo todo' },
  { label: 'Mapas', value: 'mostrando a localização de cada milagre' },
  { label: 'Seção educativa', value: 'explicando a doutrina eucarística' },
];

export const ADORATION_PRACTICES: Fact[] = [
  {
    label: 'Adoração silenciosa',
    value:
      'Passava horas em silêncio contemplativo diante do Santíssimo, frequentemente esquecendo-se do tempo.',
  },
  {
    label: 'Rosário eucarístico',
    value:
      'Combinava a oração do rosário com a contemplação dos mistérios diante da Eucaristia exposta.',
  },
  {
    label: 'Leitura espiritual',
    value:
      'Lia textos sobre a Eucaristia de santos como São Francisco de Assis e São João Crisóstomo.',
  },
  {
    label: 'Oração espontânea',
    value: 'Conversava com Jesus de forma natural, como se falasse com um amigo íntimo.',
  },
];

export const TEACHINGS: Fact[] = [
  {
    label: 'Sobre a presença real',
    value:
      'Na Eucaristia, Jesus está presente de corpo, alma e divindade. Não é um símbolo ou lembrança: é Ele mesmo, vivo e verdadeiro, que se dá a nós por amor.',
  },
  {
    label: 'Sobre a transformação',
    value:
      'Quando recebemos a Comunhão, não somos nós que transformamos Jesus, mas Ele que nos transforma. É Ele que nos torna mais parecidos com Ele.',
  },
  {
    label: 'Sobre a adoração',
    value:
      'Adorar a Eucaristia é como ficar diante do sol. Assim como o sol nos bronzeia, Jesus Eucarístico nos santifica quando ficamos em Sua presença.',
  },
  {
    label: 'Sobre a Missa',
    value:
      'A Missa não é um show ou espetáculo. É o maior milagre que acontece na Terra todos os dias: Deus se faz presente entre nós.',
  },
];

export const LEGACY = [
  'Aumento na participação de jovens na adoração eucarística',
  'Criação de grupos de oração eucarística em universidades',
  'Desenvolvimento de apps católicos sobre milagres eucarísticos',
  'Peregrinações jovens aos santuários eucarísticos',
  'Renovação da catequese sobre a Eucaristia',
];

export const EUCHARIST_FACTS: Fact[] = [
  { label: 'Primeira Comunhão', value: '7 anos' },
  { label: 'Missa diária', value: '9 anos seguidos' },
  { label: 'Adoração', value: '2 horas por dia' },
  { label: 'Santuários eucarísticos', value: 'Mais de 40' },
  { label: 'Países visitados', value: '15' },
];

export const SHRINES = [
  'Lanciano, Itália',
  'Bolsena, Itália',
  'Orvieto, Itália',
  'Santarém, Portugal',
  'Guadalupe, México',
  'Lourdes, França',
  'Fátima, Portugal',
];
