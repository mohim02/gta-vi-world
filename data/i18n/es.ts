import type { TranslationDictionary } from "./types";

const es = {
  language: {
    name: "Español",
    code: "es",
  },
  navigation: {
    home: "Inicio",
    characters: "Personajes",
    map: "Mapa",
    vehicles: "Vehículos",
    guides: "Guías",
    news: "Noticias",
    profile: "Perfil",
    search: "Buscar",
  },
  common: {
    explore: "Explorar",
    learnMore: "Más información",
    readMore: "Leer más",
    viewAll: "Ver todo",
    comingSoon: "Próximamente",
    loading: "Cargando...",
    back: "Volver",
    close: "Cerrar",
  },
  gallery: {
    title: "Galería y contenido multimedia",
    description:
      "Explora capturas de pantalla, fondos de pantalla, tráileres y colecciones visuales de GTA VI.",
    collections: "Colecciones multimedia",
    screenshots: "Capturas oficiales",
    wallpapers: "Fondos de pantalla",
    trailers: "Tráileres oficiales",
    videos: "Colección de vídeos",
  },
  attribution: {
    title: "Fuentes y atribución de contenido multimedia",
    official: "Contenido multimedia oficial",
    fanMade: "Contenido creado por fans",
    creator: "Creador",
    source: "Fuente",
    license: "Licencia",
  },
  languageStatus: {
    translated: "Traducido",
    reviewed: "Revisado",
    incomplete: "Traducción incompleta",
  },
} satisfies TranslationDictionary;

export default es;