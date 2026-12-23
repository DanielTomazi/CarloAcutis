# São Carlo Acutis

Site dedicado a São Carlo Acutis (1991 a 2006), o jovem de Milão que usou a internet para evangelizar e foi canonizado em 7 de setembro de 2025. Feito em Angular, com cenas em WebGL, um globo interativo e recursos de oração que funcionam no computador e no celular.

![Angular](https://img.shields.io/badge/Angular-22-dd0031.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6.svg)
![Licença](https://img.shields.io/badge/licença-MIT-0b6b47.svg)

![Página inicial, com o título São Carlo Acutis, uma estrada que segue até o sol e o retrato de Carlo](docs/screenshots/inicio.webp)

A identidade visual nasce da frase mais conhecida de Carlo: **"A Eucaristia é a minha autoestrada para o céu"**. A estrada aparece em todo o site, as cores vêm da foto dele (o azul das montanhas, o vermelho da camisa e o dourado do trigo) e o verde é o das placas das autoestradas italianas.

## Conheça o site

### Uma estrada que amanhece e anoitece

![Página inicial no tema escuro, com céu estrelado](docs/screenshots/inicio-noite.webp)

A paisagem da abertura é desenhada em tempo real por um shader WebGL, sem vídeo nem imagem de fundo. Ela reage ao mouse e à rolagem. Ao trocar o tema, o amanhecer vira noite estrelada e a mudança se espalha em círculo a partir do botão.

### Linha do tempo em forma de estrada

![Linha do tempo com os anos em placas verdes ao longo de uma estrada curva](docs/screenshots/linha-do-tempo.webp)

Os marcos da vida de Carlo ficam à beira da estrada. A faixa dourada avança com a rolagem e cada placa se acende quando o marcador chega até ela. O traçado é recalculado para o tamanho de cada tela.

### Navegação como placa de autoestrada

![Painel verde com o título Escolha sua próxima saída e links para as páginas](docs/screenshots/placa.webp)

No fim da página inicial, um painel no estilo das placas italianas leva às outras cinco páginas. Logo abaixo está a oração a São Carlo, com um modo de tela cheia que mostra um trecho por vez.

### Globo dos milagres eucarísticos

![Globo com o marcador de Santarém, em Portugal, e a lista de lugares ao lado](docs/screenshots/globo.webp)

Uma homenagem ao site que Carlo criou. O globo pode ser girado com o mouse ou com o dedo, e viaja até o lugar escolhido na lista. É desenhado em canvas com `d3-geo`.

### Novena com velas

![Nove velas, cinco delas acesas, com o botão Acender a vela de hoje](docs/screenshots/novena.webp)

Na página de milagres, cada dia da novena acende uma vela. Só é possível acender uma por dia, e o progresso fica salvo no navegador.

### Galeria de frases

![Cartões de frases com filtros por tema](docs/screenshots/frases.webp)

São 22 frases organizadas em oito temas. Ao filtrar, os cartões deslizam até a nova posição. Cada frase pode ser copiada ou guardada nas favoritas.

### Frases que viram imagem

![Janela com a prévia de uma imagem vermelha com a frase e os botões Baixar e Compartilhar](docs/screenshots/cartao.webp)

Qualquer frase pode virar uma imagem de 1080 x 1350, pronta para redes sociais, em três estilos. Tudo é gerado no próprio navegador.

### Busca rápida

![Janela de busca com resultados para a palavra internet](docs/screenshots/busca.webp)

`Ctrl + K` (ou o ícone de lupa) abre uma busca por páginas, capítulos da biografia, milagres, curiosidades e frases. Ela ignora acentos e funciona só com o teclado.

### No celular

![Quatro telas do site no celular: início, linha do tempo, globo e biografia](docs/screenshots/celular.webp)

O layout foi adaptado para telas a partir de 320 px, com menu em tela cheia, botões de tamanho confortável para o toque e estrada na lateral da linha do tempo.

## Páginas

| Rota | Conteúdo |
| --- | --- |
| `/` | Abertura, linha do tempo, frase do dia e oração |
| `/biografia` | A vida de Carlo em nove capítulos, com índice que acompanha a leitura |
| `/milagres` | Os dois milagres reconhecidos, novena, graças relatadas e testemunhos |
| `/curiosidades` | Vinte curiosidades com filtro por assunto |
| `/frases` | Frase do dia, galeria, favoritas e criação de imagens |
| `/eucaristia` | Rotina de Missa, globo dos milagres, ensinamentos e oração |

## Como executar

É preciso ter o [Node.js](https://nodejs.org) 22.22.3, 24.15 ou 26 (ou mais recente em cada versão).

```bash
npm install
npm start
```

O site abre em `http://localhost:4200`. Para gerar a versão de produção em `dist/`:

```bash
npm run build
```

Ao publicar, configure a hospedagem para responder com `index.html` em qualquer rota, pois a navegação é feita pelo Angular.

## Organização do código

```text
src/
  app/
    core/
      data/         Textos do site: biografia, frases, milagres, orações
      models/       Tipos do conteúdo
      services/     Tema, devoção, favoritas, avisos, transições
    layout/         Navegação, rodapé, busca e avisos
    shared/         Componentes e diretivas reutilizáveis
    features/       Uma pasta por página, carregada sob demanda
  styles/           Cores, base, componentes e animações globais
public/             Imagem e ícone
docs/screenshots/   Prints deste README
```

Para acrescentar uma frase, adicione um item em `src/app/core/data/quotes.data.ts`. Ela entra na galeria, na busca e no sorteio. As cores ficam em `src/styles/_tokens.scss`.

## Tecnologias

- **Angular 22** com componentes standalone, signals e rotas sob demanda
- **WebGL** para a paisagem da abertura
- **Canvas** com `d3-geo` e `world-atlas` para o globo e as imagens das frases
- **View Transitions API** nas trocas de página, de tema e de filtro
- **SCSS** com variáveis CSS para os temas claro e escuro
- **Lucide** para os ícones, **Overpass** e **Newsreader** para os textos, servidas pelo próprio site

O site respeita a preferência por menos movimento do sistema e pode ser navegado pelo teclado. Contadores, favoritas e novena ficam só no navegador de quem usa: nada é enviado a servidores.

## Autor e licença

Feito por **Daniel Tomazi de Oliveira**, sem fins comerciais. Código sob a [licença MIT](LICENSE). A foto de Carlo é usada com fins educacionais e devocionais.
