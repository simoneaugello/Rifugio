import { Dog, Cat, Star, Heart, Users, Euro, Info, Phone, Mail, MapPin, ShoppingBag, Home } from 'lucide-react';

export type NavLink = { name: string; href: string; highlight?: boolean };
export type NavDropdown = { name: string; children: NavLink[] };
export type NavItem = NavLink | NavDropdown;

export function isDropdown(item: NavItem): item is NavDropdown {
  return 'children' in item;
}

export const navigation = {
  links: [
    { name: 'Chi Siamo', href: '/about' },
    { name: 'Cercano Casa', href: '/cercano-casa' },
    {
      name: 'I Nostri Servizi', children: [
        { name: 'Pensione', href: '/pensione' },
        { name: 'La Scuderia', href: '/scuderia' },
      ]
    },
    {
      name: 'Come Aiutare', children: [
        { name: 'Adozioni a Distanza, Volontariato e Donazioni', href: '/aiutarci' },
        { name: 'Shop', href: '/shop' },
      ]
    },
    { name: 'Eventi', href: '/eventi' },
    { name: 'Progetti', href: '/progetti' },
  ] as NavItem[],
  cta: { name: 'Contattaci', href: '/contatti' },
  // Flat list for Footer
  allPages: [
    { name: 'Chi Siamo', href: '/about' },
    { name: 'Cercano Casa', href: '/cercano-casa' },
    { name: 'Pensione', href: '/pensione' },
    { name: 'La Scuderia', href: '/scuderia' },
    { name: 'Adozioni a Distanza, Volontariato e Donazioni', href: '/aiutarci' },
    { name: 'Shop', href: '/shop' },
    { name: 'Eventi', href: '/eventi' },
    { name: 'Progetti', href: '/progetti' },
    { name: 'Contattaci', href: '/contatti' },
  ],
};

export const heroData = {
  title: 'Guardaci negli occhi. Ci sono amici che ti aspettano.',
  subtitle: 'Da oltre 30 anni accogliamo anime in cerca di una seconda possibilità. Ogni giorno lavoriamo per ridare loro fiducia e calore.',
  primaryCTA: 'Adotta un Amico',
  secondaryCTA: 'Vieni a conoscerci',
  bgImage: '/img/hero-placeholder.jpg'
};

export const offerings = [
  {
    title: 'Cani in Adozione',
    description: 'Taglie grandi e piccole, cuccioli e senior. Tutti pronti per una nuova famiglia.',
    icon: Dog,
    link: '/cercano-casa?species=Cane'
  },
  {
    title: 'Gatti in Adozione',
    description: 'Compagni indipendenti e affettuosi che cercano un angolo di calore.',
    icon: Cat,
    link: '/cercano-casa?species=Gatto'
  },
  {
    title: 'Equini',
    description: 'Cavalli e Asini salvati e riabilitati che vivono sereni tra i prati della nostra valle.',
    icon: Star,
    link: '/scuderia'
  }
];



export const stats = [
  { label: 'Animali Salvati', value: 1500, suffix: '+' },
  { label: 'Adozioni l\'anno', value: 50, suffix: '' },
  { label: 'Volontari Attivi', value: 30, suffix: '+' },
  { label: 'Anni di Passione', value: 30, suffix: '' }
];

export const pillars = [
  {
    title: 'Adozione a distanza',
    description: 'Sostieni uno dei nostri animali nel suo percorso, anche se non puoi portarlo a casa con te.',
    icon: Heart,
    cta: 'Scopri di più',
    href: '/aiutarci#adozione-distanza'
  },
  {
    title: 'Volontariato',
    description: 'Dona il tuo tempo per aiutarci nelle pulizie e nella cura degli animali.',
    icon: Users,
    cta: 'Unisciti a noi',
    href: '/aiutarci#volontariato'
  },
  {
    title: 'Donazioni',
    description: 'Il tuo contributo economico ci permette di acquistare cibo e medicine.',
    icon: Euro,
    cta: 'Dona subito',
    href: '/aiutarci#donazioni'
  }
];

export const faqs = [
  {
    question: 'Come posso venire a trovarvi?',
    answer: 'Riceviamo solo su appuntamento a Barbania (TO). Chiamaci per fissare un incontro.'
  },
  {
    question: 'Quali sono i requisiti per l\'adozione?',
    answer: 'Effettuiamo controlli pre e post affido per assicurarci che l\'animale vada nel contesto giusto.'
  },
  {
    question: 'Posso donare cibo o coperte?',
    answer: 'Certamente! Abbiamo costantemente bisogno di cibo di qualità e coperte pulite.'
  }
];

export const footerData = {
  contact: {
    email: 'casadelcanevagabondo@libero.it',
    phone: '339-6341390',
    address: 'Fraz. Inglesia, Cascina Maglio 1, 10070 Barbania (TO)'
  },
  socials: [
    { name: 'Facebook', href: '#' },
    { name: 'Instagram', href: '#' }
  ],
  links: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'Associazione ODV', href: '/legal' }
  ],
  donationOptions: [5, 10, 20, 50]
};
