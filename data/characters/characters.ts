
export interface CharacterDetail {
  slug: string;
  name: string;
  role: string;
  category: string;
  image?: string;
  introduction: string;
  biography: string;
  connections: {
    name: string;
    href: string;
  }[];
}

export const characters: CharacterDetail[] = [
  {
    slug: "jason-duval",
    name: "Jason Duval",
    role: "Main Protagonist",
    category: "Main Protagonists",
    image: "/images/jason-duval.png",
    introduction: "One of the two central protagonists of Grand Theft Auto VI.",
    biography:
      "Jason Duval lives in Leonida. His story is closely connected with Lucia Caminos and the challenges they face together.",
    connections: [
      { name: "Lucia Caminos", href: "/characters/lucia" },
    ],
  },
  {
    slug: "lucia-caminos",
    name: "Lucia Caminos",
    role: "Main Protagonist",
    category: "Main Protagonists",
    image: "/images/lucia-caminos.png",
    introduction: "One of the two central protagonists of Grand Theft Auto VI.",
    biography:
      "Lucia Caminos is determined to shape her future. Her journey is closely connected with Jason Duval.",
    connections: [
      { name: "Jason Duval", href: "/characters/jason" },
    ],
  },
  {
    slug: "cal-hampton",
    name: "Cal Hampton",
    role: "Supporting Character",
    category: "Supporting Characters",
    image: "/images/cal-hampton.png",
    introduction: "A member of the GTA VI supporting cast.",
    biography:
      "Cal Hampton is a friend of Jason and an associate of Brian Heder.",
    connections: [
      { name: "Jason Duval", href: "/characters/jason" },
    ],
  },
  {
    slug: "boobie-ike",
    name: "Boobie Ike",
    role: "Vice City Figure",
    category: "Supporting Characters",
    introduction: "A known personality in Vice City.",
    biography:
      "Boobie Ike has interests in real estate, entertainment and music.",
    connections: [],
  },
  {
    slug: "dre-quan-priest",
    name: "Dre'Quan Priest",
    role: "Music Entrepreneur",
    category: "Supporting Characters",
    introduction: "A character connected to Vice City's music scene.",
    biography:
      "Dre'Quan Priest works with Boobie Ike on the Only Raw Records label.",
    connections: [
      { name: "Boobie Ike", href: "/characters/categories/supporting" },
    ],
  },
  {
    slug: "real-dimez",
    name: "Real Dimez",
    role: "Music Duo",
    category: "Supporting Characters",
    introduction: "A rap duo in the GTA VI supporting cast.",
    biography:
      "Real Dimez consists of longtime friends Bae-Luxe and Roxy.",
    connections: [],
  },
  {
    slug: "raul-bautista",
    name: "Raul Bautista",
    role: "Supporting Character",
    category: "Supporting Characters",
    introduction: "A character in the GTA VI supporting cast.",
    biography:
      "Raul Bautista is an experienced character known for his confidence and ambition.",
    connections: [],
  },
  {
    slug: "brian-heder",
    name: "Brian Heder",
    role: "Supporting Character",
    category: "Supporting Characters",
    introduction: "A character connected to the Leonida Keys.",
    biography:
      "Brian Heder is an established figure in the Leonida Keys and has a connection to Jason's life there.",
    connections: [
      { name: "Jason Duval", href: "/characters/jason" },
    ],
  },
];
