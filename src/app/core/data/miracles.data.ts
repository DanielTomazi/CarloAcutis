import type { IconName } from '../../shared/components/icon';
import { EucharisticMiracle, Fact } from '../models/content';

export interface RecognizedMiracle {
  id: string;
  person: string;
  role: string;
  facts: Fact[];
  chapters: { title: string; text: string }[];
}

export const RECOGNIZED_MIRACLES: RecognizedMiracle[] = [
  {
    id: 'matheus',
    person: 'Matheus Vianna',
    role: 'O milagre da beatificação',
    facts: [
      { label: 'Local', value: 'Campo Grande, Brasil' },
      { label: 'Ano da cura', value: '2013' },
      { label: 'Idade', value: '6 anos' },
      { label: 'Reconhecimento', value: '2020' },
    ],
    chapters: [
      {
        title: 'A doença',
        text: 'Matheus nasceu com uma malformação congênita rara chamada "pâncreas anular", que causava vômitos constantes e impedia que ele se alimentasse normalmente. A condição era grave e os médicos indicaram uma cirurgia complexa e arriscada.',
      },
      {
        title: 'A novena',
        text: 'O padre Marcelo Tenório sugeriu à família que pedisse a intercessão de Carlo, que ainda não era beato. Luciana, mãe de Matheus, iniciou uma novena, tocando no filho uma relíquia de Carlo: um pedaço de sua roupa.',
      },
      {
        title: 'A cura',
        text: 'No último dia da novena, Matheus acordou sem vômitos e conseguiu se alimentar normalmente pela primeira vez. Exames posteriores confirmaram que a malformação havia desaparecido, algo que os médicos consideraram inexplicável pela ciência.',
      },
      {
        title: 'O reconhecimento',
        text: 'Após estudos médicos e teológicos, o Vaticano reconheceu oficialmente o milagre em 2020, abrindo caminho para a beatificação.',
      },
    ],
  },
  {
    id: 'valeria',
    person: 'Valeria Valverde',
    role: 'O milagre da canonização',
    facts: [
      { label: 'Local', value: 'Florença, Itália' },
      { label: 'Ano da cura', value: '2022' },
      { label: 'Idade', value: '21 anos' },
      { label: 'Reconhecimento', value: '2024' },
    ],
    chapters: [
      {
        title: 'O acidente',
        text: 'Valeria, estudante da Costa Rica, sofreu um grave acidente de bicicleta em Florença, com traumatismo craniano. Seu estado era crítico.',
      },
      {
        title: 'A peregrinação',
        text: 'Sua mãe, devota de Carlo, foi até Assis e rezou diante do túmulo dele, pedindo sua intercessão pela filha.',
      },
      { title: 'A cura', text: 'Valeria começou a melhorar e se recuperou sem sequelas.' },
      {
        title: 'O reconhecimento',
        text: 'O Vaticano reconheceu o milagre em 2024, e Carlo foi canonizado pelo Papa Leão XIV em 7 de setembro de 2025.',
      },
    ],
  },
];

export const REPORTED_GRACES: { icon: IconName; title: string; place: string; text: string }[] = [
  {
    icon: 'brain',
    title: 'Cura de tumor cerebral',
    place: 'Itália',
    text: 'Uma criança com tumor inoperável teria sido curada após os pais iniciarem uma novena a Carlo. Os médicos ficaram perplexos com o desaparecimento total do tumor.',
  },
  {
    icon: 'wind',
    title: 'Cura de problema respiratório',
    place: 'Estados Unidos',
    text: 'Uma criança nascida com grave problema respiratório teria sido curada durante uma Missa em que se venerava uma relíquia de Carlo.',
  },
  {
    icon: 'school',
    title: 'Sucesso nos estudos',
    place: 'Filipinas',
    text: 'Universitários relatam melhorias extraordinárias no desempenho acadêmico após pedirem a intercessão de Carlo.',
  },
  {
    icon: 'heart',
    title: 'Conversões espirituais',
    place: 'No mundo todo',
    text: 'Jovens afastados da fé relatam conversões profundas após conhecerem a história de Carlo e pedirem sua intercessão.',
  },
  {
    icon: 'shield',
    title: 'Proteção em acidentes',
    place: 'Brasil',
    text: 'Famílias devotas relatam proteção em acidentes de trânsito e outras situações de perigo.',
  },
  {
    icon: 'laptop',
    title: 'Questões tecnológicas',
    place: 'No mundo todo',
    text: 'Programadores e profissionais de TI relatam soluções inesperadas para problemas complexos após pedir a ajuda do "padroeiro da internet".',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Maria Silva',
    city: 'São Paulo',
    text: 'Meu filho estava com sérios problemas na escola e se afastando da fé. Comecei uma novena a Carlo Acutis e em poucos dias vi uma transformação completa. Ele voltou a estudar e pediu para voltar à igreja. Carlo realmente cuida dos jovens!',
  },
  {
    name: 'Pedro Oliveira',
    city: 'Rio de Janeiro',
    text: 'Como programador, sempre invoco Carlo Acutis quando enfrento problemas difíceis no trabalho. É impressionante como as soluções aparecem de forma clara após pedir sua ajuda. Ele é realmente o patrono da tecnologia!',
  },
  {
    name: 'Ana Rodrigues',
    city: 'Brasília',
    text: 'Minha filha estava desenganada pelos médicos. Fizemos uma novena a Carlo Acutis tocando sua relíquia na criança. No último dia da novena, ela apresentou melhora significativa e hoje está completamente curada. Somos gratos para sempre!',
  },
];

export const EUCHARISTIC_MIRACLES: EucharisticMiracle[] = [
  {
    id: 'lanciano',
    place: 'Lanciano',
    country: 'Itália',
    date: 'século VIII',
    coordinates: [14.39, 42.23],
    text: 'Durante uma Missa, a hóstia se transformou em carne humana e o vinho em sangue. As relíquias permanecem preservadas há mais de 1200 anos.',
  },
  {
    id: 'santarem',
    place: 'Santarém',
    country: 'Portugal',
    date: 'século XIII',
    coordinates: [-8.69, 39.24],
    text: 'Uma mulher roubou uma hóstia consagrada, que começou a sangrar em sua casa, levando à construção da Igreja do Santíssimo Milagre.',
  },
  {
    id: 'bolsena',
    place: 'Bolsena',
    country: 'Itália',
    date: '1263',
    coordinates: [11.99, 42.64],
    text: 'Um padre que duvidava da presença real de Cristo viu sangue brotar da hóstia durante a consagração. O milagre é ligado à instituição da festa de Corpus Christi.',
  },
  {
    id: 'buenos-aires',
    place: 'Buenos Aires',
    country: 'Argentina',
    date: '1996',
    coordinates: [-58.38, -34.6],
    text: 'Uma hóstia profanada se transformou em tecido cardíaco humano, segundo as análises realizadas.',
  },
  {
    id: 'tixtla',
    place: 'Tixtla',
    country: 'México',
    date: '2006',
    coordinates: [-99.4, 17.57],
    text: 'Uma hóstia começou a "sangrar" durante uma celebração, fenômeno depois submetido a estudos científicos detalhados.',
  },
  {
    id: 'sokolka',
    place: 'Sokółka',
    country: 'Polônia',
    date: '2008',
    coordinates: [23.5, 53.41],
    text: 'Uma hóstia que caiu durante a distribuição da Comunhão desenvolveu uma mancha vermelha, identificada como tecido cardíaco humano.',
  },
];
