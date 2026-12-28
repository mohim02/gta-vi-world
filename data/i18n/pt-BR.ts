import type { TranslationDictionary } from "./types";

const ptBR = {
  language: {
    name: "Português (Brasil)",
    code: "pt-BR",
  },
  navigation: {
    home: "Início",
    characters: "Personagens",
    map: "Mapa",
    vehicles: "Veículos",
    guides: "Guias",
    news: "Notícias",
    profile: "Perfil",
    search: "Pesquisar",
  },
  common: {
    explore: "Explorar",
    learnMore: "Saiba mais",
    readMore: "Leia mais",
    viewAll: "Ver tudo",
    comingSoon: "Em breve",
    loading: "Carregando...",
    back: "Voltar",
    close: "Fechar",
  },
  gallery: {
    title: "Galeria e mídia",
    description:
      "Explore capturas de tela, papéis de parede, trailers e coleções visuais de GTA VI.",
    collections: "Coleções de mídia",
    screenshots: "Capturas de tela oficiais",
    wallpapers: "Papéis de parede",
    trailers: "Trailers oficiais",
    videos: "Coleção de vídeos",
  },
  attribution: {
    title: "Fontes e créditos de mídia",
    official: "Mídia oficial",
    fanMade: "Conteúdo criado por fãs",
    creator: "Criador",
    source: "Fonte",
    license: "Licença",
  },
  languageStatus: {
    translated: "Traduzido",
    reviewed: "Revisado",
    incomplete: "Tradução incompleta",
  },
} satisfies TranslationDictionary;

export default ptBR;