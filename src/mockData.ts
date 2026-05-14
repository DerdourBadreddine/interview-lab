import { Expert, Feedback, Session } from './types';

export const EXPERTS: Expert[] = [
  {
    id: 'exp1',
    name: 'Amine Benhabylès',
    role: 'Senior Product Manager',
    company: 'Yassir',
    specialty: ['Product Strategy', 'Gestion de Projet', 'Leadership'],
    rating: 4.9,
    reviews: 124,
    price: 3500,
    format: 'Vidéo',
    bio: 'Accompagne les talents algériens à intégrer les meilleures startups de la région MENA.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 'exp2',
    name: 'Lina Mansouri',
    role: 'HR Business Partner',
    company: 'Ooredoo Algérie',
    specialty: ['Recrutement', 'Soft Skills', 'Négociation'],
    rating: 5.0,
    reviews: 89,
    price: 2500,
    format: 'Vidéo',
    bio: 'Formatrice en RH avec plus de 12 ans d\'expérience dans le secteur des télécoms en Algérie.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 'exp3',
    name: 'Karim Zerrouki',
    role: 'Lead Engineer',
    company: 'Sonatrach',
    specialty: ['Génie Civil', 'Management', 'Sécurité'],
    rating: 4.8,
    reviews: 56,
    price: 4500,
    format: 'Audio',
    bio: 'Expert en ingénierie pétrolière, j\'aide les jeunes diplômés à préparer les concours techniques.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 'exp4',
    name: 'Sonia Belkacem',
    role: 'Brand Manager',
    company: 'Cevital',
    specialty: ['Marketing', 'Branding', 'Communication'],
    rating: 4.7,
    reviews: 42,
    price: 3000,
    format: 'Chat',
    bio: 'Spécialiste en stratégie de marque pour les grands groupes industriels algériens.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200'
  }
];

export const UPCOMING_SESSIONS: Session[] = [
  {
    id: 'sess1',
    expertId: 'exp2',
    expertName: 'Lina Mansouri',
    date: '18 Mai 2026',
    time: '14:00',
    format: 'Appel Vidéo',
    topic: 'Entretien RH & Négociation',
    status: 'upcoming'
  }
];

export const RECENT_FEEDBACK: Feedback = {
  sessionId: 'sess0',
  score: 84,
  confidence: 75,
  communication: 90,
  technical: 82,
  strengths: [
    'Excellente élocution et présentation',
    'Argumentation solide sur les projets passés',
    'Maîtrise du contexte économique local'
  ],
  improvements: [
    'Développer davantage la partie technique du CV',
    'Anticiper les cas pratiques de résolution de problèmes'
  ],
  nextSteps: [
    'Refaire une simulation technique',
    'Approfondir la préparation aux tests psychotechniques'
  ],
  expertComment: "Une prestation très encourageante. Vous avez le profil pour intégrer de grands groupes, continuez à travailler sur votre assurance."
};
