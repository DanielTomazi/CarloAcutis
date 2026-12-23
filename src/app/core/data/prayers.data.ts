export interface Prayer {
  title: string;
  paragraphs: string[];
}

export const PRAYER_TO_CARLO: Prayer = {
  title: 'Oração a São Carlo Acutis',
  paragraphs: [
    'Ó Deus, nosso Pai, obrigado por nos teres dado Carlo, um modelo de vida para os jovens, e uma mensagem de amor para todos.',
    'Tu fizeste dele um enamorado da Eucaristia, e colocaste nele uma sintonia especial com os pobres e os pequenos.',
    'Concede também a nós o seu mesmo entusiasmo na fé, a sua mesma esperança e a sua mesma caridade.',
    'Faz que também nós saibamos testemunhar a beleza da amizade contigo e viver como verdadeiros discípulos de Jesus.',
    'Amém.',
  ],
};

export const PRAYER_FOR_GRACE: Prayer = {
  title: 'Oração para pedir uma graça',
  paragraphs: [
    ...PRAYER_TO_CARLO.paragraphs.slice(0, 4),
    'E se for da Tua vontade, concede-nos através da intercessão de São Carlo a graça de... (faça o seu pedido).',
    'Por Cristo nosso Senhor. Amém.',
  ],
};

export const EUCHARISTIC_PRAYER: Prayer = {
  title: 'Oração diante do Santíssimo',
  paragraphs: [
    'Jesus, eu sei que Tu estás aqui. Eu creio que Tu me amas. Eu confio em Ti completamente.',
    'Obrigado por Te fazeres tão pequeno na Eucaristia para que eu possa Te receber em meu coração.',
    'Ajuda-me a Te amar cada dia mais. Faz que eu saiba reconhecer-Te e adorar-Te em todos os sacrários do mundo.',
    'Que eu nunca pare de me maravilhar com o milagre da Tua presença real entre nós.',
    'Ó Jesus, faz que todos os jovens Te conheçam e Te amem na Eucaristia como eu Te amo.',
    'Amém.',
  ],
};
